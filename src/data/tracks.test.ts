import { describe, expect, it } from 'vitest';
import { FOLDER_MAP, TRACKS } from './tracks';
import {
  CURATED_FOLDER_TRACK_IDS,
  isTrackInCuratedFolder,
} from './curated-folders';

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
