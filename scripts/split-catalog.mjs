#!/usr/bin/env node
/**
 * Re-chunk `src/data/tracks.ts`.
 *
 * The catalog is stored as a series of `const CATALOG_X: Track[]` arrays plus
 * one flattened `TRACKS` export, because TypeScript refuses a single enormous
 * array literal (TS2590). The importer re-chunks on every write; this script
 * does the same thing for an existing file.
 *
 * Usage:
 *   node scripts/split-catalog.mjs            # report
 *   node scripts/split-catalog.mjs --write
 *   node scripts/split-catalog.mjs --chunk 800 --write
 */

import fs from 'node:fs';
import {
  TRACKS_PATH,
  catalogHeader,
  parseTracks,
  renderCatalog,
} from './lib/catalog-io.mjs';

const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const WRITE = args.includes('--write');
const CHUNK = Number(flag('--chunk', '1000'));

const source = fs.readFileSync(TRACKS_PATH, 'utf8');
const tracks = parseTracks(source);
const header = catalogHeader(source);
const output = renderCatalog(header, tracks, CHUNK);

const chunks = Math.ceil(tracks.length / CHUNK);
console.log(`Entries: ${tracks.length}`);
console.log(`Chunks:  ${chunks} x up to ${CHUNK}`);

if (!WRITE) {
  console.log('\nDry run. Pass --write to rewrite the catalog.');
  process.exit(0);
}

fs.writeFileSync(TRACKS_PATH, output);
console.log('Wrote src/data/tracks.ts.');
