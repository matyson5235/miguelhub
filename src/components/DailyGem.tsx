import { Gem, Heart, Play, Sparkles } from 'lucide-react';
import type { Track } from '../data/tracks';
import { TRACK_VIEWS } from '../data/track-views';
import { formatViews } from '../catalog/catalog';
import { FOLDER_MAP } from '../data/tracks';

interface DailyGemProps {
  track: Track;
  dayKey: string;
  favorite: boolean;
  onPlay: (track: Track) => void;
  onToggleFavorite: (id: string) => void;
  onOpenRoulette: () => void;
}

/** Hero card with a deterministic "gem of the day" from the top of the vault. */
export function DailyGem({
  track,
  dayKey,
  favorite,
  onPlay,
  onToggleFavorite,
  onOpenRoulette,
}: DailyGemProps) {
  const views = TRACK_VIEWS.get(track.youtubeId);
  const folder = FOLDER_MAP[track.category]?.label ?? track.category;

  return (
    <section className="daily-gem" aria-label="Daily Gem" data-testid="daily-gem">
      <div className="daily-gem-glow" aria-hidden="true" />
      <div className="daily-gem-thumb">
        <img
          src={`https://i.ytimg.com/vi/${track.youtubeId}/mqdefault.jpg`}
          alt=""
          width={160}
          height={90}
          loading="lazy"
          decoding="async"
          onError={(event) => {
            event.currentTarget.style.visibility = 'hidden';
          }}
        />
        <span className="daily-gem-badge">
          <Sparkles size={11} aria-hidden="true" /> Daily Gem
        </span>
      </div>
      <div className="daily-gem-body">
        <p className="daily-gem-kicker">
          <Gem size={11} aria-hidden="true" /> {dayKey} · {folder}
        </p>
        <h2 className="daily-gem-title">{track.title}</h2>
        <p className="daily-gem-artist">
          {track.artist}
          {views != null ? ` · ${formatViews(views)} views` : ''}
        </p>
        <div className="daily-gem-actions">
          <button
            type="button"
            className="daily-gem-play"
            onClick={() => onPlay(track)}
            aria-label={`Play daily gem ${track.title}`}
            style={{ touchAction: 'manipulation' }}
          >
            <Play size={14} fill="currentColor" aria-hidden="true" /> Play
          </button>
          <button
            type="button"
            className={`daily-gem-fav ${favorite ? 'is-active' : ''}`}
            onClick={() => onToggleFavorite(track.id)}
            aria-label={
              favorite
                ? `Remove daily gem ${track.title} from favorites`
                : `Add daily gem ${track.title} to favorites`
            }
            aria-pressed={favorite}
            style={{ touchAction: 'manipulation' }}
          >
            <Heart size={15} fill={favorite ? 'currentColor' : 'none'} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="daily-gem-more"
            onClick={onOpenRoulette}
            style={{ touchAction: 'manipulation' }}
          >
            More gems
          </button>
        </div>
      </div>
    </section>
  );
}
