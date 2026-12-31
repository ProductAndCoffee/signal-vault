'use strict';

const { tokenize } = require('./retrieve.js');

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

function jaccardSimilarity(textA, textB) {
  const setA = new Set(tokenize(textA));
  const setB = new Set(tokenize(textB));
  if (setA.size === 0 && setB.size === 0) return 1;
  if (setA.size === 0 || setB.size === 0) return 0;
  let intersection = 0;
  for (const tok of setA) {
    if (setB.has(tok)) intersection++;
  }
  const union = setA.size + setB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

/**
 * Determine whether a Living Position changed substantively vs. merely restating
 * the existing position with confirming evidence.
 */
function isSubstantiveLivingChange(prev, next) {
  if (!prev) return true;
  if (prev.status !== next.status) return true;
  if (prev.confidence !== next.confidence) return true;

  const posSim = jaccardSimilarity(prev.position, next.position);
  const impSim = jaccardSimilarity(prev.implication, next.implication);
  // If position and implication are very close paraphrases, treat as non-substantive refresh
  if (posSim >= 0.72 && impSim >= 0.65) {
    const prevCounterCount = (prev.counterarguments || []).length;
    const nextCounterCount = (next.counterarguments || []).length;
    if (Math.abs(nextCounterCount - prevCounterCount) === 0) {
      return false;
    }
  }
  return true;
}

/**
 * Verify and normalize a Living POV candidate against strict grounding & topic isolation rules.
 * Returns { ok: true, record, substantiveChange } or { ok: false, errors: [...] }.
 */
function verifyLivingCandidate({
  candidate,
  questionConfig,
  retrievedClaims,
  previousRecord = null,
  runDate
}) {
  const errors = [];
  if (!candidate || typeof candidate !== 'object') {
    return { ok: false, errors: ['Candidate must be a JSON object'] };
  }

  const targetTopic = String(questionConfig.topic || '').trim().toLowerCase();
  const claimMap = new Map(retrievedClaims.map(c => [c.id, c]));

  const position = String(candidate.position || '').trim();
  const implication = String(candidate.implication || '').trim();
  const argument = String(candidate.argument || '').trim();
  const status = ['active', 'tentative'].includes(candidate.status) ? candidate.status : 'active';
  const confidence = ['low', 'medium', 'medium-high', 'high'].includes(candidate.confidence)
    ? candidate.confidence
    : 'medium';

  if (!position) errors.push('Missing position statement');
  if (!implication) errors.push('Missing practical implication');
  if (!argument) errors.push('Missing argument prose');

  const rawCitations = Array.isArray(candidate.citations) ? candidate.citations : [];
  if (rawCitations.length === 0) {
    errors.push('At least one valid citation is required');
  }

  // Validate claim IDs, enforce strict single-topic isolation, and deduplicate by sourceKey
  const seenSources = new Set();
  const evidence = [];
  for (const cite of rawCitations) {
    const claimId = String(cite?.claim_id || '').trim();
    const claim = claimMap.get(claimId);
    if (!claim) {
      errors.push(`Unknown or unretrieved claim_id: "${claimId}"`);
      continue;
    }
    if (claim.topic !== targetTopic) {
      errors.push(`Topic isolation violation: claim "${claimId}" belongs to "${claim.topic}", expected "${targetTopic}"`);
      continue;
    }
    if (seenSources.has(claim.sourceKey)) {
      // Do not inflate evidence count with multiple citations to the same underlying source
      continue;
    }
    seenSources.add(claim.sourceKey);
    const role = ['support', 'counter', 'boundary'].includes(cite.role) ? cite.role : 'support';
    evidence.push({
      id: claim.id,
      role,
      title: claim.title,
      url: claim.url,
      domain: claim.domain,
      captured_at: claim.capturedAt,
      why_it_matters: String(cite.why_it_matters || '').trim() || `Contributes ${role} evidence on ${targetTopic}.`
    });
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }
  if (evidence.length === 0) {
    return { ok: false, errors: ['No valid deduplicated evidence remained after verification'] };
  }

  const counterarguments = Array.isArray(candidate.counterarguments)
    ? candidate.counterarguments.map(s => String(s || '').trim()).filter(Boolean)
    : [];

  const conditions = Array.isArray(candidate.conditions_that_change_answer)
    ? candidate.conditions_that_change_answer
        .map(c => {
          if (typeof c === 'string') return c.trim();
          if (c && typeof c === 'object') {
            return {
              label: String(c.label || '').trim(),
              detail: String(c.detail || '').trim()
            };
          }
          return null;
        })
        .filter(Boolean)
    : [];

  const openQuestions = Array.isArray(candidate.open_questions)
    ? candidate.open_questions.map(s => String(s || '').trim()).filter(Boolean)
    : [];

  const nextCore = {
    status,
    confidence,
    position,
    implication,
    counterarguments
  };

  const substantiveChange = isSubstantiveLivingChange(previousRecord, nextCore);
  const prevRevisions = Array.isArray(previousRecord?.revisions) ? previousRecord.revisions : [];

  let revisions;
  let updatedAt;
  let hasRecentChange;

  if (substantiveChange) {
    const nextVersion = prevRevisions.length + 1;
    const changeType = prevRevisions.length === 0
      ? 'initial'
      : (['strengthened', 'narrowed', 'revised'].includes(candidate.change_type) ? candidate.change_type : 'revised');
    const summary = String(candidate.change_summary || '').trim()
      || (nextVersion === 1
        ? `Initial synthesis from ${evidence.length} ${questionConfig.topicLabel || targetTopic} sources.`
        : `Updated position based on refreshed ${questionConfig.topicLabel || targetTopic} evidence.`);
    revisions = [
      {
        version: nextVersion,
        date: runDate,
        change_type: changeType,
        summary
      },
      ...prevRevisions
    ];
    updatedAt = runDate;
    hasRecentChange = true;
  } else {
    // Non-substantive refresh: preserve existing position text, updated_at, and revision history;
    // update evidence_refreshed_at and evidence list cleanly.
    revisions = prevRevisions;
    updatedAt = previousRecord.updated_at || runDate;
    hasRecentChange = false;
  }

  const record = {
    id: questionConfig.id,
    topic: targetTopic,
    topic_label: questionConfig.topicLabel || targetTopic.toUpperCase(),
    slug: questionConfig.slug,
    question: questionConfig.question,
    status: substantiveChange ? status : previousRecord.status,
    confidence: substantiveChange ? confidence : previousRecord.confidence,
    position: substantiveChange ? position : previousRecord.position,
    implication: substantiveChange ? implication : previousRecord.implication,
    argument: substantiveChange ? argument : previousRecord.argument,
    counterarguments: substantiveChange ? counterarguments : previousRecord.counterarguments,
    conditions_that_change_answer: substantiveChange ? conditions : previousRecord.conditions_that_change_answer,
    open_questions: substantiveChange ? openQuestions : previousRecord.open_questions,
    updated_at: updatedAt,
    evidence_refreshed_at: runDate,
    has_recent_change: hasRecentChange,
    evidence,
    revisions,
    withdrawal_reason: ''
  };

  return { ok: true, record, substantiveChange };
}

/**
 * Create a clean withdrawal record when essential evidence for an existing position is removed.
 * Strips deleted private excerpts from public history while preserving the stable URL.
 */
function buildWithdrawnRecord(previousRecord, { reason, runDate }) {
  const prevRevisions = Array.isArray(previousRecord.revisions) ? previousRecord.revisions : [];
  if (previousRecord.status === 'withdrawn') {
    return previousRecord;
  }

  return {
    ...previousRecord,
    status: 'withdrawn',
    has_recent_change: false,
    updated_at: runDate,
    evidence_refreshed_at: runDate,
    evidence: [],
    withdrawal_reason: reason || 'Essential supporting notes were removed or corrected in the source archive.',
    revisions: [
      {
        version: prevRevisions.length + 1,
        date: runDate,
        change_type: 'withdrawn',
        summary: reason || 'Withdrawn after essential supporting evidence was removed.'
      },
      ...prevRevisions
    ]
  };
}

/**
 * Determine whether a Spiky POV take changed substantively vs. merely restating
 * the existing claim and implication.
 */
function isSubstantiveSpikyChange(prev, next) {
  if (!prev) return true;
  if (prev.status !== next.status) return true;

  const claimSim = jaccardSimilarity(prev.claim, next.claim);
  const impSim = jaccardSimilarity(prev.implication, next.implication);
  if (claimSim >= 0.72 && impSim >= 0.65) {
    const prevBreakCount = (prev.where_it_breaks || []).length;
    const nextBreakCount = (next.where_it_breaks || []).length;
    if (Math.abs(nextBreakCount - prevBreakCount) === 0) {
      return false;
    }
  }
  return true;
}

function validateSpikyEvidence({ candidate, retrievedClaims, minDistinctTopics }) {
  const errors = [];
  const claimMap = new Map(retrievedClaims.map(c => [c.id, c]));
  const rawCitations = Array.isArray(candidate.citations) ? candidate.citations : [];
  if (rawCitations.length < minDistinctTopics) {
    errors.push(`Spiky take must cite at least ${minDistinctTopics} claims across distinct topics`);
  }

  const seenSources = new Set();
  const citedTopics = new Set();
  const evidence = [];

  for (const cite of rawCitations) {
    const claimId = String(cite?.claim_id || '').trim();
    const found = claimMap.get(claimId);
    if (!found) {
      errors.push(`Unknown or unretrieved claim_id: "${claimId}"`);
      continue;
    }
    if (seenSources.has(found.sourceKey)) continue;
    seenSources.add(found.sourceKey);
    citedTopics.add(found.topic);
    evidence.push({
      id: found.id,
      topic: found.topic,
      role: 'contribution',
      title: found.title,
      url: found.url,
      domain: found.domain,
      captured_at: found.capturedAt,
      why_it_matters: String(cite.why_it_matters || '').trim() || `Contributes ${found.topic} evidence to the cross-topic argument.`
    });
  }

  if (citedTopics.size < minDistinctTopics) {
    errors.push(`Cross-topic requirement failed: cited only ${citedTopics.size} topic(s), need >= ${minDistinctTopics}`);
  }

  const topics = Array.from(citedTopics).sort();
  const topicContributions = Array.isArray(candidate.topic_contributions)
    ? candidate.topic_contributions
        .map(tc => ({
          topic: String(tc?.topic || '').trim().toLowerCase(),
          contribution: String(tc?.contribution || '').trim()
        }))
        .filter(tc => tc.topic && tc.contribution && citedTopics.has(tc.topic))
    : [];

  return { errors, topics, citedTopics, topicContributions, evidence };
}

/**
 * Verify a Spiky POV candidate against cross-topic necessity (>= minDistinctTopics)
 * and near-duplicate suppression against existing published takes.
 */
function verifySpikyCandidate({
  candidate,
  retrievedClaims,
  existingTakes = [],
  minDistinctTopics = 2,
  runDate
}) {
  const errors = [];
  if (!candidate || typeof candidate !== 'object') {
    return { ok: false, errors: ['Spiky candidate must be a JSON object'] };
  }

  const claim = String(candidate.claim || '').trim();
  const implication = String(candidate.implication || '').trim();
  const argument = String(candidate.argument || '').trim();
  const slug = slugify(candidate.slug || claim);

  if (!slug) errors.push('Missing valid slug');
  if (!claim) errors.push('Missing claim');
  if (!implication) errors.push('Missing testable implication');
  if (!argument) errors.push('Missing argument prose');

  // Near-duplicate check against existing active takes
  for (const existing of existingTakes) {
    if (existing.status === 'withdrawn') continue;
    if (existing.id === slug || jaccardSimilarity(existing.claim, claim) >= 0.65) {
      errors.push(`Near-duplicate of existing take "${existing.id}"`);
      break;
    }
  }

  const checked = validateSpikyEvidence({ candidate, retrievedClaims, minDistinctTopics });
  errors.push(...checked.errors);

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  const whereItBreaks = Array.isArray(candidate.where_it_breaks)
    ? candidate.where_it_breaks.map(s => String(s || '').trim()).filter(Boolean)
    : [];

  const record = {
    id: slug,
    slug,
    title: claim,
    status: 'active',
    topics: checked.topics,
    claim,
    implication,
    argument,
    topic_contributions: checked.topicContributions,
    why_they_connect: String(candidate.why_they_connect || '').trim(),
    where_it_breaks: whereItBreaks,
    updated_at: runDate,
    evidence_refreshed_at: runDate,
    evidence: checked.evidence,
    revisions: [
      {
        version: 1,
        date: runDate,
        change_type: 'initial',
        summary: `Initial cross-topic synthesis connecting ${checked.topics.join(', ')}.`
      }
    ],
    withdrawal_reason: ''
  };

  return { ok: true, record };
}

/**
 * Verify a periodic revision of an existing Spiky POV take.
 * Preserves stable id/slug, suppresses noisy revisions on restatements, and bumps
 * revisions when the claim, implication, or boundary conditions change substantively.
 */
function verifySpikyRevision({
  candidate,
  previousRecord,
  retrievedClaims,
  minDistinctTopics = 2,
  runDate
}) {
  const errors = [];
  if (!previousRecord || typeof previousRecord !== 'object') {
    return { ok: false, errors: ['Missing previousRecord for spiky revision'] };
  }
  if (!candidate || typeof candidate !== 'object') {
    return { ok: false, errors: ['Spiky revision candidate must be a JSON object'] };
  }

  const claim = String(candidate.claim || '').trim();
  const implication = String(candidate.implication || '').trim();
  const argument = String(candidate.argument || '').trim();

  if (!claim) errors.push('Missing claim');
  if (!implication) errors.push('Missing testable implication');
  if (!argument) errors.push('Missing argument prose');

  const checked = validateSpikyEvidence({ candidate, retrievedClaims, minDistinctTopics });
  errors.push(...checked.errors);

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  const whereItBreaks = Array.isArray(candidate.where_it_breaks)
    ? candidate.where_it_breaks.map(s => String(s || '').trim()).filter(Boolean)
    : [];

  const nextCore = {
    status: 'active',
    claim,
    implication,
    where_it_breaks: whereItBreaks
  };

  const substantiveChange = isSubstantiveSpikyChange(previousRecord, nextCore);
  const prevRevisions = Array.isArray(previousRecord.revisions) ? previousRecord.revisions : [];

  let revisions;
  let updatedAt;
  if (substantiveChange) {
    const nextVersion = prevRevisions.length + 1;
    const changeType = ['strengthened', 'narrowed', 'revised'].includes(candidate.change_type)
      ? candidate.change_type
      : 'revised';
    const summary = String(candidate.change_summary || '').trim()
      || `Updated cross-topic bet based on refreshed ${checked.topics.join(', ')} evidence.`;
    revisions = [
      {
        version: nextVersion,
        date: runDate,
        change_type: changeType,
        summary
      },
      ...prevRevisions
    ];
    updatedAt = runDate;
  } else {
    revisions = prevRevisions;
    updatedAt = previousRecord.updated_at || runDate;
  }

  const record = {
    ...previousRecord,
    id: previousRecord.id,
    slug: previousRecord.slug || previousRecord.id,
    title: substantiveChange ? claim : previousRecord.title,
    status: 'active',
    topics: checked.topics,
    claim: substantiveChange ? claim : previousRecord.claim,
    implication: substantiveChange ? implication : previousRecord.implication,
    argument: substantiveChange ? argument : previousRecord.argument,
    topic_contributions: substantiveChange && checked.topicContributions.length > 0
      ? checked.topicContributions
      : (checked.topicContributions.length >= checked.topics.length
          ? checked.topicContributions
          : previousRecord.topic_contributions),
    why_they_connect: substantiveChange
      ? (String(candidate.why_they_connect || '').trim() || previousRecord.why_they_connect)
      : previousRecord.why_they_connect,
    where_it_breaks: substantiveChange ? whereItBreaks : previousRecord.where_it_breaks,
    updated_at: updatedAt,
    evidence_refreshed_at: runDate,
    evidence: checked.evidence,
    revisions,
    withdrawal_reason: ''
  };

  return { ok: true, record, substantiveChange };
}

module.exports = {
  slugify,
  jaccardSimilarity,
  isSubstantiveLivingChange,
  isSubstantiveSpikyChange,
  verifyLivingCandidate,
  buildWithdrawnRecord,
  verifySpikyCandidate,
  verifySpikyRevision
};
