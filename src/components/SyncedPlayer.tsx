import { useEffect, useRef } from 'react';
import { roomElapsedMs } from '../lib/roomCode';
import type { RoomState } from '../rooms/roomTypes';

interface YouTubePlayer {
  loadVideoById: (options: { videoId: string; startSeconds?: number }) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
  destroy: () => void;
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
}

/** Plays the room track and keeps it near the shared position. */
export function SyncedPlayer({ room, now }: SyncedPlayerProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const videoIdRef = useRef<string | null>(null);

  const currentId = room?.current?.youtubeId ?? null;

  useEffect(() => {
    let cancelled = false;
    const host = hostRef.current;
    if (!host) return;

    void loadYouTubeApi().then(() => {
      if (cancelled || !window.YT?.Player || !hostRef.current) return;
      playerRef.current = new window.YT.Player(hostRef.current, {
        width: '100%',
        height: '100%',
        playerVars: { rel: 0, playsinline: 1, controls: 1 },
      });
    });

    return () => {
      cancelled = true;
      try {
        playerRef.current?.destroy();
      } catch {
        // The iframe can already be gone.
      }
      playerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const player = playerRef.current;
    if (!player || !currentId) return;
    if (videoIdRef.current === currentId) return;
    videoIdRef.current = currentId;
    player.loadVideoById({
      videoId: currentId,
      startSeconds: Math.floor(roomElapsedMs(room, now()) / 1000),
    });
  }, [currentId, now, room]);

  useEffect(() => {
    let timer: number | undefined;

    const sync = () => {
      const player = playerRef.current;
      if (!player || !room?.current) return;
      const target = roomElapsedMs(room, now()) / 1000;
      try {
        const drift = Math.abs(player.getCurrentTime() - target);
        if (drift > 2) player.seekTo(target, true);
        if (room.paused) player.pauseVideo();
        else player.playVideo();
      } catch {
        // The player is not ready yet; the next tick retries.
      }
    };

    sync();
    if (!room?.paused) timer = window.setInterval(sync, 5000);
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
