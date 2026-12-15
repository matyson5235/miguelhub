#!/usr/bin/env node
/**
 * Fetch YouTube view counts for every catalog track.
 *
 * Views come from YouTube's own player endpoint (`videoDetails.viewCount`),
 * with the watch page as a fallback. Results are cached in
 * `scripts/views-cache.json` so a run can be stopped and resumed, and the
 * cached numbers are emitted to `src/data/track-views.ts` for the app.
 *
 * Usage:
 *   node scripts/fetch-views.mjs                    # fetch missing + emit
 *   node scripts/fetch-views.mjs --limit 500        # fetch at most 500 new ids
 *   node scripts/fetch-views.mjs --concurrency 6
 *   node scripts/fetch-views.mjs --refresh-days 30  # refetch stale entries
 *   node scripts/fetch-views.mjs --emit             # rebuild the TS file only
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TRACKS_PATH, escapeSource, parseTracks } from './lib/catalog-io.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CACHE_PATH = path.join(ROOT, 'scripts', 'views-cache.json');
const OUT_PATH = path.join(ROOT, 'src', 'data', 'track-views.ts');

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ' +
  '(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';
const CLIENT_VERSION = '2.20241201.00.00';
const SAVE_EVERY = 200;
const CHUNK_SIZE = 500;

const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const EMIT_ONLY = args.includes('--emit');
const CONCURRENCY = Math.max(1, Number(flag('--concurrency', '8')));
const LIMIT = Number(flag('--limit', String(Number.POSITIVE_INFINITY)));
const REFRESH_DAYS = Number(flag('--refresh-days', String(Number.POSITIVE_INFINITY)));

function loadCache() {
  try {
    const raw = JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8'));
    if (raw && typeof raw === 'object') return raw;
  } catch {
    // First run: no cache yet.
  }
  return {};
}

function saveCache(cache) {
  fs.writeFileSync(CACHE_PATH, `${JSON.stringify(cache, null, 0)}\n`);
}

function isFresh(entry) {
  if (!entry || !entry.at) return false;
  // A null view count usually means YouTube throttled the request, not that
  // the video has no views. Retry those on the next run.
  if (!Number.isFinite(entry.views)) return false;
  if (!Number.isFinite(REFRESH_DAYS)) return true;
  return Date.now() - Date.parse(entry.at) < REFRESH_DAYS * 86400000;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchPlayer(id) {
  const res = await fetch('https://www.youtube.com/youtubei/v1/player?prettyPrint=false', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'user-agent': UA,
      'accept-language': 'en-US,en;q=0.9',
    },
    body: JSON.stringify({
      context: { client: { clientName: 'WEB', clientVersion: CLIENT_VERSION, hl: 'en', gl: 'US' } },
      videoId: id,
    }),
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const raw = data?.videoDetails?.viewCount;
  if (raw != null && /^\d+$/.test(String(raw))) return Number(raw);
  return null;
}

async function fetchWatchPage(id) {
  const res = await fetch(`https://www.youtube.com/watch?v=${id}&hl=en`, {
    headers: { 'user-agent': UA, 'accept-language': 'en-US,en;q=0.9' },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();
  const match =
    html.match(/"viewCount":"(\d+)"/) ??
    html.match(/<meta itemprop="interactionCount" content="(\d+)"/);
  return match ? Number(match[1]) : null;
}

/**
 * YouTube's player endpoint starts returning empty `videoDetails` once a bulk
 * run gets throttled. Return YouTube Dislike keeps a public view count for the
 * same video ids and is much more forgiving, so it is the first fallback.
 */
async function fetchReturnYouTubeDislike(id) {
  const res = await fetch(`https://returnyoutubedislikeapi.com/votes?videoId=${id}`, {
    headers: { 'user-agent': UA },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const raw = data?.viewCount;
  if (raw != null && /^\d+$/.test(String(raw))) return Number(raw);
  return null;
}

async function fetchViews(id) {
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const views = await fetchPlayer(id);
      if (views != null) return views;
      const fallback = await fetchReturnYouTubeDislike(id);
      if (fallback != null) return fallback;
      return await fetchWatchPage(id);
    } catch (error) {
      lastError = error;
      if (attempt < 3) await sleep(attempt * 1200);
    }
  }
  throw lastError;
}

function emit(viewsById) {
  const entries = [...viewsById.entries()];
  const chunks = [];
  for (let i = 0; i < entries.length; i += CHUNK_SIZE) {
    chunks.push(entries.slice(i, i + CHUNK_SIZE));
  }

  const names = chunks.map((_, index) => {
    let name = '';
    let n = index;
    do {
      name = String.fromCharCode(65 + (n % 26)) + name;
      n = Math.floor(n / 26) - 1;
    } while (n >= 0);
    return `VIEWS_${name}`;
  });

  const body = chunks
    .map(
      (rows, index) =>
        `const ${names[index]}: [string, number][] = [\n${rows
          .map(([id, views]) => `  ['${escapeSource(id)}', ${views}],`)
          .join('\n')}\n];`,
    )
    .join('\n\n');

  const spread = names.map((name) => `...${name}`).join(', ');
  const output = `/**\n * AUTO-GENERATED FILE - do not edit by hand.\n * Regenerate with: node scripts/fetch-views.mjs\n *\n * YouTube view counts for ${entries.length} catalog videos, keyed by youtubeId.\n * Unknown or unavailable videos are absent from the map and sort last.\n */\n\n${body}\n\nexport const TRACK_VIEWS: ReadonlyMap<string, number> = new Map<string, number>([\n  ${spread},\n]);\n`;

  fs.writeFileSync(OUT_PATH, output);
  console.log(`Wrote ${entries.length} view counts to src/data/track-views.ts.`);
}

async function main() {
  const tracks = parseTracks(fs.readFileSync(TRACKS_PATH, 'utf8'));
  const cache = loadCache();

  if (EMIT_ONLY) {
    const views = new Map();
    for (const track of tracks) {
      const value = cache[track.youtubeId]?.views;
      if (Number.isFinite(value)) views.set(track.youtubeId, value);
    }
    emit(views);
    return;
  }

  const pending = tracks.filter((track) => !isFresh(cache[track.youtubeId]));
  const queue = pending.slice(0, Number.isFinite(LIMIT) ? LIMIT : pending.length);

  console.log(`Catalog: ${tracks.length} entries`);
  console.log(`Cached:  ${tracks.length - pending.length}`);
  console.log(`Pending: ${queue.length}${queue.length < pending.length ? ` of ${pending.length}` : ''}`);
  console.log(`Concurrency: ${CONCURRENCY}\n`);

  if (queue.length === 0) {
    console.log('Nothing to fetch. Emitting the current cache.');
    const views = new Map();
    for (const track of tracks) {
      const value = cache[track.youtubeId]?.views;
      if (Number.isFinite(value)) views.set(track.youtubeId, value);
    }
    emit(views);
    return;
  }

  let index = 0;
  let done = 0;
  let known = 0;
  let missing = 0;
  const startedAt = Date.now();

  async function worker() {
    while (index < queue.length) {
      const track = queue[index];
      index += 1;
      let views = null;
      try {
        views = await fetchViews(track.youtubeId);
      } catch {
        views = null;
      }

      cache[track.youtubeId] = { views, at: new Date().toISOString() };
      if (views == null) missing += 1;
      else known += 1;
      done += 1;

      if (done % 100 === 0 || done === queue.length) {
        const elapsed = (Date.now() - startedAt) / 1000;
        const rate = done / Math.max(elapsed, 1);
        const eta = Math.ceil((queue.length - done) / Math.max(rate, 0.01));
        console.log(
          `${done}/${queue.length}  known=${known} missing=${missing}  ` +
            `${rate.toFixed(1)}/s  eta=${eta}s`,
        );
      }
      if (done % SAVE_EVERY === 0) saveCache(cache);
    }
  }

  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, queue.length) }, worker));
  saveCache(cache);

  const views = new Map();
  for (const track of tracks) {
    const value = cache[track.youtubeId]?.views;
    if (Number.isFinite(value)) views.set(track.youtubeId, value);
  }

  console.log(`\nFetched ${done} views: ${known} known, ${missing} unavailable.`);
  console.log(`Cache: scripts/views-cache.json (${Object.keys(cache).length} entries)`);
  emit(views);
}

await main();
