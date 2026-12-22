import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  beginSpotifyAuth,
  buildSpotifyAuthorizeUrl,
  clearSpotifyToken,
  completeSpotifyAuth,
  createCodeChallenge,
  getStoredSpotifyToken,
  getValidSpotifyToken,
  hasSpotifySession,
  readSpotifyCallback,
  removeSpotifyCallbackParams,
  saveSpotifyToken,
} from './spotifyAuth';
import { getSpotifyRedirectUri } from './spotifyConfig';

const PKCE_KEY = 'miguelhub.spotify.pkce.v1';
const TOKEN_KEY = 'miguelhub.spotify.token.v1';

function fakeResponse(body: unknown, status = 200): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  } as Response;
}

function storePkce(state = 'state-123', verifier = 'verifier-123') {
  sessionStorage.setItem(
    PKCE_KEY,
    JSON.stringify({
      state,
      verifier,
      redirectUri: 'https://miguel-hub.online/',
      createdAt: Date.now(),
    }),
  );
}

describe('spotifyAuth', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  it('builds the PKCE authorize URL with the expected params and scopes', () => {
    const url = new URL(
      buildSpotifyAuthorizeUrl({
        clientId: 'client-1',
        redirectUri: 'https://miguel-hub.online/',
        state: 'abc',
        challenge: 'challenge-1',
      }),
    );
    expect(`${url.origin}${url.pathname}`).toBe('https://accounts.spotify.com/authorize');
    expect(url.searchParams.get('client_id')).toBe('client-1');
    expect(url.searchParams.get('response_type')).toBe('code');
    expect(url.searchParams.get('redirect_uri')).toBe('https://miguel-hub.online/');
    expect(url.searchParams.get('state')).toBe('abc');
    expect(url.searchParams.get('code_challenge')).toBe('challenge-1');
    expect(url.searchParams.get('code_challenge_method')).toBe('S256');
    expect(url.searchParams.get('scope')).toContain('playlist-modify-private');
    expect(url.searchParams.get('scope')).toContain('playlist-modify-public');
  });

  it('computes the RFC 7636 S256 challenge', async () => {
    const challenge = await createCodeChallenge('dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk');
    expect(challenge).toBe('E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM');
  });

  it('derives the redirect URI from the current page', () => {
    expect(
      getSpotifyRedirectUri({ origin: 'https://miguel-hub.online', pathname: '/' }),
    ).toBe('https://miguel-hub.online/');
    expect(
      getSpotifyRedirectUri({ origin: 'https://miguel-hub.online', pathname: '/index.html' }),
    ).toBe('https://miguel-hub.online/');
    expect(
      getSpotifyRedirectUri({ origin: 'http://localhost:5173', pathname: '/app' }),
    ).toBe('http://localhost:5173/app');
  });

  it('starts auth by storing state and verifier, and only reads matching callbacks', async () => {
    const url = new URL(await beginSpotifyAuth('client-1', 'https://miguel-hub.online/'));
    const state = url.searchParams.get('state') ?? '';
    expect(state).toBeTruthy();
    expect(url.searchParams.get('code_challenge')).toBeTruthy();

    expect(readSpotifyCallback('?code=abc&state=wrong')).toBeNull();
    expect(readSpotifyCallback(`?code=abc&state=${state}`)).toEqual({
      code: 'abc',
      state,
      error: null,
    });
    expect(readSpotifyCallback(`?error=access_denied&state=${state}`)).toEqual({
      code: null,
      state,
      error: 'access_denied',
    });
    expect(removeSpotifyCallbackParams(`?q=miguel&code=abc&state=${state}`)).toBe('?q=miguel');
    expect(removeSpotifyCallbackParams('?code=abc&state=xyz')).toBe('');
  });

  it('exchanges the authorization code once and stores the token', async () => {
    storePkce('state-1', 'verifier-1');
    const fetchImpl = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      expect(String(input)).toBe('https://accounts.spotify.com/api/token');
      expect(init?.method).toBe('POST');
      const body = new URLSearchParams(String(init?.body));
      expect(body.get('grant_type')).toBe('authorization_code');
      expect(body.get('code')).toBe('code-1');
      expect(body.get('client_id')).toBe('client-1');
      expect(body.get('redirect_uri')).toBe('https://miguel-hub.online/');
      expect(body.get('code_verifier')).toBe('verifier-1');
      return fakeResponse({
        access_token: 'access-1',
        refresh_token: 'refresh-1',
        expires_in: 3600,
        scope: 'playlist-modify-private',
      });
    }) as unknown as typeof fetch;

    const token = await completeSpotifyAuth(
      '?code=code-1&state=state-1',
      'client-1',
      fetchImpl,
    );
    expect(token.accessToken).toBe('access-1');
    expect(token.refreshToken).toBe('refresh-1');
    expect(hasSpotifySession()).toBe(true);
    expect(getStoredSpotifyToken()?.accessToken).toBe('access-1');
    expect(sessionStorage.getItem(PKCE_KEY)).toBeNull();

    // The code/state is consumed, so a second exchange cannot reuse it.
    await expect(
      completeSpotifyAuth('?code=code-1&state=state-1', 'client-1', fetchImpl),
    ).rejects.toThrow(/No pending Spotify sign-in/);
  });

  it('reports access_denied and clears pending state', async () => {
    storePkce('state-2');
    await expect(
      completeSpotifyAuth('?error=access_denied&state=state-2', 'client-1'),
    ).rejects.toThrow('Spotify connection was cancelled.');
    expect(sessionStorage.getItem(PKCE_KEY)).toBeNull();
  });

  it('returns the stored token while valid and refreshes an expired one', async () => {
    saveSpotifyToken({
      accessToken: 'valid',
      refreshToken: 'refresh-old',
      expiresAt: Date.now() + 3600_000,
    });
    const noFetch = vi.fn() as unknown as typeof fetch;
    expect(await getValidSpotifyToken('client-1', noFetch)).toBe('valid');
    expect(noFetch).not.toHaveBeenCalled();

    saveSpotifyToken({
      accessToken: 'expired',
      refreshToken: 'refresh-old',
      expiresAt: Date.now() - 1000,
    });
    const fetchImpl = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      expect(String(input)).toBe('https://accounts.spotify.com/api/token');
      const body = new URLSearchParams(String(init?.body));
      expect(body.get('grant_type')).toBe('refresh_token');
      expect(body.get('refresh_token')).toBe('refresh-old');
      return fakeResponse({ access_token: 'fresh', expires_in: 3600 });
    }) as unknown as typeof fetch;

    expect(await getValidSpotifyToken('client-1', fetchImpl)).toBe('fresh');
    const stored = getStoredSpotifyToken();
    expect(stored?.accessToken).toBe('fresh');
    expect(stored?.refreshToken).toBe('refresh-old');

    clearSpotifyToken();
    expect(window.localStorage.getItem(TOKEN_KEY)).toBeNull();
    expect(await getValidSpotifyToken('client-1', fetchImpl)).toBeNull();
  });
});
