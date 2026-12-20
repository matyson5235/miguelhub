import { useEffect, useRef } from 'react';
import { roomElapsedMs } from '../lib/roomCode';
import type { RoomState } from '../rooms/roomTypes';

interface YouTubePlayer {
  loadVideoById?: (options: { videoId: string; startSeconds?: number }) => void;
  playVideo?: () => void;
  pauseVideo?: () => void;
  seekTo?: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime?: () => number;
  getPlayerState?: () => number;
  destroy?: () => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement,
        options: Record<string, unknown>,
      ) => YouTubePlayer;
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<void> | null = null;

function loadYouTubeApi(): Promise<void> {
  if (window.YT?.Player) return Promise.resolve();
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      resolve();
    };
    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.async = true;
    document.head.appendChild(script);
  });
  return apiPromise;
}

interface SyncedPlayerProps {
  room: RoomState | null;
  now: () => number;
  onPause?: () => void;
  onResume?: () => void;
  onEnded?: () => void;
}

/** Plays the room track and keeps it near the shared position. */
export function SyncedPlayer({ room, now, onPause, onResume, onEnded }: SyncedPlayerProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const readyRef = useRef(false);
  const videoIdRef = useRef<string | null>(null);
  const currentIdRef = useRef<string | null>(null);
  const roomRef = useRef<RoomState | null>(room);
  roomRef.current = room;
  const onPauseRef = useRef(onPause);
  const onResumeRef = useRef(onResume);
  const onEndedRef = useRef(onEnded);
  onPauseRef.current = onPause;
  onResumeRef.current = onResume;
  onEndedRef.current = onEnded;

  const currentId = room?.current?.youtubeId ?? null;
  currentIdRef.current = currentId;

  const tryLoad = (id: string) => {
    const player = playerRef.current;
    if (!player || !readyRef.current) return;
    if (typeof player.loadVideoById !== 'function') return;
    if (videoIdRef.current === id) return;
    videoIdRef.current = id;
    try {
      player.loadVideoById({
        videoId: id,
        startSeconds: Math.floor(roomElapsedMs(room, now()) / 1000),
      });
      window.setTimeout(() => {
        try {
          player.playVideo?.();
        } catch {
          // Ignore; the next sync tick retries.
        }
      }, 300);
    } catch {
      // Ignore; the next sync tick retries.
    }
  };

  useEffect(() => {
    let cancelled = false;
    const host = hostRef.current;
    if (!host) return;

    void loadYouTubeApi().then(() => {
      if (cancelled || !window.YT?.Player || !hostRef.current) return;
      const player = new window.YT.Player(hostRef.current, {
        width: '100%',
        height: '100%',
        playerVars: {
          rel: 0,
          playsinline: 1,
          controls: 1,
          enablejsapi: 1,
          origin: window.location.origin,
        },
        events: {
          onStateChange: (event: { data: number }) => {
            const paused = roomRef.current?.paused ?? false;
            // YT.PlayerState: 0 = ended, 1 = playing, 2 = paused.
            if (event.data === 0) {
              onEndedRef.current?.();
              return;
            }
            if (event.data === 2 && !paused) onPauseRef.current?.();
            if (event.data === 1 && paused) onResumeRef.current?.();
          },
          onReady: () => {
            if (cancelled) return;
            readyRef.current = true;
            playerRef.current = player;
            const id = currentIdRef.current;
            if (id) tryLoad(id);
          },
        },
      });
      playerRef.current = player;
    });

    return () => {
      cancelled = true;
      readyRef.current = false;
      try {
        playerRef.current?.destroy?.();
      } catch {
        // The iframe can already be gone.
      }
      playerRef.current = null;
      videoIdRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!currentId) return;
    tryLoad(currentId);
  }, [currentId, now, room]);

  useEffect(() => {
    let timer: number | undefined;

    const sync = () => {
      const player = playerRef.current;
      if (!player || !readyRef.current || !room?.current) return;
      const target = roomElapsedMs(room, now()) / 1000;
      try {
        const current = typeof player.getCurrentTime === 'function' ? player.getCurrentTime() : undefined;
        if (typeof current === 'number' && !room.paused) {
          const drift = Math.abs(current - target);
          if (drift > 5 && typeof player.seekTo === 'function') player.seekTo(target, true);
        }
        const state = typeof player.getPlayerState === 'function' ? player.getPlayerState() : undefined;
        if (room.paused && typeof player.pauseVideo === 'function') player.pauseVideo();
        else if (state !== 0 && typeof player.playVideo === 'function') player.playVideo();
      } catch {
        // The player is not ready yet; the next tick retries.
      }
    };

    sync();
    if (!room?.paused) timer = window.setInterval(sync, 10000);
    return () => {
      if (timer) window.clearInterval(timer);
    };
  }, [now, room, room?.paused, room?.startedAt, room?.pausedElapsed, room?.current]);

  return (
    <div className="room-player" data-testid="room-player">
      <div className="room-player-host" ref={hostRef} />
    </div>
  );
}
