import { beforeEach, describe, expect, it } from 'vitest';
import { REAL_TRACKS } from '../data/tracks';
import {
  GEM_HISTORY_LIMIT,
  GEM_HISTORY_KEY,
  clearGemHistory,
  loadGemHistory,
  recordGemSpin,
} from './history';

describe('gem spin history', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('records newest spins first and dedupes repeat winners', () => {
    const first = REAL_TRACKS[0].id;
    const second = REAL_TRACKS[1].id;
    recordGemSpin(first, 'all', 1000);
    recordGemSpin(second, 'phonk', 2000);
    const next = recordGemSpin(first, 'all', 3000);

    expect(next.map((entry) => entry.trackId)).toEqual([first, second]);
    expect(next[0].spunAt).toBe(3000);
    expect(loadGemHistory()).toEqual(next);
  });

  it('caps history to the configured limit', () => {
    for (let index = 0; index < GEM_HISTORY_LIMIT + 4; index += 1) {
      recordGemSpin(REAL_TRACKS[index].id, 'all', index);
    }
    const history = loadGemHistory();
    expect(history).toHaveLength(GEM_HISTORY_LIMIT);
    expect(history[0].trackId).toBe(REAL_TRACKS[GEM_HISTORY_LIMIT + 3].id);
  });

  it('ignores unknown track ids and malformed storage', () => {
    expect(recordGemSpin('not-a-real-track', 'all')).toEqual([]);
    window.localStorage.setItem(GEM_HISTORY_KEY, '{broken');
    expect(loadGemHistory()).toEqual([]);
    window.localStorage.setItem(
      GEM_HISTORY_KEY,
      JSON.stringify([
        { trackId: REAL_TRACKS[0].id, spunAt: 10, lens: 'all' },
        { trackId: 'nope', spunAt: 20, lens: 'all' },
        { trackId: REAL_TRACKS[1].id, spunAt: 'bad', lens: 'all' },
      ]),
    );
    expect(loadGemHistory()).toEqual([
      { trackId: REAL_TRACKS[0].id, spunAt: 10, lens: 'all' },
    ]);
  });

  it('clears all history', () => {
    recordGemSpin(REAL_TRACKS[0].id, 'all');
    clearGemHistory();
    expect(loadGemHistory()).toEqual([]);
  });
});
