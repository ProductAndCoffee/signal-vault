'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

/**
 * Canonicalize a URL for deduplication (strip tracking params, trailing slashes, hash, www.).
 */
function canonicalizeUrl(rawUrl) {
  const trimmed = String(rawUrl || '').trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
    const cleanPath = parsed.pathname.replace(/\/+$/, '') || '/';
    const keepParams = [];
    for (const [k, v] of parsed.searchParams.entries()) {
      if (!/^utm_|^(ref|fbclid|gclid|mc_cid|mc_eid)$/i.test(k)) {
        keepParams.push([k, v]);
      }
    }
    keepParams.sort((a, b) => a[0].localeCompare(b[0]));
    const qs = keepParams.length ? `?${new URLSearchParams(keepParams).toString()}` : '';
    return `${parsed.protocol}//${host}${cleanPath}${qs}`;
  } catch {
    return trimmed.toLowerCase();
  }
}

function extractDomain(rawUrl) {
  try {
    return new URL(rawUrl).hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return '';
  }
}

function sha256Short(input, len = 12) {
  return crypto.createHash('sha256').update(String(input || '')).digest('hex').slice(0, len);
}

/**
 * Minimal, dependency-free YAML frontmatter parser tailored to Gistify summary notes.
 */
function parseFrontmatter(markdown) {
  const match = String(markdown || '').match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return { frontmatter: {}, body: String(markdown || '') };
  }

  const rawYaml = match[1];
  const body = match[2];
  const frontmatter = {};
  let currentArrayKey = null;

  for (const line of rawYaml.split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith('#')) continue;

    const listMatch = line.match(/^\s*-\s+(.*)$/);
    if (listMatch && currentArrayKey) {
      frontmatter[currentArrayKey].push(stripQuotes(listMatch[1].trim()));
      continue;
    }

    const kvMatch = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (kvMatch) {
      const key = kvMatch[1].trim();
      const val = kvMatch[2].trim();
      if (val === '') {
        frontmatter[key] = [];
        currentArrayKey = key;
      } else if (val.startsWith('[') && val.endsWith(']')) {
        frontmatter[key] = val
          .slice(1, -1)
          .split(',')
          .map(s => stripQuotes(s.trim()))
          .filter(Boolean);
        currentArrayKey = null;
      } else {
        frontmatter[key] = stripQuotes(val);
        currentArrayKey = null;
      }
    }
  }

  return { frontmatter, body };
}

function stripQuotes(str) {
  if ((str.startsWith('"') && str.endsWith('"')) || (str.startsWith("'") && str.endsWith("'"))) {
    return str.slice(1, -1).replace(/\\"/g, '"');
  }
  return str;
}

/**
 * Parse structured Gistify Markdown sections: Summary, Key Insights, Notable Opinions, Highlights.
 */
function parseSections(body) {
  const sections = {
    gist: '',
    summary: '',
    key_insights: [],
    notable_opinions: [],
    highlights: []
  };

  const gistMatch = body.match(/^>\s*(?:One-line gist:\s*)?(.+)$/im);
  if (gistMatch) {
    sections.gist = gistMatch[1].trim();
  }

  const lines = body.split(/\r?\n/);
  let current = null;
  const summaryLines = [];

  for (const line of lines) {
    const heading = line.match(/^##\s+(.+?)\s*$/);
    if (heading) {
      const name = heading[1].toLowerCase().trim();
      if (name === 'summary') current = 'summary';
      else if (name === 'key insights') current = 'key_insights';
      else if (name === 'notable opinions') current = 'notable_opinions';
      else if (name === 'highlights') current = 'highlights';
      else current = null;
      continue;
    }

    if (!current) continue;

    if (current === 'summary') {
      if (line.trim()) summaryLines.push(line.trim());
    } else {
      const bullet = line.match(/^\s*[-*]\s+(.+)$/);
      if (bullet) {
        sections[current].push(bullet[1].trim());
      }
    }
  }

  sections.summary = summaryLines.join(' ').trim();
  return sections;
}

/**
 * Walk summaries/<topic>/*.md files recursively.
 */
function listMarkdownFiles(rootDir) {
  const results = [];
  if (!fs.existsSync(rootDir)) return results;

  function walk(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    entries.sort((a, b) => a.name.localeCompare(b.name));
    for (const entry of entries) {
      if (entry.name.startsWith('.')) continue;
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.isFile() && entry.name.endsWith('.md')) {
        results.push(fullPath);
      }
    }
  }

  walk(rootDir);
  return results;
}

/**
 * Ingest all Gistify Markdown notes under `summariesDir`.
 * Returns deduplicated notes and individual claims with stable IDs and content hashes.
 */
function ingestNotes(summariesDir, { allowedTopics = null } = {}) {
  const files = listMarkdownFiles(summariesDir);
  const allowedSet = Array.isArray(allowedTopics) && allowedTopics.length > 0
    ? new Set(allowedTopics.map(t => String(t).trim().toLowerCase()))
    : null;
  const rawNotes = [];

  for (const fullPath of files) {
    const relPath = path.relative(summariesDir, fullPath).split(path.sep).join('/');
    const rawText = fs.readFileSync(fullPath, 'utf8');
    const contentHash = sha256Short(rawText, 16);
    const { frontmatter, body } = parseFrontmatter(rawText);
    const sections = parseSections(body);

    const pathTopic = relPath.includes('/') ? relPath.split('/')[0] : 'other';
    const topic = String(frontmatter.topic || pathTopic).trim().toLowerCase();
    if (allowedSet && !allowedSet.has(topic)) {
      continue;
    }
    const url = String(frontmatter.url || '').trim();
    const canonicalUrl = canonicalizeUrl(url);
    const title = String(frontmatter.title || path.basename(fullPath, '.md')).trim();
    const capturedAt = String(frontmatter.date || '').trim() || '1970-01-01';
    const tags = Array.isArray(frontmatter.tags)
      ? frontmatter.tags.map(t => String(t).trim().toLowerCase()).filter(Boolean)
      : [];

    rawNotes.push({
      notePath: relPath,
      contentHash,
      title,
      url,
      canonicalUrl,
      domain: extractDomain(url),
      capturedAt,
      topic,
      tags,
      sections
    });
  }

  // Deduplicate by canonical URL (or title+topic fallback if URL missing).
  // When duplicates exist, keep the newest capturedAt (tie-break by richer content)
  // and record duplicate paths so duplicate saves never inflate evidence.
  const bySourceKey = new Map();
  for (const note of rawNotes) {
    const sourceKey = note.canonicalUrl || `no-url:${note.topic}:${note.title.toLowerCase()}`;
    const existing = bySourceKey.get(sourceKey);
    if (!existing) {
      bySourceKey.set(sourceKey, { ...note, sourceKey, duplicatePaths: [] });
    } else {
      const isNewer = note.capturedAt > existing.capturedAt;
      const isSameDateRicher = note.capturedAt === existing.capturedAt &&
        note.sections.summary.length > existing.sections.summary.length;
      if (isNewer || isSameDateRicher) {
        bySourceKey.set(sourceKey, {
          ...note,
          sourceKey,
          duplicatePaths: [...existing.duplicatePaths, existing.notePath]
        });
      } else {
        existing.duplicatePaths.push(note.notePath);
      }
    }
  }

  const notes = Array.from(bySourceKey.values()).sort((a, b) =>
    a.capturedAt.localeCompare(b.capturedAt) || a.notePath.localeCompare(b.notePath)
  );

  // Extract individual claims with deterministic claim IDs
  const claims = [];
  for (const note of notes) {
    const candidates = [];
    if (note.sections.summary) {
      candidates.push({ kind: 'summary', text: note.sections.summary });
    }
    for (const text of note.sections.key_insights) {
      candidates.push({ kind: 'key_insight', text });
    }
    for (const text of note.sections.notable_opinions) {
      candidates.push({ kind: 'notable_opinion', text });
    }
    for (const text of note.sections.highlights) {
      candidates.push({ kind: 'highlight', text });
    }

    for (const c of candidates) {
      const claimId = `clm-${sha256Short(`${note.sourceKey}|${c.kind}|${c.text}`, 10)}`;
      claims.push({
        id: claimId,
        sourceKey: note.sourceKey,
        notePath: note.notePath, // Internal only; stripped by public exporter
        contentHash: note.contentHash,
        topic: note.topic,
        tags: note.tags,
        title: note.title,
        url: note.url,
        domain: note.domain,
        capturedAt: note.capturedAt,
        kind: c.kind,
        text: c.text
      });
    }
  }

  return {
    totalFilesScanned: rawNotes.length,
    duplicateCount: rawNotes.length - notes.length,
    notes,
    claims
  };
}

module.exports = {
  canonicalizeUrl,
  extractDomain,
  parseFrontmatter,
  parseSections,
  ingestNotes
};
