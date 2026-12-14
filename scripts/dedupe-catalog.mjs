#!/usr/bin/env node
/**
 * Remove duplicate catalog entries.
 *
 * Keeps the first entry for each youtubeId, drops every later entry that
 * repeats a video, and rewrites the TRACKS array of src/data/tracks.ts.
 * The header (types and folder metadata) is kept as it is.
 *
 * Usage: node scripts/dedupe-catalog.mjs [--write]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const tracksPath = path.resolve(__dirname, '../src/data/tracks.ts');
const WRITE = process.argv.includes('--write');

const ENTRY_RE =
  /\{\s*id: '([^']*)',\s*title: '((?:[^'\\]|\\.)*)',\s*artist: '((?:[^'\\]|\\.)*)',\s*youtubeId: '([^']*)',\s*tags: \[([^\]]*)\],\s*category: '([^']*)',?\s*\},?/g;

function parseTags(raw) {
  return [...raw.matchAll(/'((?:[^'\\]|\\.)*)'/g)].map((m) => m[1].replace(/\\'/g, "'"));
}

function quote(value) {
  return `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
}

function toSource(track) {
  return `  {
    id: ${quote(track.id)},
    title: ${quote(track.title)},
    artist: ${quote(track.artist)},
    youtubeId: ${quote(track.youtubeId)},
    tags: [${track.tags.map(quote).join(', ')}],
    category: ${quote(track.category)},
  },`;
}

const source = fs.readFileSync(tracksPath, 'utf8');
const arrayStart = source.indexOf('export const TRACKS: Track[] = [');
if (arrayStart < 0) throw new Error('TRACKS array not found');
const header = source.slice(0, arrayStart);

const seen = new Set();
const kept = [];
let dropped = 0;
let unparsed = 0;

for (const match of source.slice(arrayStart).matchAll(ENTRY_RE)) {
  const track = {
    id: match[1],
    title: match[2].replace(/\\'/g, "'"),
    artist: match[3].replace(/\\'/g, "'"),
    youtubeId: match[4],
    tags: parseTags(match[5]),
    category: match[6],
  };
  if (seen.has(track.youtubeId)) {
    dropped += 1;
    continue;
  }
  seen.add(track.youtubeId);
  kept.push(track);
}

const slugCount = new Map();
for (const track of kept) slugCount.set(track.id, (slugCount.get(track.id) ?? 0) + 1);
const dupSlugs = [...slugCount.entries()].filter(([, n]) => n > 1);

console.log(`Entries kept: ${kept.length}`);
console.log(`Entries dropped as duplicates: ${dropped}`);
if (dupSlugs.length) console.log(`Duplicate slugs still present: ${dupSlugs.length}`);

const output = `${header}export const TRACKS: Track[] = [\n${kept.map(toSource).join('\n')}\n];\n`;

if (WRITE) {
  fs.writeFileSync(tracksPath, output);
  console.log(`Rewrote ${path.relative(process.cwd(), tracksPath)}.`);
} else {
  console.log('Dry run. Add --write to rewrite src/data/tracks.ts.');
}
void unparsed;
