#!/usr/bin/env node
/**
 * Build the "Misery × Neck Hurt" curated folder.
 *
 * The folder is a view over the existing catalog: tracks stay in their original
 * genre folders, but the ids emitted here also surface in one dedicated crate.
 * Listing ids instead of duplicating entries keeps the catalog's
 * one-video-per-entry invariant intact.
 *
 * Selection rules (see docs/ADDING-10K-TRACKS.md):
 *   1. title or tags mention misery, pupsies, neck hurt, neckhurt, or mango funk
 *   2. drop short-form clips, dance trends, animatics, quizzes, and commentary
 *   3. keep audio uploads (remixes, slowed/sped-up cuts, loops, mashups)
 *   4. one id per YouTube video
 *
 * Output layout:
 *   - the anchor video (the one that inspired the crate) is pinned first
 *   - the rest are grouped by source folder, in `FOLDERS` order
 *   - inside a group, highest vibe score first, then title
 *
 * Usage: node scripts/build-misery-neck-hurt-folder.mjs [--check]
 *   --check  verify the committed file is up to date instead of writing it
 */

import fs from 'node:fs';
import path from 'node:path';
import {
  CURATED_PATH,
  ROOT,
  TRACKS_PATH,
  parseCuratedFolders,
  parseFolders,
  parseTracks,
} from './lib/catalog-io.mjs';
import { evaluateTrack } from './lib/meme-policy.mjs';

const FOLDER_ID = 'misery-neck-hurt';
const ANCHOR_TRACK_ID = 'neck-hurt-misery-slowed-neck-hurt-remix';
const MIN_TRACKS = 100;
const VIBE_RE = /misery|pupsies|neck[ -]?hurts?|mango funk/i;
const MUSIC_RE =
  /funk|phonk|hardtekk|hardstyle|techno|remix|slowed|reverb|sped up|speed up|nightcore|daycore|extended|1 hour|10 hour|loop|mashup|instrumental|cover|version|edit|brazilian|jersey|bass|lyrics|audio|visualizer|song|music|tiktok|hoodtrap/i;

/** Things that are about the meme but are not a playable meme track. */
const JUNK_RES = [
  /#shorts|\bshorts\b/i,
  /dance trend|danceedit|#dance/i,
  /roblox|animatic|gcmv|\bamv\b/i,
  /quiz|choose 1|top \d|41 seconds|looks fun|so you.re/i,
  /part \d|reaction|tutorial|how to|explained|review|ranking|tier list|try not to laugh/i,
  /genius verified|sound on epic|gaming boy|commentary|episode/i,
];

const lyricsFolders = new Set(['misery', 'misery-neck-hurt']);

function vibeScore(track) {
  const text = `${track.title} ${track.tags.join(' ')}`.toLowerCase();
  const hasMisery = /misery|pupsies/.test(text);
  const hasNeckHurt = /neck[ -]?hurts?/.test(text);
  let score = 0;
  if (hasMisery) score += 6;
  if (hasNeckHurt) score += 5;
  if (hasMisery && hasNeckHurt) score += 10;
  if (/slowed|reverb|daycore/.test(text)) score += 3;
  if (/phonk|funk|hardtekk|hardstyle|techno|jersey|brazilian|montagem/.test(text)) score += 2;
  if (/remix|mashup|edit|version|cover/.test(text)) score += 2;
  if (/1 hour|10 hour|loop/.test(text)) score += 1;
  if (lyricsFolders.has(track.category)) score += 1;
  return score;
}

function quote(value) {
  return `'${String(value).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
}

function selectTracks(tracks) {
  const seenVideos = new Set();
  const selected = [];
  const rejected = [];
  for (const track of tracks) {
    // Tracks imported straight into this crate are members by definition.
    const native = track.category === FOLDER_ID;
    const text = `${track.title} ${track.tags.join(' ')}`;
    if (!native) {
      if (!VIBE_RE.test(text)) continue;
      if (JUNK_RES.some((pattern) => pattern.test(track.title))) continue;
      if (!MUSIC_RE.test(text) && !['misery', 'neck-hurt'].includes(track.category)) continue;
    }
    // The crate is meme-only even if a legacy entry slipped into the catalog.
    const verdict = evaluateTrack(track);
    if (!verdict.ok) {
      rejected.push({ track, verdict });
      continue;
    }
    if (seenVideos.has(track.youtubeId)) continue;
    seenVideos.add(track.youtubeId);
    selected.push({ ...track, score: vibeScore(track) });
  }
  return { selected, rejected };
}

function groupByFolder(selected, folderOrder) {
  const groups = new Map();
  for (const track of selected) {
    const list = groups.get(track.category) ?? [];
    list.push(track);
    groups.set(track.category, list);
  }
  for (const list of groups.values()) {
    list.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, 'en'));
  }
  const ordered = folderOrder.filter((id) => groups.has(id));
  const extra = [...groups.keys()].filter((id) => !folderOrder.includes(id)).sort();
  return [...ordered, ...extra].map((id) => [id, groups.get(id)]);
}

function render(tracks, folderOrder) {
  const anchor = tracks.find((track) => track.id === ANCHOR_TRACK_ID);
  if (!anchor) {
    throw new Error(`Anchor track "${ANCHOR_TRACK_ID}" is missing from the catalog.`);
  }

  const rest = tracks.filter((track) => track.id !== ANCHOR_TRACK_ID);
  const groups = groupByFolder(rest, folderOrder);

  const countsByFolder = new Map();
  for (const track of tracks) {
    countsByFolder.set(track.category, (countsByFolder.get(track.category) ?? 0) + 1);
  }
  const summary = [...countsByFolder.keys()]
    .map((folderId) => [folderId, countsByFolder.get(folderId)])
    .sort(
      (a, b) =>
        folderOrder.indexOf(a[0]) - folderOrder.indexOf(b[0]) || a[0].localeCompare(b[0], 'en'),
    )
    .map(([folderId, count]) => `${folderId} ${count}`)
    .join(', ');

  const lines = [
    '/**',
    ' * AUTO-GENERATED FILE - do not edit by hand.',
    ' * Regenerate with: npm run catalog:build:mn',
    ' *',
    ` * Curated folder "${FOLDER_ID}" - ${tracks.length} video ids.`,
    ' *',
    ' * A curated folder is an overlay, not a second home for tracks: every id',
    ' * below still belongs to its original genre folder and is additionally',
    ' * surfaced in this crate. That keeps one video = one catalog entry while',
    ' * letting the crate span several folders.',
    ' *',
    ' * Layout: the anchor video first, then one section per source folder in',
    ' * FOLDERS order, highest vibe score first inside each section.',
    ' *',
    ` * Source folders: ${summary}.`,
    ' */',
    'export const CURATED_FOLDER_TRACK_IDS: Record<string, readonly string[]> = {',
    `  '${FOLDER_ID}': [`,
    '    // anchor: the video that started this crate',
    `    ${quote(anchor.id)},`,
  ];

  for (const [folderId, list] of groups) {
    lines.push('');
    lines.push(`    // ${folderId} (${list.length})`);
    for (const track of list) lines.push(`    ${quote(track.id)},`);
  }

  lines.push(
    '  ],',
    '};',
    '',
    '/** Membership sets, built once so filtering stays O(1) per track. */',
    'export const CURATED_FOLDER_SETS: Record<string, ReadonlySet<string>> = Object.fromEntries(',
    '  Object.entries(CURATED_FOLDER_TRACK_IDS).map(([folderId, ids]) => [folderId, new Set(ids)]),',
    ') as Record<string, ReadonlySet<string>>;',
    '',
    'export function isTrackInCuratedFolder(folderId: string, trackId: string): boolean {',
    '  return CURATED_FOLDER_SETS[folderId]?.has(trackId) ?? false;',
    '}',
    '',
  );

  return lines.join('\n');
}

/**
 * Fail loudly if the rendered file does not describe exactly the selection.
 * A missing id or a duplicate would silently shrink the crate at runtime.
 */
function assertRoundTrip(output, selected) {
  const ids = parseCuratedFolders(output)[FOLDER_ID] ?? [];
  if (ids.length !== selected.length) {
    throw new Error(`Render check failed: ${ids.length} ids for ${selected.length} tracks.`);
  }
  if (new Set(ids).size !== ids.length) {
    throw new Error('Render check failed: the rendered list contains duplicate ids.');
  }
  const emitted = new Set(ids);
  for (const track of selected) {
    if (!emitted.has(track.id)) {
      throw new Error(`Render check failed: ${track.id} is missing from the output.`);
    }
  }
}

function main() {
  const checkOnly = process.argv.includes('--check');
  const source = fs.readFileSync(TRACKS_PATH, 'utf8');
  const catalog = parseTracks(source);
  const folderOrder = parseFolders(source).map((folder) => folder.id);
  const { selected, rejected } = selectTracks(catalog);

  if (selected.length < MIN_TRACKS) {
    throw new Error(
      `Only ${selected.length} tracks matched. Refusing to write a folder below the ${MIN_TRACKS}-track floor.`,
    );
  }

  const output = render(selected, folderOrder);
  assertRoundTrip(output, selected);

  const target = path.relative(ROOT, CURATED_PATH);
  if (checkOnly) {
    const current = fs.existsSync(CURATED_PATH) ? fs.readFileSync(CURATED_PATH, 'utf8') : '';
    if (current !== output) {
      console.error(`${target} is stale. Run npm run catalog:build:mn.`);
      process.exit(1);
    }
    console.log(`${target} is up to date (${selected.length} tracks).`);
    return;
  }

  fs.writeFileSync(CURATED_PATH, output);
  console.log(`Wrote ${selected.length} tracks to ${target}`);
  if (rejected.length) {
    console.log(`Skipped ${rejected.length} catalogue entries that fail the meme gate:`);
    for (const { track, verdict } of rejected) {
      console.log(`  [${verdict.reason}] ${track.title}`);
    }
  }
  const counts = new Map();
  for (const track of selected) {
    counts.set(track.category, (counts.get(track.category) ?? 0) + 1);
  }
  console.log('Source folders:');
  for (const [folderId, count] of [...counts].sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'en'),
  )) {
    console.log(`  ${folderId}: ${count}`);
  }
  console.log('First five:');
  for (const track of [
    selected.find((t) => t.id === ANCHOR_TRACK_ID),
    ...selected.filter((t) => t.id !== ANCHOR_TRACK_ID).slice(0, 4),
  ]) {
    console.log(`  [${track.score}] ${track.title} - ${track.artist}`);
  }
}

main();
