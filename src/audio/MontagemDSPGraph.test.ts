import { describe, expect, it, vi } from 'vitest';
import {
  createCathedralImpulseData,
  createDistortionCurve,
  createFxRackBus,
  getEffectiveLoopTiming,
  getFormantFrequencies,
  schedulePatchStep,
  semitoneToHz,
} from './MontagemDSPGraph';
import { CatalogEngine } from '../catalog/CatalogEngine';

function createFakeAudioParam(initial = 0) {
  return {
    value: initial,
    setValueAtTime: vi.fn(),
    linearRampToValueAtTime: vi.fn(),
    exponentialRampToValueAtTime: vi.fn(),
    setTargetAtTime: vi.fn(),
  };
}

function createFakeAudioContext() {
  const createdOscillators: { type: string; start: ReturnType<typeof vi.fn>; stop: ReturnType<typeof vi.fn> }[] = [];

  const makeNode = <T extends Record<string, unknown>>(extra: T = {} as T) => ({
    connect: vi.fn(),
    disconnect: vi.fn(),
    ...extra,
  });

  const ctx = {
    sampleRate: 44100,
    currentTime: 0,
    destination: makeNode(),
    createGain: vi.fn(() => makeNode({ gain: createFakeAudioParam(1) })),
    createBiquadFilter: vi.fn(() =>
      makeNode({
        type: 'lowpass',
        frequency: createFakeAudioParam(400),
        Q: createFakeAudioParam(1),
        gain: createFakeAudioParam(0),
      }),
    ),
    createWaveShaper: vi.fn(() => makeNode({ curve: null, oversample: 'none' })),
    createConvolver: vi.fn(() => makeNode({ buffer: null })),
    createStereoPanner: vi.fn(() => makeNode({ pan: createFakeAudioParam(0) })),
    createDynamicsCompressor: vi.fn(() =>
      makeNode({
        threshold: createFakeAudioParam(-4),
        knee: createFakeAudioParam(6),
        ratio: createFakeAudioParam(12),
        attack: createFakeAudioParam(0.002),
        release: createFakeAudioParam(0.09),
      }),
    ),
    createAnalyser: vi.fn(() => makeNode({ fftSize: 256, smoothingTimeConstant: 0.78 })),
    createOscillator: vi.fn(() => {
      const osc = makeNode({
        type: 'sine',
        frequency: createFakeAudioParam(440),
        start: vi.fn(),
        stop: vi.fn(),
      });
      createdOscillators.push(osc);
      return osc;
    }),
    createBuffer: vi.fn((channels: number, length: number, sampleRate: number) => {
      const data = Array.from({ length: channels }, () => new Float32Array(length));
      return {
        numberOfChannels: channels,
        length,
        sampleRate,
        getChannelData: (ch: number) => data[ch],
        copyToChannel: (src: Float32Array, ch: number) => {
          data[ch].set(src);
        },
      };
    }),
    createBufferSource: vi.fn(() =>
      makeNode({
        buffer: null,
        start: vi.fn(),
        stop: vi.fn(),
      }),
    ),
  };

  return { ctx: ctx as unknown as BaseAudioContext, createdOscillators };
}

describe('MontagemDSPGraph math, scheduling, and live-vs-offline parity', () => {
  it('transposes pitch accurately across semitones and speed changes', () => {
    const base = semitoneToHz(440, 0, 0);
    expect(base).toBeCloseTo(440, 4);

    const octaveUp = semitoneToHz(440, 12, 0);
    expect(octaveUp).toBeCloseTo(880, 4);

    const slowedDown = semitoneToHz(440, 0, -12);
    expect(slowedDown).toBeCloseTo(220, 4);
  });

  it('produces bounded [-1, 1] waveshaper distortion curves that intensify with drive', () => {
    const clean = createDistortionCurve(0, 257);
    const heavy = createDistortionCurve(0.9, 257);

    expect(clean).toHaveLength(257);
    expect(heavy).toHaveLength(257);

    for (let i = 0; i < heavy.length; i += 1) {
      expect(heavy[i]).toBeGreaterThanOrEqual(-1);
      expect(heavy[i]).toBeLessThanOrEqual(1);
    }

    expect(Math.abs(clean[128])).toBeLessThan(0.01);
    expect(Math.abs(heavy[128])).toBeLessThan(0.05);
    expect(Math.abs(heavy[160])).toBeGreaterThan(Math.abs(clean[160]));
  });

  it('generates deterministic decaying stereo impulse responses for cathedral reverb', () => {
    const irA = createCathedralImpulseData(44100, 1.5, 3.0);
    const irB = createCathedralImpulseData(44100, 1.5, 3.0);

    expect(irA.left).toHaveLength(Math.round(44100 * 1.5));
    expect(irA.right).toHaveLength(Math.round(44100 * 1.5));
    expect(irA.left[0]).toBe(irB.left[0]);

    const headRms = Math.sqrt(
      irA.left.slice(0, 1000).reduce((sum, x) => sum + x * x, 0) / 1000,
    );
    const tailRms = Math.sqrt(
      irA.left.slice(-1000).reduce((sum, x) => sum + x * x, 0) / 1000,
    );
    expect(headRms).toBeGreaterThan(tailRms);
  });

  it('calculates consistent step durations and effective BPM from variant and live speed overrides', () => {
    const catalog = new CatalogEngine();
    const neckHurtOrig = catalog.getVariantById('montagem-neck-hurt__original')!;
    const timingBase = getEffectiveLoopTiming(neckHurtOrig.baseBpm, 1.0);
    const timingSlowed = getEffectiveLoopTiming(neckHurtOrig.baseBpm, 0.72);

    expect(timingBase.effectiveBpm).toBe(142);
    expect(timingSlowed.effectiveBpm).toBe(102);
    expect(timingSlowed.stepDurationSeconds).toBeGreaterThan(timingBase.stepDurationSeconds);
    expect(timingSlowed.barDurationSeconds).toBeCloseTo(timingSlowed.stepDurationSeconds * 16, 6);
  });

  it('provides distinct dual-formant vowel filter targets for vocal chop synthesis', () => {
    const a = getFormantFrequencies('a');
    const i = getFormantFrequencies('i');
    const u = getFormantFrequencies('u');

    expect(a.f1).toBeGreaterThan(i.f1);
    expect(i.f2).toBeGreaterThan(u.f2);
  });

  it('schedules identical DSP node counts for live (analyser) and offline (no analyser) graph builds across subgenres', () => {
    const catalog = new CatalogEngine();
    const subgenres = [
      'montagem-neck-hurt__super-slowed',
      'mega-miguel-phonk__bass-boosted',
      'resurrected-whip-funk__overdrive',
      'ui-ui-ui-glitch__sped-up',
      'montagem-abismo__cathedral-reverb',
    ];

    for (const id of subgenres) {
      const variant = catalog.getVariantById(id)!;
      const timing = getEffectiveLoopTiming(variant.baseBpm, variant.fxDefaults.speedRate);

      const live = createFakeAudioContext();
      const offline = createFakeAudioContext();
      const liveBus = createFxRackBus(live.ctx, variant.fxDefaults, true);
      const offlineBus = createFxRackBus(offline.ctx, variant.fxDefaults, false);

      expect(liveBus.analyser).not.toBeNull();
      expect(offlineBus.analyser).toBeNull();

      for (let step = 0; step < 16; step += 1) {
        schedulePatchStep(
          live.ctx,
          liveBus,
          variant.patch,
          variant.fxDefaults,
          step,
          0,
          step * timing.stepDurationSeconds,
          timing,
        );
        schedulePatchStep(
          offline.ctx,
          offlineBus,
          variant.patch,
          variant.fxDefaults,
          step,
          0,
          step * timing.stepDurationSeconds,
          timing,
        );
      }

      // Live and offline paths must schedule the exact same synth oscillators/nodes
      expect(live.createdOscillators.length).toBeGreaterThan(10);
      expect(live.createdOscillators.length).toBe(offline.createdOscillators.length);

      liveBus.dispose();
      offlineBus.dispose();
    }
  });
});
