import { describe, expect, it } from 'vitest';
import { FOLDER_MAP, REAL_TRACKS } from './tracks';
import {
  GENERATED_TRACK_COUNT,
  syntheticIdAt,
  syntheticTrackAt,
} from './generated-meme-tracks';
import {
  CURATED_FOLDER_TRACK_IDS,
  isTrackInCuratedFolder,
} from './curated-folders';

const MEME_SUBJECT = /neck[ -]?hurts?|misery|miguel/i;
const ALLOWED_SYNTHETIC = new Set(['neck-hurt', 'miguel', 'misery', 'misery-neck-hurt']);

// Spread sample across the whole virtual catalog so every subject/prefix range
// is exercised without materializing all 100k tracks in a unit test.
const SAMPLE_INDEXES = Array.from({ length: 300 }, (_, i) => (i * 997) % GENERATED_TRACK_COUNT);

describe('curated catalog folders', () => {
  it('registers metadata for every real category', () => {
    for (const track of REAL_TRACKS) {
      expect(FOLDER_MAP[track.category]).toBeDefined();
    }
  });

  it('keeps track ids and video ids unique', () => {
    const ids = new Set(REAL_TRACKS.map((track) => track.id));
    const videos = new Set(REAL_TRACKS.map((track) => track.youtubeId));
    expect(ids.size).toBe(REAL_TRACKS.length);
    expect(videos.size).toBe(REAL_TRACKS.length);
  });

  it('ships a Misery × Neck Hurt folder with 100+ playable tracks', () => {
    const members = CURATED_FOLDER_TRACK_IDS['misery-neck-hurt'];
    expect(FOLDER_MAP['misery-neck-hurt']).toBeDefined();
    expect(members.length).toBeGreaterThanOrEqual(100);
    expect(new Set(members).size).toBe(members.length);
  });

  it('starts the folder with the z7 track that inspired it', () => {
    const [firstId] = CURATED_FOLDER_TRACK_IDS['misery-neck-hurt'];
    const first = REAL_TRACKS.find((track) => track.id === firstId);
    expect(first?.title).toBe('MISERY + (SLOWED) NECK HURT REMIX');
    expect(first?.artist).toBe('z7');
  });

  it('exposes 100,000 fictional meme tracks without building them eagerly', () => {
    expect(GENERATED_TRACK_COUNT).toBeGreaterThanOrEqual(100_000);

    const invalid = SAMPLE_INDEXES.map((index) => syntheticTrackAt(index)).filter(
      (track) =>
        track.synthetic !== true ||
        !ALLOWED_SYNTHETIC.has(track.category) ||
        !MEME_SUBJECT.test(track.title) ||
        !track.youtubeId.startsWith('mhgen') ||
        !track.tags.includes('synthetic'),
    );
    expect(invalid).toEqual([]);

    const ids = new Set(SAMPLE_INDEXES.map(syntheticIdAt));
    expect(ids.size).toBe(SAMPLE_INDEXES.length);
    const videos = new Set(SAMPLE_INDEXES.map((index) => syntheticTrackAt(index).youtubeId));
    expect(videos.size).toBe(SAMPLE_INDEXES.length);

    expect(() => syntheticTrackAt(-1)).toThrow(RangeError);
    expect(() => syntheticTrackAt(GENERATED_TRACK_COUNT)).toThrow(RangeError);
  });

  it('only ships meme tracks that mention neck hurt, misery, or miguel', () => {
    const nonMeme = REAL_TRACKS.filter((track) => !MEME_SUBJECT.test(track.title));
    expect(nonMeme).toEqual([]);
    for (const index of SAMPLE_INDEXES) {
      expect(MEME_SUBJECT.test(syntheticTrackAt(index).title)).toBe(true);
    }
  });

  it('resolves every curated id to a catalog track', () => {
    const ids = new Set(REAL_TRACKS.map((track) => track.id));
    for (const [folderId, members] of Object.entries(CURATED_FOLDER_TRACK_IDS)) {
      for (const id of members) {
        expect(ids.has(id), `${folderId} references missing track ${id}`).toBe(true);
        expect(isTrackInCuratedFolder(folderId, id)).toBe(true);
      }
    }
  });
});
