import { describe, expect, it } from 'vitest';
import { FOLDER_MAP, TRACKS } from './tracks';
import { GENERATED_MEME_TRACKS } from './generated-meme-tracks';
import {
  CURATED_FOLDER_TRACK_IDS,
  isTrackInCuratedFolder,
} from './curated-folders';

const MEME_SUBJECT = /neck[ -]?hurts?|misery|miguel/i;

describe('curated catalog folders', () => {
  it('registers metadata for every real category', () => {
    for (const track of TRACKS) {
      expect(FOLDER_MAP[track.category]).toBeDefined();
    }
  });

  it('keeps track ids and video ids unique', () => {
    const ids = new Set(TRACKS.map((track) => track.id));
    const videos = new Set(TRACKS.map((track) => track.youtubeId));
    expect(ids.size).toBe(TRACKS.length);
    expect(videos.size).toBe(TRACKS.length);
  });

  it('ships a Misery × Neck Hurt folder with 100+ playable tracks', () => {
    const members = CURATED_FOLDER_TRACK_IDS['misery-neck-hurt'];
    expect(FOLDER_MAP['misery-neck-hurt']).toBeDefined();
    expect(members.length).toBeGreaterThanOrEqual(100);
    expect(new Set(members).size).toBe(members.length);
  });

  it('starts the folder with the z7 track that inspired it', () => {
    const [firstId] = CURATED_FOLDER_TRACK_IDS['misery-neck-hurt'];
    const first = TRACKS.find((track) => track.id === firstId);
    expect(first?.title).toBe('MISERY + (SLOWED) NECK HURT REMIX');
    expect(first?.artist).toBe('z7');
  });

  it('contains at least 100,000 fictional meme tracks', () => {
    expect(GENERATED_MEME_TRACKS.length).toBeGreaterThanOrEqual(100_000);
    expect(TRACKS.length).toBeGreaterThanOrEqual(100_000);

    const allowed = new Set(['neck-hurt', 'miguel', 'misery', 'misery-neck-hurt']);
    const invalid = GENERATED_MEME_TRACKS.filter(
      (track) =>
        track.synthetic !== true ||
        !allowed.has(track.category) ||
        !MEME_SUBJECT.test(track.title) ||
        !track.youtubeId.startsWith('mhgen') ||
        !track.tags.includes('synthetic'),
    );
    expect(invalid).toEqual([]);

    const syntheticIds = new Set(GENERATED_MEME_TRACKS.map((track) => track.id));
    expect(syntheticIds.size).toBe(GENERATED_MEME_TRACKS.length);
    const syntheticVideos = new Set(GENERATED_MEME_TRACKS.map((track) => track.youtubeId));
    expect(syntheticVideos.size).toBe(GENERATED_MEME_TRACKS.length);
  });

  it('only ships meme tracks that mention neck hurt, misery, or miguel', () => {
    const nonMeme = TRACKS.filter((track) => !MEME_SUBJECT.test(track.title));
    expect(nonMeme).toEqual([]);
  });

  it('resolves every curated id to a catalog track', () => {
    const ids = new Set(TRACKS.map((track) => track.id));
    for (const [folderId, members] of Object.entries(CURATED_FOLDER_TRACK_IDS)) {
      for (const id of members) {
        expect(ids.has(id), `${folderId} references missing track ${id}`).toBe(true);
        expect(isTrackInCuratedFolder(folderId, id)).toBe(true);
      }
    }
  });
});
