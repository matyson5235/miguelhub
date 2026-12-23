import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { Gem, Heart, Play, RotateCcw, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import { FOLDER_MAP, FOLDERS, type Track } from '../data/tracks';
import { TRACK_VIEWS } from '../data/track-views';
import { formatViews, refFromId, resolveRef } from '../catalog/catalog';
import {
  clearGemHistory,
  loadGemHistory,
  recordGemSpin,
  type GemSpinRecord,
} from '../gems/history';
import { buildGemPool, trackViews, type GemLens } from '../gems/roulette';
import {
  CASE_CARD_PITCH,
  CASE_CARD_WIDTH,
  CASE_REEL_LENGTH,
  CASE_REEL_WINNER_INDEX,
  CASE_SPIN_BEZIER,
  CASE_TIERS,
  buildCaseReel,
  caseReelJitter,
  caseReelOffset,
  caseSpinProgress,
  pickCaseWinner,
  rarityForTrack,
  rarityMeta,
  type CaseRarity,
  type CaseReel,
} from '../gems/case';
import {
  closeCaseAudio,
  isCaseAudioSupported,
  playCaseReveal,
  playCaseTick,
} from '../gems/caseAudio';
import '../styles/gems.css';

interface GemRouletteProps {
  tracks: readonly Track[];
  favorites: ReadonlySet<string>;
  onToggleFavorite: (id: string) => void;
  onPlayGem: (track: Track, queue: readonly Track[]) => void;
  onClose: () => void;
}

export const GEM_SPIN_MS = 3400;
// Reduced motion still gets a real reel roll, just a shorter and gentler one.
const GEM_SPIN_MS_REDUCED = 1100;
const REDUCED_REEL_TRAVEL_SLOTS = 16;
const SOUND_STORAGE_KEY = 'miguelhub.gems.sound.v1';
const FALLBACK_VIEWPORT_WIDTH = 480;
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

function loadSoundEnabled(): boolean {
  try {
    if (typeof window === 'undefined') return true;
    return window.localStorage.getItem(SOUND_STORAGE_KEY) !== '0';
  } catch {
    return true;
  }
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
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<{ track: Track; rarity: CaseRarity } | null>(null);
  const [celebrateKey, setCelebrateKey] = useState(0);
  const [spinDuration, setSpinDuration] = useState(GEM_SPIN_MS);
  const [history, setHistory] = useState<GemSpinRecord[]>(() => loadGemHistory());
  const [soundEnabled, setSoundEnabled] = useState(() => loadSoundEnabled());
  const [viewportWidth, setViewportWidth] = useState(0);
  const [reel, setReel] = useState<CaseReel>({ items: [], winnerIndex: -1 });
  const [reelFrom, setReelFrom] = useState(0);
  const [reelTo, setReelTo] = useState(0);
  const [spinKey, setSpinKey] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const reelRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const spinRef = useRef(false);
  const soundRef = useRef(soundEnabled);
  soundRef.current = soundEnabled;

  const pool = useMemo(
    () => buildGemPool(tracks, { lens, favorites, views: TRACK_VIEWS }),
    [favorites, lens, tracks],
  );

  // Idle case window: a random strip of vault cards waiting for the next open.
  const previewReel = useMemo(
    () => buildCaseReel(pool, { length: CASE_REEL_LENGTH }),
    [pool],
  );

  const clearTimers = useCallback(() => {
    if (timerRef.current != null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (rafRef.current != null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  // Lock page scroll, focus the dialog, and clean up timers/audio on close.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    rootRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      clearTimers();
      closeCaseAudio();
    };
  }, [clearTimers]);

  // Track the reel viewport so the winner lands under the center marker.
  useEffect(() => {
    const el = reelRef.current;
    if (!el) return;
    const measure = () => setViewportWidth(el.clientWidth || 0);
    measure();
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(measure);
      observer.observe(el);
      return () => observer.disconnect();
    }
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  // Loading a new vault (lens change) resets the case cleanly.
  useEffect(() => {
    clearTimers();
    spinRef.current = false;
    setSpinning(false);
    setResult(null);
    setReelFrom(0);
    setReelTo(0);
    setSpinKey((key) => key + 1);
  }, [clearTimers, lens]);

  const startReelTicks = useCallback((from: number, to: number, duration: number) => {
    if (!isCaseAudioSupported() || typeof requestAnimationFrame !== 'function') return;
    const startedAt = typeof performance !== 'undefined' ? performance.now() : Date.now();
    let lastCrossed = Math.floor(Math.abs(from) / CASE_CARD_PITCH);
    let lastTickAt = startedAt;
    const step = (now: number) => {
      if (!spinRef.current) return;
      const elapsed = Math.min(duration, Math.max(0, now - startedAt));
      const eased = caseSpinProgress(elapsed / duration, CASE_SPIN_BEZIER);
      const position = from + (to - from) * eased;
      const crossed = Math.floor(Math.abs(position) / CASE_CARD_PITCH);
      if (crossed !== lastCrossed) {
        lastCrossed = crossed;
        if (now - lastTickAt >= 28) {
          lastTickAt = now;
          playCaseTick();
        }
      }
      if (elapsed < duration) {
        rafRef.current = requestAnimationFrame(step);
      }
    };
    rafRef.current = requestAnimationFrame(step);
  }, []);

  const spin = useCallback(() => {
    if (spinRef.current) return;
    const pick = pickCaseWinner(pool, Math.random);
    if (!pick) return;

    const reduced = prefersReducedMotion();
    const duration = reduced ? GEM_SPIN_MS_REDUCED : GEM_SPIN_MS;
    const width = viewportWidth || FALLBACK_VIEWPORT_WIDTH;
    const jitter = caseReelJitter(Math.random);
    const nextReel = buildCaseReel(pool, {
      winner: pick.track,
      winnerIndex: CASE_REEL_WINNER_INDEX,
    });
    const target = caseReelOffset(width, nextReel.winnerIndex, { jitter });
    const startSlot = reduced
      ? Math.max(0, nextReel.winnerIndex - REDUCED_REEL_TRAVEL_SLOTS)
      : 1;
    const start = caseReelOffset(width, startSlot);

    clearTimers();
    setReel(nextReel);
    setReelFrom(start);
    setReelTo(target);
    setSpinDuration(duration);
    setSpinKey((key) => key + 1);
    spinRef.current = true;
    setSpinning(true);
    setResult(null);

    if (!reduced && soundRef.current) {
      startReelTicks(start, target, duration);
    }

    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      spinRef.current = false;
      setSpinning(false);
      setResult({ track: pick.track, rarity: pick.rarity });
      setCelebrateKey((key) => key + 1);
      setHistory(recordGemSpin(pick.track.id, lens));
      if (soundRef.current) playCaseReveal(pick.rarity);
    }, duration);
  }, [clearTimers, lens, pool, startReelTicks, viewportWidth]);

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
    onPlayGem(result.track, pool.length > 0 ? pool : [result.track]);
  }, [onPlayGem, pool, result]);

  const handleLens = (event: React.ChangeEvent<HTMLSelectElement>) => {
    if (spinning) return;
    setLens(event.target.value as GemLens);
  };

  const toggleSound = () => {
    setSoundEnabled((previous) => {
      const next = !previous;
      try {
        window.localStorage.setItem(SOUND_STORAGE_KEY, next ? '1' : '0');
      } catch {
        // Ignore blocked storage.
      }
      if (!next) closeCaseAudio();
      return next;
    });
  };

  const resultMeta = result ? rarityMeta(result.rarity) : null;
  const resultViews = result ? trackViews(result.track, TRACK_VIEWS) : -1;
  const resultLiked = result ? favorites.has(result.track.id) : false;
  const resultRank = result ? pool.findIndex((item) => item.id === result.track.id) + 1 : 0;
  const resultFolder = result
    ? FOLDER_MAP[result.track.category]?.label ?? result.track.category
    : '';

  const historyEntries = useMemo(
    () =>
      history
        .map((record) => {
          const ref = refFromId(record.trackId);
          if (ref === null) return null;
          const track = resolveRef(ref);
          return { record, track, rarity: rarityForTrack(track, pool) };
        })
        .filter(
          (entry): entry is { record: GemSpinRecord; track: Track; rarity: CaseRarity } =>
            entry !== null,
        ),
    [history, pool],
  );

  const showHistoryEntry = (track: Track) => {
    if (spinning) return;
    const width = viewportWidth || FALLBACK_VIEWPORT_WIDTH;
    const nextReel = buildCaseReel(pool, {
      winner: track,
      winnerIndex: CASE_REEL_WINNER_INDEX,
    });
    const offset = caseReelOffset(width, nextReel.winnerIndex);
    setReel(nextReel);
    setReelFrom(offset);
    setReelTo(offset);
    setSpinKey((key) => key + 1);
    setResult({ track, rarity: rarityForTrack(track, pool) });
  };

  const handleClearHistory = () => {
    clearGemHistory();
    setHistory([]);
  };

  const effectiveWidth = viewportWidth || FALLBACK_VIEWPORT_WIDTH;
  const idleOffset = caseReelOffset(effectiveWidth, 1);
  const displayReel = spinning || result ? reel : previewReel;
  const reelStyle: CSSProperties = spinning
    ? ({
        '--case-from': `${reelFrom}px`,
        '--case-to': `${reelTo}px`,
        '--case-duration': `${spinDuration}ms`,
      } as CSSProperties)
    : { transform: `translateX(${result ? reelTo : idleOffset}px)` };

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
        <div className="gem-top-actions">
          <button
            type="button"
            className="gem-sound"
            onClick={toggleSound}
            aria-label={soundEnabled ? 'Mute case sounds' : 'Unmute case sounds'}
            aria-pressed={!soundEnabled}
            title={soundEnabled ? 'Case sounds on' : 'Case sounds off'}
            style={{ touchAction: 'manipulation' }}
          >
            {soundEnabled ? (
              <Volume2 size={18} aria-hidden="true" />
            ) : (
              <VolumeX size={18} aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            className="gem-close"
            onClick={onClose}
            aria-label="Close Gem Roulette"
            style={{ touchAction: 'manipulation' }}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="gem-scroll">
        <div className="gem-intro">
          <p className="gem-kicker">
            <Sparkles size={12} aria-hidden="true" /> Hand-picked from the vault
          </p>
          <h2 className="gem-title">Open a certified banger case</h2>
          <label className="gem-lens">
            <span>Vault</span>
            <select
              value={lens}
              onChange={handleLens}
              disabled={spinning}
              aria-label="Gem vault"
            >
              <option value="all">All gems · best of the best</option>
              <option value="favorites">My gems ({favorites.size} favorites)</option>
              {FOLDERS.map((folder) => (
                <option key={folder.id} value={folder.id}>
                  {folder.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div
          className={`case-stage ${spinning ? 'is-spinning' : ''} ${
            result && !spinning ? 'is-landed' : ''
          }`}
          style={
            result && resultMeta
              ? ({
                  '--rarity': resultMeta.color,
                  '--rarity-glow': resultMeta.glow,
                } as CSSProperties)
              : undefined
          }
        >
          <div className="case-frame">
            <div className="case-frame-head">
              <span className="case-frame-title">
                <Gem size={12} aria-hidden="true" /> MIGUEL CASE
              </span>
              <span className="case-frame-sub">
                {spinning ? 'UNBOXING' : result ? 'UNBOXED' : `CS2 ODDS · ${pool.length} GEMS`}
              </span>
            </div>

            <div
              ref={reelRef}
              className={`case-reel ${spinning ? 'is-spinning' : ''} ${
                result && !spinning ? 'is-landed' : ''
              }`}
              data-testid="gem-wheel"
              aria-hidden="true"
            >
              <div
                key={spinKey}
                className={`case-reel-track ${spinning ? 'is-spinning' : ''}`}
                style={reelStyle}
              >
                {displayReel.items.map((item, index) => {
                  const meta = rarityMeta(item.rarity);
                  const isWinner =
                    Boolean(result) &&
                    !spinning &&
                    index === displayReel.winnerIndex;
                  return (
                    <div
                      key={`${spinKey}-${index}-${item.track.id}`}
                      className={`case-item ${isWinner ? 'is-winner' : ''}`}
                      style={
                        {
                          '--rarity': meta.color,
                          '--rarity-glow': meta.glow,
                        } as CSSProperties
                      }
                    >
                      <span className="case-item-art">
                        <img
                          src={thumbUrl(item.track.youtubeId)}
                          alt=""
                          width={CASE_CARD_WIDTH}
                          height={63}
                          loading="lazy"
                          decoding="async"
                          onError={(event) => {
                            event.currentTarget.style.visibility = 'hidden';
                          }}
                        />
                      </span>
                      <span className="case-item-name">{item.track.title}</span>
                      <span className="case-item-rarity" />
                    </div>
                  );
                })}
              </div>
              <span className="case-marker" />
              <span className="case-fade case-fade-left" />
              <span className="case-fade case-fade-right" />
            </div>
          </div>

          <button
            type="button"
            className="case-open-btn"
            onClick={spin}
            disabled={spinning || pool.length === 0}
            aria-label="Spin the gem roulette"
            style={{ touchAction: 'manipulation' }}
          >
            <Gem size={19} aria-hidden="true" />
            <span>{spinning ? 'OPENING...' : result ? 'OPEN AGAIN' : 'OPEN CASE'}</span>
          </button>

          {pool.length === 0 ? (
            <p className="gem-empty" role="status">
              {lens === 'favorites'
                ? 'No gems in your favorites yet — like a few tracks first.'
                : 'No tracks in this vault yet.'}
            </p>
          ) : !result && !spinning ? (
            <p className="gem-hint">
              {pool.length} gems in the case · tap OPEN CASE and let fate cook
            </p>
          ) : spinning ? (
            <p className="gem-hint gem-hint-spinning" role="status">
              The vault is deciding...
            </p>
          ) : null}
        </div>

        <details className="case-odds">
          <summary>Drop odds</summary>
          <ul className="case-odds-list">
            {CASE_TIERS.map((tier) => (
              <li
                key={tier.id}
                className="case-odds-row"
                style={{ '--rarity': tier.color } as CSSProperties}
              >
                <span className="case-odds-dot" aria-hidden="true" />
                <span className="case-odds-label">
                  {tier.label}
                  <span className="case-odds-detail">{tier.detail}</span>
                </span>
                <span className="case-odds-pct">{tier.odds.toFixed(2)}%</span>
              </li>
            ))}
          </ul>
        </details>

        {result && resultMeta && (
          <section
            className="gem-result"
            aria-label="Winning gem"
            data-testid="gem-result"
            data-rarity={result.rarity}
            style={
              {
                '--rarity': resultMeta.color,
                '--rarity-glow': resultMeta.glow,
              } as CSSProperties
            }
          >
            <div className="case-reveal-rays" aria-hidden="true" />
            <div className="case-reveal-beam" aria-hidden="true" />
            <div className="gem-result-flash" aria-hidden="true" />
            <div className="gem-confetti" key={celebrateKey} aria-hidden="true">
              {Array.from({ length: 34 }, (_, index) => {
                const angle = (index / 34) * Math.PI * 2 + (index % 3) * 0.22;
                const distance = 100 + (index % 5) * 38;
                return (
                  <span
                    key={index}
                    style={
                      {
                        '--dx': `${Math.cos(angle) * distance}px`,
                        '--dy': `${Math.sin(angle) * distance - 30}px`,
                        '--rot': `${(index % 2 === 0 ? 1 : -1) * (120 + index * 23)}deg`,
                        '--delay': `${(index % 7) * 18}ms`,
                        '--color':
                          index % 3 === 0
                            ? resultMeta.color
                            : CONFETTI_COLORS[index % CONFETTI_COLORS.length],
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
                  {String(Math.max(1, resultRank)).padStart(2, '0')}
                </span>
              </div>
              <div className="gem-result-info">
                <div className="gem-result-badges">
                  <span className="gem-result-rarity" data-testid="gem-rarity">
                    <span className="gem-result-rarity-label">{resultMeta.label}</span>
                    <span className="gem-result-rarity-odds">
                      {resultMeta.odds.toFixed(2)}%
                    </span>
                  </span>
                  <span className="gem-result-folder">{resultFolder}</span>
                </div>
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
              {historyEntries.slice(0, 6).map(({ record, track, rarity }) => (
                <button
                  key={record.trackId}
                  type="button"
                  className={`gem-history-item ${
                    result?.track.id === track.id ? 'is-active' : ''
                  }`}
                  onClick={() => showHistoryEntry(track)}
                  aria-label={`Show recent gem ${track.title}`}
                  style={
                    { '--rarity': rarityMeta(rarity).color } as CSSProperties
                  }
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
