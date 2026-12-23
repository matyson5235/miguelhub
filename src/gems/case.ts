import type { Track } from '../data/tracks';

export type CaseRarity = 'gold' | 'covert' | 'classified' | 'restricted' | 'milspec';

export interface CaseTier {
  id: CaseRarity;
  label: string;
  detail: string;
  odds: number;
  color: string;
  glow: string;
}

/** CS2-style drop tiers and their real case odds, rarest first. */
export const CASE_TIERS: readonly CaseTier[] = [
  {
    id: 'gold',
    label: '★ Rare special',
    detail: 'Top of the vault',
    odds: 0.26,
    color: '#f5c542',
    glow: 'rgba(245, 197, 66, 0.65)',
  },
  {
    id: 'covert',
    label: 'Covert',
    detail: 'Front-page legends',
    odds: 0.64,
    color: '#eb4b4b',
    glow: 'rgba(235, 75, 75, 0.6)',
  },
  {
    id: 'classified',
    label: 'Classified',
    detail: 'Certified bangers',
    odds: 3.2,
    color: '#d32ce6',
    glow: 'rgba(211, 44, 230, 0.58)',
  },
  {
    id: 'restricted',
    label: 'Restricted',
    detail: 'Vault favorites',
    odds: 15.98,
    color: '#8847ff',
    glow: 'rgba(136, 71, 255, 0.55)',
  },
  {
    id: 'milspec',
    label: 'Mil-spec',
    detail: 'Vault staples',
    odds: 79.92,
    color: '#4b69ff',
    glow: 'rgba(75, 105, 255, 0.5)',
  },
];

const TIER_BY_ID: Record<CaseRarity, CaseTier> = Object.fromEntries(
  CASE_TIERS.map((tier) => [tier.id, tier]),
) as Record<CaseRarity, CaseTier>;

export function rarityMeta(rarity: CaseRarity): CaseTier {
  return TIER_BY_ID[rarity];
}

/** Card geometry shared between the reel math and CSS. */
export const CASE_CARD_WIDTH = 112;
export const CASE_CARD_GAP = 8;
export const CASE_CARD_PITCH = CASE_CARD_WIDTH + CASE_CARD_GAP;
export const CASE_REEL_LENGTH = 64;
export const CASE_REEL_WINNER_INDEX = 52;

/** CSS cubic-bezier used for the decelerating reel, also solved for tick sounds. */
export const CASE_SPIN_BEZIER = [0.08, 0.72, 0.1, 1] as const;

/**
 * Cumulative odds buckets matching the real CS2 case distribution:
 * mil-spec 79.92%, restricted 15.98%, classified 3.2%, covert 0.64%,
 * rare special 0.26%.
 */
export function rarityForRank(rank: number, total: number): CaseRarity {
  if (total <= 0) return 'milspec';
  const fraction = Math.min(1, Math.max(0, rank) / total);
  if (fraction < 0.0026) return 'gold';
  if (fraction < 0.009) return 'covert';
  if (fraction < 0.041) return 'classified';
  if (fraction < 0.2008) return 'restricted';
  return 'milspec';
}

export function rarityForTrack(track: Track, pool: readonly Track[]): CaseRarity {
  const rank = pool.findIndex((item) => item.id === track.id);
  return rarityForRank(rank < 0 ? pool.length : rank, pool.length);
}

function bucketPool(pool: readonly Track[]): Record<CaseRarity, Track[]> {
  const buckets: Record<CaseRarity, Track[]> = {
    gold: [],
    covert: [],
    classified: [],
    restricted: [],
    milspec: [],
  };
  pool.forEach((track, rank) => {
    buckets[rarityForRank(rank, pool.length)].push(track);
  });
  return buckets;
}

function rollRarity(rng: () => number): CaseRarity {
  const roll = Math.min(0.999999, Math.max(0, rng())) * 100;
  let cursor = 0;
  for (const tier of CASE_TIERS) {
    cursor += tier.odds;
    if (roll < cursor) return tier.id;
  }
  return 'milspec';
}

function sampleTrack(
  pool: readonly Track[],
  buckets: Record<CaseRarity, Track[]>,
  rng: () => number,
): Track | null {
  if (pool.length === 0) return null;
  // Try the rolled rarity first, then walk outward through tiers with
  // available tracks so small pools (favorites, tiny folders) still work.
  const rolled = rollRarity(rng);
  const order = CASE_TIERS.map((tier) => tier.id);
  const start = order.indexOf(rolled);
  for (let offset = 0; offset < order.length; offset += 1) {
    const rarity = order[(start + offset) % order.length];
    const bucket = buckets[rarity];
    if (bucket.length > 0) {
      return bucket[Math.floor(Math.min(0.999999, Math.max(0, rng())) * bucket.length)];
    }
  }
  return pool[Math.floor(Math.min(0.999999, Math.max(0, rng())) * pool.length)];
}

export interface CasePick {
  track: Track;
  rarity: CaseRarity;
}

/** Roll a winner using the case odds and the pool's rarity buckets. */
export function pickCaseWinner(
  pool: readonly Track[],
  rng: () => number = Math.random,
): CasePick | null {
  if (pool.length === 0) return null;
  const buckets = bucketPool(pool);
  const track = sampleTrack(pool, buckets, rng);
  if (!track) return null;
  return { track, rarity: rarityForTrack(track, pool) };
}

export interface CaseReelItem {
  track: Track;
  rarity: CaseRarity;
}

export interface CaseReel {
  items: CaseReelItem[];
  winnerIndex: number;
}

/**
 * Build the long horizontal strip shown in the case window. Without a winner
 * it produces a preview reel; with one, the winner is planted exactly at
 * `winnerIndex` so the pointer can stop on it.
 */
export function buildCaseReel(
  pool: readonly Track[],
  options: {
    winner?: Track;
    winnerIndex?: number;
    length?: number;
    rng?: () => number;
  } = {},
): CaseReel {
  const {
    winner,
    winnerIndex = CASE_REEL_WINNER_INDEX,
    length = CASE_REEL_LENGTH,
    rng = Math.random,
  } = options;
  if (pool.length === 0 || length <= 0) return { items: [], winnerIndex: -1 };

  const buckets = bucketPool(pool);
  const winnerRarity = winner ? rarityForTrack(winner, pool) : null;
  const safeWinnerIndex =
    winner && winnerIndex >= 0 && winnerIndex < length ? winnerIndex : -1;

  const items: CaseReelItem[] = [];
  for (let index = 0; index < length; index += 1) {
    if (index === safeWinnerIndex && winner) {
      items.push({ track: winner, rarity: winnerRarity ?? 'milspec' });
      continue;
    }
    const filler =
      sampleTrack(pool, buckets, rng) ??
      pool[Math.floor(rng() * pool.length) % pool.length];
    items.push({ track: filler, rarity: rarityForTrack(filler, pool) });
  }
  return { items, winnerIndex: safeWinnerIndex };
}

/** TranslateX offset that puts a reel slot under the center marker. */
export function caseReelOffset(
  viewportWidth: number,
  slotIndex: number,
  options: { cardWidth?: number; gap?: number; jitter?: number } = {},
): number {
  const { cardWidth = CASE_CARD_WIDTH, gap = CASE_CARD_GAP, jitter = 0 } = options;
  const pitch = cardWidth + gap;
  const cardCenter = slotIndex * pitch + cardWidth / 2;
  return viewportWidth / 2 - cardCenter + jitter;
}

/** Evaluate the same cubic-bezier as the CSS reel animation at linear time t. */
export function caseSpinProgress(
  t: number,
  bezier: readonly [number, number, number, number] = CASE_SPIN_BEZIER,
): number {
  const clamped = Math.min(1, Math.max(0, t));
  if (clamped === 0 || clamped === 1) return clamped;
  const [x1, y1, x2, y2] = bezier;

  const sampleX = (u: number) => ((1 - u) ** 3 * 0 + 3 * (1 - u) ** 2 * u * x1 + 3 * (1 - u) * u ** 2 * x2 + u ** 3);
  const sampleY = (u: number) => (3 * (1 - u) ** 2 * u * y1 + 3 * (1 - u) * u ** 2 * y2 + u ** 3);
  const slopeX = (u: number) =>
    3 * (1 - u) ** 2 * x1 + 6 * (1 - u) * u * (x2 - x1) + 3 * u ** 2 * (1 - x2);

  let lo = 0;
  let hi = 1;
  let u = clamped;
  for (let iteration = 0; iteration < 8; iteration += 1) {
    const x = sampleX(u) - clamped;
    if (Math.abs(x) < 0.0001) break;
    const dx = slopeX(u);
    if (Math.abs(dx) < 0.00001) break;
    const next = u - x / dx;
    if (next < lo || next > hi) break;
    u = next;
  }
  // Fallback bisection if Newton wandered outside the interval.
  if (sampleX(u) < clamped - 0.001 || sampleX(u) > clamped + 0.001) {
    lo = 0;
    hi = 1;
    u = clamped;
    for (let iteration = 0; iteration < 18; iteration += 1) {
      const x = sampleX(u);
      if (Math.abs(x - clamped) < 0.0001) break;
      if (x < clamped) lo = u;
      else hi = u;
      u = (lo + hi) / 2;
    }
  }
  return Math.min(1, Math.max(0, sampleY(u)));
}

/** Random offset inside the winning card so the marker doesn't always hit dead center. */
export function caseReelJitter(
  rng: () => number = Math.random,
  width: number = CASE_CARD_WIDTH,
): number {
  const max = Math.max(0, width / 2 - 16);
  return (Math.min(1, Math.max(0, rng())) * 2 - 1) * max;
}
