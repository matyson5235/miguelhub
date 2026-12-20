import { BookmarkPlus, RotateCcw, Trash2, Upload, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { EDIT_PRESETS } from '../catalog/editPresets';
import type { CustomAudioSlot, FxRackState, SavedFxPreset } from '../domain/types';

interface FxRackDrawerProps {
  open: boolean;
  fxState: FxRackState;
  activeCustomSlot: CustomAudioSlot | null;
  savedFxPresets: SavedFxPreset[];
  errorMessage: string | null;
  onChangeFx: (next: FxRackState) => void;
  onResetFx: () => void;
  onSaveFxPreset: (name: string) => void;
  onDeleteFxPreset: (presetId: string) => void;
  onLoadLocalFile: (file: File) => void;
  onClearCustomSlot: () => void;
  onClose: () => void;
}

const MACRO_IDS = ['super-slowed', 'bass-boosted', 'overdrive', 'sped-up'] as const;

export function FxRackDrawer({
  open,
  fxState,
  activeCustomSlot,
  savedFxPresets,
  errorMessage,
  onChangeFx,
  onResetFx,
  onSaveFxPreset,
  onDeleteFxPreset,
  onLoadLocalFile,
  onClearCustomSlot,
  onClose,
}: FxRackDrawerProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [presetName, setPresetName] = useState('');

  if (!open) return null;

  const updateField = <K extends keyof FxRackState>(key: K, value: FxRackState[K]) => {
    onChangeFx({ ...fxState, [key]: value });
  };

  const handleSavePreset = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveFxPreset(presetName || 'My FX Rig');
    setPresetName('');
  };

  return (
    <section
      className="fx-drawer"
      role="region"
      aria-label="Live DJ FX Rack"
    >
      <div className="fx-drawer-head">
        <h3 className="fx-drawer-title">Live DJ FX Rack</h3>
        <div style={{ display: 'flex', gap: 6 }}>
          <button type="button" className="icon-btn" onClick={onResetFx}>
            <RotateCcw size={14} strokeWidth={2} aria-hidden="true" />
            Reset
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close FX Rack"
          >
            <X size={16} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="fx-quick-macros">
        {MACRO_IDS.map((macroId) => {
          const preset = EDIT_PRESETS.find((p) => p.id === macroId);
          if (!preset) return null;
          return (
            <button
              key={preset.id}
              type="button"
              className="chip-toggle"
              onClick={() => onChangeFx({ ...preset.fxDefaults })}
            >
              {preset.label}
            </button>
          );
        })}
        <button
          type="button"
          className="chip-toggle"
          onClick={() =>
            onChangeFx({
              ...fxState,
              bassDriveDb: 14,
              krushAmount: Math.max(fxState.krushAmount, 0.36),
            })
          }
        >
          Bass +14dB
        </button>
      </div>

      <div className="fx-sliders">
        <label className="fx-row">
          <div className="fx-row-top">
            <span>Speed &amp; Pitch Multiplier</span>
            <span className="tabular">{fxState.speedRate.toFixed(2)}x</span>
          </div>
          <input
            type="range"
            className="fx-range"
            min={0.5}
            max={1.5}
            step={0.02}
            value={fxState.speedRate}
            onChange={(e) => updateField('speedRate', Number(e.target.value))}
          />
        </label>

        <label className="fx-row">
          <div className="fx-row-top">
            <span>Sub-Bass Drive</span>
            <span className="tabular">+{fxState.bassDriveDb.toFixed(1)} dB</span>
          </div>
          <input
            type="range"
            className="fx-range"
            min={0}
            max={14}
            step={0.5}
            value={fxState.bassDriveDb}
            onChange={(e) => updateField('bassDriveDb', Number(e.target.value))}
          />
        </label>

        <label className="fx-row">
          <div className="fx-row-top">
            <span>Cathedral Reverb</span>
            <span className="tabular">{Math.round(fxState.reverbWet * 100)}%</span>
          </div>
          <input
            type="range"
            className="fx-range"
            min={0}
            max={0.9}
            step={0.02}
            value={fxState.reverbWet}
            onChange={(e) => updateField('reverbWet', Number(e.target.value))}
          />
        </label>

        <label className="fx-row">
          <div className="fx-row-top">
            <span>Krush &amp; Clipping Drive</span>
            <span className="tabular">{Math.round(fxState.krushAmount * 100)}%</span>
          </div>
          <input
            type="range"
            className="fx-range"
            min={0}
            max={1}
            step={0.02}
            value={fxState.krushAmount}
            onChange={(e) => updateField('krushAmount', Number(e.target.value))}
          />
        </label>

        <label className="fx-row">
          <div className="fx-row-top">
            <span>8D Spatial Orbit</span>
            <span className="tabular">{fxState.spatialPanRate.toFixed(2)} Hz</span>
          </div>
          <input
            type="range"
            className="fx-range"
            min={0}
            max={0.8}
            step={0.04}
            value={fxState.spatialPanRate}
            onChange={(e) => updateField('spatialPanRate', Number(e.target.value))}
          />
        </label>

        <label className="fx-row">
          <div className="fx-row-top">
            <span>Chopped Stutter Gate</span>
            <span className="tabular">{Math.round(fxState.chopGateDepth * 100)}%</span>
          </div>
          <input
            type="range"
            className="fx-range"
            min={0}
            max={1}
            step={0.05}
            value={fxState.chopGateDepth}
            onChange={(e) => updateField('chopGateDepth', Number(e.target.value))}
          />
        </label>

        <label className="fx-row">
          <div className="fx-row-top">
            <span>Cowbell Presence</span>
            <span className="tabular">
              {fxState.cowbellBoostDb >= 0 ? '+' : ''}
              {fxState.cowbellBoostDb.toFixed(1)} dB
            </span>
          </div>
          <input
            type="range"
            className="fx-range"
            min={-6}
            max={10}
            step={0.5}
            value={fxState.cowbellBoostDb}
            onChange={(e) => updateField('cowbellBoostDb', Number(e.target.value))}
          />
        </label>
      </div>

      <div className="fx-saved-bar">
        <form onSubmit={handleSavePreset} style={{ display: 'flex', gap: 6 }}>
          <input
            type="text"
            className="rig-input"
            style={{ minHeight: 36, padding: '6px 10px' }}
            placeholder="Save FX preset name..."
            aria-label="Save FX preset name"
            value={presetName}
            onChange={(e) => setPresetName(e.target.value)}
          />
          <button type="submit" className="chip-toggle" style={{ flexShrink: 0 }}>
            <BookmarkPlus size={14} strokeWidth={2} aria-hidden="true" />
            Save FX
          </button>
        </form>

        {savedFxPresets.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {savedFxPresets.map((saved) => (
              <span key={saved.id} style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                <button
                  type="button"
                  className="chip-toggle"
                  onClick={() => onChangeFx({ ...saved.fx })}
                >
                  {saved.name}
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  style={{ minWidth: 28, minHeight: 28, padding: 4 }}
                  onClick={() => onDeleteFxPreset(saved.id)}
                  aria-label={`Delete FX preset ${saved.name}`}
                >
                  <Trash2 size={12} strokeWidth={2} aria-hidden="true" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      <div
        className={`dropzone ${isDragOver ? 'dropzone-active' : ''}`}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragOver(false);
          const file = e.dataTransfer.files[0];
          if (file) onLoadLocalFile(file);
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <strong style={{ fontSize: 14 }}>Local Audio Deck Drop-In</strong>
          {activeCustomSlot && (
            <button type="button" className="chip-toggle" onClick={onClearCustomSlot}>
              Unload File
            </button>
          )}
        </div>
        <p style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>
          {activeCustomSlot
            ? `Loaded: ${activeCustomSlot.fileName} (${activeCustomSlot.durationSeconds}s)`
            : 'Drop an MP3, WAV, or OGG file here to run it through the live Slowed/Bass/WAV rack.'}
        </p>
        <input
          ref={fileInputRef}
          type="file"
          accept="audio/*"
          style={{ display: 'none' }}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onLoadLocalFile(file);
            e.target.value = '';
          }}
        />
        <button
          type="button"
          className="nav-btn"
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload size={14} strokeWidth={2} aria-hidden="true" />
          Choose Local Audio File
        </button>
      </div>

      {errorMessage && (
        <div className="status-banner" role="alert">
          {errorMessage}
        </div>
      )}
    </section>
  );
}
