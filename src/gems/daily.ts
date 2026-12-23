import type { Track } from '../data/tracks';
import { TRACK_VIEWS } from '../data/track-views';
import { buildGemPool } from './roulette';

/** Local calendar day key, e.g. 2026-12-23. */
export function dailyGemKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function hashKey(key: string): number {
  let hash = 0x811c9dc5;
  for (let index = 0; index < key.length; index += 1) {
    hash ^= key.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/**
 * Deterministic "gem of the day" from the vault's top-viewed tracks. The pick
 * is biased toward the very best songs but changes every calendar day, so the
 * hero has something fresh to play without any server.
 */
export function pickDailyGem(
  tracks: readonly Track[],
  dayKey: string,
  options: { views?: ReadonlyMap<string, number>; poolSize?: number } = {},
): Track | null {
  const pool = buildGemPool(tracks, {
    lens: 'all',
    views: options.views ?? TRACK_VIEWS,
    limit: options.poolSize ?? 90,
  });
  if (pool.length === 0) return null;

  const weights = pool.map((_, rank) => 1 / Math.pow(rank + 4, 0.85));
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  const roll = (hashKey(dayKey) / 0xffffffff) * total;
  let running = 0;
  for (let index = 0; index < pool.length; index += 1) {
    running += weights[index];
    if (roll < running) return pool[index];
  }
  return pool[pool.length - 1];
}
