import type { FxRackState, TrackVariant } from '../domain/types';
import {
  createFxRackBus,
  getEffectiveLoopTiming,
  schedulePatchStep,
} from './MontagemDSPGraph';

function writeAscii(view: DataView, offset: number, text: string): void {
  for (let i = 0; i < text.length; i += 1) {
    view.setUint8(offset + i, text.charCodeAt(i));
  }
}

export function encodePcm16Wav(
  channels: readonly Float32Array[],
  sampleRate: number,
): Uint8Array<ArrayBuffer> {
  const numChannels = Math.max(1, channels.length);
  const frameCount = channels[0]?.length ?? 0;
  const bytesPerSample = 2;
  const blockAlign = numChannels * bytesPerSample;
  const byteRate = sampleRate * blockAlign;
  const dataByteLength = frameCount * blockAlign;

  const buffer = new ArrayBuffer(44 + dataByteLength);
  const view = new DataView(buffer);

  writeAscii(view, 0, 'RIFF');
  view.setUint32(4, 36 + dataByteLength, true);
  writeAscii(view, 8, 'WAVE');

  writeAscii(view, 12, 'fmt ');
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true);

  writeAscii(view, 36, 'data');
  view.setUint32(40, dataByteLength, true);

  let writeOffset = 44;
  for (let frame = 0; frame < frameCount; frame += 1) {
    for (let ch = 0; ch < numChannels; ch += 1) {
      const sample = channels[ch]?.[frame] ?? 0;
      const clamped = Math.max(-1, Math.min(1, sample));
      const int16 = clamped < 0 ? Math.round(clamped * 32768) : Math.round(clamped * 32767);
      view.setInt16(writeOffset, int16, true);
      writeOffset += 2;
    }
  }

  return new Uint8Array(buffer);
}

export function audioBufferToWavBlob(rendered: AudioBuffer): Blob {
  const channels: Float32Array[] = [];
  const count = Math.min(2, rendered.numberOfChannels);
  for (let ch = 0; ch < count; ch += 1) {
    channels.push(rendered.getChannelData(ch));
  }
  if (channels.length === 1) {
    channels.push(channels[0]);
  }
  const bytes = encodePcm16Wav(channels, rendered.sampleRate);
  return new Blob([bytes], { type: 'audio/wav' });
}

export async function renderVariantToWavBlob(
  variant: TrackVariant,
  fx: FxRackState,
  bars = 8,
): Promise<Blob> {
  const sampleRate = 44100;
  const timing = getEffectiveLoopTiming(variant.baseBpm, fx.speedRate);
  const tailSeconds = fx.reverbWet > 0.3 ? 1.4 : 0.4;
  const totalSeconds = timing.barDurationSeconds * bars + tailSeconds;
  const totalFrames = Math.ceil(totalSeconds * sampleRate);

  const offlineCtx = new OfflineAudioContext(2, totalFrames, sampleRate);
  const bus = createFxRackBus(offlineCtx, fx, false);

  const totalSteps = bars * 16;
  for (let stepIndex = 0; stepIndex < totalSteps; stepIndex += 1) {
    const barIndex = Math.floor(stepIndex / 16);
    const stepTime = stepIndex * timing.stepDurationSeconds;
    schedulePatchStep(
      offlineCtx,
      bus,
      variant.patch,
      fx,
      stepIndex,
      barIndex,
      stepTime,
      timing,
    );
  }

  const rendered = await offlineCtx.startRendering();
  bus.dispose();
  return audioBufferToWavBlob(rendered);
}

export async function renderCustomBufferToWavBlob(
  sourceBuffer: AudioBuffer,
  fx: FxRackState,
): Promise<Blob> {
  const sampleRate = sourceBuffer.sampleRate;
  const speed = Math.max(0.45, fx.speedRate);
  const tailSeconds = fx.reverbWet > 0.25 ? 1.5 : 0.35;
  const renderDuration = Math.min(180, sourceBuffer.duration / speed) + tailSeconds;
  const totalFrames = Math.ceil(renderDuration * sampleRate);

  const offlineCtx = new OfflineAudioContext(2, totalFrames, sampleRate);
  const bus = createFxRackBus(offlineCtx, fx, false);

  const src = offlineCtx.createBufferSource();
  src.buffer = sourceBuffer;
  src.playbackRate.value = speed;
  src.connect(bus.leadBus);
  src.start(0);

  const rendered = await offlineCtx.startRendering();
  bus.dispose();
  return audioBufferToWavBlob(rendered);
}
