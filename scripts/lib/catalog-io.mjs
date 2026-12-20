/**
 * Shared readers for the catalog files.
 *
 * The builder, the validator, and the importer all need the exact same view of
 * `src/data/tracks.ts`. Keeping the parsing here stops them from drifting apart,
 * which is how a folder ends up referencing ids that "do not exist" in one
 * script but not another.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

export const ROOT = path.resolve(here, '../..');
export const TRACKS_PATH = path.join(ROOT, 'src/data/tracks.ts');
export const CURATED_PATH = path.join(ROOT, 'src/data/curated-folders.ts');

/**
 * One catalog entry. `category` is optional in the source because a few entries
 * were written with a trailing comma before the closing brace.
 */
const ENTRY_RE =
  /\{\s*id: '([^']*)',\s*title: '((?:[^'\\]|\\.)*)',\s*artist: '((?:[^'\\]|\\.)*)',\s*youtubeId: '([^']*)',\s*tags: \[([^\]]*)\],\s*category: '([^']*)',?\s*\}/g;

/** The same pattern used for reads, exposed so cleanup tools stay in sync. */
export const TRACK_ENTRY_RE = ENTRY_RE;

const QUOTED_RE = /'((?:[^'\\]|\\.)*)'/g;

function unescape(value) {
  return value.replace(/\\'/g, "'").replace(/\\\\/g, '\\');
}

/** Read the single-quoted strings out of a `tags: [ 'a', 'b' ]` slice. */
export function parseTags(raw) {
  return [...raw.matchAll(QUOTED_RE)].map((match) => unescape(match[1]));
}

/**
 * Parse every catalog entry in a source string.
 *
 * @param {string} source contents of `src/data/tracks.ts`
 * @returns {Array<{id: string, title: string, artist: string, youtubeId: string, tags: string[], category: string}>}
 */
export function parseTracks(source) {
  const tracks = [];
  for (const match of source.matchAll(ENTRY_RE)) {
    tracks.push({
      id: match[1],
      title: unescape(match[2]),
      artist: unescape(match[3]),
      youtubeId: match[4],
      tags: parseTags(match[5]),
      category: match[6],
    });
  }
  return tracks;
}

export function readTracks(file = TRACKS_PATH) {
  return parseTracks(fs.readFileSync(file, 'utf8'));
}

/** Escape a value for a single-quoted TypeScript string. */
export function escapeSource(value) {
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\r/g, '\\r')
    .replace(/\n/g, '\\n')
    .replace(/\t/g, '\\t');
}

/** Render one catalog entry in the format the reader expects. */
export function serializeTrack(track) {
  const tags = track.tags.map((tag) => `'${escapeSource(tag)}'`).join(', ');
  return `  {
    id: '${escapeSource(track.id)}',
    title: '${escapeSource(track.title)}',
    artist: '${escapeSource(track.artist)}',
    youtubeId: '${track.youtubeId}',
    tags: [${tags}],
    category: '${escapeSource(track.category)}',
  },`;
}

/** Everything above the first catalog chunk (types, folders, helpers). */
export function catalogHeader(source) {
  const start = source.indexOf('const CATALOG_A');
  return start === -1 ? source : source.slice(0, start);
}

function chunkName(index) {
  let name = '';
  let n = index;
  do {
    name = String.fromCharCode(65 + (n % 26)) + name;
    n = Math.floor(n / 26) - 1;
  } while (n >= 0);
  return name;
}

/**
 * Serialize the whole catalog as fixed-size chunks plus the flattened TRACKS
 * export. TypeScript refuses one enormous array literal (TS2590), so every
 * chunk stays at or below `chunkSize` entries.
 */
export function renderCatalog(header, tracks, chunkSize = 1000) {
  const chunks = [];
  for (let i = 0; i < tracks.length; i += chunkSize) {
    chunks.push(tracks.slice(i, i + chunkSize));
  }
  const names = chunks.map((_, index) => `CATALOG_${chunkName(index)}`);
  const body = chunks
    .map(
      (rows, index) =>
        `const ${names[index]}: Track[] = [\n${rows.map(serializeTrack).join('\n')}\n];`,
    )
    .join('\n\n');
  const spread = names.map((name) => `...${name}`).join(', ');
  const trailer = `export const REAL_TRACKS: Track[] = [${spread}];\n\n/** Legacy alias for code that still imports TRACKS. */\nexport const TRACKS = REAL_TRACKS;\n`;
  return `${header}${body}\n\n${trailer}`;
}

/**
 * Parse the `FOLDERS` table. Used for canonical ordering of folder-based
 * output, so generated files follow the same taxonomy as the app.
 *
 * @param {string} source contents of `src/data/tracks.ts`
 * @returns {Array<{id: string, label: string, collection: string}>}
 */
export function parseFolders(source) {
  const start = source.indexOf('export const FOLDERS');
  if (start === -1) return [];
  const end = source.indexOf('];', start);
  const block = source.slice(start, end === -1 ? undefined : end);
  // Labels are single- or double-quoted depending on whether they contain an
  // apostrophe (`Diddy's Car & Blud`), so accept both.
  const entryRe =
    /\{ id: '([^']+)', label: (?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"), collection: '([^']+)' \}/g;
  return [...block.matchAll(entryRe)].map((match) => ({
    id: match[1],
    label: (match[2] ?? match[3] ?? '').replace(/\\(['"\\])/g, '$1'),
    collection: match[4],
  }));
}

/**
 * Parse the generated curated-folder overlay.
 *
 * @param {string} source contents of `src/data/curated-folders.ts`
 * @returns {Record<string, string[]>} folder id -> track ids, in file order
 */
export function parseCuratedFolders(source) {
  const folders = {};
  const folderRe = /'([^']+)':\s*\[([\s\S]*?)\n\s*\],/g;
  for (const match of source.matchAll(folderRe)) {
    const ids = [...match[2].matchAll(QUOTED_RE)].map((idMatch) => unescape(idMatch[1]));
    if (ids.length) folders[match[1]] = ids;
  }
  return folders;
}

export function readCuratedFolders(file = CURATED_PATH) {
  if (!fs.existsSync(file)) return {};
  return parseCuratedFolders(fs.readFileSync(file, 'utf8'));
}

/** Turn the overlay into lookup sets, one per folder. */
export function toFolderSets(folders) {
  return Object.fromEntries(
    Object.entries(folders).map(([folderId, ids]) => [folderId, new Set(ids)]),
  );
}

/** Membership test that tolerates a folder id with no overlay. */
export function isInCuratedFolder(folderSets, folderId, trackId) {
  return folderSets[folderId]?.has(trackId) ?? false;
}
