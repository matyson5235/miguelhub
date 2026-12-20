import { describe, expect, it } from 'vitest';
import { FOLDERS, FOLDER_MAP, REAL_TRACKS } from './tracks';
import {
  CURATED_FOLDER_TRACK_IDS,
  isTrackInCuratedFolder,
} from './curated-folders';

describe('real video catalog', () => {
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

  it('has real videos in every folder', () => {
    expect(FOLDERS.length).toBe(14);
    const counts = new Map<string, number>();
    for (const track of REAL_TRACKS) {
      counts.set(track.category, (counts.get(track.category) ?? 0) + 1);
    }
    for (const folder of FOLDERS) {
      expect(counts.get(folder.id) ?? 0, `${folder.label} has no videos`).toBeGreaterThan(0);
    }
  });

  it('ships only YouTube videos with valid video ids', () => {
    const invalid = REAL_TRACKS.filter(
      (track) =>
        !/^[A-Za-z0-9_-]{11}$/.test(track.youtubeId) ||
        'synthetic' in (track as unknown as Record<string, unknown>),
    );
    expect(invalid).toEqual([]);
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
