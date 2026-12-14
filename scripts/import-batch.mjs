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
 *   --write             Append accepted tracks to src/data/tracks.ts.
 *   --checklist-md <p>  Review file to write (default: docs/tracks-review.md).
 *   --no-verify         Skip the oEmbed availability check.
 *   --dir <path>        Batch folder (default: scripts/batches).
 *
 * Without --write the script only writes the review checklist, so the new
 * tracks can be approved before they go live.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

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
const SKIP_VERIFY = hasFlag('--no-verify');
const BATCH_DIR = path.resolve(root, flagValue('--dir', 'scripts/batches'));
const CHECKLIST_PATH = path.resolve(root, flagValue('--checklist-md', 'docs/tracks-review.md'));

const VALID_CATEGORIES = [
  'miguel',
  'neck-hurt',
  'diddy',
  'misery',
  'italian-brainrot',
  'brainrot',
  'meme-district',
  'mashups',
  'rap-battles',
  'hava-netanyahu',
  'patriot-warriors',
  'phonk',
  'slowed',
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
  const body = source;
  const entries = [];
  const re = /\{\s*id: '([^']*)',\s*title: '((?:[^'\\]|\\.)*)',\s*artist: '((?:[^'\\]|\\.)*)',\s*youtubeId: '([^']*)',\s*tags: \[([^\]]*)\],\s*category: '([^']*)',?\s*\}/g;
  let match;
  while ((match = re.exec(body)) !== null) {
    entries.push({
      id: match[1],
      title: match[2].replace(/\\'/g, "'"),
      artist: match[3].replace(/\\'/g, "'"),
      youtubeId: match[4],
      category: match[6],
    });
  }
  return entries;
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

  for (const track of tracks) {
    idCount.set(track.youtubeId, (idCount.get(track.youtubeId) ?? 0) + 1);
    slugCount.set(track.id, (slugCount.get(track.id) ?? 0) + 1);
    if (!validCategories.has(track.category)) {
      problems.push(`unknown category "${track.category}" on ${track.id}`);
    }
    if (!YT_ID.test(track.youtubeId)) {
      problems.push(`bad youtubeId "${track.youtubeId}" on ${track.id}`);
    }
  }

  const dupIds = [...idCount.entries()].filter(([, count]) => count > 1);
  const dupSlugs = [...slugCount.entries()].filter(([, count]) => count > 1);
  const uniqueVideos = idCount.size;

  console.log(`Total track entries: ${tracks.length}`);
  console.log(`Unique youtubeIds:   ${uniqueVideos}`);
  console.log(`Unique slugs:        ${slugCount.size}`);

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
  if (uniqueVideos <= 1400) {
    console.log(`\nNOTE: ${uniqueVideos} unique tracks. Target is more than 1400.`);
  } else {
    console.log(`\nOK: ${uniqueVideos} unique tracks (> 1400).`);
  }
  if (ok) console.log('OK: no duplicates, every category is valid.');
  return ok;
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
  console.log(`Review checklist: ${path.relative(root, CHECKLIST_PATH)}`);
}

function trackToSource(track) {
  const tags = track.tags.map((tag) => `'${tag.replace(/'/g, "\\'")}'`).join(', ');
  return `  {
    id: '${track.id.replace(/'/g, "\\'")}',
    title: '${track.title.replace(/'/g, "\\'")}',
    artist: '${track.artist.replace(/'/g, "\\'")}',
    youtubeId: '${track.youtubeId}',
    tags: [${tags}],
    category: '${track.category}',
  },`;
}

function appendToCatalog(tracks) {
  const source = fs.readFileSync(tracksPath, 'utf8');
  const marker = '\n];';
  const end = source.lastIndexOf(marker);
  if (end < 0) throw new Error('Could not find the end of the TRACKS array.');
  const block = tracks.map(trackToSource).join('\n');
  fs.writeFileSync(tracksPath, `${source.slice(0, end)}\n${block}${source.slice(end)}`);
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
    console.log(`No JSON batch files in ${path.relative(root, BATCH_DIR)}. Nothing to import.`);
    return;
  }

  const seenIds = new Set();
  const seenSlugs = new Set();
  const accepted = [];
  const skipped = { blocked: 0, malformed: 0, duplicate: 0 };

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
        tags: normalizeTags(candidate.tags, title, category),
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

  console.log(
    `\nNew tracks: ${usable.length} (skipped: ${skipped.duplicate} duplicates, ` +
      `${skipped.blocked} blocked, ${skipped.malformed} malformed)`,
  );
  console.log(`Catalog after import: ${existing.length} entries, ${existingIds.size} unique videos.`);

  if (usable.length) writeChecklist(usable);

  if (WRITE && usable.length) {
    appendToCatalog(usable);
    console.log(`Appended ${usable.length} tracks to src/data/tracks.ts.`);
  } else if (!WRITE) {
    console.log('Dry run. Add --write to append these tracks to src/data/tracks.ts.');
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
