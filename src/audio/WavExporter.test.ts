import { describe, expect, it } from 'vitest';
import { encodePcm16Wav } from './WavExporter';

function readAscii(bytes: Uint8Array, start: number, len: number): string {
  return String.fromCharCode(...bytes.slice(start, start + len));
}

describe('WavExporter RIFF PCM encoder', () => {
  it('encodes stereo Float32 channels into a valid 44-byte RIFF/WAVE header + 16-bit PCM payload', () => {
    const left = new Float32Array([0, 0.5, -0.5, 1.5, -1.5]); // checks clamping above [-1, 1]
    const right = new Float32Array([0, -0.25, 0.25, 1.0, -1.0]);
    const sampleRate = 44100;

    const wav = encodePcm16Wav([left, right], sampleRate);
    const view = new DataView(wav.buffer);

    expect(readAscii(wav, 0, 4)).toBe('RIFF');
    expect(readAscii(wav, 8, 4)).toBe('WAVE');
    expect(readAscii(wav, 12, 4)).toBe('fmt ');
    expect(readAscii(wav, 36, 4)).toBe('data');

    const numChannels = view.getUint16(22, true);
    const encodedRate = view.getUint32(24, true);
    const bitsPerSample = view.getUint16(34, true);
    const dataSize = view.getUint32(40, true);

    expect(numChannels).toBe(2);
    expect(encodedRate).toBe(44100);
    expect(bitsPerSample).toBe(16);
    expect(dataSize).toBe(5 * 2 * 2); // 5 frames * 2 channels * 2 bytes
    expect(wav.byteLength).toBe(44 + dataSize);

    // Frame 0 = silence
    expect(view.getInt16(44, true)).toBe(0);
    // Frame 3 left was clamped from 1.5 -> +32767
    expect(view.getInt16(44 + 3 * 4, true)).toBe(32767);
    // Frame 4 left was clamped from -1.5 -> -32768
    expect(view.getInt16(44 + 4 * 4, true)).toBe(-32768);
  });
});
