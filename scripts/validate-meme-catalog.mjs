#!/usr/bin/env node
/**
 * Audit the catalog against the meme-only policy.
 *
 * By default this is a report: it prints how many entries in each folder pass
 * the gate and lists the first failures. Add `--strict` to fail CI when the
 * selected scope contains a normal-looking track.
 *
 * Usage:
 *   node scripts/validate-meme-catalog.mjs
 *   node scripts/validate-meme-catalog.mjs --folder misery-neck-hurt --strict
 *   node scripts/validate-meme-catalog.mjs --strict
 */

import path from 'node:path';
import { evaluateTrack } from './lib/meme-policy.mjs';
import {
  ROOT,
  TRACKS_PATH,
  CURATED_PATH,
  readCuratedFolders,
  readTracks,
  toFolderSets,
} from './lib/catalog-io.mjs';

const args = process.argv.slice(2);
const STRICT = args.includes('--strict');
const folderIndex = args.indexOf('--folder');
const FOLDER = folderIndex >= 0 ? args[folderIndex + 1] : '';

const MAX_LISTED_FAILURES = 40;

function main() {
  const tracks = readTracks();
  const curated = readCuratedFolders();
  const folderSets = toFolderSets(curated);

  if (FOLDER && !folderSets[FOLDER]) {
    console.error(`Unknown curated folder "${FOLDER}". Known: ${Object.keys(folderSets).join(', ') || 'none'}`);
    process.exit(2);
  }

  const byId = new Map(tracks.map((track) => [track.id, track]));
  const structuralProblems = [];
  const structural = (message) => structuralProblems.push(message);

  for (const [folderId, ids] of Object.entries(curated)) {
    const unique = new Set(ids);
    if (unique.size !== ids.length) {
      structural(`${folderId}: ${ids.length - unique.size} duplicate ids in the curated list`);
    }
    if (unique.size < 100) {
      structural(`${folderId}: only ${unique.size} tracks (floor is 100)`);
    }
    const missing = [...unique].filter((id) => !byId.has(id));
    if (missing.length) {
      structural(`${folderId}: ${missing.length} ids do not resolve to a catalog track`);
    }
  }

  const inScope = (track) => {
    if (!FOLDER) return true;
    return track.category === FOLDER || folderSets[FOLDER].has(track.id);
  };

  const scoped = tracks.filter(inScope);
  const failures = [];
  const byCategory = new Map();

  for (const track of scoped) {
    const verdict = evaluateTrack(track);
    const stats = byCategory.get(track.category) ?? { total: 0, passed: 0, failed: 0 };
    stats.total += 1;
    if (verdict.ok) {
      stats.passed += 1;
    } else {
      stats.failed += 1;
      failures.push({ track, verdict });
    }
    byCategory.set(track.category, stats);
  }

  console.log(`Catalog:        ${tracks.length} entries (${path.relative(ROOT, TRACKS_PATH)})`);
  console.log(`Scope:          ${FOLDER ? `curated folder "${FOLDER}"` : 'all tracks'}`);
  console.log(`Curated file:   ${Object.keys(curated).length} folders (${path.relative(ROOT, CURATED_PATH)})`);
  console.log(`Scoped tracks:  ${scoped.length}`);
  if (FOLDER) console.log(`Folder members: ${curated[FOLDER].length}`);
  console.log('');

  console.log('Meme gate by folder:');
  for (const [category, stats] of [...byCategory.entries()].sort((a, b) => a[0].localeCompare(b[0], 'en'))) {
    const mark = stats.failed ? 'FAIL' : 'ok  ';
    console.log(`  ${mark} ${category}: ${stats.passed}/${stats.total} pass`);
  }

  if (failures.length) {
    console.log('');
    console.log(`Off-vibe entries: ${failures.length}`);
    for (const { track, verdict } of failures.slice(0, MAX_LISTED_FAILURES)) {
      const detail = verdict.detail ? ` (${verdict.detail})` : '';
      console.log(`  - [${track.category}] ${track.title} [${verdict.reason}${detail}]`);
    }
    if (failures.length > MAX_LISTED_FAILURES) {
      console.log(`  ... and ${failures.length - MAX_LISTED_FAILURES} more`);
    }
  }

  if (structuralProblems.length) {
    console.log('');
    console.log(`Structural problems: ${structuralProblems.length}`);
    for (const problem of structuralProblems) console.log(`  - ${problem}`);
  }

  const failed = failures.length > 0 || structuralProblems.length > 0;
  console.log('');
  if (!failed) {
    console.log('PASS: every track in scope is meme content.');
  } else if (STRICT) {
    console.log('FAIL: the meme-only gate rejected entries in scope.');
  } else {
    console.log('Report only. Add --strict to make this a failing check.');
  }

  process.exit(STRICT && failed ? 1 : structuralProblems.length ? 1 : 0);
}

main();
