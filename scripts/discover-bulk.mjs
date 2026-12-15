#!/usr/bin/env node
/**
 * Bulk meme-audio discovery.
 *
 * `discover-tracks.mjs` runs a short hand-written query list and reads only the
 * first YouTube results page (~20 videos). This script is the scale version:
 *
 *   - builds queries from a subject x format matrix,
 *   - pages through search results with the continuation API (~60-100 videos
 *     per query instead of 20),
 *   - dedupes against the batch files and against itself,
 *   - records finished queries in a state file, so a run can be stopped and
 *     resumed without redoing work.
 *
 * Nothing is imported here. Output goes to `scripts/batches/<folder>.json`,
 * exactly like the small discovery script, so `import-batch.mjs` stays the only
 * writer and the meme gate stays the only gate.
 *
 * Usage:
 *   node scripts/discover-bulk.mjs --max-queries 80 --pages 2
 *   node scripts/discover-bulk.mjs --only misery-neck-hurt
 *   node scripts/discover-bulk.mjs --target 3000     # stop once batches hold N new rows
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TRACKS_PATH, parseTracks } from './lib/catalog-io.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const flagValue = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

const OUT_DIR = path.resolve(root, flagValue('--dir', 'scripts/batches'));
const ONLY = flagValue('--only', '');
const MAX_QUERIES = Number(flagValue('--max-queries', '40'));
const PAGES = Math.max(1, Number(flagValue('--pages', '2')));
const SLEEP_MS = Number(flagValue('--sleep', '1200'));
const TARGET = Number(flagValue('--target', '0'));
const STATE_PATH = path.resolve(
  root,
  flagValue('--state', path.join('scripts/batches', '.bulk-state.json')),
);

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const CLIENT_VERSION = '2.20240701.00.00';

const BLOCKED_TERMS = [
  'nigg',
  'kike',
  'faggot',
  'chink',
  'spic',
  'tranny',
  'retard',
  'heil hitler',
  'sieg heil',
  'white power',
  'gas the',
  'remove kebab',
];

/**
 * Genuine meme subjects, grouped by the folder they belong to. Only subjects
 * that are actually a meme belong here: the folder is intrinsic meme content,
 * so the category alone passes the gate and a wrong subject would smuggle
 * normal music into the vault.
 */
const SUBJECTS = {
  'italian-brainrot': [
    'tralalero tralalero',
    'bombardiro crocodilo',
    'bombardino coccodrillo',
    'tung tung tung sahur',
    'brr brr patapim',
    'capuccino assassino',
    'chimpanzini bananini',
    'ballerina cappuccina',
    'lirili larila',
    'bobrito bandito',
    'boneca ambalabu',
    'trippi troppi',
    'trottolino amoroso',
    'cocofanto elefanto',
    'bombombini gusini',
    'frigo camelo',
    'lober lober',
    'svinino bombondino',
    'italian brainrot',
    'brainrot song',
    'brainrot character',
  ],
  brainrot: [
    'skibidi toilet',
    'skibidi dop dop',
    'cameraman skibidi',
    'speakerman',
    'tvman',
    'astro toilet',
    'trollface',
    'trollge',
    'sigma meme',
    'sigma boy',
    'ohio meme',
    'rizz',
    'gyatt',
    'fanum tax',
    'grimace shake',
    'low taper fade',
    'amogus',
    'goofy ahh',
    'mewing',
    'mogging',
    'looksmaxxing',
    'griddy',
    'sus meme',
    'brainrot meme',
    'rizzler',
    'baby gronk',
    'duke dennis',
    'what the sigma',
  ],
  'meme-district': [
    'meme edit audio',
    'tiktok meme song',
    'cringe song',
    'roblox meme song',
    'minecraft meme song',
    'fnaf song',
    'five nights at freddys song',
    'gacha song',
    'hoodtrap',
    'meme sound',
    'poppy playtime song',
    'huggy wuggy song',
    'garten of banban song',
    'rainbow friends song',
    'doors roblox song',
    'piggy roblox song',
    'baldi song',
    'sonic exe song',
    'fnf song',
    'friday night funkin song',
    'gubby song',
    'rin tin tin',
    'funky ehh',
    'charlie the unicorn',
    "charlies inferno",
    'verity song',
    'deltarune meme',
    'undertale meme',
    'amazing digital circus song',
    'pomni song',
    'digital circus song',
    'npc meme',
  ],
  mashups: [
    'meme mashup',
    '100 songs in 1',
    'every meme song',
    'meme megamix',
    'brainrot mashup',
    'misery x cpr',
    'misery x reese',
    'cpr x misery',
    'pupsies mashup',
    'miguel mashup',
    'diddy mashup',
    'skibidi mashup',
    'italian brainrot mashup',
    'tiktok mashup',
    'mashup meme',
    'meme medley',
    'all memes song',
  ],
  'rap-battles': [
    'meme rap battle',
    'epic rap battles',
    'parody rap battle',
    'animation rap battle',
    'hitler rap battle',
    'netanyahu rap battle',
    'stalin rap battle',
    'mussolini rap battle',
    'kim jong un rap battle',
    'osama rap battle',
    'vader rap battle',
    'trump rap battle',
    'biden rap battle',
    'putin rap battle',
    'dictator rap battle',
    'historical rap battle',
    'country rap battle',
    'rap battle parody',
  ],
  'hava-netanyahu': [
    'hava nagila',
    'netanyahu song',
    'netanyahu parody',
    'hava nagila remix',
    'hava nagila meme',
  ],
  'patriot-warriors': ['patriot warriors', 'patriot warrior song', 'patriot warriors meme'],
  miguel: [
    'miguel funk',
    'mega miguel',
    'miguel phonk',
    'miguel miguel',
    'miguel song',
    'miguel edit',
    'miguel montagem',
  ],
  diddy: ['diddy blud', 'diddy funk', 'diddy meme', 'diddy song', 'diddy party', 'blud meme', 'blud song'],
  misery: [
    'misery pupsies',
    'misery x cpr',
    'misery funk',
    'misery phonk',
    'misery hardtekk',
    'pupsies misery',
    'pupsies song',
    'misery mashup',
    'misery remix',
    'misery edit',
    'misery 1 hour',
  ],
  'neck-hurt': [
    'neck hurt',
    'neck hurts funk',
    'neck hurt mogi',
    'neck hurt remix',
    'neck hurt dj',
    'mango funk',
    'montagem neck hurt',
    'neck hurt phonk',
  ],
  'misery-neck-hurt': [
    'misery neck hurt',
    'misery + neck hurt',
    'pupsies neck hurt',
    'z7 misery',
    'neck hurt misery slowed',
  ],
};

/** Suffixes that turn a subject into a search query. */
const FORMATS = [
  '',
  'slowed',
  'super slowed',
  'ultra slowed',
  'slowed reverb',
  'reverb',
  'sped up',
  'speed up',
  'nightcore',
  'daycore',
  '1 hour',
  '10 hours',
  'loop',
  'extended',
  'remix',
  'mashup',
  'instrumental',
  'cover',
  '8d',
  'bass boosted',
  'tiktok version',
  'edit',
  'hardtekk',
  'hardstyle',
  'phonk',
  'funk',
  'jersey club',
  'flip',
  'bootleg',
  'vip',
  'acapella',
  'meme version',
  'ai cover',
  'full song',
];

/** Titles kept for a folder must contain one of these. */
const ANY = {
  'misery-neck-hurt': ['misery', 'pupsies', 'neck hurt', 'neckhurt', 'mango funk'],
  misery: ['misery', 'pupsies'],
  'neck-hurt': ['neck hurt', 'neckhurt', 'mango funk'],
  miguel: ['miguel phonk', 'miguel funk', 'mega miguel', 'miguel montagem', 'ay miguel', 'miguel miguel'],
  diddy: ['diddy blud', 'blud', 'diddy funk', 'diddy phonk', 'diddy meme', 'montagem diddy', 'lethal ape'],
  'italian-brainrot': [
    'tralalero',
    'bombardiro',
    'bombardino',
    'sahur',
    'patapim',
    'capuccino',
    'chimpanzini',
    'bananini',
    'cappuccina',
    'lirili',
    'bobrito',
    'ambalabu',
    'trippi',
    'trottolino',
    'cocofanto',
    'bombombini',
    'frigo',
    'lober',
    'svinino',
    'brainrot',
  ],
  brainrot: [
    'skibidi',
    'cameraman',
    'speakerman',
    'tvman',
    'astro toilet',
    'trollface',
    'trollge',
    'sigma',
    'ohio',
    'goofy',
    'rizz',
    'gyatt',
    'fanum',
    'grimace',
    'taper fade',
    'amogus',
    'among us',
    'mewing',
    'mogging',
    'looksmax',
    'griddy',
    'brainrot',
    'gronk',
    'duke dennis',
  ],
  'meme-district': [
    'meme',
    'cringe',
    'roblox',
    'minecraft',
    'fnaf',
    'five nights',
    'gacha',
    'hoodtrap',
    'poppy playtime',
    'huggy',
    'banban',
    'rainbow friends',
    'friday night funkin',
    'fnf',
    'gubby',
    'rin tin',
    'funky ehh',
    "charlie's inferno",
    'charlies inferno',
    'charlie the unicorn',
    'verity',
    'deltarune',
    'undertale',
    'pomni',
    'digital circus',
    'baldi',
  ],
  mashups: ['mashup', 'in 1', 'megamix', 'medley', 'memes'],
  'rap-battles': ['rap battle', 'epic rap', 'diss', 'parody rap'],
  'hava-netanyahu': ['hava nagila', 'nagila', 'netanyahu'],
  'patriot-warriors': ['patriot warriors', 'patriot warrior'],
};

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return fallback;
  }
}

function loadState() {
  return readJson(STATE_PATH, { done: [], rows: 0 });
}

function saveState(state) {
  fs.writeFileSync(STATE_PATH, `${JSON.stringify(state, null, 2)}\n`);
}

function isBlocked(text) {
  const low = text.toLowerCase();
  return BLOCKED_TERMS.some((term) => low.includes(term));
}

/** Decode the JSON string escapes YouTube puts in titles. */
function decode(raw) {
  try {
    return JSON.parse(`"${raw}"`);
  } catch {
    return raw;
  }
}

const VIDEO_RE = /"videoRenderer":\{"videoId":"([A-Za-z0-9_-]{11})"/g;
const TOKEN_RE = /"continuationCommand":\{"token":"([^"]+)"/g;

/**
 * Match a discovery term against a title. Single words get word boundaries so
 * "blud" does not match "YUNGBLUD" and "diddy" does not match "Diddybopping".
 */
const TERM_RE_CACHE = new Map();
function matchesTerm(low, term) {
  let re = TERM_RE_CACHE.get(term);
  if (!re) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    re = /\s/.test(term) ? new RegExp(escaped) : new RegExp(`\\b${escaped}\\b`);
    TERM_RE_CACHE.set(term, re);
  }
  return re.test(low);
}

function parseVideos(payload) {
  const found = [];
  const seen = new Set();
  for (const match of payload.matchAll(VIDEO_RE)) {
    const id = match[1];
    if (seen.has(id)) continue;
    seen.add(id);
    const window = payload.slice(match.index, match.index + 4000);

    const runTitle = window.match(/"title":\{"runs":\[\{"text":"((?:[^"\\]|\\.)*)"/);
    const simpleTitle = window.match(/"title":\{"simpleText":"((?:[^"\\]|\\.)*)"/);
    const lazyTitle = window.match(/"text":"((?:[^"\\]|\\.)*)"/);
    const title = decode((runTitle ?? simpleTitle ?? lazyTitle)?.[1] ?? '');

    const owner =
      window.match(/"ownerText":\{"runs":\[\{"text":"((?:[^"\\]|\\.)*)"/) ??
      window.match(/"longBylineText":\{"runs":\[\{"text":"((?:[^"\\]|\\.)*)"/);
    const artist = owner ? decode(owner[1]) : '';

    if (!title) continue;
    found.push({ youtubeId: id, title, artist });
  }
  return found;
}

function parseContinuation(payload) {
  const tokens = [...payload.matchAll(TOKEN_RE)].map((match) => match[1]);
  return tokens.find((token) => token) ?? '';
}

function searchUrl(query) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}&hl=en`;
}

async function fetchPage(url) {
  const res = await fetch(url, {
    headers: { 'user-agent': UA, 'accept-language': 'en-US,en;q=0.9' },
    signal: AbortSignal.timeout(25000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

async function fetchContinuation(token) {
  const res = await fetch('https://www.youtube.com/youtubei/v1/search?prettyPrint=false', {
    method: 'POST',
    headers: {
      'user-agent': UA,
      'content-type': 'application/json',
      'accept-language': 'en-US,en;q=0.9',
    },
    body: JSON.stringify({
      context: { client: { clientName: 'WEB', clientVersion: CLIENT_VERSION, hl: 'en', gl: 'US' } },
      continuation: token,
    }),
    signal: AbortSignal.timeout(25000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

async function withRetry(task, label) {
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      return await task();
    } catch (error) {
      lastError = error;
      console.log(`  retry ${attempt} ${label}: ${error.message}`);
      await new Promise((resolve) => setTimeout(resolve, attempt * 4000));
    }
  }
  throw lastError;
}

function tagsFor(title, category) {
  const low = title.toLowerCase();
  const tags = new Set([category]);
  if (low.includes('mashup')) tags.add('mashup');
  if (low.includes('slowed')) tags.add('slowed');
  if (low.includes('reverb')) tags.add('reverb');
  if (low.includes('sped up') || low.includes('speed up')) tags.add('sped up');
  if (low.includes('remix')) tags.add('remix');
  if (low.includes('1 hour') || low.includes('1hour')) tags.add('1 hour');
  if (low.includes('phonk')) tags.add('phonk');
  if (low.includes('funk')) tags.add('funk');
  if (low.includes('nightcore')) tags.add('nightcore');
  return [...tags];
}

function slugify(value, limit = 32) {
  return (
    String(value)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, limit) || 'track'
  );
}

function buildQueries(categories) {
  const queries = [];
  // Formats outer, subjects inner: an early run covers every subject shallowly
  // instead of exhausting one subject's long tail before touching the next.
  for (const format of FORMATS) {
    for (const category of categories) {
      for (const subject of SUBJECTS[category] ?? []) {
        queries.push({ category, query: format ? `${subject} ${format}` : subject });
      }
    }
  }
  return queries;
}

async function main() {
  const categories = (ONLY ? ONLY.split(',') : Object.keys(SUBJECTS)).filter((c) => SUBJECTS[c]);
  if (!categories.length) throw new Error(`No subjects for "${ONLY}".`);

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const state = loadState();
  const done = new Set(state.done);

  // Existing rows per category, and every id we already know about. Seed with
  // the live catalog so discovery never re-queues a video the site already has.
  const rowsByCategory = {};
  const knownIds = new Set();
  const usedSlugs = new Set();
  let catalogRows = [];
  try {
    catalogRows = parseTracks(fs.readFileSync(TRACKS_PATH, 'utf8'));
  } catch {
    catalogRows = [];
  }
  for (const row of catalogRows) {
    knownIds.add(row.youtubeId);
    usedSlugs.add(row.id);
  }
  for (const category of categories) {
    const file = path.join(OUT_DIR, `${category}.json`);
    const rows = readJson(file, []);
    rowsByCategory[category] = Array.isArray(rows) ? rows : [];
    for (const row of rowsByCategory[category]) {
      knownIds.add(row.youtubeId);
      if (row.id) usedSlugs.add(row.id);
    }
  }

  const queue = buildQueries(categories).filter(({ query }) => !done.has(query));
  console.log(
    `Categories: ${categories.join(', ')}\n` +
      `Queries: ${queue.length} pending, ${done.size} already done, ${PAGES} page(s) each.`,
  );

  let processed = 0;
  let added = 0;
  const startedAt = Date.now();

  for (const { category, query } of queue.slice(0, MAX_QUERIES)) {
    const any = ANY[category] ?? [];
    const rows = rowsByCategory[category];
    let kept = 0;

    try {
      let payload = await withRetry(() => fetchPage(searchUrl(query)), query);
      for (let page = 0; page < PAGES; page += 1) {
        for (const video of parseVideos(payload)) {
          if (knownIds.has(video.youtubeId)) continue;
          if (isBlocked(video.title)) continue;
          const low = video.title.toLowerCase();
          if (!any.some((word) => matchesTerm(low, word))) continue;
          knownIds.add(video.youtubeId);
          let id = `${category}-${slugify(video.title)}`;
          let n = 2;
          while (usedSlugs.has(id)) id = `${category}-${slugify(video.title, 28)}-${n++}`;
          usedSlugs.add(id);
          rows.push({
            id,
            title: video.title,
            artist: video.artist || 'Unknown',
            youtubeId: video.youtubeId,
            category,
            tags: tagsFor(video.title, category),
          });
          kept += 1;
        }
        if (page + 1 >= PAGES) break;
        const token = parseContinuation(payload);
        if (!token) break;
        await new Promise((resolve) => setTimeout(resolve, SLEEP_MS));
        payload = await withRetry(() => fetchContinuation(token), `${query} p${page + 2}`);
      }
    } catch (error) {
      console.log(`  skipped "${query}": ${error.message}`);
    }

    done.add(query);
    processed += 1;
    added += kept;
    rowsByCategory[category] = rows;

    // Persist after every query so a crash costs at most one query.
    fs.writeFileSync(path.join(OUT_DIR, `${category}.json`), `${JSON.stringify(rows, null, 2)}\n`);
    state.done = [...done];
    state.rows = (state.rows ?? 0) + kept;
    saveState(state);

    const elapsed = Math.round((Date.now() - startedAt) / 1000);
    console.log(`  [${processed}/${Math.min(queue.length, MAX_QUERIES)} ${elapsed}s] ${category}: "${query}" +${kept} (${rows.length})`);

    if (TARGET && added >= TARGET) {
      console.log(`Reached target of ${TARGET} new rows; stopping.`);
      break;
    }

    await new Promise((resolve) => setTimeout(resolve, SLEEP_MS));
  }

  console.log('\nSummary');
  for (const category of categories) {
    console.log(`  ${category}: ${rowsByCategory[category].length} rows on disk`);
  }
  console.log(`  new rows this run: ${added}`);
  console.log(`  queries done: ${done.size}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
