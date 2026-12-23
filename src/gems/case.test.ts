import { describe, expect, it } from 'vitest';
import type { Track } from '../data/tracks';
import {
  CASE_CARD_GAP,
  CASE_CARD_WIDTH,
  CASE_REEL_LENGTH,
  CASE_REEL_WINNER_INDEX,
  CASE_TIERS,
  buildCaseReel,
  caseReelJitter,
  caseReelOffset,
  caseSpinProgress,
  pickCaseWinner,
  rarityForRank,
  rarityForTrack,
  rarityMeta,
} from './case';

function makeTrack(index: number, category: Track['category'] = 'miguel'): Track {
  return {
    id: `track-${index}`,
    title: `Track ${index}`,
    artist: `Artist ${index}`,
    youtubeId: `yt-${index}`,
    tags: ['meme'],
    category,
  };
}

const bigPool = Array.from({ length: 200 }, (_, index) => makeTrack(index));

describe('case odds and rarity', () => {
  it('uses the real CS2 case odds for every tier', () => {
    expect(CASE_TIERS.map((tier) => tier.id)).toEqual([
      'gold',
      'covert',
      'classified',
      'restricted',
      'milspec',
    ]);
    const total = CASE_TIERS.reduce((sum, tier) => sum + tier.odds, 0);
    expect(total).toBeCloseTo(100, 5);
    expect(rarityMeta('gold').label).toMatch(/Rare special/i);
    expect(rarityMeta('milspec').color).toBeTruthy();
  });

  it('maps pool ranks to the cumulative odds buckets', () => {
    expect(rarityForRank(0, 200)).toBe('gold');
    expect(rarityForRank(1, 200)).toBe('covert');
    expect(rarityForRank(2, 200)).toBe('classified');
    expect(rarityForRank(8, 200)).toBe('classified');
    expect(rarityForRank(9, 200)).toBe('restricted');
    expect(rarityForRank(40, 200)).toBe('restricted');
    expect(rarityForRank(41, 200)).toBe('milspec');
    expect(rarityForRank(199, 200)).toBe('milspec');
    expect(rarityForRank(0, 0)).toBe('milspec');
  });

  it('finds the rarity of a track inside the pool', () => {
    expect(rarityForTrack(bigPool[0], bigPool)).toBe('gold');
    expect(rarityForTrack(bigPool[150], bigPool)).toBe('milspec');
    expect(rarityForTrack(makeTrack(999), bigPool)).toBe('milspec');
  });

  it('rolls winners according to the case odds', () => {
    const gold = pickCaseWinner(bigPool, () => 0);
    expect(gold?.track.id).toBe(bigPool[0].id);
    expect(gold?.rarity).toBe('gold');

    const milspec = pickCaseWinner(bigPool, () => 0.5);
    expect(milspec?.rarity).toBe('milspec');
    expect(bigPool.indexOf(milspec!.track)).toBeGreaterThanOrEqual(41);

    const restricted = pickCaseWinner(bigPool, () => 0.1);
    expect(restricted?.rarity).toBe('restricted');
    expect(bigPool.indexOf(restricted!.track)).toBeGreaterThanOrEqual(9);

    const classified = pickCaseWinner(bigPool, () => 0.03);
    expect(classified?.rarity).toBe('classified');

    expect(pickCaseWinner([], () => 0)).toBeNull();
  });

  it('falls back gracefully when the rolled tier is empty', () => {
    const tinyPool = [makeTrack(1), makeTrack(2), makeTrack(3)];
    const pick = pickCaseWinner(tinyPool, () => 0);
    expect(pick?.track.id).toBe(tinyPool[0].id);
    expect(tinyPool).toContain(pick?.track);
  });
});

describe('buildCaseReel', () => {
  it('builds a preview reel when no winner is supplied', () => {
    const reel = buildCaseReel(bigPool, { rng: () => 0.5 });
    expect(reel.items).toHaveLength(CASE_REEL_LENGTH);
    expect(reel.winnerIndex).toBe(-1);
    expect(reel.items.every((item) => bigPool.includes(item.track))).toBe(true);
    expect(CASE_REEL_WINNER_INDEX).toBeLessThan(CASE_REEL_LENGTH);
  });

  it('plants the winner exactly at the winning slot', () => {
    const winner = bigPool[0];
    const reel = buildCaseReel(bigPool, {
      winner,
      winnerIndex: 10,
      length: 24,
      rng: () => 0.42,
    });
    expect(reel.items).toHaveLength(24);
    expect(reel.winnerIndex).toBe(10);
    expect(reel.items[reel.winnerIndex].track.id).toBe(winner.id);
    expect(reel.items[reel.winnerIndex].rarity).toBe('gold');
    expect(reel.items.every((item) => bigPool.includes(item.track))).toBe(true);
  });

  it('returns an empty reel for an empty pool', () => {
    expect(buildCaseReel([], { length: 10 })).toEqual({ items: [], winnerIndex: -1 });
    expect(buildCaseReel(bigPool, { winner: bigPool[0], winnerIndex: 5, length: 0 })).toEqual({
      items: [],
      winnerIndex: -1,
    });
  });
});

describe('case reel placement math', () => {
  it('centers the winning slot under the marker', () => {
    const offset = caseReelOffset(480, 10);
    const cardCenterOnScreen = 10 * (CASE_CARD_WIDTH + CASE_CARD_GAP) + CASE_CARD_WIDTH / 2 + offset;
    expect(cardCenterOnScreen).toBeCloseTo(240);

    const jittered = caseReelOffset(360, 52, { jitter: 18 });
    const jitteredCenter =
      52 * (CASE_CARD_WIDTH + CASE_CARD_GAP) + CASE_CARD_WIDTH / 2 + jittered;
    expect(jitteredCenter).toBeCloseTo(198);
  });

  it('keeps jitter inside the winning card', () => {
    expect(caseReelJitter(() => 0)).toBe(-(CASE_CARD_WIDTH / 2 - 16));
    expect(caseReelJitter(() => 1)).toBe(CASE_CARD_WIDTH / 2 - 16);
    expect(Math.abs(caseReelJitter(() => 0.5))).toBeLessThan(1);
  });

  it('matches a fast-start decelerating easing curve', () => {
    expect(caseSpinProgress(0)).toBe(0);
    expect(caseSpinProgress(1)).toBe(1);
    expect(caseSpinProgress(0.1)).toBeGreaterThan(0.35);
    expect(caseSpinProgress(0.5)).toBeGreaterThan(0.8);
    let previous = 0;
    for (let step = 1; step <= 20; step += 1) {
      const value = caseSpinProgress(step / 20);
      expect(value).toBeGreaterThanOrEqual(previous);
      previous = value;
    }
  });
});
