#!/usr/bin/env node
/**
 * Remove catalog entries that fail the current meme gate.
 *
 * The gate gets stricter over time, so a bulk import can leave behind rows that
 * would be rejected today. This script re-evaluates the catalog with
 * `scripts/lib/meme-policy.mjs` and deletes the failures.
 *
 * It is deliberately conservative:
 *   - default is a dry run (report only),
 *   - `--after N` limits the edit to entries at index N and later, so legacy
 *     rows can be audited separately from a fresh import,
 *   - rows that pass are never touched.
 *
 * Usage:
 *   node scripts/prune-offtopic.mjs                    # report everything
 *   node scripts/prune-offtopic.mjs --after 2038       # report fresh imports
 *   node scripts/prune-offtopic.mjs --after 2038 --write
 */

import fs from 'node:fs';
import { TRACKS_PATH, TRACK_ENTRY_RE, parseTags } from './lib/catalog-io.mjs';
import { evaluateTrack } from './lib/meme-policy.mjs';

const args = process.argv.slice(2);
const hasFlag = (name) => args.includes(name);
const flagValue = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

const WRITE = hasFlag('--write');
const AFTER = Number(flagValue('--after', '0'));
const ONLY = flagValue('--category', '');

const source = fs.readFileSync(TRACKS_PATH, 'utf8');
const removalRe = new RegExp(`${TRACK_ENTRY_RE.source},?`, 'g');

const removed = [];
let index = -1;
const pruned = source.replace(
  removalRe,
  (full, id, title, artist, youtubeId, tags, category) => {
    index += 1;
    if (index < AFTER) return full;
    if (ONLY && category !== ONLY) return full;
    const verdict = evaluateTrack({ title, artist, tags: parseTags(tags), category });
    if (verdict.ok) return full;
    removed.push({ index, id, title, category, verdict });
    return '';
  },
);

const byCategory = new Map();
for (const row of removed) {
  if (!byCategory.has(row.category)) byCategory.set(row.category, []);
  byCategory.get(row.category).push(row);
}

console.log(`Scanned ${index + 1} entries${AFTER ? `, checked ${index + 1 - AFTER} at/after #${AFTER}` : ''}.`);
console.log(`Off-topic entries: ${removed.length}`);
for (const [category, rows] of byCategory) {
  console.log(`\n## ${category} (${rows.length})`);
  for (const row of rows.slice(0, 20)) {
    const detail = row.verdict.detail ? `: ${row.verdict.detail}` : '';
    console.log(`  [${row.verdict.reason}${detail}] ${row.title}`);
  }
  if (rows.length > 20) console.log(`  ... ${rows.length - 20} more`);
}

if (!WRITE) {
  console.log('\nDry run. Pass --write to remove these entries.');
  process.exit(0);
}

if (!removed.length) {
  console.log('\nNothing to remove.');
  process.exit(0);
}

// A removed block leaves its two-space indentation on a blank line.
const cleaned = pruned.replace(/\n {2}\n/g, '\n');
fs.writeFileSync(TRACKS_PATH, cleaned);
console.log(`\nRemoved ${removed.length} entries from src/data/tracks.ts.`);
