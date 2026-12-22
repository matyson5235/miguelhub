export interface SpotifyConfig {
  clientId: string;
}

const envClientId = (import.meta.env.VITE_SPOTIFY_CLIENT_ID as string | undefined)?.trim() ?? '';

/** Public Spotify application client ID (PKCE needs no client secret). */
let spotifyClientId = envClientId;
export let isSpotifyConfigured = Boolean(spotifyClientId);

const RUNTIME_CONFIG_URL = 'https://miguel-hub.online/spotify-config.json';
const RUNTIME_CONFIG_KEY = 'miguelhub.spotifyConfig.v1';

function readCachedConfig(): SpotifyConfig | null {
  try {
    const raw = window.localStorage.getItem(RUNTIME_CONFIG_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SpotifyConfig>;
    return typeof parsed.clientId === 'string' && parsed.clientId.trim()
      ? { clientId: parsed.clientId.trim() }
      : null;
  } catch {
    return null;
  }
}

function applyConfig(config: SpotifyConfig): void {
  spotifyClientId = config.clientId;
  isSpotifyConfigured = true;
}

if (!isSpotifyConfigured && typeof window !== 'undefined') {
  const cached = readCachedConfig();
  if (cached) applyConfig(cached);
}

async function fetchRuntimeConfig(): Promise<SpotifyConfig | null> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    try {
      const response = await fetch(RUNTIME_CONFIG_URL, {
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      });
      if (!response.ok) return null;
      const data = (await response.json()) as Partial<SpotifyConfig>;
      return typeof data.clientId === 'string' && data.clientId.trim()
        ? { clientId: data.clientId.trim() }
        : null;
    } finally {
      clearTimeout(timer);
    }
  } catch {
    return null;
  }
}

let ensurePromise: Promise<boolean> | null = null;

/** Resolve the Spotify client ID from the build env or the runtime public config. */
export function ensureSpotifyConfig(): Promise<boolean> {
  if (isSpotifyConfigured) return Promise.resolve(true);
  // Avoid a network call during unit tests.
  if (import.meta.env.MODE === 'test') return Promise.resolve(false);
  ensurePromise ??= fetchRuntimeConfig().then((config) => {
    if (!config) return false;
    try {
      window.localStorage.setItem(RUNTIME_CONFIG_KEY, JSON.stringify(config));
    } catch {
      // Storage can be blocked; the config still works for this session.
    }
    applyConfig(config);
    return true;
  });
  return ensurePromise;
}

export function getSpotifyClientId(): string {
  return spotifyClientId;
}

/** Redirect URI registered in the Spotify developer dashboard. */
export function getSpotifyRedirectUri(
  location: Pick<Location, 'origin' | 'pathname'> = window.location,
): string {
  const pathname =
    !location.pathname || location.pathname === '/index.html' ? '/' : location.pathname;
  return `${location.origin}${pathname}`;
}
