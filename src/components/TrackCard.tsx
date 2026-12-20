import { memo } from 'react';
import { TRACK_VIEWS } from '../data/track-views';
import type { Track } from '../data/tracks';
import { formatViews } from '../catalog/catalog';

export function hashCode(value: string): number {
  let h = 0;
  for (let i = 0; i < value.length; i += 1) {
    h = (Math.imul(h, 31) + value.charCodeAt(i)) >>> 0;
  }
  return h;
}

interface TrackCardProps {
  track: Track;
  onPlay: (track: Track) => void;
  favorite: boolean;
  onToggleFavorite: (id: string) => void;
  priority?: 'high' | 'auto' | 'lazy';
  active?: boolean;
}

/**
 * Grid card. Memoized so toggling a favorite or loading the next page does
 * not re-render every other card on screen.
 */
export const TrackCard = memo(function TrackCard({
  track,
  onPlay,
  favorite,
  onToggleFavorite,
  priority = 'lazy',
  active = false,
}: TrackCardProps) {
  const views = TRACK_VIEWS.get(track.youtubeId);
  return (
    <article
      className={`track-card ${active ? 'track-card-active' : ''}`}
      data-testid="track-card"
      aria-current={active ? 'true' : undefined}
      onClick={() => onPlay(track)}
    >
      <div className="card-thumb">
        <button
          type="button"
          className="card-open"
          aria-label={`Play ${track.title}`}
          onClick={(event) => {
            event.stopPropagation();
            onPlay(track);
          }}
        >
          {track.synthetic ? (
            <div
              className="card-thumb-synth"
              aria-hidden="true"
              style={{
                background: `linear-gradient(135deg, hsl(${hashCode(track.id) % 360} 65% 24%), hsl(${(hashCode(track.id) >>> 5) % 360} 70% 8%))`,
              }}
            >
              <span>{track.title.split(' ')[0]}</span>
            </div>
          ) : (
            <img
              src={`https://i.ytimg.com/vi_webp/${track.youtubeId}/mqdefault.webp`}
              alt=""
              width={320}
              height={180}
              loading={priority === 'lazy' ? 'lazy' : 'eager'}
              fetchPriority={
                priority === 'high' ? 'high' : priority === 'auto' ? 'auto' : 'low'
              }
              decoding="async"
              onError={(event) => {
                const img = event.currentTarget;
                if (img.dataset.fallback) return;
                img.dataset.fallback = '1';
                img.src = `https://i.ytimg.com/vi/${track.youtubeId}/mqdefault.jpg`;
              }}
            />
          )}
          <span className="card-play-btn" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <polygon points="5,3 19,12 5,21" />
            </svg>
          </span>
        </button>
        <button
          type="button"
          className={`fav-btn ${favorite ? 'fav-btn-active' : ''}`}
          aria-label={favorite ? `Remove ${track.title} from favorites` : `Add ${track.title} to favorites`}
          aria-pressed={favorite}
          onClick={(event) => {
            event.stopPropagation();
            onToggleFavorite(track.id);
          }}
          style={{ touchAction: 'manipulation' }}
        >
          {favorite ? '★' : '☆'}
        </button>
      </div>
      <div className="card-body">
        <p className="card-title">{track.title}</p>
        <p className="card-artist">
          {track.artist}
          {views != null ? ` · ${formatViews(views)} views` : ''}
        </p>
        <div className="card-tags">
          {track.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="tag tag-sm">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
});
