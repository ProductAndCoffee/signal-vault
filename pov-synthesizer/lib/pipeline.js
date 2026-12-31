'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { ingestNotes } = require('./ingest.js');
const { retrieveForLivingQuestion, retrieveForSpikySynthesis, retrieveForSpikyRevision } = require('./retrieve.js');
const { synthesizeLivingPosition, synthesizeSpikyTakes, synthesizeSpikyRevision } = require('./synthesize.js');
const {
  verifyLivingCandidate,
  verifySpikyCandidate,
  verifySpikyRevision,
  buildWithdrawnRecord
} = require('./verify.js');
const { buildSiteExportMap } = require('./exporter.js');
const { publishSnapshot } = require('./publisher.js');

const MS_PER_DAY = 24 * 60 * 60 * 1000;

function daysBetween(earlierIso, laterIso) {
  const a = Date.parse(earlierIso);
  const b = Date.parse(laterIso);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return Infinity;
  return Math.floor((b - a) / MS_PER_DAY);
}

function getInitialDate(take) {
  const revs = Array.isArray(take?.revisions) ? take.revisions : [];
  const initial = revs.find(r => r.change_type === 'initial') || revs[revs.length - 1];
  return initial?.date || take?.updated_at || '';
}

function countNewSpikyInWindow(spikyRecords, runDate, windowDays = 30) {
  let count = 0;
  for (const take of Object.values(spikyRecords || {})) {
    const initialDate = getInitialDate(take);
    if (!initialDate) continue;
    const diff = daysBetween(initialDate, runDate);
    if (diff >= 0 && diff < windowDays) count++;
  }
  return count;
}

function loadState(statePath) {
  if (!statePath || !fs.existsSync(statePath)) {
    return {
      lastSourceRevision: null,
      noteHashes: {},
      livingRecords: {},
      spikyRecords: {}
    };
  }
  return JSON.parse(fs.readFileSync(statePath, 'utf8'));
}

function saveState(statePath, state) {
  if (!statePath) return;
  fs.mkdirSync(path.dirname(statePath), { recursive: true });
  fs.writeFileSync(statePath, `${JSON.stringify(state, null, 2)}\n`, 'utf8');
}

function computeChangedTopics(prevNoteHashes, notes) {
  const changedTopics = new Set();
  const nextHashes = {};

  for (const note of notes) {
    nextHashes[note.notePath] = { hash: note.contentHash, topic: note.topic };
    const prev = prevNoteHashes[note.notePath];
    if (!prev) {
      changedTopics.add(note.topic);
    } else if (prev.hash !== note.contentHash || prev.topic !== note.topic) {
      changedTopics.add(note.topic);
      if (prev.topic) changedTopics.add(prev.topic);
    }
  }

  for (const [notePath, prev] of Object.entries(prevNoteHashes || {})) {
    if (!nextHashes[notePath] && prev && prev.topic) {
      changedTopics.add(prev.topic);
    }
  }

  return { changedTopics, nextHashes };
}

/**
 * Run the full end-to-end POV synthesis pipeline for a single source revision.
 */
async function runPipeline({
  notesDir,
  config,
  statePath = null,
  siteDir = null,
  sourceRevision = 'local',
  runDate = new Date().toISOString().slice(0, 10),
  providerKey = null,
  model = null,
  apiKey = null,
  llmClient = null,
  fetchImpl = globalThis.fetch,
  force = false,
  dryRun = false,
  verifyBuild = false,
  autoPublish = false
}) {
  const state = loadState(statePath);

  if (!force && sourceRevision && state.lastSourceRevision && state.lastSourceRevision === sourceRevision) {
    return {
      skipped: true,
      reason: 'already_processed',
      sourceRevision,
      livingUpdated: 0,
      spikyAdded: 0,
      spikyUpdated: 0,
      rejected: []
    };
  }

  const allowedTopics = Array.isArray(config.allowedTopics) && config.allowedTopics.length > 0
    ? config.allowedTopics
    : null;
  const ingested = ingestNotes(notesDir, { allowedTopics });
  const { changedTopics, nextHashes } = computeChangedTopics(state.noteHashes || {}, ingested.notes);

  const resolvedProvider = providerKey || config.synthesis?.provider || 'gemini';
  const resolvedModel = model || config.synthesis?.model || '';
  const maxClaimsPerQuestion = config.synthesis?.maxClaimsPerQuestion || 16;

  const topicLookup = new Map((config.topics || []).map(t => [t.slug, t]));
  const livingRecords = { ...(state.livingRecords || {}) };
  const spikyRecords = { ...(state.spikyRecords || {}) };
  const rejected = [];
  let livingUpdated = 0;
  let spikyAdded = 0;
  let spikyUpdated = 0;

  // 1. Living POV synthesis (strictly topic-scoped)
  for (const q of config.livingQuestions || []) {
    const prev = livingRecords[q.id] || null;
    const isInitial = !prev;
    const topicChanged = changedTopics.has(q.topic);

    if (!force && !isInitial && !topicChanged) {
      // Topic unchanged: preserve existing record without unnecessary LLM calls
      continue;
    }

    const topicMeta = topicLookup.get(q.topic);
    const questionConfig = {
      ...q,
      topicLabel: topicMeta?.title || q.topic.toUpperCase()
    };

    const retrievedClaims = retrieveForLivingQuestion(ingested.claims, questionConfig, {
      maxClaims: maxClaimsPerQuestion
    });

    if (retrievedClaims.length === 0) {
      if (prev && prev.status !== 'withdrawn') {
        livingRecords[q.id] = buildWithdrawnRecord(prev, {
          reason: `All supporting ${questionConfig.topicLabel} notes for this question were removed from the source archive.`,
          runDate
        });
        livingUpdated++;
      }
      continue;
    }

    const candidate = await synthesizeLivingPosition({
      questionConfig,
      claims: retrievedClaims,
      previousRecord: prev,
      providerKey: resolvedProvider,
      model: resolvedModel,
      apiKey,
      llmClient,
      fetchImpl
    });

    const verification = verifyLivingCandidate({
      candidate,
      questionConfig,
      retrievedClaims,
      previousRecord: prev,
      runDate
    });

    if (!verification.ok) {
      rejected.push({ kind: 'living', id: q.id, errors: verification.errors });
      continue;
    }

    livingRecords[q.id] = verification.record;
    if (verification.substantiveChange) livingUpdated++;
  }

  // 2. Spiky POV / Cross-Domain Bets (periodic revision + paced new discovery)
  const spikyCfg = {
    enabled: true,
    minDistinctTopics: 2,
    maxActiveTakes: 24,
    maxNewPerMonth: 3,
    maxNewPerRun: 1,
    reviewIntervalDays: 14,
    maxReviewsPerRun: 2,
    maxCandidateClaims: 24,
    ...(config.spiky || {})
  };
  const activeSpikyList = Object.values(spikyRecords).filter(t => t.status !== 'withdrawn');

  if (spikyCfg.enabled) {
    const minDistinctTopics = spikyCfg.minDistinctTopics || 2;

    // 2a. Periodically revise existing active takes when topics change or review interval elapses
    const dueForReview = activeSpikyList
      .filter(take => {
        if (force) return true;
        const topicsChanged = (take.topics || []).some(t => changedTopics.has(t));
        const lastReviewed = take.evidence_refreshed_at || take.updated_at || '';
        const daysSinceReview = daysBetween(lastReviewed, runDate);
        return topicsChanged || daysSinceReview >= spikyCfg.reviewIntervalDays;
      })
      .sort((a, b) => {
        const aDate = a.evidence_refreshed_at || a.updated_at || '';
        const bDate = b.evidence_refreshed_at || b.updated_at || '';
        return aDate.localeCompare(bDate);
      })
      .slice(0, spikyCfg.maxReviewsPerRun);

    for (const existingTake of dueForReview) {
      const revisionClaims = retrieveForSpikyRevision(ingested.claims, existingTake, {
        maxClaims: Math.min(spikyCfg.maxCandidateClaims || 24, 16)
      });
      if (revisionClaims.length === 0) continue;

      const candidate = await synthesizeSpikyRevision({
        existingTake,
        claims: revisionClaims,
        minDistinctTopics,
        providerKey: resolvedProvider,
        model: resolvedModel,
        apiKey,
        llmClient,
        fetchImpl
      });

      const verification = verifySpikyRevision({
        candidate,
        previousRecord: existingTake,
        retrievedClaims: revisionClaims,
        minDistinctTopics,
        runDate
      });

      if (!verification.ok) {
        rejected.push({ kind: 'spiky_revision', id: existingTake.id, errors: verification.errors });
        continue;
      }

      spikyRecords[existingTake.id] = verification.record;
      if (verification.substantiveChange) spikyUpdated++;
    }

    // 2b. Discover new cross-topic takes at a paced cadence (default: up to 3 per 30 days, 1 per run)
    const refreshedActiveList = Object.values(spikyRecords).filter(t => t.status !== 'withdrawn');
    const newInWindow = countNewSpikyInWindow(spikyRecords, runDate, 30);
    const remainingMonthly = Math.max(0, (spikyCfg.maxNewPerMonth ?? 3) - newInWindow);
    const maxAllowedTotal = spikyCfg.maxActiveTakes == null ? Infinity : spikyCfg.maxActiveTakes;
    const remainingTotal = Math.max(0, maxAllowedTotal - refreshedActiveList.length);
    const maxNewThisRun = Math.min(spikyCfg.maxNewPerRun ?? 1, remainingMonthly, remainingTotal);

    const shouldDiscover = force || changedTopics.size > 0 || refreshedActiveList.length === 0;
    if (shouldDiscover && maxNewThisRun > 0) {
      const citedUrlSet = new Set();
      for (const take of refreshedActiveList) {
        for (const ev of take.evidence || []) {
          if (ev.url) citedUrlSet.add(ev.url);
        }
      }
      const excludeSourceKeys = new Set(
        ingested.claims.filter(c => citedUrlSet.has(c.url)).map(c => c.sourceKey)
      );

      const spikyClaims = retrieveForSpikySynthesis(ingested.claims, {
        maxClaims: spikyCfg.maxCandidateClaims || 24,
        excludeSourceKeys
      });

      if (spikyClaims.length > 0) {
        const response = await synthesizeSpikyTakes({
          claims: spikyClaims,
          existingTakes: refreshedActiveList,
          minDistinctTopics,
          maxNewTakes: maxNewThisRun,
          providerKey: resolvedProvider,
          model: resolvedModel,
          apiKey,
          llmClient,
          fetchImpl
        });

        const candidates = (Array.isArray(response?.takes) ? response.takes : []).slice(0, maxNewThisRun);
        for (const candidate of candidates) {
          const currentExisting = Object.values(spikyRecords);
          const verification = verifySpikyCandidate({
            candidate,
            retrievedClaims: spikyClaims,
            existingTakes: currentExisting,
            minDistinctTopics,
            runDate
          });

          if (!verification.ok) {
            rejected.push({ kind: 'spiky', id: candidate?.slug || '(unnamed)', errors: verification.errors });
            continue;
          }

          spikyRecords[verification.record.id] = verification.record;
          spikyAdded++;
        }
      }
    }
  }

  // 3. Build public-safe Jekyll export map
  const exportMap = buildSiteExportMap({
    topics: config.topics || [],
    livingRecords: Object.values(livingRecords),
    spikyRecords: Object.values(spikyRecords),
    lastRefreshedAt: runDate,
    sourceRevision
  });

  let publishResult = { written: 0, total: exportMap.size, published: false, committed: false };
  if (!dryRun && siteDir) {
    publishResult = publishSnapshot({
      siteDir,
      fileMap: exportMap,
      sourceRevision,
      runDate,
      verifyBuild,
      autoPublish
    });
  }

  const nextState = {
    lastSourceRevision: sourceRevision,
    lastRefreshedAt: runDate,
    noteHashes: nextHashes,
    livingRecords,
    spikyRecords
  };

  if (!dryRun && statePath) {
    saveState(statePath, nextState);
  }

  return {
    skipped: false,
    sourceRevision,
    runDate,
    ingested: {
      totalFilesScanned: ingested.totalFilesScanned,
      uniqueNotes: ingested.notes.length,
      duplicateCount: ingested.duplicateCount,
      claimsCount: ingested.claims.length
    },
    livingUpdated,
    spikyAdded,
    spikyUpdated,
    rejected,
    exportMap,
    publishResult,
    state: nextState
  };
}

module.exports = {
  loadState,
  saveState,
  computeChangedTopics,
  runPipeline
};
