import { refFromId } from '../catalog/catalog';

export const FAVORITES_SHARE_PARAM = 'favorites';

function isKnownTrackId(id: string): boolean {
  return refFromId(id) !== null;
}

/** Encode favorite track ids into a compact, URL-safe query value. */
export function encodeFavoritesShare(ids: readonly string[]): string {
  const seen = new Set<string>();
  const valid: string[] = [];
  for (const id of ids) {
    if (typeof id !== 'string' || !isKnownTrackId(id) || seen.has(id)) continue;
    seen.add(id);
    valid.push(id);
  }
  return valid.join(',');
}

/** Decode a shared favorites value, dropping duplicates and unknown ids. */
export function decodeFavoritesShare(raw: string | null | undefined): string[] {
  if (!raw) return [];
  const seen = new Set<string>();
  const valid: string[] = [];
  for (const part of raw.split(',')) {
    const id = part.trim();
    if (!isKnownTrackId(id) || seen.has(id)) continue;
    seen.add(id);
    valid.push(id);
  }
  return valid;
}

/** Read shared favorite ids from a location search string. */
export function readSharedFavorites(search: string): string[] {
  const params = new URLSearchParams(search);
  return decodeFavoritesShare(params.get(FAVORITES_SHARE_PARAM));
}

/** Remove the shared favorites parameter while keeping other query state. */
export function removeSharedFavoritesParam(search: string): string {
  const params = new URLSearchParams(search);
  params.delete(FAVORITES_SHARE_PARAM);
  const next = params.toString();
  return next ? `?${next}` : '';
}

/** Build a link that opens the given favorites in Miguel Hub. */
export function buildFavoritesShareUrl(
  ids: readonly string[],
  location: Pick<Location, 'origin' | 'pathname'> = window.location,
): string {
  const encoded = encodeFavoritesShare(ids);
  const pathname = !location.pathname || location.pathname === '/index.html'
    ? '/'
    : location.pathname;
  const base = `${location.origin}${pathname}`;
  return encoded
    ? `${base}?${FAVORITES_SHARE_PARAM}=${encodeURIComponent(encoded)}`
    : base;
}
