'use strict';

function yamlQuote(value) {
  const str = String(value ?? '').replace(/\r?\n/g, ' ').trim();
  const escaped = str.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
  return `"${escaped}"`;
}

function renderTopicMarkdown(topic) {
  const lines = [
    '---',
    'layout: pov_topic',
    `title: ${yamlQuote(topic.title)}`,
    `slug: ${yamlQuote(topic.slug)}`,
    `order: ${Number(topic.order) || 99}`,
    'pov: true',
    `description: ${yamlQuote(topic.description || '')}`,
    '---',
    ''
  ];
  return lines.join('\n');
}

function renderEvidenceYaml(evidenceList, { includeTopic = false } = {}) {
  if (!Array.isArray(evidenceList) || evidenceList.length === 0) {
    return ['evidence: []'];
  }
  const lines = ['evidence:'];
  for (const item of evidenceList) {
    lines.push(`  - id: ${yamlQuote(item.id)}`);
    if (includeTopic && item.topic) {
      lines.push(`    topic: ${yamlQuote(item.topic)}`);
    }
    if (item.role) {
      lines.push(`    role: ${yamlQuote(item.role)}`);
    }
    lines.push(`    title: ${yamlQuote(item.title)}`);
    lines.push(`    url: ${yamlQuote(item.url)}`);
    lines.push(`    domain: ${yamlQuote(item.domain)}`);
    lines.push(`    captured_at: ${yamlQuote(item.captured_at)}`);
    lines.push(`    why_it_matters: ${yamlQuote(item.why_it_matters)}`);
  }
  return lines;
}

function renderRevisionsYaml(revisions) {
  if (!Array.isArray(revisions) || revisions.length === 0) {
    return ['revisions: []'];
  }
  const lines = ['revisions:'];
  for (const rev of revisions) {
    lines.push(`  - version: ${Number(rev.version) || 1}`);
    lines.push(`    date: ${yamlQuote(rev.date)}`);
    lines.push(`    change_type: ${yamlQuote(rev.change_type)}`);
    lines.push(`    summary: ${yamlQuote(rev.summary)}`);
  }
  return lines;
}

/**
 * Render a public-safe Living Position Markdown file for Jekyll (_pov_living/<topic>/<slug>.md).
 * Strictly excludes private repository paths and raw private note excerpts.
 */
function renderLivingMarkdown(record) {
  const lines = [
    '---',
    'layout: pov_living',
    'pov: true',
    `title: ${yamlQuote(record.position)}`,
    `id: ${yamlQuote(record.id)}`,
    `topic: ${yamlQuote(record.topic)}`,
    `topic_label: ${yamlQuote(record.topic_label || record.topic)}`,
    `question: ${yamlQuote(record.question)}`,
    `status: ${yamlQuote(record.status || 'active')}`,
    `confidence: ${yamlQuote(record.confidence || 'medium')}`,
    `position: ${yamlQuote(record.position)}`,
    `implication: ${yamlQuote(record.implication)}`,
    `updated_at: ${yamlQuote(record.updated_at)}`,
    `evidence_refreshed_at: ${yamlQuote(record.evidence_refreshed_at || record.updated_at)}`,
    `has_recent_change: ${record.has_recent_change ? 'true' : 'false'}`
  ];

  if (record.withdrawal_reason) {
    lines.push(`withdrawal_reason: ${yamlQuote(record.withdrawal_reason)}`);
  }

  if (Array.isArray(record.counterarguments) && record.counterarguments.length > 0) {
    lines.push('counterarguments:');
    for (const item of record.counterarguments) {
      lines.push(`  - ${yamlQuote(item)}`);
    }
  } else {
    lines.push('counterarguments: []');
  }

  if (Array.isArray(record.conditions_that_change_answer) && record.conditions_that_change_answer.length > 0) {
    lines.push('conditions_that_change_answer:');
    for (const cond of record.conditions_that_change_answer) {
      if (typeof cond === 'string') {
        lines.push(`  - ${yamlQuote(cond)}`);
      } else {
        lines.push(`  - label: ${yamlQuote(cond.label)}`);
        lines.push(`    detail: ${yamlQuote(cond.detail)}`);
      }
    }
  } else {
    lines.push('conditions_that_change_answer: []');
  }

  if (Array.isArray(record.open_questions) && record.open_questions.length > 0) {
    lines.push('open_questions:');
    for (const q of record.open_questions) {
      lines.push(`  - ${yamlQuote(q)}`);
    }
  } else {
    lines.push('open_questions: []');
  }

  lines.push(...renderEvidenceYaml(record.evidence, { includeTopic: false }));
  lines.push(...renderRevisionsYaml(record.revisions));
  lines.push('---', '', String(record.argument || '').trim(), '');

  return lines.join('\n');
}

/**
 * Render a public-safe Spiky POV Markdown file for Jekyll (_pov_spiky/<slug>.md).
 */
function renderSpikyMarkdown(record) {
  const lines = [
    '---',
    'layout: pov_spiky',
    'pov: true',
    `title: ${yamlQuote(record.claim)}`,
    `id: ${yamlQuote(record.id)}`,
    `status: ${yamlQuote(record.status || 'active')}`
  ];

  lines.push('topics:');
  for (const t of record.topics || []) {
    lines.push(`  - ${yamlQuote(t)}`);
  }

  lines.push(`claim: ${yamlQuote(record.claim)}`);
  lines.push(`implication: ${yamlQuote(record.implication)}`);
  lines.push(`updated_at: ${yamlQuote(record.updated_at)}`);
  lines.push(`evidence_refreshed_at: ${yamlQuote(record.evidence_refreshed_at || record.updated_at)}`);

  if (record.withdrawal_reason) {
    lines.push(`withdrawal_reason: ${yamlQuote(record.withdrawal_reason)}`);
  }

  if (Array.isArray(record.topic_contributions) && record.topic_contributions.length > 0) {
    lines.push('topic_contributions:');
    for (const tc of record.topic_contributions) {
      lines.push(`  - topic: ${yamlQuote(tc.topic)}`);
      lines.push(`    contribution: ${yamlQuote(tc.contribution)}`);
    }
  } else {
    lines.push('topic_contributions: []');
  }

  lines.push(`why_they_connect: ${yamlQuote(record.why_they_connect || '')}`);

  if (Array.isArray(record.where_it_breaks) && record.where_it_breaks.length > 0) {
    lines.push('where_it_breaks:');
    for (const b of record.where_it_breaks) {
      lines.push(`  - ${yamlQuote(b)}`);
    }
  } else {
    lines.push('where_it_breaks: []');
  }

  lines.push(...renderEvidenceYaml(record.evidence, { includeTopic: true }));
  lines.push(...renderRevisionsYaml(record.revisions));
  lines.push('---', '', String(record.argument || '').trim(), '');

  return lines.join('\n');
}

function renderMetaYaml({ lastRefreshedAt, sourceRevision }) {
  return [
    `last_refreshed_at: ${yamlQuote(lastRefreshedAt)}`,
    `source_revision_short: ${yamlQuote(String(sourceRevision || '').slice(0, 12) || 'local')}`,
    ''
  ].join('\n');
}

/**
 * Build an in-memory map of relative site paths -> file contents.
 */
function buildSiteExportMap({ topics, livingRecords, spikyRecords, lastRefreshedAt, sourceRevision }) {
  const files = new Map();

  for (const topic of topics) {
    files.set(`_pov_topics/${topic.slug}.md`, renderTopicMarkdown(topic));
  }

  for (const record of livingRecords) {
    files.set(`_pov_living/${record.topic}/${record.slug}.md`, renderLivingMarkdown(record));
  }

  for (const take of spikyRecords) {
    files.set(`_pov_spiky/${take.slug}.md`, renderSpikyMarkdown(take));
  }

  files.set('_data/pov_meta.yml', renderMetaYaml({ lastRefreshedAt, sourceRevision }));
  return files;
}

module.exports = {
  yamlQuote,
  renderTopicMarkdown,
  renderLivingMarkdown,
  renderSpikyMarkdown,
  renderMetaYaml,
  buildSiteExportMap
};
