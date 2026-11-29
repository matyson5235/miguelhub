import {
  Flame,
  Pause,
  Play,
  Shuffle,
  Upload,
} from 'lucide-react';
import { useState } from 'react';
import type { AudioTransport } from '../audio/AudioTransport';
import { computeEffectiveBpm } from '../audio/MontagemDSPGraph';
import type {
  CustomAudioSlot,
  EditPreset,
  EditPresetId,
  FxRackState,
  TrackVariant,
} from '../domain/types';
import { SpectrumCanvas } from './SpectrumCanvas';

interface ShowcaseStageProps {
  activeVariant: TrackVariant;
  activeCustomSlot: CustomAudioSlot | null;
  isPlaying: boolean;
  fxState: FxRackState;
  featuredDrops: TrackVariant[];
  presets: readonly EditPreset[];
  transport: AudioTransport;
  onTogglePlay: () => void;
  onSelectVariant: (variant: TrackVariant) => void;
  onSelectPresetForActiveFamily: (presetId: EditPresetId) => void;
  onRandomDrop: () => void;
  onOpenFxRack: () => void;
}

export function ShowcaseStage({
  activeVariant,
  activeCustomSlot,
  isPlaying,
  fxState,
  featuredDrops,
  presets,
  transport,
  onTogglePlay,
  onSelectVariant,
  onSelectPresetForActiveFamily,
  onRandomDrop,
  onOpenFxRack,
}: ShowcaseStageProps) {
  const [peakLabel, setPeakLabel] = useState('-INF dBFS');

  const liveBpm = computeEffectiveBpm(
    activeCustomSlot ? 140 : activeVariant.baseBpm,
    fxState.speedRate,
  );

  const displayTitle = activeCustomSlot
    ? activeCustomSlot.fileName.replace(/\.[^.]+$/, '')
    : activeVariant.familyTitle;

  const displaySubtitle = activeCustomSlot
    ? `Local Audio Slot armed through the live FX chain (${activeCustomSlot.durationSeconds}s source).`
    : `${activeVariant.tagline} Active edit: ${activeVariant.presetLabel}.`;

  return (
    <section className="stage-section" aria-label="Featured Drop Rig">
      <div className="stage-grid">
        <div className="stage-primary">
          <div>
            <h1 className="stage-title">{displayTitle}</h1>
            <p className="stage-subtitle">{displaySubtitle}</p>

            <div className="stage-telemetry">
              <div className={`telemetry-cell ${isPlaying ? 'telemetry-cell-hot' : ''}`}>
                <Flame size={15} strokeWidth={2} aria-hidden="true" />
                <span className="tabular">
                  <strong>{liveBpm} BPM</strong>
                </span>
              </div>
              <div className="telemetry-cell">
                <span className="tabular">
                  <strong>{fxState.speedRate.toFixed(2)}x</strong> SPEED
                </span>
              </div>
              <div className="telemetry-cell">
                <span className="tabular">
                  <strong>+{fxState.bassDriveDb.toFixed(1)} dB</strong> SUB
                </span>
              </div>
              <div className="telemetry-cell">
                <span>
                  {activeCustomSlot ? 'LOCAL FILE' : `${activeVariant.musicalKey} · ${activeVariant.presetShortLabel}`}
                </span>
              </div>
            </div>
          </div>

          <div>
            <div className="stage-controls">
              <button
                type="button"
                className="primary-drop-btn"
                onClick={onTogglePlay}
              >
                {isPlaying ? (
                  <>
                    <Pause size={20} strokeWidth={2} aria-hidden="true" />
                    Pause Signal
                  </>
                ) : (
                  <>
                    <Play size={20} strokeWidth={2} aria-hidden="true" />
                    Trigger Live Drop
                  </>
                )}
              </button>

              <button
                type="button"
                className="secondary-stage-btn"
                onClick={onRandomDrop}
              >
                <Shuffle size={16} strokeWidth={2} aria-hidden="true" />
                Random Drop
              </button>
            </div>

            <div
              className="quick-drops-strip"
              style={{ marginTop: 14 }}
              aria-label="Featured quick drops"
            >
              {featuredDrops.map((drop) => {
                const isSelected = !activeCustomSlot && activeVariant.familyId === drop.familyId;
                return (
                  <button
                    key={drop.id}
                    type="button"
                    className={`quick-drop-chip ${isSelected ? 'quick-drop-chip-active' : ''}`}
                    onClick={() => onSelectVariant(drop)}
                  >
                    <span>{drop.familyTitle}</span>
                    <span className="tabular" style={{ opacity: 0.78 }}>
                      {drop.presetShortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <aside className="stage-monitor" aria-label="Live SPL Monitor and Edit Switcher">
          <div className="monitor-head">
            <span className="monitor-title">SPL Spectrum Monitor</span>
            <span className={`monitor-db tabular ${isPlaying ? 'monitor-db-live' : ''}`}>
              {peakLabel}
            </span>
          </div>

          <SpectrumCanvas
            transport={transport}
            isPlaying={isPlaying}
            armedPatch={activeCustomSlot ? undefined : activeVariant.patch}
            onPeakChange={setPeakLabel}
          />

          <div className="preset-matrix-head">
            <span>Quick Edit Switch (12 Variants)</span>
            <button
              type="button"
              className="chip-toggle"
              onClick={onOpenFxRack}
            >
              <Upload size={14} strokeWidth={2} aria-hidden="true" />
              Drop Local MP3/WAV
            </button>
          </div>

          <div className="preset-snap-grid" role="group" aria-label="Edit presets for active family">
            {presets.map((preset) => {
              const isPresetActive = !activeCustomSlot && activeVariant.presetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  className={`preset-pad ${isPresetActive ? 'preset-pad-active' : ''}`}
                  onClick={() => onSelectPresetForActiveFamily(preset.id)}
                  title={preset.description}
                >
                  <span>{preset.shortLabel}</span>
                  <span className="preset-pad-sub tabular">
                    {preset.speedMultiplier.toFixed(2)}x
                  </span>
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </section>
  );
}
