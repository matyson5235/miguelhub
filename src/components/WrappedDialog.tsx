import { useEffect, useMemo } from 'react';
import { Clock, Heart, ListMusic, Play, RotateCcw, Sparkles, X } from 'lucide-react';
import { FOLDER_MAP, type Track } from '../data/tracks';
import { refFromId, resolveRef } from '../catalog/catalog';
import { summarizeListening, type ListeningStats } from '../stats/listening';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface WrappedDialogProps {
  stats: ListeningStats;
  favoritesCount: number;
  onPlayTrack: (track: Track) => void;
  onReset: () => void;
  onClose: () => void;
}

function resolveTrackById(id: string): Track | undefined {
  const ref = refFromId(id);
  return ref === null ? undefined : resolveRef(ref);
}

export function WrappedDialog({
  stats,
  favoritesCount,
  onPlayTrack,
  onReset,
  onClose,
}: WrappedDialogProps) {
  const rootRef = useFocusTrap<HTMLDivElement>(true, onClose);
  const summary = useMemo(() => summarizeListening(stats, resolveTrackById), [stats]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div
      className="wrapped-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={rootRef}
        className="wrapped-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Your Miguel Wrapped"
        tabIndex={-1}
      >
        <header className="wrapped-head">
          <div>
            <p className="wrapped-kicker">
              <Sparkles size={12} aria-hidden="true" /> Local listening stats
            </p>
            <h2 className="wrapped-title">Your Miguel Wrapped</h2>
          </div>
          <button
            type="button"
            className="wrapped-close"
            onClick={onClose}
            aria-label="Close Wrapped"
            style={{ touchAction: 'manipulation' }}
          >
            <X size={19} aria-hidden="true" />
          </button>
        </header>

        <div className="wrapped-body">
          <div className="wrapped-stats-grid">
            <div className="wrapped-stat">
              <span className="wrapped-stat-value">{summary.totalPlays.toLocaleString('en')}</span>
              <span className="wrapped-stat-label">
                <Play size={12} aria-hidden="true" /> Total plays
              </span>
            </div>
            <div className="wrapped-stat">
              <span className="wrapped-stat-value">
                {summary.uniqueTracks.toLocaleString('en')}
              </span>
              <span className="wrapped-stat-label">
                <ListMusic size={12} aria-hidden="true" /> Unique tracks
              </span>
            </div>
            <div className="wrapped-stat">
              <span className="wrapped-stat-value">{summary.activeDays}</span>
              <span className="wrapped-stat-label">
                <Clock size={12} aria-hidden="true" /> Active days
              </span>
            </div>
            <div className="wrapped-stat">
              <span className="wrapped-stat-value">{summary.currentStreak}</span>
              <span className="wrapped-stat-label">
                <Sparkles size={12} aria-hidden="true" /> Day streak
              </span>
            </div>
          </div>

          <p className="wrapped-favorites-note">
            <Heart size={13} fill={favoritesCount > 0 ? 'currentColor' : 'none'} aria-hidden="true" />
            {favoritesCount > 0
              ? `${favoritesCount} ${favoritesCount === 1 ? 'track' : 'tracks'} saved in favorites`
              : 'No favorites yet — tap the heart on any track.'}
          </p>

          {summary.totalPlays === 0 ? (
            <div className="wrapped-empty">
              <p className="wrapped-empty-title">Your Wrapped is warming up</p>
              <p>Play a few tracks or spin the Gem Roulette and your stats will appear here.</p>
            </div>
          ) : (
            <>
              {summary.topFolders.length > 0 && (
                <section className="wrapped-section" aria-label="Top folders">
                  <h3 className="wrapped-section-title">Top folders</h3>
                  <ul className="wrapped-folder-list">
                    {summary.topFolders.map((folder) => (
                      <li key={folder.category} className="wrapped-folder-row">
                        <span className="wrapped-folder-name">
                          {FOLDER_MAP[folder.category]?.label ?? folder.category}
                        </span>
                        <span className="wrapped-folder-bar" aria-hidden="true">
                          <span
                            className="wrapped-folder-fill"
                            style={{ width: `${Math.max(4, Math.round(folder.share * 100))}%` }}
                          />
                        </span>
                        <span className="wrapped-folder-count">{folder.plays}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <div className="wrapped-columns">
                {summary.topArtists.length > 0 && (
                  <section className="wrapped-section" aria-label="Top artists">
                    <h3 className="wrapped-section-title">Top artists</h3>
                    <ol className="wrapped-ranked-list">
                      {summary.topArtists.map((artist, index) => (
                        <li key={artist.artist} className="wrapped-ranked-row">
                          <span className="wrapped-rank">{index + 1}</span>
                          <span className="wrapped-rank-name">{artist.artist}</span>
                          <span className="wrapped-rank-count">{artist.plays}</span>
                        </li>
                      ))}
                    </ol>
                  </section>
                )}

                {summary.topTracks.length > 0 && (
                  <section className="wrapped-section" aria-label="Top tracks">
                    <h3 className="wrapped-section-title">Most replayed</h3>
                    <ol className="wrapped-ranked-list">
                      {summary.topTracks.map(({ track, plays }, index) => (
                        <li key={track.id} className="wrapped-ranked-row">
                          <span className="wrapped-rank">{index + 1}</span>
                          <button
                            type="button"
                            className="wrapped-track-btn"
                            onClick={() => onPlayTrack(track)}
                            aria-label={`Play ${track.title}`}
                            style={{ touchAction: 'manipulation' }}
                          >
                            <span className="wrapped-rank-name">{track.title}</span>
                            <span className="wrapped-track-artist">{track.artist}</span>
                          </button>
                          <span className="wrapped-rank-count">{plays}</span>
                        </li>
                      ))}
                    </ol>
                  </section>
                )}
              </div>
            </>
          )}
        </div>

        <footer className="wrapped-foot">
          <p>Stats stay on this device only.</p>
          <button
            type="button"
            className="wrapped-reset"
            onClick={onReset}
            style={{ touchAction: 'manipulation' }}
          >
            <RotateCcw size={13} aria-hidden="true" /> Reset listening stats
          </button>
        </footer>
      </div>
    </div>
  );
}
