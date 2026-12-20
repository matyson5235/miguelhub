import { useCallback, useEffect, useMemo, useRef } from 'react';
import type { Track } from '../data/tracks';
import { resolveRef, viewsOf, type TrackRef } from '../catalog/catalog';

interface PlayerDockProps {
  queue: readonly TrackRef[];
  index: number;
  playing: boolean;
  expanded: boolean;
  playToken: number;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  onEnded: () => void;
  onToggleExpand: () => void;
  onClose: () => void;
}

/** Lightweight deterministic Web Audio preview for fictional synthetic tracks. */
function useSyntheticPreview(seed: number, playing: boolean): void {
  useEffect(() => {
    if (!playing || typeof window === 'undefined') return;
    const AudioCtor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return;

    let ctx: AudioContext;
    try {
      ctx = new AudioCtor();
    } catch {
      return;
    }

    const master = ctx.createGain();
    master.gain.value = 0.07;
    master.connect(ctx.destination);

    const notes = [0, 3, 5, 7, 10, 12, 7, 5];
    const root = 55 * 2 ** ((seed % 12) / 12);
    let step = 0;
    let stopped = false;

    const tick = () => {
      if (stopped || ctx.state === 'closed') return;
      const index = step % notes.length;
      step += 1;
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = index === 0 || index === 4 ? 'square' : 'sawtooth';
        osc.frequency.setValueAtTime(root * 2 ** (notes[index] / 12) * ((seed >>> 3) % 2 ? 2 : 1), ctx.currentTime);
        gain.gain.setValueAtTime(0.0001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.85, ctx.currentTime + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.17);
        osc.connect(gain);
        gain.connect(master);
        osc.start();
        osc.stop(ctx.currentTime + 0.18);
      } catch {
        // Audio can be interrupted by OS/browser policies; ignore.
      }
    };

    void ctx.resume?.().catch(() => {});
    tick();
    const timer = window.setInterval(tick, 185);

    return () => {
      stopped = true;
      window.clearInterval(timer);
      try {
        void ctx.close();
      } catch {
        // Context may already be closed.
      }
    };
  }, [playing, seed]);
}

/**
 * Persistent single-player dock. Replaces the old modal-only player and the
 * 32 simultaneous Play All iframes: one YouTube embed at a time, with
 * prev/next, up-next, expand, and mobile safe-area padding.
 */
export function PlayerDock({
  queue,
  index,
  playing,
  expanded,
  playToken,
  onTogglePlay,
  onNext,
  onPrev,
  onEnded,
  onToggleExpand,
  onClose,
}: PlayerDockProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const currentRef = queue[index];
  const track: Track | undefined = currentRef !== undefined ? resolveRef(currentRef) : undefined;
  const upNext: Track | undefined = useMemo(() => {
    const nextRef = queue[index + 1];
    return nextRef !== undefined ? resolveRef(nextRef) : undefined;
  }, [index, queue]);

  const onEndedRef = useRef(onEnded);
  onEndedRef.current = onEnded;

  const syntheticSeed = useMemo(() => {
    const id = track?.id ?? '';
    let hash = 0;
    for (let i = 0; i < id.length; i += 1) hash = (Math.imul(hash, 31) + id.charCodeAt(i)) >>> 0;
    return hash;
  }, [track?.id]);

  useSyntheticPreview(syntheticSeed, Boolean(track?.synthetic && playing));

  // YouTube embeds emit state changes to the parent window when enablejsapi=1.
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (!event.origin.includes('youtube')) return;
      try {
        const data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
        if (data?.event === 'onStateChange' && data.info === 0) {
          onEndedRef.current();
        }
      } catch {
        // Ignore non-JSON messages from the player.
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  // Keep the embed in sync with our play/pause state.
  useEffect(() => {
    if (!track || track.synthetic) return;
    const frame = iframeRef.current;
    if (!frame) return;
    const timer = window.setTimeout(() => {
      try {
        frame.contentWindow?.postMessage(
          JSON.stringify({
            event: 'command',
            func: playing ? 'playVideo' : 'pauseVideo',
            args: [],
          }),
          '*',
        );
      } catch {
        // Cross-origin messaging can fail if the frame is still loading.
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [playing, playToken, track]);

  if (!track || currentRef === undefined) return null;

  const views = viewsOf(track);
  const initial = track.title.trim().charAt(0).toUpperCase();
  const embedSrc = `https://www.youtube-nocookie.com/embed/${track.youtubeId}?autoplay=1&enablejsapi=1&playsinline=1&rel=0&modestbranding=1`;

  const handlePause = useCallback(() => {
    if (playing) onTogglePlay();
  }, [onTogglePlay, playing]);

  return (
    <section
      className={`player-dock ${expanded ? 'player-dock-expanded' : ''}`}
      aria-label="Now playing"
      data-testid="player-dock"
    >
      <p className="sr-only" aria-live="polite">
        {`Now playing ${track.title} by ${track.artist}`}
      </p>

      <div className="player-dock-main">
        {track.synthetic ? (
          <div
            className="player-dock-art"
            aria-hidden="true"
            style={{ background: `hsl(${syntheticSeed % 360} 62% 32%)` }}
          >
            {initial}
          </div>
        ) : (
          <img
            className="player-dock-art"
            src={`https://i.ytimg.com/vi/${track.youtubeId}/default.jpg`}
            alt=""
            width={48}
            height={48}
            loading="lazy"
            decoding="async"
            onError={(event) => {
              event.currentTarget.style.visibility = 'hidden';
            }}
          />
        )}
        <div className="player-dock-meta">
          <p className="player-dock-title">{track.title}</p>
          <p className="player-dock-artist">
            {track.artist}
            {views >= 0 ? ` · ${views.toLocaleString('en')} views` : ' · synthetic preview'}
          </p>
        </div>
        <div className="player-dock-controls" role="group" aria-label="Playback controls">
          <button
            type="button"
            className="player-icon-btn"
            onClick={onPrev}
            aria-label="Previous track"
            title="Previous (Alt+←)"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <polygon points="19,5 9,12 19,19" />
              <rect x="5" y="5" width="2" height="14" />
            </svg>
          </button>
          <button
            type="button"
            className="player-icon-btn player-play-btn"
            onClick={onTogglePlay}
            aria-label={playing ? 'Pause' : 'Play'}
            title={playing ? 'Pause (Space)' : 'Play (Space)'}
          >
            {playing ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <rect x="6" y="5" width="4" height="14" />
                <rect x="14" y="5" width="4" height="14" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <polygon points="5,3 19,12 5,21" />
              </svg>
            )}
          </button>
          <button
            type="button"
            className="player-icon-btn"
            onClick={onNext}
            aria-label="Next track"
            title="Next (Alt+→)"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <polygon points="5,5 15,12 5,19" />
              <rect x="17" y="5" width="2" height="14" />
            </svg>
          </button>
          <button
            type="button"
            className="player-icon-btn player-expand-btn"
            onClick={onToggleExpand}
            aria-label={expanded ? 'Hide video' : 'Show video'}
            aria-expanded={expanded}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {expanded ? (
                <>
                  <polyline points="6 9 12 15 18 9" />
                </>
              ) : (
                <>
                  <polyline points="6 15 12 9 18 15" />
                </>
              )}
            </svg>
          </button>
          <button
            type="button"
            className="player-icon-btn"
            onClick={onClose}
            aria-label="Stop playback and close player"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      <div className="player-dock-video-wrap" data-expanded={expanded ? 'true' : 'false'}>
        {track.synthetic ? (
          <div
            className="player-synth-stage"
            style={{
              background: `linear-gradient(135deg, hsl(${syntheticSeed % 360} 60% 22%), hsl(${(syntheticSeed >>> 5) % 360} 68% 8%))`,
            }}
          >
            <span className="synthetic-kicker">Synthetic meme preview</span>
            <span className="synthetic-title">{track.title}</span>
            <span className="synthetic-kicker">
              {playing ? 'Playing procedural loop' : 'Paused'}
            </span>
          </div>
        ) : (
          <iframe
            ref={iframeRef}
            key={`${track.youtubeId}-${playToken}`}
            src={embedSrc}
            title={`YouTube player: ${track.title}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        )}
      </div>

      {expanded && (
        <div className="player-dock-details">
          <div className="modal-tags">
            {track.tags.map((tag) => (
              <span key={tag} className="tag tag-sm">
                {tag}
              </span>
            ))}
          </div>
          <div className="player-dock-footer">
            <p className="player-upnext">
              {upNext ? (
                <>
                  <span className="player-upnext-label">Up next:</span> {upNext.title}
                </>
              ) : (
                'End of queue'
              )}
            </p>
            {!track.synthetic && (
              <a
                className="player-external"
                href={`https://www.youtube.com/watch?v=${track.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open on YouTube ↗
              </a>
            )}
          </div>
          <p className="player-hint">
            Shortcuts: <kbd>Space</kbd> play/pause · <kbd>Alt</kbd>+<kbd>←</kbd>/<kbd>→</kbd> prev/next
          </p>
        </div>
      )}
      <button type="button" className="sr-only" onClick={handlePause}>
        Pause
      </button>
    </section>
  );
}
