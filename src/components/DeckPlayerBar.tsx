import {
  Download,
  Heart,
  Loader2,
  Pause,
  Play,
  Shuffle,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
} from 'lucide-react';
import type { AudioTransport } from '../audio/AudioTransport';
import { computeEffectiveBpm } from '../audio/MontagemDSPGraph';
import type { CustomAudioSlot, FxRackState, TrackVariant } from '../domain/types';
import { SpectrumCanvas } from './SpectrumCanvas';

interface DeckPlayerBarProps {
  activeVariant: TrackVariant;
  activeCustomSlot: CustomAudioSlot | null;
  isPlaying: boolean;
  progressRatio: number;
  currentSeconds: number;
  loopDurationSeconds: number;
  fxState: FxRackState;
  isFavorite: boolean;
  isFxOpen: boolean;
  isExporting: boolean;
  transport: AudioTransport;
  onTogglePlay: () => void;
  onPrevTrack: () => void;
  onNextTrack: () => void;
  onRandomDrop: () => void;
  onToggleFavorite: (variantId: string) => void;
  onToggleFxDrawer: () => void;
  onExportWav: () => void;
  position?: 'bottom' | 'bottom-right';
}

function formatClock(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function DeckPlayerBar({
  activeVariant,
  activeCustomSlot,
  isPlaying,
  progressRatio,
  currentSeconds,
  loopDurationSeconds,
  fxState,
  isFavorite,
  isFxOpen,
  isExporting,
  transport,
  onTogglePlay,
  onPrevTrack,
  onNextTrack,
  onRandomDrop,
  onToggleFavorite,
  onToggleFxDrawer,
  onExportWav,
  position = 'bottom',
}: DeckPlayerBarProps) {
  const title = activeCustomSlot
    ? `LOCAL: ${activeCustomSlot.fileName}`
    : activeVariant.fullTitle;

  const liveBpm = computeEffectiveBpm(
    activeCustomSlot ? 140 : activeVariant.baseBpm,
    fxState.speedRate,
  );

  return (
    <aside
      className={`deck-dock ${position === 'bottom-right' ? 'deck-dock-bottom-right' : ''}`}
      aria-label="Master Deck Transport"
      style={{
        bottom: position === 'bottom-right' ? '0' : 'auto',
        right: position === 'bottom-right' ? '0' : 'auto',
        left: position === 'bottom-right' ? 'auto' : undefined,
        top: position === 'bottom-right' ? 'auto' : undefined,
      }}
    >
      <div className="deck-progress-track">
        <div
          className="deck-progress-fill"
          style={{ width: `${Math.min(100, Math.max(0, progressRatio * 100))}%` }}
        />
      </div>

      <div className="deck-dock-inner">
        <div className="deck-now">
          <SpectrumCanvas
            transport={transport}
            isPlaying={isPlaying}
            armedPatch={activeCustomSlot ? undefined : activeVariant.patch}
            variant="mini"
          />
          <div className="deck-now-text">
            <div className="deck-track-name">{title}</div>
            <div className="deck-meta-line tabular">
              {liveBpm} BPM · {fxState.speedRate.toFixed(2)}x · SUB +{fxState.bassDriveDb.toFixed(1)}dB ·{' '}
              {formatClock(currentSeconds)} / {formatClock(loopDurationSeconds)}
            </div>
          </div>
        </div>

        <div className="deck-transport">
          <button
            type="button"
            className="icon-btn"
            onClick={onPrevTrack}
            aria-label="Previous variant"
          >
            <SkipBack size={16} strokeWidth={2} aria-hidden="true" />
          </button>

          <button
            type="button"
            className={`deck-play-btn ${isPlaying ? 'deck-play-btn-live' : ''}`}
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause active variant' : 'Play active variant'}
          >
            {isPlaying ? (
              <Pause size={19} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Play size={19} strokeWidth={2} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onNextTrack}
            aria-label="Next variant"
          >
            <SkipForward size={16} strokeWidth={2} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onRandomDrop}
            aria-label="Randomize drop"
          >
            <Shuffle size={15} strokeWidth={2} aria-hidden="true" />
          </button>

          {!activeCustomSlot && (
            <button
              type="button"
              className={`icon-btn ${isFavorite ? 'icon-btn-fav' : ''}`}
              onClick={() => onToggleFavorite(activeVariant.id)}
              aria-label="Save active track to favorites"
            >
              <Heart size={15} strokeWidth={2} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="deck-right">
          <button
            type="button"
            className={`nav-btn ${isFxOpen ? 'nav-btn-armed' : ''}`}
            onClick={onToggleFxDrawer}
          >
            <SlidersHorizontal size={15} strokeWidth={2} aria-hidden="true" />
            FX Rack
          </button>

          <button
            type="button"
            className={`nav-btn ${isExporting ? 'nav-btn-armed' : ''}`}
            onClick={onExportWav}
            disabled={isExporting}
          >
            {isExporting ? (
              <Loader2 size={15} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Download size={15} strokeWidth={2} aria-hidden="true" />
            )}
            {isExporting ? 'Rendering...' : 'Export .WAV'}
          </button>

          <button
            type="button"
            className={`nav-btn ${position === 'bottom-right' ? 'nav-btn-armed' : ''}`}
            onClick={() => {}}
            aria-label={`Move player to ${position === 'bottom' ? 'bottom-right corner' : 'bottom position'}`
            }
          >
            {position === 'bottom-right' ? 'Corner' : 'Bottom'}
          </button>
        </div>
      </div>
    </aside>
  );
}
