import { useState } from 'react';
import type { Track } from '../data/tracks';
import type { SpotifyController } from '../hooks/useSpotify';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { getSpotifyRedirectUri } from '../lib/spotifyConfig';
import {
  exportTracksToSpotify,
  sanitizePlaylistName,
  type SpotifyExportProgress,
  type SpotifyExportResult,
} from '../lib/spotifyExport';

interface SpotifyExportDialogProps {
  tracks: readonly Track[];
  defaultPlaylistName: string;
  spotify: SpotifyController;
  onClose: () => void;
}

function progressLabel(progress: SpotifyExportProgress | null): string | null {
  if (!progress) return null;
  if (progress.phase === 'matching') {
    return `Matching tracks on Spotify… ${progress.completed}/${progress.total}`;
  }
  if (progress.phase === 'creating') return 'Creating playlist…';
  return `Adding tracks to playlist… ${progress.completed}/${progress.total}`;
}

export function SpotifyExportDialog({
  tracks,
  defaultPlaylistName,
  spotify,
  onClose,
}: SpotifyExportDialogProps) {
  const panelRef = useFocusTrap<HTMLElement>(true, onClose);
  const [playlistName, setPlaylistName] = useState(() =>
    sanitizePlaylistName(defaultPlaylistName, 'Miguel Hub playlist'),
  );
  const [isPublic, setIsPublic] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [progress, setProgress] = useState<SpotifyExportProgress | null>(null);
  const [result, setResult] = useState<SpotifyExportResult | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);

  const error = localError ?? spotify.error;
  const busyLabel = progressLabel(progress);
  const redirectUri = getSpotifyRedirectUri();

  const handleConnect = () => {
    setLocalError(null);
    void spotify.connect({
      trackIds: tracks.map((track) => track.id),
      playlistName: sanitizePlaylistName(playlistName),
    });
  };

  const handleExport = async () => {
    if (exporting) return;
    setLocalError(null);
    setResult(null);
    const token = await spotify.getToken();
    if (!token) return;
    setExporting(true);
    setProgress({ phase: 'matching', completed: 0, total: tracks.length });
    try {
      const exported = await exportTracksToSpotify(tracks, {
        token,
        playlistName,
        isPublic,
        onProgress: setProgress,
      });
      setResult(exported);
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : 'Spotify export failed.');
    } finally {
      setExporting(false);
      setProgress(null);
    }
  };

  return (
    <section
      ref={panelRef}
      className="spotify-panel"
      role="dialog"
      aria-modal="true"
      aria-labelledby="spotify-export-title"
      data-testid="spotify-export-dialog"
    >
      <div className="room-head">
        <div>
          <h2 className="room-title" id="spotify-export-title">
            Export to Spotify
          </h2>
          <p className="room-sub">
            {tracks.length} {tracks.length === 1 ? 'track' : 'tracks'} · creates a playlist
          </p>
        </div>
        <button
          type="button"
          className="room-close"
          onClick={onClose}
          aria-label="Close Spotify export"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {error && (
        <p className="room-error" role="alert">
          {error}
        </p>
      )}

      {spotify.notice && !error && !result && (
        <p className="form-success" role="status">
          {spotify.notice}
        </p>
      )}

      {spotify.configured === null && (
        <p className="room-note">Checking Spotify setup…</p>
      )}

      {spotify.configured === false && (
        <div className="spotify-setup">
          <p className="room-note">
            Spotify export needs a free Spotify Developer app client ID. It is public, so no secret
            is stored in Miguel Hub.
          </p>
          <ol className="spotify-setup-steps">
            <li>
              Open{' '}
              <a
                href="https://developer.spotify.com/dashboard"
                target="_blank"
                rel="noopener noreferrer"
              >
                developer.spotify.com/dashboard
              </a>{' '}
              and create an app.
            </li>
            <li>
              Add this redirect URI exactly:
              <code>{redirectUri}</code>
            </li>
            <li>
              Add <code>VITE_SPOTIFY_CLIENT_ID</code> to the build environment, or publish{' '}
              <code>/spotify-config.json</code> containing{' '}
              <code>{'{"clientId":"YOUR_CLIENT_ID"}'}</code>.
            </li>
          </ol>
          <p className="room-note">See <code>docs/SPOTIFY-EXPORT.md</code> in the repository.</p>
        </div>
      )}

      {spotify.configured && !spotify.connected && (
        <div className="room-auth">
          <p className="room-note">
            Connect your Spotify account to let Miguel Hub create a playlist for these tracks.
            You can disconnect at any time.
          </p>
          <button
            type="button"
            className="room-primary spotify-connect-btn"
            onClick={handleConnect}
            disabled={tracks.length === 0}
            style={{ touchAction: 'manipulation' }}
          >
            Connect with Spotify
          </button>
        </div>
      )}

      {spotify.configured && spotify.connected && !result && (
        <div className="spotify-form">
          <label className="form-field">
            <span className="form-label">Playlist name</span>
            <input
              className="form-input"
              value={playlistName}
              onChange={(event) => setPlaylistName(event.target.value)}
              maxLength={100}
              disabled={exporting}
              data-autofocus
            />
          </label>
          <label className="spotify-check">
            <input
              type="checkbox"
              checked={isPublic}
              onChange={(event) => setIsPublic(event.target.checked)}
              disabled={exporting}
            />
            <span>Make playlist public on Spotify</span>
          </label>
          <p className="form-help">
            Tracks are matched automatically by title and artist, so matches may not be accurate
            or the exact version you expect — review the playlist after export. Unmatched tracks
            are skipped.
          </p>
          <div className="account-actions">
            <button
              type="button"
              className="room-primary spotify-connect-btn"
              onClick={() => void handleExport()}
              disabled={exporting || tracks.length === 0}
              style={{ touchAction: 'manipulation' }}
            >
              {exporting
                ? 'Exporting…'
                : `Create playlist (${tracks.length} ${tracks.length === 1 ? 'track' : 'tracks'})`}
            </button>
            <button
              type="button"
              className="room-secondary"
              onClick={spotify.disconnect}
              disabled={exporting}
              style={{ touchAction: 'manipulation' }}
            >
              Disconnect
            </button>
          </div>
          {busyLabel && (
            <p className="shared-favorites-note" role="status">
              {busyLabel}
            </p>
          )}
        </div>
      )}

      {result && (
        <div className="spotify-result">
          {result.playlistId ? (
            <>
              <p className="form-success" role="status">
                Created “{result.playlistName}” with {result.matched.length} of {result.total}{' '}
                {result.total === 1 ? 'track' : 'tracks'}.
              </p>
              <p className="form-help">
                Automatic matches may not be accurate — check the playlist in Spotify before
                sharing it.
              </p>
              {result.playlistUrl && (
                <a
                  className="room-primary spotify-open-link"
                  href={result.playlistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open playlist in Spotify ↗
                </a>
              )}
            </>
          ) : (
            <p className="room-note" role="status">
              None of these tracks could be matched on Spotify, so no playlist was created.
            </p>
          )}

          {result.missed.length > 0 && (
            <details className="spotify-missed">
              <summary>
                Not found on Spotify ({result.missed.length})
              </summary>
              <ul>
                {result.missed.map((track) => (
                  <li key={track.id}>
                    {track.title} — {track.artist}
                  </li>
                ))}
              </ul>
            </details>
          )}

          <div className="account-actions">
            {result.matched.length > 0 && (
              <button
                type="button"
                className="room-secondary"
                onClick={() => {
                  setResult(null);
                  setLocalError(null);
                }}
                style={{ touchAction: 'manipulation' }}
              >
                Export another playlist
              </button>
            )}
            <button
              type="button"
              className="room-primary"
              onClick={onClose}
              style={{ touchAction: 'manipulation' }}
            >
              Done
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
