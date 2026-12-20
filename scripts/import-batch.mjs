#!/usr/bin/env node
/**
 * YouTube track batch importer.
 *
 * Input: JSON files in `scripts/batches/` (or another folder via --dir).
 * Each file is an array of candidates, or { tracks: [...] }:
 *   [{ "title": "...", "artist": "...", "youtubeId": "...", "category": "mashups", "tags": ["mashup"] }]
 * A `url` field ("https://www.youtube.com/watch?v=ID" or "https://youtu.be/ID") also works.
 *
 * Steps:
 *   1. Merge every batch file.
 *   2. Normalize title / artist / tags.
 *   3. Drop blocked titles (slurs / hate speech).
 *   4. Deduplicate by youtubeId and by slug inside the batch and against src/data/tracks.ts.
 *   5. Check availability with the YouTube oEmbed endpoint (rate limited).
 *   6. With --write, append the accepted tracks to src/data/tracks.ts.
 *
 * Flags:
 *   --verify-only       Only audit src/data/tracks.ts (no network, no writes).
 *   --write             Append approved tracks to src/data/tracks.ts. Approval means a
 *                       `[x]` row in the checklist written by a previous dry run.
 *   --all               With --write, import every passing candidate and ignore the checklist.
 *   --checklist-md <p>  Checklist to read (--write) or write (dry run).
 *                       Default: docs/tracks-review.md.
 *   --no-verify         Skip the oEmbed availability check.
 *   --strict-meme       With --verify-only, fail when normal-looking tracks exist.
 *   --allow-off-vibe    Escape hatch: import tracks without a meme signal.
 *                       Normal-content terms still block the import.
 *   --dir <path>        Batch folder (default: scripts/batches).
 *
 * Workflow: run without --write to fetch metadata and write the checklist, tick the
 * rows you want, run again with --write. The checklist is not overwritten during a
 * write, so ticks survive the round trip.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { evaluateTrack } from './lib/meme-policy.mjs';
import { catalogHeader, parseTracks, renderCatalog } from './lib/catalog-io.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const tracksPath = path.join(root, 'src/data/tracks.ts');

const args = process.argv.slice(2);
const hasFlag = (name) => args.includes(name);
const flagValue = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

const VERIFY_ONLY = hasFlag('--verify-only');
const WRITE = hasFlag('--write');
const IMPORT_ALL = hasFlag('--all');
const SKIP_VERIFY = hasFlag('--no-verify');
const STRICT_MEME = hasFlag('--strict-meme');
const ALLOW_OFF_VIBE = hasFlag('--allow-off-vibe');
const BATCH_DIR = path.resolve(root, flagValue('--dir', 'scripts/batches'));
const CHECKLIST_PATH = path.resolve(root, flagValue('--checklist-md', 'docs/tracks-review.md'));

/** Paths outside the repo should print as-is instead of `..\..\..`. */
const displayPath = (target) => {
  const rel = path.relative(root, target);
  return rel.startsWith('..') ? target : rel;
};

const VALID_CATEGORIES = [
  'miguel',
  'neck-hurt',
  'diddy',
  'misery',
  'italian-brainrot',
  'brainrot',
  'meme-district',
  'misery-neck-hurt',
  'mashups',
  'rap-battles',
  'hava-netanyahu',
  'patriot-warriors',
  'phonk',
  'slowed',
  'czech-paygorn',
];

// Comedy and parody tracks are allowed; slurs, neo-Nazi slogans and hate speech are not.
const BLOCKED_TERMS = [
  'nigg',
  'kike',
  'faggot',
  'chink',
  'spic',
  'tranny',
  'retard',
  'good goy',
  'heil hitler',
  'sieg heil',
  'white power',
  'gas the',
  'remove kebab',
  'jewish question',
];

const YT_ID = /^[A-Za-z0-9_-]{11}$/;
const STOP_CHARS = /[^a-z0-9]+/g;

function slugify(str, limit = 42) {
  return (
    String(str)
      .toLowerCase()
      .replace(STOP_CHARS, '-')
      .replace(/^-|-$/g, '')
      .slice(0, limit) || 'track'
  );
}

function extractYoutubeId(candidate) {
  if (candidate.youtubeId) return String(candidate.youtubeId).trim();
  const url = String(candidate.url || candidate.link || '');
  const match = url.match(/(?:v=|youtu\.be\/|\/embed\/|\/shorts\/)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : '';
}

function normalizeTags(rawTags, title, category) {
  const set = new Set();
  for (const tag of Array.isArray(rawTags) ? rawTags : []) {
    const tagLow = String(tag).trim().toLowerCase();
    if (tagLow) set.add(tagLow);
  }
  const titleLow = title.toLowerCase();
  if (titleLow.includes('mashup')) set.add('mashup');
  if (titleLow.includes('slowed')) set.add('slowed');
  if (titleLow.includes('sped up') || titleLow.includes('speed up')) set.add('sped up');
  if (titleLow.includes('remix')) set.add('remix');
  if (titleLow.includes('1 hour') || titleLow.includes('1hour')) set.add('1 hour');
  set.add(category);
  return [...set];
}

function parseExistingTracks(source) {
  // The catalog may be split over several chunks, so scan the whole file.
  return parseTracks(source);
}

function readBatchFiles() {
  if (!fs.existsSync(BATCH_DIR)) return [];
  return fs
    .readdirSync(BATCH_DIR)
    .filter((file) => file.endsWith('.json'))
    .map((file) => {
      const full = path.join(BATCH_DIR, file);
      const parsed = JSON.parse(fs.readFileSync(full, 'utf8'));
      const list = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.tracks) ? parsed.tracks : [];
      return { file, list };
    });
}

function isBlocked(text) {
  const low = text.toLowerCase();
  return BLOCKED_TERMS.some((term) => low.includes(term));
}

async function checkAvailable(youtubeId) {
  const url = `https://www.youtube.com/oembed?url=${encodeURIComponent(
    `https://www.youtube.com/watch?v=${youtubeId}`,
  )}&format=json`;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return { ok: false };
    const data = await res.json();
    return { ok: true, title: data.title, author: data.author_name };
  } catch {
    return { ok: false };
  }
}

async function verifyConcurrently(ids, concurrency = 5) {
  const result = new Map();
  const queue = [...ids];
  const workers = Array.from({ length: Math.min(concurrency, queue.length) }, async () => {
    while (queue.length) {
      const id = queue.shift();
      result.set(id, await checkAvailable(id));
    }
  });
  await Promise.all(workers);
  return result;
}

async function verifyOnly() {
  const source = fs.readFileSync(tracksPath, 'utf8');
  const tracks = parseExistingTracks(source);
  const problems = [];

  const idCount = new Map();
  const slugCount = new Map();
  const validCategories = new Set(VALID_CATEGORIES);
  const offVibe = [];

  for (const track of tracks) {
    idCount.set(track.youtubeId, (idCount.get(track.youtubeId) ?? 0) + 1);
    slugCount.set(track.id, (slugCount.get(track.id) ?? 0) + 1);
    if (!validCategories.has(track.category)) {
      problems.push(`unknown category "${track.category}" on ${track.id}`);
    }
    if (!YT_ID.test(track.youtubeId)) {
      problems.push(`bad youtubeId "${track.youtubeId}" on ${track.id}`);
    }
    const verdict = evaluateTrack({
      title: track.title,
      tags: track.tags,
      category: track.category,
    });
    if (!verdict.ok) offVibe.push({ track, verdict });
  }

  const dupIds = [...idCount.entries()].filter(([, count]) => count > 1);
  const dupSlugs = [...slugCount.entries()].filter(([, count]) => count > 1);
  const uniqueVideos = idCount.size;

  console.log(`Total track entries: ${tracks.length}`);
  console.log(`Unique youtubeIds:   ${uniqueVideos}`);
  console.log(`Unique slugs:        ${slugCount.size}`);
  console.log(`Meme-only pass:      ${tracks.length - offVibe.length}/${tracks.length}`);

  if (offVibe.length) {
    console.log(`\nOff-vibe entries (${offVibe.length}):`);
    for (const { track, verdict } of offVibe.slice(0, 20)) {
      const detail = verdict.detail ? ` (${verdict.detail})` : '';
      console.log(`  [${track.category}] ${track.title} [${verdict.reason}${detail}]`);
    }
    if (offVibe.length > 20) console.log(`  ... and ${offVibe.length - 20} more`);
  }

  if (dupIds.length) {
    console.log(`\nDuplicate youtubeIds (${dupIds.length}):`);
    for (const [id, count] of dupIds.slice(0, 20)) {
      console.log(`  ${id} x${count}`);
    }
  }
  if (dupSlugs.length) {
    console.log(`\nDuplicate slugs (${dupSlugs.length}):`);
    for (const [id, count] of dupSlugs.slice(0, 20)) {
      console.log(`  ${id} x${count}`);
    }
  }
  if (problems.length) {
    console.log(`\nProblems (${problems.length}):`);
    for (const problem of problems.slice(0, 20)) console.log(`  ${problem}`);
  }

  let ok = true;
  if (dupIds.length || dupSlugs.length) {
    console.log('\nFAIL: duplicates found.');
    ok = false;
  }
  if (problems.length) {
    console.log('\nFAIL: invalid entries found.');
    ok = false;
  }
  if (STRICT_MEME && offVibe.length) {
    console.log('\nFAIL: normal-looking entries found (meme-only gate).');
    ok = false;
  }
  if (uniqueVideos <= 1400) {
    console.log(`\nNOTE: ${uniqueVideos} unique tracks. Target is more than 1400.`);
  } else {
    console.log(`\nOK: ${uniqueVideos} unique tracks (> 1400).`);
  }
  if (ok) console.log('OK: no duplicates, every category is valid.');
  return ok;
}

/** `[x]` rows in the checklist, as video ids. This is the approval record. */
function readApprovedIds() {
  if (!fs.existsSync(CHECKLIST_PATH)) return new Set();
  const approved = new Set();
  for (const line of fs.readFileSync(CHECKLIST_PATH, 'utf8').split('\n')) {
    const match = line.match(/^\|\s*\[[xX]\]\s*\|.*\|\s*([A-Za-z0-9_-]{11})\s*\|\s*$/);
    if (match) approved.add(match[1]);
  }
  return approved;
}

function writeChecklist(rows) {
  const byCategory = new Map();
  for (const row of rows) {
    if (!byCategory.has(row.category)) byCategory.set(row.category, []);
    byCategory.get(row.category).push(row);
  }

  const lines = [
    '# New track review',
    '',
    `${rows.length} ${rows.length === 1 ? 'track' : 'tracks'} passed the checks (no duplicates, no blocked words, video is live).`,
    'Tick the tracks you want, then run `node scripts/import-batch.mjs --write`.',
    '',
  ];

  for (const [category, list] of byCategory) {
    lines.push(`## ${category} (${list.length})`, '', '| Keep | Title | Artist | Video |', '| --- | --- | --- | --- |');
    for (const row of list) {
      lines.push(`| [ ] | ${row.title} | ${row.artist} | ${row.youtubeId} |`);
    }
    lines.push('');
  }

  fs.mkdirSync(path.dirname(CHECKLIST_PATH), { recursive: true });
  fs.writeFileSync(CHECKLIST_PATH, `${lines.join('\n')}\n`);
  console.log(`Review checklist: ${displayPath(CHECKLIST_PATH)}`);
}

function appendToCatalog(newTracks, existingTracks) {
  const source = fs.readFileSync(tracksPath, 'utf8');
  const header = catalogHeader(source);
  fs.writeFileSync(tracksPath, renderCatalog(header, [...existingTracks, ...newTracks]));
}

async function main() {
  if (VERIFY_ONLY) {
    const ok = await verifyOnly();
    process.exit(ok ? 0 : 1);
  }

  const existing = parseExistingTracks(fs.readFileSync(tracksPath, 'utf8'));
  const existingIds = new Set(existing.map((t) => t.youtubeId));
  const existingSlugs = new Set(existing.map((t) => t.id));

  const batches = readBatchFiles();
  if (!batches.length) {
    console.log(`No JSON batch files in ${displayPath(BATCH_DIR)}. Nothing to import.`);
    return;
  }

  const seenIds = new Set();
  const seenSlugs = new Set();
  const accepted = [];
  const skipped = { blocked: 0, malformed: 0, duplicate: 0, offVibe: 0 };

  for (const { file, list } of batches) {
    for (const candidate of list) {
      const title = String(candidate?.title ?? '').trim();
      const artist = String(candidate?.artist ?? '').trim();
      const youtubeId = extractYoutubeId(candidate ?? {});
      const category = String(candidate?.category ?? '').trim();

      if (!YT_ID.test(youtubeId) || !VALID_CATEGORIES.includes(category)) {
        skipped.malformed += 1;
        continue;
      }
      if (isBlocked(`${title} ${artist}`)) {
        skipped.blocked += 1;
        console.log(`blocked: ${title}`);
        continue;
      }

      const normalizedTags = normalizeTags(candidate.tags, title, category);
      // Bare links have no title yet; the gate runs again after oEmbed fills it.
      const verdict = title
        ? evaluateTrack({
            title,
            artist,
            tags: normalizedTags,
            category,
            allowOffVibe: ALLOW_OFF_VIBE,
          })
        : { ok: true, reason: 'pending-title', detail: '', score: 0 };
      if (!verdict.ok) {
        skipped.offVibe += 1;
        console.log(`off-vibe: ${title || youtubeId} [${verdict.reason}]`);
        continue;
      }

      const slugBase = `${category}-${slugify(title, 32)}`;
      let slug = slugBase;
      let n = 2;
      while (seenSlugs.has(slug) || existingSlugs.has(slug)) {
        slug = `${slugBase.slice(0, 40)}-${n}`;
        n += 1;
      }

      if (existingIds.has(youtubeId) || seenIds.has(youtubeId)) {
        skipped.duplicate += 1;
        continue;
      }

      seenIds.add(youtubeId);
      seenSlugs.add(slug);
      accepted.push({
        id: slug,
        title,
        artist: artist || 'Unknown',
        youtubeId,
        tags: normalizedTags,
        category,
        batch: file,
      });
    }
  }

  let usable = accepted;
  if (!SKIP_VERIFY && accepted.length) {
    console.log(`Checking ${accepted.length} videos with YouTube oEmbed...`);
    const availability = await verifyConcurrently(accepted.map((t) => t.youtubeId));
    usable = [];
    for (const track of accepted) {
      const info = availability.get(track.youtubeId);
      if (!info?.ok) continue;
      // A bare link has no title yet, so take the real one from YouTube.
      if (!track.title) track.title = String(info.title || `YouTube video ${track.youtubeId}`).trim();
      if (track.artist === 'Unknown') track.artist = String(info.author || 'Unknown').trim();
      if (isBlocked(`${track.title} ${track.artist}`)) {
        skipped.blocked += 1;
        console.log(`blocked: ${track.title}`);
        continue;
      }
      usable.push(track);
    }
    console.log(`Available: ${usable.length} / ${accepted.length}`);
  } else {
    for (const track of usable) {
      if (!track.title) track.title = `YouTube video ${track.youtubeId}`;
    }
  }

  // Final gate: oEmbed can reveal a title that the batch did not have.
  usable = usable.filter((track) => {
    const verdict = evaluateTrack({
      title: track.title,
      artist: track.artist,
      tags: track.tags,
      category: track.category,
      allowOffVibe: ALLOW_OFF_VIBE,
    });
    if (verdict.ok) return true;
    skipped.offVibe += 1;
    console.log(`off-vibe: ${track.title} [${verdict.reason}]`);
    return false;
  });

  // Write mode only imports what a human ticked in the checklist. --all bypasses
  // that for scripted bulk runs.
  if (WRITE && !IMPORT_ALL) {
    const approved = readApprovedIds();
    if (!approved.size) {
      console.log('');
      console.log(
        `No approved rows in ${displayPath(CHECKLIST_PATH)}. ` +
          'Tick tracks there, or pass --all to import every passing candidate.',
      );
      console.log('Nothing written.');
      return;
    }
    const before = usable.length;
    usable = usable.filter((track) => approved.has(track.youtubeId));
    const unticked = before - usable.length;
    console.log(
      `Approved ${approved.size} row(s), importing ${usable.length}` +
        (unticked ? ` (${unticked} unticked)` : '') +
        '.',
    );
  }

  console.log(
    `\nNew tracks: ${usable.length} (skipped: ${skipped.duplicate} duplicates, ` +
      `${skipped.blocked} blocked, ${skipped.malformed} malformed, ` +
      `${skipped.offVibe} off-vibe)`,
  );
  console.log(
    `Catalog after import: ${existing.length + usable.length} entries, ` +
      `${existingIds.size + usable.length} unique videos.`,
  );

  if (!WRITE) {
    if (usable.length) writeChecklist(usable);
    console.log('Dry run. Tick rows in the checklist, then rerun with --write.');
  } else if (usable.length) {
    appendToCatalog(usable, existing);
    console.log(`Appended ${usable.length} tracks to src/data/tracks.ts.`);
  } else {
    console.log('Nothing new to import.');
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
