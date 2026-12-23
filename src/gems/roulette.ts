import type { Category, Track } from '../data/tracks';
import { TRACK_VIEWS } from '../data/track-views';

export type GemLens = 'all' | 'favorites' | Category;

export const GEM_WHEEL_SIZE = 12;

export const GEM_SEGMENT_COLORS = [
  '#c92f2f',
  '#e63e3e',
  '#f97316',
  '#f59e0b',
  '#eab308',
  '#84cc16',
  '#22c55e',
  '#14b8a6',
  '#06b6d4',
  '#3b82f6',
  '#8b5cf6',
  '#ec4899',
] as const;

export function trackViews(track: Track, views: ReadonlyMap<string, number> = TRACK_VIEWS): number {
  return views.get(track.youtubeId) ?? -1;
}

/**
 * The best songs in the vault, sorted by YouTube views. With lens "all" the
 * pool is the global top gems; a folder lens narrows it to that folder, and
 * "favorites" keeps only the listener's own gems.
 */
export function buildGemPool(
  tracks: readonly Track[],
  options: {
    lens?: GemLens;
    favorites?: ReadonlySet<string>;
    views?: ReadonlyMap<string, number>;
    limit?: number;
  } = {},
): Track[] {
  const {
    lens = 'all',
    favorites,
    views = TRACK_VIEWS,
    limit = 160,
  } = options;

  const scored: { track: Track; views: number; order: number }[] = [];
  tracks.forEach((track, order) => {
    if (lens === 'favorites') {
      if (!favorites?.has(track.id)) return;
    } else if (lens !== 'all' && track.category !== lens) {
      return;
    }
    scored.push({ track, views: trackViews(track, views), order });
  });

  scored.sort((a, b) => b.views - a.views || a.order - b.order);
  return scored.slice(0, Math.max(0, limit)).map((entry) => entry.track);
}

/**
 * Sample a spin wheel from the top of the pool. Higher-ranked gems are more
 * likely to land on the wheel, and every folder gets representation when the
 * pool spans multiple categories. Deterministic when passed a seeded rng.
 */
export function buildWheel(
  pool: readonly Track[],
  rng: () => number = Math.random,
  size: number = GEM_WHEEL_SIZE,
): Track[] {
  if (size <= 0 || pool.length === 0) return [];
  if (pool.length <= size) return [...pool];

  const remaining = [...pool];
  const picked: Track[] = [];
  const categoryCounts = new Map<string, number>();
  const maxPerCategory = size >= 6 ? 2 : Math.max(1, Math.ceil(size / 2));

  while (picked.length < size && remaining.length > 0) {
    let candidates = remaining.filter(
      (track) => (categoryCounts.get(track.category) ?? 0) < maxPerCategory,
    );
    if (candidates.length === 0) candidates = remaining;

    const weights = candidates.map((_, rank) => 1 / Math.pow(rank + 3, 1.15));
    const total = weights.reduce((sum, weight) => sum + weight, 0);
    const roll = Math.min(0.999999, Math.max(0, rng())) * total;
    let running = 0;
    let chosenIndex = candidates.length - 1;
    for (let i = 0; i < candidates.length; i += 1) {
      running += weights[i];
      if (roll < running) {
        chosenIndex = i;
        break;
      }
    }

    const chosen = candidates[chosenIndex];
    picked.push(chosen);
    categoryCounts.set(chosen.category, (categoryCounts.get(chosen.category) ?? 0) + 1);
    const removeAt = remaining.findIndex((track) => track.id === chosen.id);
    if (removeAt >= 0) remaining.splice(removeAt, 1);
  }

  return picked;
}

/**
 * Rotation (in degrees, always clockwise and cumulative) that leaves the wheel
 * pointer at 12 o'clock resting on the centre of the winning segment.
 */
export function spinTargetRotation(
  currentRotation: number,
  winnerIndex: number,
  segmentCount: number,
  turns = 6,
): number {
  if (segmentCount <= 0) return currentRotation;
  const segmentAngle = 360 / segmentCount;
  const center = winnerIndex * segmentAngle + segmentAngle / 2;
  const desired = ((360 - center) % 360 + 360) % 360;
  const current = ((currentRotation % 360) + 360) % 360;
  const delta = (desired - current + 360) % 360;
  return currentRotation + Math.max(0, turns) * 360 + delta;
}

/** Conic gradient with one equal slice per wheel segment. */
export function wheelGradient(segmentCount: number): string {
  if (segmentCount <= 0) return '#141418';
  const step = 360 / segmentCount;
  const stops = Array.from({ length: segmentCount }, (_, index) => {
    const color = GEM_SEGMENT_COLORS[index % GEM_SEGMENT_COLORS.length];
    return `${color} ${index * step}deg ${(index + 1) * step}deg`;
  });
  return `conic-gradient(from 0deg, ${stops.join(', ')})`;
}

/** Compact label shown on a wheel slice, derived from the track's folder. */
export function gemSliceLabel(track: Track, folderLabel: string): string {
  const cleaned = folderLabel.replace(/&.*$/, '').trim();
  const words = cleaned.split(/\s+/).filter(Boolean);
  const label = words.length > 1 ? words.map((word) => word[0]).join('') : cleaned;
  const compact = label.length > 0 ? label : track.category;
  return compact.slice(0, 6).toUpperCase();
}
