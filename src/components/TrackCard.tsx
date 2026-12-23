import { memo, useState, type CSSProperties } from 'react';
import { TRACK_VIEWS } from '../data/track-views';
import type { Track } from '../data/tracks';
import { formatViews } from '../catalog/catalog';

interface TrackCardProps {
  track: Track;
  onPlay: (track: Track) => void;
  favorite: boolean;
  onToggleFavorite: (id: string) => void;
  onExportSpotify?: (track: Track) => void;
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
  onExportSpotify,
  priority = 'lazy',
  active = false,
}: TrackCardProps) {
  const views = TRACK_VIEWS.get(track.youtubeId);
  const [favBurst, setFavBurst] = useState(0);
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
          <span className="card-play-btn" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <polygon points="5,3 19,12 5,21" />
            </svg>
          </span>
        </button>
        {onExportSpotify && (
          <button
            type="button"
            className="card-spotify-btn"
            aria-label={`Export ${track.title} to Spotify`}
            title="Export to Spotify"
            onClick={(event) => {
              event.stopPropagation();
              onExportSpotify(track);
            }}
            style={{ touchAction: 'manipulation' }}
          >
            Spotify
          </button>
        )}
        <button
          type="button"
          className={`fav-btn ${favorite ? 'fav-btn-active' : ''}`}
          aria-label={favorite ? `Remove ${track.title} from favorites` : `Add ${track.title} to favorites`}
          aria-pressed={favorite}
          onClick={(event) => {
            event.stopPropagation();
            if (!favorite) setFavBurst((burst) => burst + 1);
            onToggleFavorite(track.id);
          }}
          style={{ touchAction: 'manipulation' }}
        >
          {favorite ? '★' : '☆'}
        </button>
        {favBurst > 0 && (
          <span key={favBurst} className="fav-burst" aria-hidden="true">
            {Array.from({ length: 8 }, (_, i) => (
              <i key={i} style={{ '--i': i } as CSSProperties} />
            ))}
          </span>
        )}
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
