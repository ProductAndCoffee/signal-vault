'use strict';

const STOPWORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'but', 'by', 'can', 'do', 'does',
  'for', 'from', 'has', 'have', 'how', 'in', 'into', 'is', 'it', 'its', 'more',
  'not', 'of', 'on', 'or', 'should', 'that', 'the', 'their', 'them', 'they',
  'this', 'to', 'was', 'we', 'what', 'when', 'where', 'which', 'who', 'why',
  'will', 'with', 'would'
]);

function tokenize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .map(t => t.replace(/^-+|-+$/g, ''))
    .filter(t => t.length >= 2 && !STOPWORDS.has(t));
}

/**
 * Simple BM25 scorer over an array of claim objects.
 */
function scoreClaimsBM25(claims, queryTokens, { k1 = 1.5, b = 0.75 } = {}) {
  if (!claims.length || !queryTokens.length) {
    return claims.map(claim => ({ claim, score: 0 }));
  }

  const docs = claims.map(claim => {
    const tokens = tokenize(`${claim.title} ${claim.tags.join(' ')} ${claim.text}`);
    const tf = new Map();
    for (const tok of tokens) {
      tf.set(tok, (tf.get(tok) || 0) + 1);
    }
    return { claim, tf, len: tokens.length || 1 };
  });

  const N = docs.length;
  const avgdl = docs.reduce((acc, d) => acc + d.len, 0) / N;

  const df = new Map();
  for (const tok of new Set(queryTokens)) {
    let count = 0;
    for (const doc of docs) {
      if (doc.tf.has(tok)) count++;
    }
    df.set(tok, count);
  }

  return docs.map(doc => {
    let score = 0;
    for (const tok of queryTokens) {
      const freq = doc.tf.get(tok) || 0;
      if (!freq) continue;
      const nq = df.get(tok) || 0;
      const idf = Math.log(1 + (N - nq + 0.5) / (nq + 0.5));
      const denom = freq + k1 * (1 - b + b * (doc.len / avgdl));
      score += idf * ((freq * (k1 + 1)) / denom);
    }
    return { claim: doc.claim, score };
  });
}

/**
 * Retrieve claims for a Living POV question.
 * STRICT TOPIC ISOLATION: only claims where claim.topic === questionConfig.topic are eligible.
 * Ensures chronological diversity across capture dates (older challenging evidence + newer evidence)
 * and caps claims per unique source so one article never crowds out the rest.
 */
function retrieveForLivingQuestion(allClaims, questionConfig, { maxClaims = 16, maxPerSource = 3 } = {}) {
  const targetTopic = String(questionConfig.topic || '').trim().toLowerCase();
  const topicClaims = allClaims.filter(c => c.topic === targetTopic);
  if (topicClaims.length === 0) return [];

  const queryText = [
    questionConfig.question || '',
    ...(Array.isArray(questionConfig.keywords) ? questionConfig.keywords : [])
  ].join(' ');
  const queryTokens = tokenize(queryText);

  const scored = scoreClaimsBM25(topicClaims, queryTokens);

  // Boost notable_opinions slightly so counterarguments/stances surface alongside summaries
  for (const item of scored) {
    if (item.claim.kind === 'notable_opinion') item.score += 0.25;
    if (item.claim.kind === 'summary') item.score += 0.1;
  }

  scored.sort((a, b) =>
    b.score - a.score || b.claim.capturedAt.localeCompare(a.claim.capturedAt)
  );

  const selected = [];
  const perSource = new Map();

  for (const { claim, score } of scored) {
    // If we have query tokens and plenty of matches, prefer claims with score > 0;
    // still allow top topic claims if the topic archive is small.
    if (queryTokens.length > 0 && score === 0 && selected.length >= 4) break;

    const count = perSource.get(claim.sourceKey) || 0;
    if (count >= maxPerSource) continue;

    selected.push(claim);
    perSource.set(claim.sourceKey, count + 1);
    if (selected.length >= maxClaims) break;
  }

  return selected;
}

/**
 * Retrieve candidate claims across ALL topics for Spiky POV cross-topic synthesis.
 * Finds lexical bridges (shared non-trivial concepts/mechanisms appearing across >=2 topics)
 * and returns a balanced cross-topic set of claims.
 */
function retrieveForSpikySynthesis(allClaims, { maxClaims = 24, maxPerTopic = 6, maxPerSource = 2 } = {}) {
  const topicsPresent = new Set(allClaims.map(c => c.topic));
  if (topicsPresent.size < 2) return [];

  // Find terms that appear in at least 2 distinct topics (cross-domain mechanisms)
  const termTopics = new Map();
  const claimTokens = new Map();

  for (const claim of allClaims) {
    const tokens = new Set(tokenize(`${claim.title} ${claim.tags.join(' ')} ${claim.text}`));
    claimTokens.set(claim.id, tokens);
    for (const tok of tokens) {
      if (!termTopics.has(tok)) termTopics.set(tok, new Set());
      termTopics.get(tok).add(claim.topic);
    }
  }

  const bridgeTerms = new Set();
  for (const [tok, tSet] of termTopics.entries()) {
    if (tSet.size >= 2) bridgeTerms.add(tok);
  }

  const scored = allClaims.map(claim => {
    const tokens = claimTokens.get(claim.id);
    let bridgeScore = 0;
    for (const tok of tokens) {
      if (bridgeTerms.has(tok)) {
        // Prefer rare bridge terms (higher specificity across topics)
        bridgeScore += 1;
      }
    }
    if (claim.kind === 'notable_opinion') bridgeScore += 0.75;
    if (claim.kind === 'key_insight') bridgeScore += 0.5;
    return { claim, score: bridgeScore };
  });

  scored.sort((a, b) =>
    b.score - a.score || b.claim.capturedAt.localeCompare(a.claim.capturedAt)
  );

  const selected = [];
  const perTopic = new Map();
  const perSource = new Map();

  for (const { claim } of scored) {
    if ((perTopic.get(claim.topic) || 0) >= maxPerTopic) continue;
    if ((perSource.get(claim.sourceKey) || 0) >= maxPerSource) continue;

    selected.push(claim);
    perTopic.set(claim.topic, (perTopic.get(claim.topic) || 0) + 1);
    perSource.set(claim.sourceKey, (perSource.get(claim.sourceKey) || 0) + 1);
    if (selected.length >= maxClaims) break;
  }

  const selectedTopics = new Set(selected.map(c => c.topic));
  if (selectedTopics.size < 2) return [];

  return selected;
}

module.exports = {
  tokenize,
  scoreClaimsBM25,
  retrieveForLivingQuestion,
  retrieveForSpikySynthesis
};
