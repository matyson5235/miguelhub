import { describe, expect, it } from 'vitest';
import { REAL_TRACKS } from '../data/tracks';
import {
  buildFavoritesShareUrl,
  decodeFavoritesShare,
  encodeFavoritesShare,
  readSharedFavorites,
  removeSharedFavoritesParam,
} from './favoritesShare';

const first = REAL_TRACKS[0].id;
const second = REAL_TRACKS[1].id;

describe('favoritesShare', () => {
  it('encodes and decodes known favorite ids', () => {
    const encoded = encodeFavoritesShare([first, second, first]);
    expect(encoded).toBe(`${first},${second}`);
    expect(decodeFavoritesShare(encoded)).toEqual([first, second]);
  });

  it('ignores unknown ids and empty values', () => {
    expect(decodeFavoritesShare(`${first},not-a-real-track,,${second}`)).toEqual([
      first,
      second,
    ]);
    expect(decodeFavoritesShare('')).toEqual([]);
    expect(decodeFavoritesShare(null)).toEqual([]);
  });

  it('reads shared favorites from a query string', () => {
    expect(readSharedFavorites(`?q=misery&favorites=${encodeURIComponent(`${first},${second}`)}`))
      .toEqual([first, second]);
  });

  it('builds an absolute share link and removes the parameter', () => {
    const url = buildFavoritesShareUrl([first, second], {
      origin: 'https://miguel-hub.online',
      pathname: '/',
    });
    expect(url).toBe(
      `https://miguel-hub.online/?favorites=${encodeURIComponent(`${first},${second}`)}`,
    );
    expect(removeSharedFavoritesParam(`?q=misery&favorites=${first}`)).toBe('?q=misery');
    expect(removeSharedFavoritesParam(`?favorites=${first}`)).toBe('');
  });
});
