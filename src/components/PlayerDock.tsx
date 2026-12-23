import { useEffect, useMemo, useRef, useState } from 'react';
import type { Track } from '../data/tracks';
import { resolveRef, viewsOf, type TrackRef } from '../catalog/catalog';

const VOLUME_KEY = 'miguelhub.player.volume.v1';
const SLEEP_OPTIONS = [15, 30, 60] as const;

function loadStoredVolume(): number {
  try {
    const raw = typeof window !== 'undefined' ? window.localStorage.getItem(VOLUME_KEY) : null;
    const parsed = raw == null ? NaN : Number(raw);
    if (Number.isFinite(parsed)) return Math.min(100, Math.max(0, Math.round(parsed)));
  } catch {
    // Ignore blocked storage.
  }
  return 80;
}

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
  onExportSpotify?: (track: Track) => void;
}

/**
 * Persistent single-player dock. One YouTube embed at a time, with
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
  onExportSpotify,
}: PlayerDockProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const currentRef = queue[index];
  const track: Track | undefined = currentRef !== undefined ? resolveRef(currentRef) : undefined;
  const upNext: Track | undefined = useMemo(() => {
    const nextRef = queue[index + 1];
    return nextRef !== undefined ? resolveRef(nextRef) : undefined;
  }, [index, queue]);
  const [volume, setVolume] = useState<number>(() => loadStoredVolume());
  const [sleepEndsAt, setSleepEndsAt] = useState<number | null>(null);
  const [sleepLeft, setSleepLeft] = useState('');

  const onEndedRef = useRef(onEnded);
  onEndedRef.current = onEnded;
  const playingRef = useRef(playing);
  playingRef.current = playing;
  const onTogglePlayRef = useRef(onTogglePlay);
  onTogglePlayRef.current = onTogglePlay;

  const applyVolume = (next: number) => {
    const clamped = Math.min(100, Math.max(0, Math.round(next)));
    setVolume(clamped);
    try {
      window.localStorage.setItem(VOLUME_KEY, String(clamped));
    } catch {
      // Ignore blocked storage.
    }
    try {
      iframeRef.current?.contentWindow?.postMessage(
        JSON.stringify({ event: 'command', func: 'setVolume', args: [clamped] }),
        '*',
      );
    } catch {
      // Cross-origin messaging can fail if the frame is still loading.
    }
  };

  // Apply the remembered volume whenever a fresh embed starts.
  useEffect(() => {
    if (!track) return;
    const frame = iframeRef.current;
    if (!frame) return;
    const timer = window.setTimeout(() => {
      try {
        frame.contentWindow?.postMessage(
          JSON.stringify({ event: 'command', func: 'setVolume', args: [volume] }),
          '*',
        );
      } catch {
        // Cross-origin messaging can fail while the frame is loading.
      }
    }, 140);
    return () => window.clearTimeout(timer);
  }, [track, playToken, volume]);

  // Sleep timer: tick down, then pause playback when it hits zero.
  useEffect(() => {
    if (sleepEndsAt == null) {
      setSleepLeft('');
      return;
    }
    const tick = () => {
      const remaining = sleepEndsAt - Date.now();
      if (remaining <= 0) {
        if (playingRef.current) onTogglePlayRef.current();
        setSleepEndsAt(null);
        setSleepLeft('');
        return;
      }
      const totalSeconds = Math.ceil(remaining / 1000);
      const minutes = Math.floor(totalSeconds / 60);
      const seconds = totalSeconds % 60;
      setSleepLeft(`${minutes}:${String(seconds).padStart(2, '0')}`);
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [sleepEndsAt]);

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
    if (!track) return;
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
  const embedParams = new URLSearchParams({
    autoplay: '1',
    enablejsapi: '1',
    playsinline: '1',
    rel: '0',
    modestbranding: '1',
    origin: window.location.origin,
  });
  const embedSrc = `https://www.youtube-nocookie.com/embed/${track.youtubeId}?${embedParams.toString()}`;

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
        <div className="player-dock-meta">
          <p className="player-dock-title">{track.title}</p>
          <p className="player-dock-artist">
            {track.artist}
            {views >= 0 ? ` · ${views.toLocaleString('en')} views` : ''}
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
                <polyline points="6 9 12 15 18 9" />
              ) : (
                <polyline points="6 15 12 9 18 15" />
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
        <iframe
          ref={iframeRef}
          key={`${track.youtubeId}-${playToken}`}
          src={embedSrc}
          title={`YouTube player: ${track.title}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={() => {
            try {
              iframeRef.current?.contentWindow?.postMessage(
                JSON.stringify({
                  event: 'listening',
                  id: 'miguelhub-player',
                  channel: 'widget',
                }),
                '*',
              );
              iframeRef.current?.contentWindow?.postMessage(
                JSON.stringify({ event: 'command', func: 'setVolume', args: [volume] }),
                '*',
              );
            } catch {
              // Cross-origin messaging can fail if the frame is still loading.
            }
          }}
        />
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
            <div className="player-dock-links">
              {onExportSpotify && (
                <button
                  type="button"
                  className="player-external player-export-btn"
                  onClick={() => onExportSpotify(track)}
                  style={{ touchAction: 'manipulation' }}
                >
                  Export to Spotify
                </button>
              )}
              <a
                className="player-external"
                href={`https://www.youtube.com/watch?v=${track.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open on YouTube ↗
              </a>
            </div>
          </div>
          <div className="player-extras">
            <label className="player-volume">
              <span>Volume</span>
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={volume}
                onChange={(event) => applyVolume(Number(event.target.value))}
                aria-label="Volume"
              />
              <span className="player-volume-value">{volume}%</span>
            </label>
            <div className="player-sleep" role="group" aria-label="Sleep timer">
              <span className="player-sleep-label">Sleep</span>
              {SLEEP_OPTIONS.map((minutes) => (
                <button
                  key={minutes}
                  type="button"
                  className="player-chip"
                  onClick={() => setSleepEndsAt(Date.now() + minutes * 60_000)}
                  aria-label={`Sleep timer ${minutes} minutes`}
                  style={{ touchAction: 'manipulation' }}
                >
                  {minutes}m
                </button>
              ))}
              {sleepEndsAt != null && (
                <>
                  <button
                    type="button"
                    className="player-chip player-chip-active"
                    onClick={() => setSleepEndsAt(null)}
                    aria-label="Turn off sleep timer"
                    style={{ touchAction: 'manipulation' }}
                  >
                    Off
                  </button>
                  <span className="player-sleep-left" role="status">
                    pausing in {sleepLeft}
                  </span>
                </>
              )}
            </div>
          </div>
          <p className="player-hint">
            Shortcuts: <kbd>Space</kbd> play/pause · <kbd>Alt</kbd>+<kbd>←</kbd>/<kbd>→</kbd> prev/next ·{' '}
            <kbd>Ctrl</kbd>+<kbd>K</kbd> commands
          </p>
        </div>
      )}
    </section>
  );
}
