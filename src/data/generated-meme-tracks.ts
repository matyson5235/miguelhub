/**
 * Deterministic, fully fictional meme catalog.
 *
 * Every entry here is generated from meme subjects (Neck Hurt, Miguel Funk,
 * Misery and their close variants) combined with meme edit formats. None of
 * these are real songs, real artists, or real YouTube videos: the catalog is
 * synthesized in the browser and stored with a deterministic `synthetic` id.
 *
 * The catalog is virtual: this module never builds 100,000 objects up front.
 * It keeps small numeric descriptors per index and materializes a `Track`
 * only when a card, queue item, or test asks for one. Filtering and search
 * work directly on the descriptors, so mobile startup stays cheap.
 */

import type { Category, SubFilterId, Track } from './tracks';

export const GENERATED_TRACK_COUNT = 100_000;

export const SYNTHETIC_CATEGORY_IDS: readonly Category[] = [
  'neck-hurt',
  'miguel',
  'misery',
  'misery-neck-hurt',
];

interface Subject {
  text: string;
  category: Category;
  tags: string[];
}

const SUBJECTS: Subject[] = [
  { text: 'NECK HURT', category: 'neck-hurt', tags: ['neck hurt', 'funk'] },
  { text: 'NECK HURT FUNK', category: 'neck-hurt', tags: ['neck hurt', 'funk'] },
  { text: 'NECK HURT MONTAGEM', category: 'neck-hurt', tags: ['neck hurt', 'montagem'] },
  { text: 'MIGUEL FUNK', category: 'miguel', tags: ['miguel', 'funk'] },
  { text: 'MIGUEL PHONK', category: 'miguel', tags: ['miguel', 'phonk'] },
  { text: 'MONTAGEM MIGUEL', category: 'miguel', tags: ['miguel', 'montagem'] },
  { text: 'AY MIGUEL', category: 'miguel', tags: ['miguel', 'ay miguel'] },
  { text: 'MISERY EDIT', category: 'misery', tags: ['misery', 'edit'] },
  { text: 'MISERY x PUPSIES', category: 'misery', tags: ['misery', 'pupsies'] },
  { text: 'MISERY x NECK HURT', category: 'misery-neck-hurt', tags: ['misery', 'neck hurt'] },
  { text: 'MISERY NECK HURT', category: 'misery-neck-hurt', tags: ['misery', 'neck hurt'] },
  { text: 'NECK HURT MANGO FUNK', category: 'neck-hurt', tags: ['mango funk', 'neck hurt'] },
];

const PREFIXES: string[] = [
  '', 'MONTAGEM ', 'BRAZILIAN ', 'ULTRA ', 'MEGA ', 'HYPER ', 'TURBO ', 'SUPER ',
  'CHAOTIC ', 'CRUNCHY ', 'GOOFY ', 'SIGMA ', 'SKIBIDI ', 'OHIO ', 'BRAINROT ',
  'TROLL ', 'CURSED ', 'FORBIDDEN ', 'SECRET ', 'LEAKED ', 'UNRELEASED ', 'BOOTLEG ',
  'ANCIENT ', 'MIDNIGHT ', '3AM ', 'TOILET ', 'FRIDGE ', 'MICROWAVE ', 'ELEVATOR ',
  'WALMART ', 'MCDONALDS ', 'DISCORD ', 'TIKTOK ', 'ROBLOX ', 'MINECRAFT ',
  'FORTNITE ', 'AMONG US ', 'FNAF ', 'DELTARUNE ', 'UNDERTALE ', 'SHREK ',
  'SPONGEBOB ', 'MARIO ', 'SONIC ', 'PEPE ', 'DOGE ', 'CHEEMS ', 'GOBLIN ',
  'WIZARD ', 'NINJA ', 'PIRATE ', 'COWBOY ', 'ROBOT ', 'ALIEN ', 'GHOST ',
  'DEMON ', 'VIKING ', 'SAMURAI ', 'CLOWN ', 'ZOMBIE ', 'SKELETON ', 'DRAGON ',
  'SHARK ', 'BEAR ', 'MONKEY ', 'PENGUIN ', 'OCTOPUS ', 'CACTUS ', 'POTATO ',
  'ONION ', 'GARLIC ', 'BANANA ', 'CHEESE ', 'PICKLE ', 'TOAST ', 'NOODLE ',
  'TACO ', 'PIZZA ', 'BURGER ', 'DONUT ', 'COOKIE ', 'CANDY ', 'SODA ',
  'COFFEE ', 'ENERGY ', 'MONSTER ', 'VOID ', 'NEON ', 'RETRO ', 'GLITCH ',
  'ERROR ', '404 ', 'VHS ', 'DVD ', 'FLOPPY ', 'NOKIA ', 'TAMAGOTCHI ', 'FAX ',
];

const SUFFIXES: string[] = [
  '', ' (Slowed)', ' (Super Slowed)', ' (Ultra Slowed)', ' (Sped Up)', ' (Nightcore)',
  ' (Reverb)', ' (8D Audio)', ' (Bass Boosted)', ' (1 Hour)', ' (10 Hour)', ' (Loop)',
  ' (Hardtekk)', ' (Phonk)', ' (Funk)', ' (Montagem)', ' (Brazilian Phonk)',
  ' (Krushfunk)', ' (Cathedral)', ' (Overdrive)', ' (Jersey Club)', ' (Mashup)',
  ' (Edit)', ' (Remix)', ' (TikTok Version)', ' (Viral)', ' (Slowed + Reverb)',
  ' (Sped Up + Reverb)', ' (Ultra Slowed + Reverb)', ' (Extended)', ' (Short)',
  ' (Instrumental)', ' (8-bit)', ' (Bass Only)', ' (Vocal Only)', ' (Demo)',
  ' (Bootleg)', ' (Leaked)', ' (Unfinished)', ' (Deluxe)', ' (Ultra)', ' (Mega)',
  ' (Mini)', ' (Reverse)', ' (Chopped)', ' (Screwed)', ' (Slowed & Reverb)',
  ' (10 Hours)', ' (Full Version)', ' (Radio Edit)', ' (Club Mix)', ' (Bass Mix)',
  ' (Hard Version)', ' (Soft Version)', ' (Angry Version)', ' (Sad Version)',
  ' (Cursed Version)', ' (Goofy Version)', ' (Sigma Version)', ' (Ohio Version)',
  ' (Brainrot Version)', ' (Troll Version)', ' (Pupsies Version)', ' (Blud Version)',
  ' (2 AM Version)', ' (3 AM Version)', ' (Loud Version)', ' (Quiet Version)',
  ' (Fast Version)', ' (Slow Version)', ' (Glitch Version)', ' (VHS Version)',
  ' (8D Version)', ' (Bass Boost)', ' (Night Drive)', ' (Car Version)',
  ' (School Bus Version)', ' (Kitchen Version)', ' (Parking Lot Version)',
  ' (Rooftop Version)', ' (Basement Version)', ' (Attic Version)', ' (Cave Version)',
  ' (Space Version)', ' (Moon Version)', ' (Mars Version)', ' (Void Version)',
  ' (Portal Version)', ' (Lore Version)', ' (Prophecy Version)', ' (Curse Version)',
  ' (Anthem Version)', ' (Parade Version)', ' (Circus Version)', ' (Rave Version)',
  ' (Festival Version)', ' (Encore Version)', ' (Finale Version)', ' (Credits Version)',
];

const ARTISTS: string[] = [
  'DJ Mango', 'DJ Neckhurt', 'MC Neck Hurt', 'DJ Miguel 404', 'MC Pupsies',
  'prod. Misery', 'DJ Blud', 'MC Matadora', 'DJ Funky Ehh', 'MC Gubby',
  'DJ Rin Tin Tin', 'DJ Mango Funk', 'DJ Miguel Phonk', 'MC Misery', 'DJ Ohio',
  'MC Sigma', 'DJ Brainrot', 'MC Skibidi', 'DJ Trollge', 'MC Sahur',
  'DJ Tralalero', 'MC Bombardiro', 'DJ Patapim', 'MC Banana', 'DJ Pickle',
  'MC Toaster', 'DJ Microwave', 'MC Fridge', 'DJ Elevator', 'MC Parking Lot',
  'DJ Glitch', 'MC VHS', 'DJ 404', 'MC Nokia', 'DJ Tamagotchi', 'MC Floppy',
  'DJ Goblin', 'MC Wizard', 'DJ Ninja', 'MC Cowboy', 'DJ Robot', 'MC Alien',
  'DJ Ghost', 'MC Demon', 'DJ Viking', 'MC Samurai', 'DJ Clown', 'MC Zombie',
  'DJ Skeleton', 'MC Dragon', 'DJ Shark', 'MC Penguin', 'DJ Cactus', 'MC Potato',
  'DJ Onion', 'MC Garlic', 'DJ Cheese', 'MC Noodle', 'DJ Taco', 'MC Pizza',
  'DJ Donut', 'MC Cookie', 'DJ Coffee', 'MC Energy', 'DJ Void', 'MC Neon',
  'DJ Retro', 'MC Error', 'DJ Groove', 'MC Rumble', 'DJ Stomp', 'MC Crunch',
  'DJ Bass', 'MC Reverb', 'DJ Slowed', 'MC Sped Up', 'DJ Nightcore', 'MC Loop',
  'DJ Mashup', 'MC Edit', 'DJ Remix', 'MC Bootleg', 'DJ Leak', 'MC Demo',
  'DJ Phantom', 'MC Shadow', 'DJ Blizzard', 'MC Thunder', 'DJ Volcano', 'MC Comet',
  'DJ Nebula', 'MC Portal', 'DJ Dimension', 'MC Multiverse', 'DJ Timeline', 'MC Lore',
];

const NORMAL_CONTENT_WORDS = [
  'podcast', 'audiobook', 'sermon', 'lecture', 'documentary', 'news report',
  'study music', 'lofi study', 'sleep music', 'white noise', 'rain sounds',
  'asmr', 'meditation', 'full album', 'top 40', 'tutorial', 'how to', 'unboxing',
  'walkthrough', 'gameplay', 'movie trailer', 'tv show', 'sports highlights',
  'stock market', 'cooking recipe', 'workout plan', 'type beat', 'soundtrack',
  'film score', 'gym', 'lifting',
];

/** Format keywords that also become filterable tags. */
const FORMAT_TAGS: [RegExp, string][] = [
  [/slowed/i, 'slowed'],
  [/sped up|nightcore/i, 'sped up'],
  [/reverb/i, 'reverb'],
  [/remix/i, 'remix'],
  [/edit/i, 'edit'],
  [/mashup/i, 'mashup'],
  [/1 hour|10 hour/i, '1 hour'],
  [/phonk/i, 'phonk'],
  [/funk/i, 'funk'],
  [/montagem/i, 'montagem'],
  [/hardtekk/i, 'hardtekk'],
  [/8d/i, '8d'],
];

const PREFIX_LOWER = PREFIXES.map((value) => value.toLowerCase());
const SUBJECT_LOWER = SUBJECTS.map((value) => value.text.toLowerCase());
const SUFFIX_LOWER = SUFFIXES.map((value) => value.toLowerCase());
const ARTIST_LOWER = ARTISTS.map((value) => value.toLowerCase());
const SUBJECT_TAGS_LOWER = SUBJECTS.map((value) => value.tags.map((tag) => tag.toLowerCase()));

/** Bit flags matching the sub-filter chips in tracks.ts. */
const SUBFILTER_BITS: Record<Exclude<SubFilterId, 'all'>, number> = {
  slowed: 1,
  'sped-up': 2,
  remix: 4,
  hour: 8,
  mashup: 16,
};

function hashString(value: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function dedupe(values: string[]): string[] {
  return [...new Set(values)];
}

function subfilterMaskForText(low: string): number {
  let mask = 0;
  if (/slowed|slow|daycore|reverb/.test(low)) mask |= SUBFILTER_BITS.slowed;
  if (/sped up|speed up|speedup|nightcore/.test(low)) mask |= SUBFILTER_BITS['sped-up'];
  if (/remix|edit|cover/.test(low)) mask |= SUBFILTER_BITS.remix;
  if (/1 hour|1hour|one hour|10 hour/.test(low)) mask |= SUBFILTER_BITS.hour;
  if (/mashup/.test(low)) mask |= SUBFILTER_BITS.mashup;
  return mask;
}

const PREFIX_MASK = PREFIX_LOWER.map(subfilterMaskForText);
const SUBJECT_MASK = SUBJECT_LOWER.map(subfilterMaskForText);
const SUFFIX_MASK = SUFFIX_LOWER.map(subfilterMaskForText);

interface SyntheticIndex {
  subject: Uint8Array;
  prefix: Uint8Array;
  suffix: Uint8Array;
  artist: Uint8Array;
  subfilter: Uint8Array;
  byCategory: Map<Category, Int32Array>;
}

let indexCache: SyntheticIndex | null = null;

/**
 * Build compact per-index descriptors once. This is a tight numeric loop over
 * 100k entries with no object or string allocation (~5ms on a phone).
 */
function ensureIndex(): SyntheticIndex {
  if (indexCache) return indexCache;
  const prefixLen = PREFIXES.length;
  const subjectLen = SUBJECTS.length;
  const subject = new Uint8Array(GENERATED_TRACK_COUNT);
  const prefix = new Uint8Array(GENERATED_TRACK_COUNT);
  const suffix = new Uint8Array(GENERATED_TRACK_COUNT);
  const artist = new Uint8Array(GENERATED_TRACK_COUNT);
  const subfilter = new Uint8Array(GENERATED_TRACK_COUNT);
  const categoryCounts = new Map<Category, number>();
  const categoryLists = new Map<Category, number[]>();

  for (let i = 0; i < GENERATED_TRACK_COUNT; i += 1) {
    const scrambled = (i * 7919 + 104729) % GENERATED_TRACK_COUNT;
    const si = scrambled % subjectLen;
    const pi = Math.floor(scrambled / subjectLen) % prefixLen;
    const xi = Math.floor(scrambled / (subjectLen * prefixLen)) % SUFFIXES.length;
    const ai = (scrambled * 31 + 7) % ARTISTS.length;
    subject[i] = si;
    prefix[i] = pi;
    suffix[i] = xi;
    artist[i] = ai;
    subfilter[i] = PREFIX_MASK[pi] | SUBJECT_MASK[si] | SUFFIX_MASK[xi];

    const category = SUBJECTS[si].category;
    categoryCounts.set(category, (categoryCounts.get(category) ?? 0) + 1);
    let list = categoryLists.get(category);
    if (!list) {
      list = [];
      categoryLists.set(category, list);
    }
    list.push(i);
  }

  const byCategory = new Map<Category, Int32Array>();
  for (const [category, list] of categoryLists) {
    byCategory.set(category, Int32Array.from(list));
  }

  indexCache = { subject, prefix, suffix, artist, subfilter, byCategory };
  return indexCache;
}

/** Deterministic synthetic track for a catalog index (0-based). */
export function syntheticTrackAt(index: number): Track {
  if (!Number.isInteger(index) || index < 0 || index >= GENERATED_TRACK_COUNT) {
    throw new RangeError(`Synthetic track index out of range: ${index}`);
  }
  const data = ensureIndex();
  const si = data.subject[index];
  const pi = data.prefix[index];
  const xi = data.suffix[index];
  const ai = data.artist[index];
  const subj = SUBJECTS[si];
  const title = `${PREFIXES[pi]}${subj.text}${SUFFIXES[xi]}`;
  const tags = dedupe([
    ...subj.tags,
    ...FORMAT_TAGS.filter(([pattern]) => pattern.test(title)).map(([, tag]) => tag),
    'meme',
    'synthetic',
  ]);

  const serial = String(index + 1).padStart(6, '0');
  return {
    id: `meme-${serial}-${subj.category}`,
    title,
    artist: ARTISTS[ai],
    youtubeId: `mhgen${String(index + 1).padStart(8, '0')}`,
    tags,
    category: subj.category,
    synthetic: true,
  };
}

/** Resolve a `meme-000123-category` id back to its virtual index. */
export function syntheticIndexFromId(id: string): number | null {
  const match = /^meme-(\d{6})-([a-z-]+)$/.exec(id);
  if (!match) return null;
  const index = Number(match[1]) - 1;
  if (!Number.isInteger(index) || index < 0 || index >= GENERATED_TRACK_COUNT) return null;
  const data = ensureIndex();
  const category = SUBJECTS[data.subject[index]].category;
  return category === match[2] ? index : null;
}

export function syntheticCategoryAt(index: number): Category {
  const data = ensureIndex();
  return SUBJECTS[data.subject[index]].category;
}

/** Numeric category code matching SYNTHETIC_CATEGORY_IDS order. */
export function syntheticCategoryCodeAt(index: number): number {
  return CATEGORY_CODES[SUBJECTS[ensureIndex().subject[index]].category];
}

const CATEGORY_CODES: Record<string, number> = Object.fromEntries(
  SYNTHETIC_CATEGORY_IDS.map((id, code) => [id, code]),
);

export function syntheticIdAt(index: number): string {
  const data = ensureIndex();
  const serial = String(index + 1).padStart(6, '0');
  return `meme-${serial}-${SUBJECTS[data.subject[index]].category}`;
}

export function syntheticTitleAt(index: number): string {
  const data = ensureIndex();
  return `${PREFIXES[data.prefix[index]]}${SUBJECTS[data.subject[index]].text}${SUFFIXES[data.suffix[index]]}`;
}

export function syntheticSubfilterMaskAt(index: number): number {
  return ensureIndex().subfilter[index];
}

/** Indices grouped by folder category, in natural catalog order. */
export function syntheticIndicesForCategory(category: Category): Int32Array {
  return ensureIndex().byCategory.get(category) ?? EMPTY_INDICES;
}

const EMPTY_INDICES = new Int32Array(0);

/** All synthetic indices in natural order (virtual view, no allocation). */
export function syntheticCountForCategory(category: Category): number {
  return syntheticIndicesForCategory(category).length;
}

export function syntheticMatchesSubFilter(index: number, subFilter: SubFilterId): boolean {
  if (subFilter === 'all') return true;
  return (ensureIndex().subfilter[index] & SUBFILTER_BITS[subFilter]) !== 0;
}

export interface SyntheticSortKeys {
  title: string;
  artist: string;
}

/** Title and artist strings for sorting; parts are cached, only concat per call. */
export function syntheticSortKeys(index: number): SyntheticSortKeys {
  const data = ensureIndex();
  const si = data.subject[index];
  return {
    title: `${PREFIXES[data.prefix[index]]}${SUBJECTS[si].text}${SUFFIXES[data.suffix[index]]}`,
    artist: ARTISTS[data.artist[index]],
  };
}

export function syntheticArtistAt(index: number): string {
  const data = ensureIndex();
  return ARTISTS[data.artist[index]];
}

/**
 * Token-AND search directly on the virtual descriptors.
 *
 * Every token must appear in the title, artist, or tags. The synthetic tag
 * vocabulary is derived from the title, so part-level substring checks cover
 * almost everything without building a title string; only space-containing
 * tokens pay for boundary concatenations.
 */
export function syntheticMatchesQuery(index: number, lowerTokens: readonly string[]): boolean {
  if (lowerTokens.length === 0) return true;
  const data = ensureIndex();
  const si = data.subject[index];
  const pi = data.prefix[index];
  const xi = data.suffix[index];
  const ai = data.artist[index];
  const prefix = PREFIX_LOWER[pi];
  const subject = SUBJECT_LOWER[si];
  const suffix = SUFFIX_LOWER[xi];
  const artist = ARTIST_LOWER[ai];
  const subjectTags = SUBJECT_TAGS_LOWER[si];

  for (const token of lowerTokens) {
    if ('meme'.includes(token) || 'synthetic'.includes(token)) continue;

    let matched =
      prefix.includes(token) ||
      subject.includes(token) ||
      suffix.includes(token) ||
      artist.includes(token);

    if (!matched && token.includes(' ')) {
      matched =
        (prefix + subject).includes(token) ||
        (subject + suffix).includes(token) ||
        (prefix + subject + suffix).includes(token);
    }

    if (!matched) {
      // Tags like "sped up" or "1 hour" can spell differently from the title.
      if ('sped up'.includes(token)) matched = suffix.includes('nightcore') || subject.includes('nightcore');
      if (!matched && '1 hour'.includes(token)) matched = prefix.includes('10 hour') || subject.includes('10 hour') || suffix.includes('10 hour');
    }

    if (!matched && token.includes(' ')) {
      matched = subjectTags.some((tag) => tag.includes(token));
    }

    if (!matched) return false;
  }
  return true;
}

/** True when a track is a fictional meme entry with no YouTube video. */
export function isSyntheticTrack(track: Pick<Track, 'synthetic'>): boolean {
  return track.synthetic === true;
}

/** Deterministic 32-bit hash exposed for the in-browser preview synth. */
export function syntheticTrackSeed(track: Pick<Track, 'id'>): number {
  return hashString(track.id);
}

// Guard in development: generated copy must never look like normal music.
if (import.meta.env.DEV) {
  const sample = syntheticTrackAt(0);
  if (!sample || !sample.synthetic) {
    throw new Error('Generated meme catalog failed to initialize');
  }
  for (const word of NORMAL_CONTENT_WORDS) {
    if (sample.title.toLowerCase().includes(word)) {
      throw new Error(`Generated title contains non-meme term: ${word}`);
    }
  }
}
