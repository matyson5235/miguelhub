import { beforeEach, describe, expect, it } from 'vitest';
import type { Track } from '../data/tracks';
import {
  LISTENING_STATS_KEY,
  emptyListeningStats,
  loadListeningStats,
  recordListen,
  resetListeningStats,
  saveListeningStats,
  summarizeListening,
} from './listening';

function makeTrack(
  id: string,
  category: Track['category'],
  artist: string,
  title: string,
): Track {
  return {
    id,
    title,
    artist,
    youtubeId: `yt-${id}`,
    tags: ['meme'],
    category,
  };
}

const trackA = makeTrack('a', 'miguel', 'Miguel', 'Song A');
const trackB = makeTrack('b', 'miguel', 'Miguel', 'Song B');
const trackC = makeTrack('c', 'phonk', 'DJ Phonk', 'Song C');
const lookup = (id: string) => [trackA, trackB, trackC].find((track) => track.id === id);

describe('listening stats', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('increments plays and remembers active days', () => {
    let stats = emptyListeningStats();
    stats = recordListen(stats, trackA, new Date(2026, 11, 22));
    stats = recordListen(stats, trackA, new Date(2026, 11, 22));
    stats = recordListen(stats, trackC, new Date(2026, 11, 23));

    expect(stats.totalPlays).toBe(3);
    expect(stats.trackCounts).toEqual({ a: 2, c: 1 });
    expect(stats.activeDays).toEqual(['2026-12-22', '2026-12-23']);

    saveListeningStats(stats);
    expect(loadListeningStats()).toEqual(stats);
  });

  it('summarizes top tracks, folders, artists and current streak', () => {
    let stats = emptyListeningStats();
    stats = recordListen(stats, trackA, new Date(2026, 11, 21));
    stats = recordListen(stats, trackB, new Date(2026, 11, 22));
    stats = recordListen(stats, trackA, new Date(2026, 11, 22));
    stats = recordListen(stats, trackC, new Date(2026, 11, 23));

    const summary = summarizeListening(stats, lookup, new Date(2026, 11, 23));

    expect(summary.totalPlays).toBe(4);
    expect(summary.uniqueTracks).toBe(3);
    expect(summary.activeDays).toBe(3);
    expect(summary.currentStreak).toBe(3);
    expect(summary.topTracks[0]).toEqual({ track: trackA, plays: 2 });
    expect(summary.topFolders[0].category).toBe('miguel');
    expect(summary.topFolders[0].plays).toBe(3);
    expect(summary.topFolders[0].share).toBeCloseTo(0.75);
    expect(summary.topArtists[0]).toEqual({ artist: 'Miguel', plays: 3 });
  });

  it('keeps the streak alive when the last listen was yesterday', () => {
    let stats = emptyListeningStats();
    stats = recordListen(stats, trackA, new Date(2026, 11, 21));
    stats = recordListen(stats, trackA, new Date(2026, 11, 22));
    const summary = summarizeListening(stats, lookup, new Date(2026, 11, 23));
    expect(summary.currentStreak).toBe(2);
  });

  it('resets persisted stats and tolerates corrupt storage', () => {
    saveListeningStats(recordListen(emptyListeningStats(), trackA));
    expect(resetListeningStats()).toEqual(emptyListeningStats());
    expect(loadListeningStats()).toEqual(emptyListeningStats());

    window.localStorage.setItem(LISTENING_STATS_KEY, '{broken');
    expect(loadListeningStats()).toEqual(emptyListeningStats());
  });
});
