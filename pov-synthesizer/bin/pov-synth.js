#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { runPipeline } = require('../lib/pipeline.js');

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (!token.startsWith('--')) continue;
    const key = token.slice(2);
    const next = argv[i + 1];
    if (!next || next.startsWith('--')) {
      args[key] = true;
    } else {
      args[key] = next;
      i++;
    }
  }
  return args;
}

function detectGitRev(dir) {
  try {
    return execFileSync('git', ['rev-parse', 'HEAD'], {
      cwd: dir,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore']
    }).trim();
  } catch {
    return 'local';
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || !args['notes-dir'] || !args.config) {
    console.log(`Usage: pov-synth --notes-dir <path> --config <pov.config.json> [options]

Options:
  --notes-dir <dir>      Path to Gistify summaries/ directory (required)
  --config <file>        Path to pov.config.json (required)
  --site-dir <dir>       Path to ProductAndCoffee.github.io repo (writes Jekyll files)
  --state <file>         Path to pov-state.json for incremental runs & replay idempotency
  --source-rev <sha>     Source git revision SHA (auto-detected from --notes-dir if omitted)
  --provider <name>      LLM provider override (gemini | openai | groq)
  --model <name>         LLM model override
  --api-key <key>        LLM API key (defaults to POV_API_KEY env var)
  --auto-publish         Verify Jekyll build, commit POV changes, and push to origin main
  --skip-jekyll-check    Skip "bundle exec jekyll build" pre-publish check
  --dry-run              Run synthesis & verification without writing files or state
  --force                Re-run even if source-rev matches state.lastSourceRevision
`);
    process.exit(args.help ? 0 : 1);
  }

  const notesDir = path.resolve(args['notes-dir']);
  const configPath = path.resolve(args.config);
  const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const siteDir = args['site-dir'] ? path.resolve(args['site-dir']) : null;
  const statePath = args.state ? path.resolve(args.state) : null;
  const sourceRevision = args['source-rev'] || detectGitRev(notesDir);
  const apiKey = args['api-key'] || process.env.POV_API_KEY || process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY || '';

  const result = await runPipeline({
    notesDir,
    config,
    statePath,
    siteDir,
    sourceRevision,
    providerKey: args.provider || null,
    model: args.model || null,
    apiKey,
    force: Boolean(args.force),
    dryRun: Boolean(args['dry-run']),
    verifyBuild: Boolean(siteDir && !args['skip-jekyll-check']),
    autoPublish: Boolean(args['auto-publish'])
  });

  if (result.skipped) {
    console.log(`[pov-synth] Skipped: revision ${result.sourceRevision} already processed.`);
    return;
  }

  console.log(JSON.stringify({
    sourceRevision: result.sourceRevision,
    runDate: result.runDate,
    ingested: result.ingested,
    livingUpdated: result.livingUpdated,
    spikyAdded: result.spikyAdded,
    rejectedCount: result.rejected.length,
    publishResult: result.publishResult
  }, null, 2));

  if (result.rejected.length > 0) {
    console.warn('[pov-synth] Rejected candidates:', JSON.stringify(result.rejected, null, 2));
  }
}

main().catch(err => {
  console.error(`[pov-synth] Error: ${err.message}`);
  process.exit(1);
});
