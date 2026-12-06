'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const MANAGED_PATHS = ['_pov_topics', '_pov_living', '_pov_spiky', '_data/pov_meta.yml'];

function listExistingFiles(dir, baseDir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...listExistingFiles(full, baseDir));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      results.push(path.relative(baseDir, full).split(path.sep).join('/'));
    }
  }
  return results;
}

function writeExportFiles(siteDir, fileMap) {
  let written = 0;
  let removed = 0;

  // Prune stale Markdown files in managed collection dirs not present in the new snapshot
  for (const dirRel of ['_pov_topics', '_pov_living', '_pov_spiky']) {
    const existingFiles = listExistingFiles(path.join(siteDir, dirRel), siteDir);
    for (const relPath of existingFiles) {
      if (!fileMap.has(relPath)) {
        fs.unlinkSync(path.join(siteDir, relPath));
        removed++;
      }
    }
  }

  for (const [relPath, content] of fileMap.entries()) {
    const absPath = path.join(siteDir, relPath);
    fs.mkdirSync(path.dirname(absPath), { recursive: true });
    const existing = fs.existsSync(absPath) ? fs.readFileSync(absPath, 'utf8') : null;
    if (existing !== content) {
      fs.writeFileSync(absPath, content, 'utf8');
      written++;
    }
  }
  return { written, removed, total: fileMap.size };
}

function verifyJekyllBuild(siteDir) {
  execFileSync('bundle', ['exec', 'jekyll', 'build'], {
    cwd: siteDir,
    stdio: 'pipe'
  });
}

function gitRun(siteDir, args) {
  return execFileSync('git', args, {
    cwd: siteDir,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe']
  }).trim();
}

/**
 * Write verified export files to `siteDir`, optionally verify `bundle exec jekyll build`,
 * and when `autoPublish` is true, commit and push directly to `origin main` if changes exist.
 */
function publishSnapshot({
  siteDir,
  fileMap,
  sourceRevision,
  runDate,
  verifyBuild = true,
  autoPublish = false,
  branch = 'main'
}) {
  const { written, total } = writeExportFiles(siteDir, fileMap);

  if (verifyBuild) {
    verifyJekyllBuild(siteDir);
  }

  if (!autoPublish) {
    return { written, total, published: false, committed: false };
  }

  const status = gitRun(siteDir, ['status', '--porcelain', '--', ...MANAGED_PATHS]);
  if (!status) {
    return { written, total, published: false, committed: false, reason: 'no_changes' };
  }

  gitRun(siteDir, ['add', '--', ...MANAGED_PATHS]);
  const shortRev = String(sourceRevision || 'local').slice(0, 8);
  gitRun(siteDir, ['commit', '-m', `Update POV snapshot (${runDate}, src ${shortRev})`]);
  gitRun(siteDir, ['push', 'origin', branch]);

  return { written, total, published: true, committed: true };
}

module.exports = {
  MANAGED_PATHS,
  writeExportFiles,
  verifyJekyllBuild,
  publishSnapshot
};
