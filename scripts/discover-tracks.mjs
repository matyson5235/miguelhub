#!/usr/bin/env node
/**
 * Find candidate YouTube tracks with YouTube search and write batch files.
 *
 * It reads the public search page, keeps the videos whose title fits the
 * folder, and writes one JSON file per folder to scripts/batches/.
 * Nothing is added to the site here: scripts/import-batch.mjs checks each
 * video with oEmbed and writes the review checklist.
 *
 * Usage: node scripts/discover-tracks.mjs [--dir scripts/batches] [--only mashups]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const flagValue = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const OUT_DIR = path.resolve(root, flagValue('--dir', 'scripts/batches'));
const SLEEP_MS = Number(flagValue('--sleep', '2500'));
const ONLY = flagValue('--only', '');

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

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
 * Each folder lists search queries and the words a title must contain.
 * `any` keeps the folder on topic; a title with no match is dropped.
 */
const PLAN = [
  {
    category: 'mashups',
    any: ['mashup', 'in 1', 'x ', ' vs ', 'megamix', 'mix'],
    queries: [
      'meme mashup',
      '100 in 1 song mashup',
      'industry baby x mashup',
      'misery x mashup',
      'bohemian rhapsody x misery',
      '15 in 1 mashup',
      'every meme song mashup',
      'verity x misery mashup',
      'ggez x mashup',
      'charlies inferno mashup',
    ],
  },
  {
    category: 'rap-battles',
    any: ['rap battle', 'battle', 'vs ', 'diss'],
    queries: [
      'animation vs anything rap battle',
      'epic rap battles of history',
      'meme rap battle',
      'rap battle parody',
      'friday night funkin rap battle',
      'cartoon rap battle',
    ],
  },
  {
    category: 'meme-district',
    any: ['meme district', 'hoodtrap', 'meme'],
    queries: [
      'meme district song',
      'hoodtrap meme',
      'hoodtrap phonk',
      'meme hoodtrap remix',
      'hoodtrap type beat',
    ],
  },
  {
    category: 'italian-brainrot',
    any: ['brainrot', 'tralalero', 'bombardiro', 'sahur', 'brainrot', 'capuccino', 'bombardino'],
    queries: [
      'italian brainrot funk',
      'tralalero tralala phonk',
      'bombardiro crocodilo funk',
      'tung tung tung sahur funk',
      'brainrot animals meme funk',
      'capuccino assassino song',
      'brr brr patapim song',
      'italian brainrot song',
    ],
  },
  {
    category: 'miguel',
    any: ['miguel'],
    queries: [
      'miguel phonk',
      'montagem miguel',
      'miguel funk',
      'miguel phonk slowed',
      'miguel miguel phonk',
      'mc a-store matadota miguel',
    ],
  },
  {
    category: 'neck-hurt',
    any: ['neck hurt', 'neckhurt', 'mango funk'],
    queries: [
      'neck hurt funk',
      'montagem neck hurt mango funk',
      'neck hurts dj melon',
      'neck hurt remix',
      'neck hurt funk sped up',
      'neck hurt ultra slowed',
      'neck hurt super slowed',
      'neck hurt hardstyle',
      'neck hurt phonk',
      'neckhurt funk',
      'neck hurt extended',
      'neck hurt x miguel',
      'neck hurt brazilian phonk',
      'neck hurt 1 hour',
    ],
  },
  {
    category: 'diddy',
    any: ['diddy'],
    queries: [
      'diddy blud funk',
      'montagem diddy blud',
      "diddy's car song",
      'diddy blud phonk',
      'nice try diddy montagem',
      "diddy's car resurrected",
    ],
  },
  {
    category: 'misery',
    any: ['misery', 'pupsies'],
    queries: [
      'misery pupsies',
      'misery funk',
      'misery phonk remix',
      'misery x cpr',
      'misery hardtekk',
      'misery brazilian phonk',
      'misery hardstyle',
      'misery slowed reverb',
      'misery sped up',
      'misery nightcore',
      'misery 1 hour',
      'pupsies misery mashup',
      'misery x miguel',
      'misery jersey club',
      'misery ultra slowed',
      'misery extended',
    ],
  },
  {
    category: 'misery-neck-hurt',
    any: ['misery', 'pupsies', 'neck hurt', 'neckhurt', 'mango funk'],
    queries: [
      'misery neck hurt',
      'misery x neck hurt',
      'misery neck hurt slowed',
      'misery neck hurt remix',
      'misery neck hurt funk',
      'misery neck hurt phonk',
      'misery neck hurt mashup',
      'pupsies neck hurt',
      'misery slowed neck hurt remix',
      'neck hurt slowed remix',
      'neck hurt hardtekk',
      'misery hardtekk',
    ],
  },
  {
    category: 'phonk',
    any: ['phonk', 'funk', 'montagem', 'hardtekk'],
    queries: [
      'brazilian phonk',
      'phonk mix',
      'hardtekk',
      'aggressive phonk',
      'funk montagem phonk',
      'montagem phonk 2026',
      'dark brazilian phonk',
    ],
  },
  {
    category: 'slowed',
    any: ['slowed', 'reverb', 'nightcore', 'daycore'],
    queries: [
      'brazilian phonk slowed reverb',
      'phonk slowed',
      'funk slowed reverb',
      'miguel phonk slowed reverb',
      'montagem slowed',
      'phonk super slowed',
    ],
  },
];

/** Second search wave per folder, run after the first wave was imported. */
const WAVE2 = {
  mashups: [
    'fnaf mashup song',
    'minecraft mashup song',
    'songs but every',
    '20 songs mashup',
    'tiktok mashup 2026',
    'crossover mashup meme',
    'misery x 40 songs',
    'every song in one',
  ],
  'rap-battles': [
    'eddiefrb rap battle',
    'freshy kanal rap battle',
    'fnaf rap battle',
    'undertale rap battle',
    'roblox rap battle',
  ],
  'meme-district': [
    'meme songs 2026',
    'meme playlist phonk',
    'viral meme song',
    'tiktok meme song',
    'meme bass boosted',
  ],
  'italian-brainrot': [
    'italian brainrot meme song',
    'brainrot phonk',
    'tung tung sahur remix',
    'bombardiro crocodilo remix',
    'chimpanzini bananini song',
    'italian brainrot mix',
  ],
  miguel: [
    'miguel phonk 1 hour',
    'miguel funk remix',
    'montagem miguel slowed',
    'miguel phonk mashup',
    'matadota miguel',
  ],
  'neck-hurt': [
    'neck hurt funk 1 hour',
    'neck hurt phonk',
    'neck hurt slowed',
    'mango funk remix',
    'neck hurts hardtekk',
  ],
  diddy: [
    'diddy blud remix',
    'diddy blud 1 hour',
    'diddy car remix',
    'montagem nice try diddy sped up',
    'diddy blud hardtekk',
  ],
  misery: [
    'misery pupsies 1 hour',
    'misery slowed reverb',
    'misery x 20 songs',
    'pupsies misery sped up',
    'misery remix tiktok',
  ],
  'misery-neck-hurt': [
    'misery x neck hurt 1 hour',
    'neck hurt misery super slowed',
    'misery neck hurt ultra slowed',
    'pupsies neck hurt remix',
    'misery neck hurt hardstyle',
    'misery neck hurt jersey club',
    'misery neck hurt tiktok version',
    'neck hurt x misery mashup',
    "misery x cpr x reese's puffs",
    'misery pupsies hardstyle',
    'misery pupsies jersey club',
    'misery 8d audio',
    'misery bass boosted',
    'misery nightcore',
    'montagem neck hurt',
    'montagem neck hurt slowed',
    'neck hurt 10 hours',
    'neck hurt loop',
    'neck hurt bass boosted',
    'pupsies misery 1 hour',
    'pupsies misery nightcore',
  ],
  phonk: [
    'phonk 2026',
    'phonk edit songs',
    'hard phonk mix',
    'brazilian funk mix',
    'phonk tiktok viral',
    'gym phonk',
  ],
  slowed: [
    'slowed reverb songs',
    'super slowed phonk',
    'funk slowed',
    'phonk nightcore',
    'slowed and reverb mashup',
    'ultra slowed funk',
  ],
};

/** Third search wave: comedy rap battles between leaders and dictators. */
const WAVE3 = {
  'rap-battles': [
    'hitler vs vader rap battle',
    'hitler rap battle',
    'netanyahu rap battle',
    'benjamin netanyahu parody song',
    'hitler vs netanyahu',
    'epic rap battles hitler',
    'rap battle dictators',
    'rap battle politicians',
    'mussolini rap battle',
    'stalin rap battle',
    'kim jong un rap battle',
    'osama bin laden rap battle',
  ],
};

for (const plan of PLAN) {
  plan.queries.push(...(WAVE2[plan.category] ?? []));
  plan.queries.push(...(WAVE3[plan.category] ?? []));
}

const slugged_ids = new Set();

function isBlocked(text) {
  const low = text.toLowerCase();
  return BLOCKED_TERMS.some((term) => low.includes(term));
}

function textOf(window) {
  const match = window.match(/"text":"((?:[^"\\]|\\.)*)"/);
  return match ? match[1].replace(/\\"/g, '"').replace(/\\\\/g, '\\') : '';
}

function parseSearchPage(html) {
  const found = [];
  const seen = new Set();
  const re = /"videoRenderer":\{"videoId":"([A-Za-z0-9_-]{11})"/g;
  let match;
  while ((match = re.exec(html)) !== null) {
    const id = match[1];
    if (seen.has(id)) continue;
    seen.add(id);
    const window = html.slice(match.index, match.index + 4000);
    const title = textOf(window);
    const channelMatch = window.match(/"ownerText":\{"runs":\[\{"text":"((?:[^"\\]|\\.)*)"/);
    const channel = channelMatch ? channelMatch[1].replace(/\\"/g, '"') : '';
    if (!title) continue;
    found.push({ youtubeId: id, title, artist: channel });
  }
  return found;
}

async function searchOnce(query) {
  const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}&hl=en`;
  const res = await fetch(url, {
    headers: { 'user-agent': UA, 'accept-language': 'en-US,en;q=0.9' },
    signal: AbortSignal.timeout(25000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for "${query}"`);
  return parseSearchPage(await res.text());
}

async function search(query) {
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      return await searchOnce(query);
    } catch (error) {
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, attempt * 8000));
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
  return [...tags];
}

function slugify(value, limit = 40) {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, limit) || 'track'
  );
}

async function main() {
  const plans = ONLY ? PLAN.filter((plan) => plan.category === ONLY) : PLAN;
  if (!plans.length) throw new Error(`Unknown --only value "${ONLY}"`);
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const summary = [];
  for (const plan of plans) {
    const file = path.join(OUT_DIR, `${plan.category}.json`);
    // Keep the tracks found by an earlier wave.
    let rows = [];
    if (fs.existsSync(file)) {
      try {
        rows = JSON.parse(fs.readFileSync(file, 'utf8'));
      } catch {
        rows = [];
      }
    }
    const ids = new Set(rows.map((row) => row.youtubeId));
    for (const query of plan.queries) {
      let results = [];
      try {
        results = await search(query);
      } catch (error) {
        console.log(`  skipped "${query}": ${error.message}`);
        continue;
      }
      let kept = 0;
      for (const item of results) {
        const low = item.title.toLowerCase();
        if (ids.has(item.youtubeId)) continue;
        if (isBlocked(item.title)) continue;
        if (!plan.any.some((word) => low.includes(word))) continue;
        ids.add(item.youtubeId);
        kept += 1;
        rows.push({
          title: item.title,
          artist: item.artist || 'Unknown',
          youtubeId: item.youtubeId,
          category: plan.category,
          tags: tagsFor(item.title, plan.category),
        });
      }
      console.log(`  ${plan.category}: "${query}" -> ${kept} new`);
      await new Promise((resolve) => setTimeout(resolve, SLEEP_MS));
    }

    let n = 2;
    const slugged = rows.map((row) => {
      let id = `${row.category}-${slugify(row.title, 32)}`;
      while (slugged_ids.has(id)) id = `${row.category}-${slugify(row.title, 30)}-${n++}`;
      slugged_ids.add(id);
      return { ...row, id };
    });
    void n;
    fs.writeFileSync(file, `${JSON.stringify(slugged, null, 2)}\n`);
    summary.push([plan.category, slugged.length]);
    console.log(`${plan.category}: wrote ${slugged.length} tracks to ${path.relative(root, file)}`);
  }

  console.log('\nSummary');
  for (const [category, count] of summary) console.log(`  ${category}: ${count}`);
  console.log(`  total: ${summary.reduce((sum, [, count]) => sum + count, 0)}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
