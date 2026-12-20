/**
 * Meme-only catalog policy.
 *
 * Miguelhub is a meme/cringe audio vault. New tracks must carry a clear meme
 * signal (a meme subject, format, or an intrinsically meme folder) and must
 * not look like a normal song, podcast, tutorial, or study mix.
 *
 * This module is shared by scripts/import-batch.mjs and
 * scripts/validate-meme-catalog.mjs so the gate is identical in both places.
 */

/** Folders whose whole premise is meme audio. Category alone is enough. */
export const INTRINSIC_MEME_FOLDERS = new Set([
  'miguel',
  'neck-hurt',
  'diddy',
  'misery',
  'misery-neck-hurt',
  'italian-brainrot',
  'brainrot',
  'meme-district',
  'mashups',
  'rap-battles',
  'hava-netanyahu',
  'patriot-warriors',
  'czech-paygorn',
]);

/**
 * Hard meme signals. These are subjects, characters, formats, and memes.
 * Generic genre words (phonk, funk, slowed, hardtekk) are intentionally NOT
 * here: a slowed edit of a normal song is still a normal song.
 */
export const MEME_SIGNALS = [
  /\bmisery\b/,
  /pupsies/,
  /neck[ -]?hurts?/,
  /mango funk/,
  /\bmiguel\b/,
  /matad[oa]ta/,
  /diddy/,
  /\bblud\b/,
  /brainrot/,
  /tralalero/,
  /bombardiro/,
  /bombardino/,
  /\bsahur\b/,
  /capuccino assassino/,
  /brr brr patapim/,
  /chimpanzini|bananini/,
  /skibidi/,
  /goofy/,
  /trollge|trollface|troll face/,
  /\bsigma\b/,
  /\bohio\b/,
  /\bmeme\b/,
  /mashup/,
  /\bverity\b/,
  /\bggez\b/,
  /charlie'?s inferno/,
  /five nights|\bfnaf\b/,
  /among us/,
  /fortnite/,
  /roblox/,
  /minecraft/,
  /gacha/,
  /hoodtrap/,
  /netanyahu/,
  /hava nagila/,
  /patriot warrior/,
  /rap battle/,
  /epic rap battles/,
  /gubby/,
  /rin tin tin/,
  /funky ehh/,
];

/**
 * Content that means "this is not a meme song". Matched against title + tags.
 * Keep this narrow: meme videos can contain words like "official", "video",
 * "remix", or "mix" without being normal music.
 */
export const NORMAL_CONTENT_TERMS = [
  'podcast',
  'audiobook',
  'audio book',
  'sermon',
  'lecture',
  'documentary',
  'news report',
  'breaking news',
  'weather forecast',
  'study music',
  'lofi study',
  'sleep music',
  'white noise',
  'rain sounds',
  'nature sounds',
  'asmr',
  'meditation',
  'full album',
  'album stream',
  'top 40',
  'billboard hot 100',
  'official chart',
  'tutorial',
  'how to',
  'unboxing',
  'product review',
  'walkthrough',
  'gameplay',
  'movie trailer',
  'tv show',
  'sports highlights',
  'stock market',
  'coding tutorial',
  'programming tutorial',
  'cooking recipe',
  'workout plan',
  // Normal songs whose titles happen to contain a meme word.
  'misery business',
  'paramore',
  'halestorm',
  'i miss the misery',
  'jaydes',
  'daniel bortz',
  'the beatles',
  'type beat',
  // Fitness / film / game content that only shares a word with the meme.
  'bench press',
  'crunches',
  'gym',
  'lifting',
  'soundtrack',
  'film score',
  // Real artists whose names collide with a meme subject.
  'luis miguel',
  'miguel bose',
  'sure thing',
  'adorn',
  'remind me to forget',
  'girl with the tattoo',
  'tiny desk',
  'kygo',
  'yungblud',
  // News / documentary coverage of the people behind the memes.
  '60 minutes',
  'freak off',
  'party footage',
  'witness describes',
  'inside the room',
  'horror story',
  'birthday party footage',
];

/**
 * Some folders are named after a meme that collides with a real artist or a
 * real-world topic. The folder alone is not enough there: the title has to
 * name the meme.
 */
const CATEGORY_REQUIREMENTS = {
  // "Miguel" is the Miguel phonk / Mega Miguel / Ay Miguel meme, not the R&B
  // singer and not a Cobra Kai clip with no song.
  miguel:
    /miguel (phonk|funk|miguel)|\bay miguel\b|mega miguel|montagem|phonk|funk|hardtekk|hardstyle|brainrot|memes?|slowed|reverb|sped up|edit|cobra kai/,
  // "Diddy" is Diddy blud / Lethal Ape, not party footage or YUNGBLUD.
  diddy:
    /\bdiddy ?(blud|funk|phonk|meme|montagem)\b|montagem diddy|\bblud\b|lethal ape|memes?|phonk|funk|slowed|reverb|sped up|hardtekk|hardstyle|edit/,
};

function normalizeTags(tags) {
  return Array.isArray(tags) ? tags.map((tag) => String(tag).toLowerCase()) : [];
}

/**
 * Decide whether a candidate belongs in the meme vault.
 *
 * @param {{
 *   title?: string,
 *   artist?: string,
 *   tags?: string[],
 *   category?: string,
 *   allowOffVibe?: boolean,
 * }} candidate
 * @returns {{ ok: boolean, reason: string, detail: string, score: number }}
 */
export function evaluateTrack(candidate) {
  const title = String(candidate?.title ?? '');
  const tags = normalizeTags(candidate?.tags);
  const category = String(candidate?.category ?? '');
  const artist = String(candidate?.artist ?? '');
  const text = `${title} ${artist} ${tags.join(' ')}`.toLowerCase();

  // Mojibake means the scraper mangled the metadata; do not store it.
  if (`${title} ${artist} ${tags.join(' ')}`.includes('\uFFFD')) {
    return { ok: false, reason: 'broken-encoding', detail: '', score: 0 };
  }

  const normalTerm = NORMAL_CONTENT_TERMS.find((term) => text.includes(term));
  if (normalTerm) {
    return { ok: false, reason: 'normal-content', detail: normalTerm, score: 0 };
  }

  // "Maroon 5 - Misery" is a normal song, but it is also the source of the
  // "Misery x CPR x Reese's Puffs" meme. Keep the original out, keep the mashups.
  if (/maroon 5/.test(text) && !/\bcpr\b|reese|mashup|misery\s*x|x\s*misery/.test(text)) {
    return { ok: false, reason: 'normal-content', detail: 'maroon 5', score: 0 };
  }

  const requirement = CATEGORY_REQUIREMENTS[category];
  if (requirement && !requirement.test(text)) {
    return { ok: false, reason: 'off-topic', detail: category, score: 0 };
  }

  // "Misery" is an ordinary English word, so the bare word is not enough: the
  // entry has to name the meme, a meme format, or another meme signal.
  const hits = MEME_SIGNALS.filter((pattern) => pattern.test(text));
  const namesTheMiseryMeme = /pupsies|neck[ -]?hurts?|\bcpr\b|reese|puffs|verity|miguel|hardtekk|hardstyle|phonk|funk|jersey|slowed|reverb|sped up|speed up|nightcore|8d|bass ?boost|mashup|remix|loop|1 hour|10 hour|edit|\bmisery\s*x\b|\bx\s*misery\b/.test(
    text,
  );
  if (/\bmisery\b/.test(text) && !namesTheMiseryMeme && hits.length === 1) {
    return { ok: false, reason: 'bare-misery', detail: '', score: 0 };
  }

  const intrinsic = INTRINSIC_MEME_FOLDERS.has(category);

  if (!hits.length && !intrinsic && !candidate?.allowOffVibe) {
    return { ok: false, reason: 'no-meme-signal', detail: '', score: 0 };
  }

  let score = hits.length + (intrinsic ? 1 : 0);
  if (/slowed|reverb|sped up|speed up|nightcore|daycore|1 hour|10 hour|loop/.test(text)) {
    score += 1;
  }
  if (/remix|mashup|edit|version|cover/.test(text)) score += 1;

  return { ok: true, reason: 'meme', detail: '', score };
}
