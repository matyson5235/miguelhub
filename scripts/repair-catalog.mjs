#!/usr/bin/env node
/**
 * Repair and de-duplicate `src/data/tracks.ts`.
 *
 * Two things can go wrong when a bulk import appends thousands of rows:
 *
 *   1. A title or artist that ends with a backslash can escape the closing
 *      quote of a single-quoted string. The line then swallows the next field
 *      and TypeScript reports an unterminated string.
 *   2. A malformed row is invisible to the catalog reader, so the next import
 *      thinks the video is new and appends it again. Those duplicates have to
 *      be collapsed once the row is readable again.
 *
 * This script fixes (1) by doubling the stray backslash, then removes (2) by
 * keeping the first entry for each id and youtubeId. Default is a dry run.
 *
 * Usage:
 *   node scripts/repair-catalog.mjs
 *   node scripts/repair-catalog.mjs --write
 */

import fs from 'node:fs';
import { TRACKS_PATH, TRACK_ENTRY_RE } from './lib/catalog-io.mjs';

const WRITE = process.argv.includes('--write');

let source = fs.readFileSync(TRACKS_PATH, 'utf8');

// 1. A single-quoted string closes only when the quote is preceded by an even
// number of backslashes. An odd run means the last backslash is escaping the
// quote, so drop one to make the line valid again. (This also repairs the
// double-doubling an earlier pass could introduce.)
let fixed = 0;
source = source.replace(
  /^( {4}(?:id|title|artist): '.*?)(\\+)('\r?,?)$/gm,
  (line, head, run, tail) => {
    if (run.length % 2 === 0) return line;
    fixed += 1;
    return `${head}${run.slice(0, -1)}${tail}`;
  },
);

// 1b. A YouTube title or artist can contain a raw newline. Inside a
// single-quoted string that terminates the string early, so fold the
// continuation lines back into the value as `\n`.
function closeMultilineStrings(text) {
  const lines = text.split('\n');
  const out = [];
  let merged = 0;
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const open = line.match(/^( {4}(?:id|title|artist): ')(.*)$/);
    if (!open) {
      out.push(line);
      continue;
    }
    const rest = open[2];
    let closed = false;
    const lastQuote = rest.lastIndexOf("'");
    if (lastQuote !== -1) {
      let backslashes = 0;
      for (let k = lastQuote - 1; k >= 0 && rest[k] === '\\'; k -= 1) backslashes += 1;
      closed = backslashes % 2 === 0;
    }
    if (closed) {
      out.push(line);
      continue;
    }
    let value = rest;
    let j = i + 1;
    while (j < lines.length && j <= i + 4) {
      const next = lines[j];
      const tail = next.match(/^(.*)('\r?,?)$/);
      value += `\\n${tail ? `${tail[1]}${tail[2]}` : next}`;
      j += 1;
      if (tail) break;
    }
    merged += 1;
    out.push(open[1] + value);
    i = j - 1;
  }
  return { text: out.join('\n'), merged };
}

const multiline = closeMultilineStrings(source);
source = multiline.text;
const mergedLines = multiline.merged;

// 2. Keep the first entry per id and per youtubeId.
const seenIds = new Set();
const seenVideos = new Set();
const duplicates = [];
let index = -1;
const deduped = source.replace(
  new RegExp(`${TRACK_ENTRY_RE.source},?`, 'g'),
  (full, id, title, artist, youtubeId, tags, category) => {
    index += 1;
    if (seenIds.has(id) || seenVideos.has(youtubeId)) {
      duplicates.push({ index, id, title, youtubeId, category });
      return '';
    }
    seenIds.add(id);
    seenVideos.add(youtubeId);
    return full;
  },
);

const cleaned = deduped.replace(/\n {2}\n/g, '\n');

console.log(`Entries scanned: ${index + 1}`);
console.log(`Fixed stray backslashes: ${fixed}`);
console.log(`Merged multi-line strings: ${mergedLines}`);
console.log(`Duplicate entries: ${duplicates.length}`);
for (const row of duplicates.slice(0, 15)) {
  console.log(`  [${row.category}] ${row.title} (${row.youtubeId})`);
}
if (duplicates.length > 15) console.log(`  ... ${duplicates.length - 15} more`);

if (!WRITE) {
  console.log('\nDry run. Pass --write to repair the file.');
  process.exit(0);
}

if (!fixed && !mergedLines && !duplicates.length) {
  console.log('\nNothing to change.');
  process.exit(0);
}

fs.writeFileSync(TRACKS_PATH, cleaned);
console.log('\nWrote src/data/tracks.ts.');
