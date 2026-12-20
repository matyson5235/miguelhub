import type { CustomAudioSlot, FxRackState, TrackVariant } from '../domain/types';

export interface PlaybackSnapshot {
  currentSeconds: number;
  loopDurationSeconds: number;
  isPlaying: boolean;
}

export interface AudioTransport {
  playVariant(variant: TrackVariant, fx: FxRackState): Promise<void>;
  playCustomAudio(slot: CustomAudioSlot, buffer: AudioBuffer, fx: FxRackState): Promise<void>;
  pause(): void;
  resume(): Promise<void>;
  stop(): void;
  updateFx(fx: FxRackState): void;
  decodeAudioFile(file: File): Promise<{ slot: CustomAudioSlot; buffer: AudioBuffer }>;
  getFrequencyData(target: Uint8Array<ArrayBuffer>): void;
  getTimeDomainData(target: Uint8Array<ArrayBuffer>): void;
  getPlaybackProgress(): PlaybackSnapshot;
  dispose(): void;
}
