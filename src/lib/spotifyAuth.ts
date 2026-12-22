import { getSpotifyClientId, getSpotifyRedirectUri } from './spotifyConfig';

export const SPOTIFY_SCOPES = [
  'playlist-modify-public',
  'playlist-modify-private',
  'user-read-private',
].join(' ');

const AUTHORIZE_URL = 'https://accounts.spotify.com/authorize';
const TOKEN_URL = 'https://accounts.spotify.com/api/token';
const PKCE_KEY = 'miguelhub.spotify.pkce.v1';
const TOKEN_KEY = 'miguelhub.spotify.token.v1';

export interface SpotifyToken {
  accessToken: string;
  refreshToken?: string;
  expiresAt: number;
  scope?: string;
}

interface StoredPkce {
  state: string;
  verifier: string;
  redirectUri: string;
  createdAt: number;
}

export interface SpotifyCallback {
  code: string | null;
  state: string | null;
  error: string | null;
}

function storageGet(storage: Storage, key: string): string | null {
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

function storageSet(storage: Storage, key: string, value: string): void {
  try {
    storage.setItem(key, value);
  } catch {
    // Storage can be blocked; auth still works for this page load.
  }
}

function storageRemove(storage: Storage, key: string): void {
  try {
    storage.removeItem(key);
  } catch {
    // Ignore blocked storage.
  }
}

function base64Url(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function randomString(length = 64): string {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return base64Url(bytes).slice(0, length);
}

/* Pure JS SHA-256 fallback for webviews that do not expose Web Crypto subtle. */
function sha256Fallback(input: string): Uint8Array {
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4,
    0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe,
    0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f,
    0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7,
    0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc,
    0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b,
    0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116,
    0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7,
    0xc67178f2,
  ];
  const bytes = new TextEncoder().encode(input);
  const bitLen = bytes.length * 8;
  const paddedLength = Math.ceil((bytes.length + 9) / 64) * 64;
  const data = new Uint8Array(paddedLength);
  data.set(bytes);
  data[bytes.length] = 0x80;
  const view = new DataView(data.buffer);
  view.setUint32(paddedLength - 8, Math.floor(bitLen / 0x100000000));
  view.setUint32(paddedLength - 4, bitLen >>> 0);

  const h = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab,
    0x5be0cd19,
  ];
  const w = new Uint32Array(64);
  const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));

  for (let offset = 0; offset < paddedLength; offset += 64) {
    for (let i = 0; i < 16; i += 1) w[i] = view.getUint32(offset + i * 4);
    for (let i = 16; i < 64; i += 1) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, hh] = h;
    for (let i = 0; i < 64; i += 1) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (hh + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;
      hh = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }
    h[0] = (h[0] + a) >>> 0;
    h[1] = (h[1] + b) >>> 0;
    h[2] = (h[2] + c) >>> 0;
    h[3] = (h[3] + d) >>> 0;
    h[4] = (h[4] + e) >>> 0;
    h[5] = (h[5] + f) >>> 0;
    h[6] = (h[6] + g) >>> 0;
    h[7] = (h[7] + hh) >>> 0;
  }

  const out = new Uint8Array(32);
  const outView = new DataView(out.buffer);
  h.forEach((value, index) => outView.setUint32(index * 4, value));
  return out;
}

export async function createCodeChallenge(verifier: string): Promise<string> {
  const subtle = globalThis.crypto?.subtle;
  if (subtle?.digest) {
    const digest = await subtle.digest('SHA-256', new TextEncoder().encode(verifier));
    return base64Url(new Uint8Array(digest));
  }
  return base64Url(sha256Fallback(verifier));
}

async function createPkcePair(): Promise<{ verifier: string; challenge: string; state: string }> {
  const verifier = randomString(64);
  const challenge = await createCodeChallenge(verifier);
  const state = randomString(32);
  return { verifier, challenge, state };
}

function readPkce(): StoredPkce | null {
  const raw = storageGet(sessionStorage, PKCE_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as StoredPkce;
    return parsed.state && parsed.verifier && parsed.redirectUri ? parsed : null;
  } catch {
    return null;
  }
}

export function buildSpotifyAuthorizeUrl(params: {
  clientId: string;
  redirectUri: string;
  state: string;
  challenge: string;
}): string {
  const query = new URLSearchParams({
    client_id: params.clientId,
    response_type: 'code',
    redirect_uri: params.redirectUri,
    scope: SPOTIFY_SCOPES,
    state: params.state,
    code_challenge_method: 'S256',
    code_challenge: params.challenge,
    show_dialog: 'false',
  });
  return `${AUTHORIZE_URL}?${query.toString()}`;
}

/** Start login: persist PKCE state and return the URL to send the browser to. */
export async function beginSpotifyAuth(
  clientId: string = getSpotifyClientId(),
  redirectUri: string = getSpotifyRedirectUri(),
): Promise<string> {
  if (!clientId) throw new Error('Spotify export is not configured.');
  const { verifier, challenge, state } = await createPkcePair();
  const stored: StoredPkce = { state, verifier, redirectUri, createdAt: Date.now() };
  storageSet(sessionStorage, PKCE_KEY, JSON.stringify(stored));
  return buildSpotifyAuthorizeUrl({ clientId, redirectUri, state, challenge });
}

/** Return callback parameters only when they belong to our pending PKCE request. */
export function readSpotifyCallback(search: string): SpotifyCallback | null {
  const params = new URLSearchParams(search);
  const code = params.get('code');
  const error = params.get('error');
  const state = params.get('state');
  if (!code && !error) return null;
  const stored = readPkce();
  if (!stored || !state || stored.state !== state) return null;
  return { code, state, error };
}

export function removeSpotifyCallbackParams(search: string): string {
  const params = new URLSearchParams(search);
  params.delete('code');
  params.delete('state');
  params.delete('error');
  const next = params.toString();
  return next ? `?${next}` : '';
}

export function clearSpotifyPkce(): void {
  storageRemove(sessionStorage, PKCE_KEY);
}

export function getStoredSpotifyToken(): SpotifyToken | null {
  const raw = storageGet(localStorage, TOKEN_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as SpotifyToken;
    return parsed.accessToken && typeof parsed.expiresAt === 'number' ? parsed : null;
  } catch {
    return null;
  }
}

export function saveSpotifyToken(token: SpotifyToken): void {
  storageSet(localStorage, TOKEN_KEY, JSON.stringify(token));
}

export function clearSpotifyToken(): void {
  storageRemove(localStorage, TOKEN_KEY);
}

export function hasSpotifySession(): boolean {
  const token = getStoredSpotifyToken();
  if (!token) return false;
  return token.expiresAt > Date.now() + 30_000 || Boolean(token.refreshToken);
}

function parseTokenResponse(data: unknown): SpotifyToken {
  const payload = data as {
    access_token?: string;
    refresh_token?: string;
    expires_in?: number;
    scope?: string;
    error_description?: string;
  };
  if (!payload.access_token) {
    throw new Error(payload.error_description || 'Spotify did not return an access token.');
  }
  return {
    accessToken: payload.access_token,
    refreshToken: payload.refresh_token,
    expiresAt: Date.now() + (payload.expires_in ?? 3600) * 1000,
    scope: payload.scope,
  };
}

function describeCallbackError(error: string): string {
  if (error === 'access_denied') return 'Spotify connection was cancelled.';
  return `Spotify sign-in failed (${error}).`;
}

/** Exchange the authorization code once. PKCE state is consumed before the request. */
export async function completeSpotifyAuth(
  search: string = window.location.search,
  clientId: string = getSpotifyClientId(),
  fetchImpl: typeof fetch = fetch,
): Promise<SpotifyToken> {
  const callback = readSpotifyCallback(search);
  const stored = readPkce();
  clearSpotifyPkce();
  if (!callback || !stored) throw new Error('No pending Spotify sign-in was found.');
  if (callback.error) throw new Error(describeCallbackError(callback.error));
  if (!callback.code) throw new Error('Spotify sign-in did not return a code.');

  const body = new URLSearchParams({
    client_id: clientId,
    grant_type: 'authorization_code',
    code: callback.code,
    redirect_uri: stored.redirectUri,
    code_verifier: stored.verifier,
  });

  const response = await fetchImpl(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });
  const data = (await response.json().catch(() => ({}))) as {
    error_description?: string;
    error?: string;
  };
  if (!response.ok) {
    throw new Error(
      data.error_description || data.error || `Spotify token request failed (${response.status}).`,
    );
  }
  const token = parseTokenResponse(data);
  if (!token.refreshToken) {
    const previous = getStoredSpotifyToken();
    if (previous?.refreshToken) token.refreshToken = previous.refreshToken;
  }
  saveSpotifyToken(token);
  return token;
}

/** Refresh the access token when it is near expiry. Returns null if reconnect is needed. */
export async function getValidSpotifyToken(
  clientId: string = getSpotifyClientId(),
  fetchImpl: typeof fetch = fetch,
): Promise<string | null> {
  const stored = getStoredSpotifyToken();
  if (!stored) return null;
  if (stored.expiresAt > Date.now() + 30_000) return stored.accessToken;
  if (!stored.refreshToken) return null;

  const body = new URLSearchParams({
    client_id: clientId,
    grant_type: 'refresh_token',
    refresh_token: stored.refreshToken,
  });
  try {
    const response = await fetchImpl(TOKEN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    });
    if (!response.ok) {
      clearSpotifyToken();
      return null;
    }
    const data = (await response.json()) as unknown;
    const token = parseTokenResponse(data);
    if (!token.refreshToken) token.refreshToken = stored.refreshToken;
    saveSpotifyToken(token);
    return token.accessToken;
  } catch {
    return null;
  }
}
