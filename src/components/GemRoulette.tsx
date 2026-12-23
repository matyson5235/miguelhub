import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { Gem, Heart, Play, RotateCcw, Sparkles, X } from 'lucide-react';
import { FOLDER_MAP, FOLDERS, type Track } from '../data/tracks';
import { TRACK_VIEWS } from '../data/track-views';
import { formatViews, refFromId, resolveRef } from '../catalog/catalog';
import {
  clearGemHistory,
  loadGemHistory,
  recordGemSpin,
  type GemSpinRecord,
} from '../gems/history';
import {
  GEM_WHEEL_SIZE,
  buildGemPool,
  buildWheel,
  gemSliceLabel,
  spinTargetRotation,
  trackViews,
  wheelGradient,
  type GemLens,
} from '../gems/roulette';
import '../styles/gems.css';

interface GemRouletteProps {
  tracks: readonly Track[];
  favorites: ReadonlySet<string>;
  onToggleFavorite: (id: string) => void;
  onPlayGem: (track: Track, queue: readonly Track[]) => void;
  onClose: () => void;
}

export const GEM_SPIN_MS = 3400;
const GEM_SPIN_MS_REDUCED = 350;
const CONFETTI_COLORS = [
  '#fbbf24',
  '#e63e3e',
  '#ff8a3d',
  '#22d3ee',
  '#a855f7',
  '#ec4899',
  '#84cc16',
];

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function thumbUrl(youtubeId: string): string {
  return `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
}

export function GemRoulette({
  tracks,
  favorites,
  onToggleFavorite,
  onPlayGem,
  onClose,
}: GemRouletteProps) {
  const [lens, setLens] = useState<GemLens>('all');
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<{ track: Track; index: number } | null>(null);
  const [celebrateKey, setCelebrateKey] = useState(0);
  const [spinDuration, setSpinDuration] = useState(GEM_SPIN_MS);
  const [history, setHistory] = useState<GemSpinRecord[]>(() => loadGemHistory());

  const rootRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const wheelRef = useRef<Track[]>([]);
  const spinRef = useRef(false);

  const pool = useMemo(
    () => buildGemPool(tracks, { lens, favorites, views: TRACK_VIEWS }),
    [favorites, lens, tracks],
  );

  // Keep the wheel stable while the user interacts with a result (e.g. saves
  // it to favorites); only rebuild it when the vault lens or catalog changes.
  const wheel = useMemo(() => {
    const nextPool = buildGemPool(tracks, { lens, favorites, views: TRACK_VIEWS });
    return buildWheel(nextPool, Math.random, GEM_WHEEL_SIZE);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lens, tracks]);
  wheelRef.current = wheel;

  const segmentCount = wheel.length;
  const segmentAngle = segmentCount > 0 ? 360 / segmentCount : 0;

  const clearTimer = useCallback(() => {
    if (timerRef.current != null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  // Lock page scroll, focus the dialog, and clean up timers on close.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    rootRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      clearTimer();
    };
  }, [clearTimer]);

  // Loading a new vault (lens change) resets the wheel cleanly.
  useEffect(() => {
    clearTimer();
    spinRef.current = false;
    setSpinning(false);
    setResult(null);
    setRotation(0);
  }, [clearTimer, lens]);

  const spin = useCallback(() => {
    if (spinRef.current) return;
    const currentWheel = wheelRef.current;
    if (currentWheel.length === 0) return;

    const winnerIndex = Math.floor(Math.random() * currentWheel.length);
    const winner = currentWheel[Math.min(winnerIndex, currentWheel.length - 1)];
    const reduced = prefersReducedMotion();
    const duration = reduced ? GEM_SPIN_MS_REDUCED : GEM_SPIN_MS;
    setSpinDuration(duration);
    spinRef.current = true;
    setSpinning(true);
    setResult(null);
    setRotation((previous) =>
      spinTargetRotation(previous, winnerIndex, currentWheel.length, reduced ? 1 : 6),
    );

    clearTimer();
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      spinRef.current = false;
      setSpinning(false);
      setResult({ track: winner, index: winnerIndex });
      setCelebrateKey((key) => key + 1);
      setHistory(recordGemSpin(winner.id, lens));
    }, duration);
  }, [clearTimer, lens]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === ' ' && !spinning) {
        const target = event.target as HTMLElement | null;
        if (target?.tagName === 'BUTTON' || target?.tagName === 'SELECT') return;
        event.preventDefault();
        spin();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const handlePlay = useCallback(() => {
    if (!result) return;
    onPlayGem(result.track, wheelRef.current.length > 0 ? wheelRef.current : pool);
  }, [onPlayGem, pool, result]);

  const handleLens = (event: React.ChangeEvent<HTMLSelectElement>) => {
    if (spinning) return;
    setLens(event.target.value as GemLens);
  };

  const sliceLabels = useMemo(
    () =>
      wheel.map((track) => {
        const folder = FOLDER_MAP[track.category];
        return gemSliceLabel(track, folder?.label ?? track.category);
      }),
    [wheel],
  );

  const resultFolder = result ? FOLDER_MAP[result.track.category]?.label ?? result.track.category : '';
  const resultViews = result ? trackViews(result.track, TRACK_VIEWS) : -1;
  const resultLiked = result ? favorites.has(result.track.id) : false;

  const historyEntries = useMemo(
    () =>
      history
        .map((record) => {
          const ref = refFromId(record.trackId);
          return ref === null ? null : { record, track: resolveRef(ref) };
        })
        .filter((entry): entry is { record: GemSpinRecord; track: Track } => entry !== null),
    [history],
  );

  const showHistoryEntry = (track: Track) => {
    if (spinning) return;
    const index = wheelRef.current.findIndex((item) => item.id === track.id);
    setResult({ track, index: index >= 0 ? index : 0 });
  };

  const handleClearHistory = () => {
    clearGemHistory();
    setHistory([]);
  };

  return (
    <div
      ref={rootRef}
      className="gem-root"
      role="dialog"
      aria-modal="true"
      aria-label="Gem Roulette"
      tabIndex={-1}
    >
      <div className="gem-backdrop" aria-hidden="true">
        <div className="gem-rays" />
        <div className="gem-orb gem-orb-a" />
        <div className="gem-orb gem-orb-b" />
        <div className="gem-orb gem-orb-c" />
      </div>

      <header className="gem-top">
        <span className="gem-brand">
          <Gem size={16} aria-hidden="true" /> Gem <strong>Roulette</strong>
        </span>
        <button
          type="button"
          className="gem-close"
          onClick={onClose}
          aria-label="Close Gem Roulette"
          style={{ touchAction: 'manipulation' }}
        >
          <X size={20} aria-hidden="true" />
        </button>
      </header>

      <div className="gem-scroll">
        <div className="gem-intro">
          <p className="gem-kicker">
            <Sparkles size={12} aria-hidden="true" /> Hand-picked from the vault
          </p>
          <h2 className="gem-title">Spin a certified banger</h2>
          <label className="gem-lens">
            <span>Vault</span>
            <select
              value={lens}
              onChange={handleLens}
              disabled={spinning}
              aria-label="Gem vault"
            >
              <option value="all">All gems – best of the best</option>
              <option value="favorites">My gems ({favorites.size} favorites)</option>
              {FOLDERS.map((folder) => (
                <option key={folder.id} value={folder.id}>
                  {folder.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className={`gem-wheel-shell ${spinning ? 'is-spinning' : ''}`}>
          <div className="gem-wheel-halo" aria-hidden="true" />
          <div className="gem-pointer" aria-hidden="true">
            <Gem size={22} fill="currentColor" />
          </div>
          <div className="gem-floaters" aria-hidden="true">
            {['✦', '◆', '✦', '◆', '✦'].map((glyph, index) => (
              <span
                key={`${glyph}-${index}`}
                style={{
                  left: `${4 + index * 21}%`,
                  top: `${index % 2 === 0 ? 8 : 84}%`,
                  fontSize: `${11 + (index % 3) * 4}px`,
                  animationDelay: `${index * -0.55}s`,
                }}
              >
                {glyph}
              </span>
            ))}
          </div>
          <div
            className="gem-wheel-disc"
            data-testid="gem-wheel"
            style={{
              background: wheelGradient(segmentCount),
              transform: `rotate(${rotation}deg)`,
              transitionDuration: spinning ? `${spinDuration}ms` : '0ms',
            }}
          >
            {segmentCount > 0 && (
              <span
                className="gem-wheel-shine"
                style={{
                  background: `conic-gradient(from ${-segmentAngle / 2}deg, transparent 0deg, rgba(255,255,255,0.16) ${segmentAngle * 0.2}deg, transparent ${segmentAngle * 0.5}deg, transparent 360deg)`,
                }}
                aria-hidden="true"
              />
            )}
            {sliceLabels.map((label, index) => {
              const angle = index * segmentAngle + segmentAngle / 2;
              return (
                <span
                  key={`${wheel[index].id}-${index}`}
                  className="gem-slice-label"
                  style={{ '--angle': `${angle}deg` } as CSSProperties}
                  title={`${FOLDER_MAP[wheel[index].category]?.label ?? wheel[index].category} – ${wheel[index].title}`}
                >
                  {label}
                </span>
              );
            })}
            {sliceLabels.map((_, index) => {
              const angle = index * segmentAngle + segmentAngle / 2;
              return (
                <span
                  key={`pip-${index}`}
                  className="gem-slice-pip"
                  style={{ '--angle': `${angle}deg` } as CSSProperties}
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
              );
            })}
          </div>

          <button
            type="button"
            className="gem-hub"
            onClick={spin}
            disabled={spinning || segmentCount === 0}
            aria-label="Spin the gem roulette"
            style={{ touchAction: 'manipulation' }}
          >
            <Gem size={20} aria-hidden="true" />
            <span>{spinning ? '...' : result ? 'AGAIN' : 'SPIN'}</span>
          </button>
        </div>

        {segmentCount === 0 ? (
          <p className="gem-empty" role="status">
            {lens === 'favorites'
              ? 'No gems in your favorites yet — like a few tracks first.'
              : 'No tracks in this vault yet.'}
          </p>
        ) : !result && !spinning ? (
          <p className="gem-hint">
            {segmentCount} gems on the wheel · tap SPIN and let fate cook
          </p>
        ) : spinning ? (
          <p className="gem-hint gem-hint-spinning" role="status">
            The vault is deciding...
          </p>
        ) : null}

        {result && !spinning && (
          <section className="gem-result" aria-label="Winning gem" data-testid="gem-result">
            <div className="gem-result-flash" aria-hidden="true" />
            <div className="gem-confetti" key={celebrateKey} aria-hidden="true">
              {Array.from({ length: 28 }, (_, index) => {
                const angle = (index / 28) * Math.PI * 2 + (index % 3) * 0.22;
                const distance = 90 + (index % 5) * 34;
                return (
                  <span
                    key={index}
                    style={
                      {
                        '--dx': `${Math.cos(angle) * distance}px`,
                        '--dy': `${Math.sin(angle) * distance - 30}px`,
                        '--rot': `${(index % 2 === 0 ? 1 : -1) * (120 + index * 23)}deg`,
                        '--delay': `${(index % 7) * 18}ms`,
                        '--color': CONFETTI_COLORS[index % CONFETTI_COLORS.length],
                      } as CSSProperties
                    }
                  />
                );
              })}
            </div>

            <div className="gem-result-card">
              <div className="gem-result-thumb">
                <img src={thumbUrl(result.track.youtubeId)} alt="" />
                <span className="gem-result-rank">
                  <Gem size={13} fill="currentColor" aria-hidden="true" /> Gem #
                  {String(wheelRef.current.indexOf(result.track) + 1 || result.index + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="gem-result-info">
                <span className="gem-result-folder">{resultFolder}</span>
                <h3 className="gem-result-title">{result.track.title}</h3>
                <p className="gem-result-artist">
                  {result.track.artist}
                  {resultViews >= 0 ? ` · ${formatViews(resultViews)} views` : ''}
                </p>
                <div className="gem-result-actions">
                  <button
                    type="button"
                    className="gem-play-btn"
                    onClick={handlePlay}
                    style={{ touchAction: 'manipulation' }}
                  >
                    <Play size={16} fill="currentColor" aria-hidden="true" />
                    Play this gem
                  </button>
                  <button
                    type="button"
                    className={`gem-icon-btn ${resultLiked ? 'is-active' : ''}`}
                    onClick={() => onToggleFavorite(result.track.id)}
                    aria-label={resultLiked ? 'Remove gem from favorites' : 'Save gem to favorites'}
                    aria-pressed={resultLiked}
                    style={{ touchAction: 'manipulation' }}
                  >
                    <Heart size={17} fill={resultLiked ? 'currentColor' : 'none'} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="gem-icon-btn"
                    onClick={spin}
                    aria-label="Spin again"
                    style={{ touchAction: 'manipulation' }}
                  >
                    <RotateCcw size={17} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {historyEntries.length > 0 && (
          <section className="gem-history" aria-label="Recent gem spins" data-testid="gem-history">
            <div className="gem-history-head">
              <h3 className="gem-history-title">Recent spins</h3>
              <button
                type="button"
                className="gem-history-clear"
                onClick={handleClearHistory}
                aria-label="Clear gem history"
                style={{ touchAction: 'manipulation' }}
              >
                Clear
              </button>
            </div>
            <div className="gem-history-list">
              {historyEntries.slice(0, 6).map(({ record, track }) => (
                <button
                  key={record.trackId}
                  type="button"
                  className={`gem-history-item ${
                    result?.track.id === track.id ? 'is-active' : ''
                  }`}
                  onClick={() => showHistoryEntry(track)}
                  aria-label={`Show recent gem ${track.title}`}
                  style={{ touchAction: 'manipulation' }}
                >
                  <img
                    className="gem-history-thumb"
                    src={thumbUrl(track.youtubeId)}
                    alt=""
                    width={44}
                    height={28}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="gem-history-meta">
                    <span className="gem-history-name">{track.title}</span>
                    <span className="gem-history-folder">
                      {FOLDER_MAP[track.category]?.label ?? track.category}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
