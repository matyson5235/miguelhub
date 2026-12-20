/**
 * Deterministic, fully fictional meme catalog.
 *
 * Every entry here is generated from meme subjects (Neck Hurt, Miguel Funk,
 * Misery and their close variants) combined with meme edit formats. None of
 * these are real songs, real artists, or real YouTube videos: the catalog is
 * synthesized in the browser and stored with a deterministic `synthetic` id.
 *
 * Regenerating this module is not needed — the output is a pure function of
 * the index — so the repo stays small while the vault holds 100,000 entries.
 */

import type { Category, Track } from './tracks';

export const GENERATED_TRACK_COUNT = 100_000;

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

function buildTrack(index: number): Track {
  // Bijective scramble so consecutive entries spread across all
  // prefix/subject/suffix combinations instead of repeating in blocks.
  const scrambled = (index * 7919 + 104729) % GENERATED_TRACK_COUNT;
  const subject = SUBJECTS[scrambled % SUBJECTS.length];
  const prefix = PREFIXES[Math.floor(scrambled / SUBJECTS.length) % PREFIXES.length];
  const suffix =
    SUFFIXES[
      Math.floor(scrambled / (SUBJECTS.length * PREFIXES.length)) % SUFFIXES.length
    ];
  const title = `${prefix}${subject.text}${suffix}`;
  const artist = ARTISTS[(scrambled * 31 + 7) % ARTISTS.length];
  const tags = dedupe([
    ...subject.tags,
    ...FORMAT_TAGS.filter(([pattern]) => pattern.test(title)).map(([, tag]) => tag),
    'meme',
    'synthetic',
  ]);

  const serial = String(index + 1).padStart(6, '0');
  const id = `meme-${serial}-${subject.category}`;
  const youtubeId = `mhgen${String(index + 1).padStart(8, '0')}`;

  return {
    id,
    title,
    artist,
    youtubeId,
    tags,
    category: subject.category,
    synthetic: true,
  };
}

function buildCatalog(): Track[] {
  const tracks: Track[] = new Array(GENERATED_TRACK_COUNT);
  for (let i = 0; i < GENERATED_TRACK_COUNT; i += 1) {
    tracks[i] = buildTrack(i);
  }
  return tracks;
}

export const GENERATED_MEME_TRACKS: Track[] = buildCatalog();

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
  const sample = GENERATED_MEME_TRACKS[0];
  if (!sample || !sample.synthetic) {
    throw new Error('Generated meme catalog failed to initialize');
  }
  for (const word of NORMAL_CONTENT_WORDS) {
    if (sample.title.toLowerCase().includes(word)) {
      throw new Error(`Generated title contains non-meme term: ${word}`);
    }
  }
}
