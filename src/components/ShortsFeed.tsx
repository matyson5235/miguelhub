import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Heart,
  Play,
  Sparkles,
  ThumbsDown,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { FOLDER_MAP, type Category, type Track } from '../data/tracks';
import { TRACK_VIEWS } from '../data/track-views';
import {
  buildFeed,
  loadShortsProfile,
  markViewed,
  recordSignal,
  removeLike,
  saveShortsProfile,
  similarTracks,
  topCategory,
  type ShortsProfile,
} from '../shorts/recommend';
import '../styles/shorts.css';

interface ShortsFeedProps {
  tracks: readonly Track[];
  favorites: ReadonlySet<string>;
  onToggleFavorite: (id: string) => void;
  onClose: () => void;
}

const FEED_BATCH = 40;
const NEXT_BATCH = 30;

const VIEW_FORMAT = new Intl.NumberFormat('en', {
  notation: 'compact',
  maximumFractionDigits: 1,
});

function ytCommand(frame: HTMLIFrameElement | null, func: string, args: unknown[] = []): void {
  try {
    frame?.contentWindow?.postMessage(
      JSON.stringify({ event: 'command', func, args }),
      '*',
    );
  } catch {
    // Cross-origin postMessage can fail if the frame is still navigating.
  }
}

function thumbUrl(youtubeId: string): string {
  return `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
}

export function ShortsFeed({
  tracks,
  favorites,
  onToggleFavorite,
  onClose,
}: ShortsFeedProps) {
  const [profile, setProfile] = useState<ShortsProfile>(() => loadShortsProfile());
  const [feed, setFeed] = useState<Track[]>(() =>
    buildFeed(tracks, loadShortsProfile(), { limit: FEED_BATCH, views: TRACK_VIEWS }),
  );
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [heartBurst, setHeartBurst] = useState(0);
  const [dislikeBurst, setDislikeBurst] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const viewedAtRef = useRef(Date.now());
  const wheelLockRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const current = feed[index];
  const liked = current ? profile.likedIds.includes(current.id) : false;
  const disliked = current ? profile.dislikedIds.includes(current.id) : false;
  const tunedFolder = topCategory(profile);
  const folderLabel = current ? FOLDER_MAP[current.category]?.label ?? current.category : '';
  const views = current ? TRACK_VIEWS.get(current.youtubeId) : undefined;

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current != null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 1700);
  }, []);

  // Lock the page behind the feed and restore focus/scroll afterwards.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    rootRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      if (toastTimerRef.current != null) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Every new slide counts as viewed and starts playback state fresh.
  const currentId = current?.id;
  useEffect(() => {
    if (!currentId) return;
    viewedAtRef.current = Date.now();
    setPaused(false);
    setProfile((prev) => {
      const next = markViewed(prev, currentId);
      if (next !== prev) saveShortsProfile(next);
      return next;
    });
  }, [currentId]);

  // Warm the thumbnails for the next two slides.
  useEffect(() => {
    if (typeof Image === 'undefined') return;
    for (const upcoming of feed.slice(index + 1, index + 3)) {
      const img = new Image();
      img.src = thumbUrl(upcoming.youtubeId);
    }
  }, [feed, index]);

  const advance = useCallback(
    (delta: 1 | -1, options: { recordSkip?: boolean } = {}) => {
      if (!current) return;
      const nextIndex = index + delta;
      if (nextIndex < 0) return;

      let nextFeed = feed;
      if (nextIndex >= feed.length) {
        if (delta < 0) return;
        const exclude = new Set(feed.map((t) => t.id));
        const more = buildFeed(tracks, profile, {
          excludeIds: exclude,
          limit: NEXT_BATCH,
          views: TRACK_VIEWS,
        });
        nextFeed = [...feed, ...more];
        if (nextIndex >= nextFeed.length) return;
        setFeed(nextFeed);
      }

      if (delta > 0 && options.recordSkip !== false) {
        const elapsed = Date.now() - viewedAtRef.current;
        if (elapsed < 8000) {
          setProfile((prev) => {
            const next = recordSignal(prev, current, 'skip');
            saveShortsProfile(next);
            return next;
          });
        }
      }

      setDirection(delta > 0 ? 'next' : 'prev');
      setIndex(nextIndex);
    },
    [current, feed, index, profile, tracks],
  );

  const toggleMute = useCallback(() => {
    const next = !muted;
    setMuted(next);
    ytCommand(iframeRef.current, next ? 'mute' : 'unMute');
    if (!next) ytCommand(iframeRef.current, 'playVideo');
  }, [muted]);

  const togglePaused = useCallback(() => {
    const next = !paused;
    setPaused(next);
    ytCommand(iframeRef.current, next ? 'pauseVideo' : 'playVideo');
  }, [paused]);

  const handleLike = useCallback(() => {
    if (!current) return;
    const wasLiked = profile.likedIds.includes(current.id);
    const isFavorite = favorites.has(current.id);

    if (wasLiked) {
      const next = removeLike(profile, current);
      setProfile(next);
      saveShortsProfile(next);
      if (isFavorite) onToggleFavorite(current.id);
      showToast('Like removed');
      return;
    }

    const next = recordSignal(profile, current, 'like');
    if (!isFavorite) onToggleFavorite(current.id);

    setHeartBurst((burst) => burst + 1);

    // Queue close neighbours (same folder/tags/artist/keywords) right after
    // this one, but spread them across folders so likes never trap the feed
    // in a single genre.
    const head = feed.slice(0, index + 1);
    const tail = feed.slice(index + 1);
    const exclude = new Set<string>([
      ...head.map((t) => t.id),
      ...tail.map((t) => t.id),
      ...next.recentIds,
      ...next.dislikedIds,
    ]);
    const similar = similarTracks(current, tracks, next, {
      excludeIds: exclude,
      limit: 2,
      maxPerCategory: 1,
      views: TRACK_VIEWS,
    });

    if (similar.length > 0) {
      if (tail.length > 0) {
        // One immediate neighbour, then let the varied feed breathe before
        // the optional cross-genre wildcard.
        const arranged = [similar[0]];
        for (let i = 1; i < similar.length; i += 1) {
          if (tail[i - 1]) arranged.push(tail[i - 1]);
          arranged.push(similar[i]);
        }
        setFeed([...head, ...arranged, ...tail.slice(similar.length - 1)]);
      } else {
        setFeed([...head, ...similar]);
      }
    }
    setProfile(next);
    saveShortsProfile(next);
    showToast(
      similar.length > 0
        ? `More like this queued (${similar.length})`
        : 'Liked — feed tuned',
    );
  }, [current, favorites, feed, index, onToggleFavorite, profile, showToast, tracks]);

  const handleDislike = useCallback(() => {
    if (!current) return;
    const next = recordSignal(profile, current, 'dislike');
    setProfile(next);
    saveShortsProfile(next);
    if (favorites.has(current.id)) onToggleFavorite(current.id);
    setDislikeBurst((burst) => burst + 1);
    showToast('Got it — less like this, more variety');
    advance(1, { recordSkip: false });
  }, [advance, current, favorites, onToggleFavorite, profile, showToast]);

  // Keyboard controls mirror YouTube Shorts / Reels muscle memory.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown' || e.key === 'j' || e.key === 'J') {
        e.preventDefault();
        advance(1);
      } else if (e.key === 'ArrowUp' || e.key === 'k' || e.key === 'K') {
        e.preventDefault();
        advance(-1);
      } else if (e.key === ' ') {
        e.preventDefault();
        togglePaused();
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        toggleMute();
      } else if (e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        handleLike();
      } else if (e.key === 'd' || e.key === 'D' || e.key === 'x' || e.key === 'X') {
        e.preventDefault();
        handleDislike();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaY) < 10) return;
    const now = Date.now();
    if (now < wheelLockRef.current) return;
    wheelLockRef.current = now + 650;
    advance(e.deltaY > 0 ? 1 : -1);
  };

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (touch) touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = e.changedTouches[0];
    if (!start || !touch) return;
    const dy = touch.clientY - start.y;
    const dx = touch.clientX - start.x;
    if (Math.abs(dy) < 60 || Math.abs(dy) < Math.abs(dx)) return;
    advance(dy < 0 ? 1 : -1);
  };

  if (!current) {
    return (
      <div
        className="shorts-root"
        role="dialog"
        aria-modal="true"
        aria-label="Miguel Hub Shorts"
        onWheel={onWheel}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <header className="shorts-top">
          <span className="shorts-brand">
            <Sparkles size={15} aria-hidden="true" /> Miguel Hub <strong>Shorts</strong>
          </span>
          <button
            type="button"
            className="shorts-close"
            onClick={onClose}
            aria-label="Close Shorts"
            style={{ touchAction: 'manipulation' }}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        <div className="shorts-empty">
          <p>No more shorts right now.</p>
          <button type="button" className="shorts-empty-btn" onClick={onClose}>
            Back to the vault
          </button>
        </div>
      </div>
    );
  }

  const originParam =
    typeof window !== 'undefined' && window.location.origin
      ? `&origin=${encodeURIComponent(window.location.origin)}`
      : '';
  const embedSrc =
    `https://www.youtube-nocookie.com/embed/${current.youtubeId}` +
    `?autoplay=1&mute=${muted ? 1 : 0}&controls=0&modestbranding=1` +
    `&rel=0&playsinline=1&enablejsapi=1&loop=1&playlist=${current.youtubeId}${originParam}`;

  return (
    <div
      ref={rootRef}
      className="shorts-root"
      role="dialog"
      aria-modal="true"
      aria-label="Miguel Hub Shorts"
      tabIndex={-1}
      onWheel={onWheel}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div
        className="shorts-bg"
        aria-hidden="true"
        style={{ backgroundImage: `url(${thumbUrl(current.youtubeId)})` }}
      />

      {heartBurst > 0 && (
        <div
          key={`heart-${heartBurst}`}
          className="shorts-heart-burst"
          data-testid="shorts-heart-burst"
          aria-hidden="true"
        >
          <span className="shorts-heart-ring" />
          <span className="shorts-heart-ring shorts-heart-ring-late" />
          <span className="shorts-heart-stamp">
            <Heart size={112} fill="currentColor" />
          </span>
          {Array.from({ length: 12 }, (_, i) => (
            <span
              key={i}
              className="shorts-heart-particle"
              style={{ '--i': i } as CSSProperties}
            >
              <Heart size={12 + (i % 4) * 5} fill="currentColor" />
            </span>
          ))}
        </div>
      )}

      {dislikeBurst > 0 && (
        <div
          key={`dislike-${dislikeBurst}`}
          className="shorts-dislike-burst"
          data-testid="shorts-dislike-burst"
          aria-hidden="true"
        >
          <ThumbsDown size={92} />
        </div>
      )}

      <header className="shorts-top">
        <span className="shorts-brand">
          <Sparkles size={15} aria-hidden="true" /> Miguel Hub <strong>Shorts</strong>
        </span>
        <span className="shorts-tune" data-testid="shorts-tune">
          {tunedFolder
            ? `More ${FOLDER_MAP[tunedFolder as Category]?.label ?? tunedFolder} + variety`
            : 'For you + variety'}
        </span>
        <button
          type="button"
          className="shorts-close"
          onClick={onClose}
          aria-label="Close Shorts"
          style={{ touchAction: 'manipulation' }}
        >
          <X size={20} aria-hidden="true" />
        </button>
      </header>

      <div
        key={current.id}
        className={`shorts-slide shorts-slide-${direction}`}
        data-testid="shorts-slide"
      >
        <div className="shorts-stage">
          <div className="shorts-video">
            <iframe
              key={current.id}
              ref={iframeRef}
              src={embedSrc}
              title={`${current.title} — ${current.artist}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              onLoad={() => {
                ytCommand(iframeRef.current, muted ? 'mute' : 'unMute');
                ytCommand(iframeRef.current, 'playVideo');
              }}
            />
            <button
              type="button"
              className="shorts-tap"
              onClick={togglePaused}
              aria-label={paused ? 'Play video' : 'Pause video'}
              style={{ touchAction: 'manipulation' }}
            />
            {paused && (
              <span className="shorts-paused-badge" aria-hidden="true">
                <Play size={30} />
              </span>
            )}
          </div>

          {!muted && (
            <span className="shorts-sound-hint" aria-hidden="true">
              Sound on
            </span>
          )}
        </div>

        <aside className="shorts-rail" aria-label="Track actions">
          <button
            type="button"
            className={`shorts-action shorts-like ${liked ? 'shorts-action-active' : ''}`}
            onClick={handleLike}
            aria-pressed={liked}
            aria-label={liked ? 'Unlike this track' : 'Like this track'}
            style={{ touchAction: 'manipulation' }}
          >
            <Heart size={24} fill={liked ? 'currentColor' : 'none'} aria-hidden="true" />
            <span>{liked ? 'Liked' : 'Like'}</span>
          </button>
          <button
            type="button"
            className={`shorts-action ${disliked ? 'shorts-action-dislike' : ''}`}
            onClick={handleDislike}
            aria-label="Not for me — show less like this"
            style={{ touchAction: 'manipulation' }}
          >
            <ThumbsDown size={23} aria-hidden="true" />
            <span>Less</span>
          </button>
          <button
            type="button"
            className="shorts-action"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute' : 'Mute'}
            aria-pressed={!muted}
            style={{ touchAction: 'manipulation' }}
          >
            {muted ? <VolumeX size={23} aria-hidden="true" /> : <Volume2 size={23} aria-hidden="true" />}
            <span>{muted ? 'Muted' : 'Sound'}</span>
          </button>
          <button
            type="button"
            className="shorts-action shorts-nav-btn"
            onClick={() => advance(1)}
            aria-label="Next track"
            style={{ touchAction: 'manipulation' }}
          >
            <ChevronDown size={24} aria-hidden="true" />
            <span>Next</span>
          </button>
          <button
            type="button"
            className="shorts-action shorts-nav-btn shorts-nav-prev"
            onClick={() => advance(-1)}
            aria-label="Previous track"
            disabled={index === 0}
            style={{ touchAction: 'manipulation' }}
          >
            <ChevronUp size={24} aria-hidden="true" />
            <span>Prev</span>
          </button>
        </aside>

        <div className="shorts-meta">
          <span className="shorts-folder">{folderLabel}</span>
          <h2 className="shorts-title">{current.title}</h2>
          <p className="shorts-artist">
            {current.artist}
            {views != null ? ` · ${VIEW_FORMAT.format(views)} views` : ''}
          </p>
          <div className="shorts-tags">
            {current.tags.slice(0, 5).map((tag) => (
              <span key={tag} className="shorts-tag">
                #{tag}
              </span>
            ))}
          </div>
        </div>

        <p className="shorts-hint" aria-hidden="true">
          Swipe, scroll or use ↑ ↓ · tap the video to pause
        </p>
      </div>

      {toast && (
        <div className="shorts-toast" role="status" data-testid="shorts-toast">
          {toast}
        </div>
      )}
    </div>
  );
}
