#!/usr/bin/env node
/**
 * Grow the meme catalog toward a target entry count.
 *
 * One run is a sequence of rounds:
 *
 *   1. four discovery workers search disjoint folders in parallel,
 *   2. one importer pass checks availability and appends everything that
 *      passes the meme gate (`--all`, no manual ticks),
 *   3. the curated Misery x Neck Hurt overlay is rebuilt.
 *
 * Discovery state is per worker, so a run can be stopped at any time and the
 * next run continues where it left off instead of re-searching old queries.
 *
 * Usage:
 *   node scripts/grow-catalog.mjs                       # until 11,824 entries
 *   node scripts/grow-catalog.mjs --minutes 20          # time-boxed run
 *   node scripts/grow-catalog.mjs --target 5000
 */

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TRACKS_PATH, parseTracks } from './lib/catalog-io.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

const TARGET = Number(flag('--target', '11824'));
const MINUTES = Number(flag('--minutes', '0')); // 0 = no limit
const PAGES = flag('--pages', '3');
const SLEEP = flag('--sleep', '900');
const ROUND_QUERIES = Number(flag('--round-queries', '40'));
const LOG_PATH = path.join(root, 'scripts', 'grow-catalog.log');

/**
 * Disjoint folder groups. Every worker owns its batch files and its own
 * discovery state, so the four processes never write the same file.
 */
const GROUPS = [
  { name: 'brainrot', only: 'italian-brainrot,brainrot', state: '.bulk-a.json' },
  { name: 'memes', only: 'meme-district,mashups', state: '.bulk-b.json' },
  { name: 'funk', only: 'diddy,miguel,misery,neck-hurt,misery-neck-hurt', state: '.bulk-c.json' },
  { name: 'battles', only: 'rap-battles,hava-netanyahu,patriot-warriors', state: '.bulk-d.json' },
];

function log(message) {
  const line = `[${new Date().toISOString().slice(11, 19)}] ${message}`;
  console.log(line);
  fs.appendFileSync(LOG_PATH, `${line}\n`);
}

function catalogCount() {
  try {
    return parseTracks(fs.readFileSync(TRACKS_PATH, 'utf8')).length;
  } catch {
    return 0;
  }
}

/** Run a script and keep the last chunk of output for the summary lines. */
function run(script, argv, tag) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [script, ...argv], { cwd: root });
    let output = '';
    const keep = (chunk) => {
      output = (output + chunk.toString()).slice(-12000);
    };
    child.stdout.on('data', keep);
    child.stderr.on('data', keep);
    child.on('close', (code) => {
      const lines = output
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) =>
          /^(New tracks|Catalog after|Appended|Available:|Review checklist|Wrote \d|Source folders|Queries: |  new rows this run|  queries done|\S+: \d+ rows on disk|No JSON|Nothing new|.*EACCES|.*Error)/.test(
            line,
          ),
        );
      for (const line of lines) log(`  ${tag} | ${line}`);
      resolve({ code, output });
    });
  });
}

function pendingOf(output) {
  const match = output.match(/Queries:\s*(\d+)\s+pending/);
  return match ? Number(match[1]) : null;
}

async function main() {
  const startedAt = Date.now();
  const deadline = MINUTES > 0 ? startedAt + MINUTES * 60_000 : Infinity;

  // First run only: seed worker A from the monolithic state file so the
  // queries already spent there are not repeated.
  const legacyState = path.join(root, 'scripts', 'batches', '.bulk-state.json');
  const stateA = path.join(root, 'scripts', 'batches', '.bulk-a.json');
  if (!fs.existsSync(stateA) && fs.existsSync(legacyState)) {
    fs.copyFileSync(legacyState, stateA);
  }

  log(`target=${TARGET} minutes=${MINUTES || 'none'} pages=${PAGES} roundQueries=${ROUND_QUERIES}`);

  let round = 0;
  for (;;) {
    const before = catalogCount();
    log(`catalog=${before} / ${TARGET}`);
    if (before >= TARGET) {
      log('target reached.');
      break;
    }
    if (Date.now() >= deadline) {
      log('time budget reached; stopping. Run again to continue.');
      break;
    }

    round += 1;
    log(`round ${round}: discovery`);
    const results = await Promise.all(
      GROUPS.map((group) =>
        run(
          'scripts/discover-bulk.mjs',
          [
            '--only',
            group.only,
            '--max-queries',
            String(ROUND_QUERIES),
            '--pages',
            PAGES,
            '--sleep',
            SLEEP,
            '--state',
            path.join('scripts', 'batches', group.state),
          ],
          `discover/${group.name}`,
        ),
      ),
    );

    const pending = results.map((result) => pendingOf(result.output));
    log(`round ${round}: import`);
    const imported = await run('scripts/import-batch.mjs', ['--all', '--write'], 'import');

    log(`round ${round}: rebuild crate`);
    await run('scripts/build-misery-neck-hurt-folder.mjs', [], 'crate');

    const after = catalogCount();
    log(`round ${round}: catalog ${before} -> ${after} (+${after - before})`);

    const allDone = pending.length > 0 && pending.every((value) => value === 0);
    if (allDone && after < TARGET) {
      log('every query in the matrix has been used; discovery is exhausted.');
      log(`still ${TARGET - after} entries short of the target.`);
      break;
    }
    if (after === before && imported.code === 0) {
      log('no new tracks this round; continuing with the next queries.');
    }
  }

  const finalCount = catalogCount();
  const minutes = ((Date.now() - startedAt) / 60_000).toFixed(1);
  log(`done in ${minutes} min. catalog=${finalCount} target=${TARGET}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
