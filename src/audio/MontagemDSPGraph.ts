import type {
  FxRackState,
  MemeSfxKind,
  SynthesisPatch,
  VowelCode,
} from '../domain/types';

export interface EffectiveLoopTiming {
  effectiveBpm: number;
  stepDurationSeconds: number;
  barDurationSeconds: number;
  pitchShiftSemitones: number;
}

export interface FormantPair {
  f1: number;
  f2: number;
}

export interface FxRackBus {
  input: GainNode;
  subBus: GainNode;
  leadBus: GainNode;
  output: GainNode;
  analyser: AnalyserNode | null;
  updateFx: (fx: FxRackState, atTime?: number) => void;
  dispose: () => void;
}

const noiseCache = new WeakMap<BaseAudioContext, AudioBuffer>();
const impulseCache = new WeakMap<BaseAudioContext, AudioBuffer>();

export function semitoneToHz(
  rootHz: number,
  semitones: number,
  pitchShiftSemitones: number,
): number {
  return rootHz * Math.pow(2, (semitones + pitchShiftSemitones) / 12);
}

export function computeEffectiveBpm(baseBpm: number, speedRate: number): number {
  const safeSpeed = Math.min(1.6, Math.max(0.45, speedRate));
  return Math.round(baseBpm * safeSpeed);
}

export function getEffectiveLoopTiming(baseBpm: number, speedRate: number): EffectiveLoopTiming {
  const safeSpeed = Math.min(1.6, Math.max(0.45, speedRate));
  const effectiveBpm = computeEffectiveBpm(baseBpm, safeSpeed);
  const beatSeconds = 60 / Math.max(40, baseBpm * safeSpeed);
  const stepDurationSeconds = beatSeconds / 4; // 16th note step
  const barDurationSeconds = stepDurationSeconds * 16;
  const pitchShiftSemitones = 12 * Math.log2(safeSpeed);

  return {
    effectiveBpm,
    stepDurationSeconds,
    barDurationSeconds,
    pitchShiftSemitones,
  };
}

export function getFormantFrequencies(vowel: VowelCode): FormantPair {
  switch (vowel) {
    case 'a':
      return { f1: 780, f2: 1220 };
    case 'e':
      return { f1: 530, f2: 1840 };
    case 'i':
      return { f1: 310, f2: 2290 };
    case 'o':
      return { f1: 500, f2: 880 };
    case 'u':
      return { f1: 340, f2: 760 };
  }
}

export function createDistortionCurve(
  amount: number,
  samples = 513,
): Float32Array<ArrayBuffer> {
  const clampedAmount = Math.min(1, Math.max(0, amount));
  const buffer = new ArrayBuffer(samples * Float32Array.BYTES_PER_ELEMENT);
  const curve = new Float32Array(buffer);
  const drive = 1 + clampedAmount * 28;
  const norm = Math.tanh(drive);
  const quantSteps = clampedAmount > 0.45 ? Math.max(4, Math.round(28 - clampedAmount * 22)) : 0;

  for (let i = 0; i < samples; i += 1) {
    const x = (i * 2) / (samples - 1) - 1;
    let shaped = Math.tanh(x * drive) / norm;
    if (quantSteps > 0) {
      shaped = Math.round(shaped * quantSteps) / quantSteps;
    }
    curve[i] = Math.min(1, Math.max(-1, shaped));
  }
  return curve;
}

function nextLcgSample(seed: number): [number, number] {
  const next = (seed * 1664525 + 1013904223) >>> 0;
  return [next, (next / 0xffffffff) * 2 - 1];
}

export function createCathedralImpulseData(
  sampleRate: number,
  durationSeconds = 2.1,
  decay = 2.8,
): { left: Float32Array<ArrayBuffer>; right: Float32Array<ArrayBuffer> } {
  const length = Math.max(1, Math.round(sampleRate * durationSeconds));
  const left = new Float32Array(new ArrayBuffer(length * Float32Array.BYTES_PER_ELEMENT));
  const right = new Float32Array(new ArrayBuffer(length * Float32Array.BYTES_PER_ELEMENT));

  let seedL = 133791;
  let seedR = 982451;

  for (let i = 0; i < length; i += 1) {
    const t = i / length;
    const envelope = Math.pow(1 - t, decay);
    let rL: number;
    let rR: number;
    [seedL, rL] = nextLcgSample(seedL);
    [seedR, rR] = nextLcgSample(seedR);
    left[i] = rL * envelope;
    right[i] = rR * envelope;
  }

  return { left, right };
}

function getOrCreateNoiseBuffer(ctx: BaseAudioContext): AudioBuffer {
  const cached = noiseCache.get(ctx);
  if (cached) return cached;

  const length = Math.round(ctx.sampleRate * 0.6);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let seed = 424242;
  for (let i = 0; i < length; i += 1) {
    let sample: number;
    [seed, sample] = nextLcgSample(seed);
    data[i] = sample;
  }
  noiseCache.set(ctx, buffer);
  return buffer;
}

function getOrCreateImpulseBuffer(ctx: BaseAudioContext): AudioBuffer {
  const cached = impulseCache.get(ctx);
  if (cached) return cached;

  const { left, right } = createCathedralImpulseData(ctx.sampleRate, 2.0, 2.7);
  const buffer = ctx.createBuffer(2, left.length, ctx.sampleRate);
  buffer.copyToChannel(left, 0);
  buffer.copyToChannel(right, 1);
  impulseCache.set(ctx, buffer);
  return buffer;
}

export function createFxRackBus(
  ctx: BaseAudioContext,
  initialFx: FxRackState,
  withAnalyser: boolean,
): FxRackBus {
  const input = ctx.createGain();
  const subBus = ctx.createGain();
  const leadBus = ctx.createGain();

  const chopGate = ctx.createGain();
  chopGate.gain.value = 1;

  // Square LFO modulates chopGate so Chopped Stutter works on both synth and CustomAudioSlot audio
  const chopLfo = ctx.createOscillator();
  const chopDepthGain = ctx.createGain();
  chopLfo.type = 'square';
  chopLfo.frequency.value = 6.5;
  chopDepthGain.gain.value = 0;
  chopLfo.connect(chopDepthGain);
  chopDepthGain.connect(chopGate.gain);
  chopLfo.start();

  const subShelf = ctx.createBiquadFilter();
  subShelf.type = 'lowshelf';
  subShelf.frequency.value = 96;

  const cowbellPresence = ctx.createBiquadFilter();
  cowbellPresence.type = 'peaking';
  cowbellPresence.frequency.value = 1150;
  cowbellPresence.Q.value = 1.25;

  const krushShaper = ctx.createWaveShaper();
  krushShaper.oversample = '2x';

  const reverbConvolver = ctx.createConvolver();
  reverbConvolver.buffer = getOrCreateImpulseBuffer(ctx);

  const reverbDry = ctx.createGain();
  const reverbWet = ctx.createGain();

  const panner = ctx.createStereoPanner();
  const panLfo = ctx.createOscillator();
  const panDepth = ctx.createGain();
  panLfo.type = 'sine';
  panLfo.connect(panDepth);
  panDepth.connect(panner.pan);
  panLfo.start();

  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -4;
  limiter.knee.value = 6;
  limiter.ratio.value = 12;
  limiter.attack.value = 0.002;
  limiter.release.value = 0.09;

  const masterOut = ctx.createGain();
  masterOut.gain.value = 0.88;

  const analyser = withAnalyser ? ctx.createAnalyser() : null;
  if (analyser) {
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.78;
  }

  subBus.connect(input);
  leadBus.connect(input);

  input.connect(chopGate);
  chopGate.connect(subShelf);
  subShelf.connect(cowbellPresence);
  cowbellPresence.connect(krushShaper);

  krushShaper.connect(reverbDry);
  krushShaper.connect(reverbConvolver);
  reverbConvolver.connect(reverbWet);

  reverbDry.connect(panner);
  reverbWet.connect(panner);
  panner.connect(limiter);
  limiter.connect(masterOut);

  if (analyser) {
    masterOut.connect(analyser);
    analyser.connect(ctx.destination);
  } else {
    masterOut.connect(ctx.destination);
  }

  const updateFx = (fx: FxRackState, atTime = ctx.currentTime) => {
    const chopDepth = Math.min(1, Math.max(0, fx.chopGateDepth));
    chopLfo.frequency.setTargetAtTime(4.5 + fx.speedRate * 3.0, atTime, 0.03);
    chopGate.gain.setTargetAtTime(1 - chopDepth * 0.42, atTime, 0.02);
    chopDepthGain.gain.setTargetAtTime(chopDepth * 0.42, atTime, 0.02);

    subShelf.gain.setTargetAtTime(fx.bassDriveDb, atTime, 0.02);
    cowbellPresence.gain.setTargetAtTime(fx.cowbellBoostDb, atTime, 0.02);
    krushShaper.curve = createDistortionCurve(fx.krushAmount);

    const wet = Math.min(0.9, Math.max(0, fx.reverbWet));
    reverbWet.gain.setTargetAtTime(wet * 0.85, atTime, 0.025);
    reverbDry.gain.setTargetAtTime(1 - wet * 0.35, atTime, 0.025);

    if (fx.spatialPanRate > 0.01) {
      panLfo.frequency.setTargetAtTime(fx.spatialPanRate, atTime, 0.03);
      panDepth.gain.setTargetAtTime(0.84, atTime, 0.04);
    } else {
      panDepth.gain.setTargetAtTime(0, atTime, 0.03);
      panner.pan.setTargetAtTime(0, atTime, 0.03);
    }
  };

  updateFx(initialFx, ctx.currentTime);

  return {
    input,
    subBus,
    leadBus,
    output: masterOut,
    analyser,
    updateFx,
    dispose: () => {
      for (const osc of [panLfo, chopLfo]) {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Ignore already stopped oscillators
        }
      }
      input.disconnect();
      subBus.disconnect();
      leadBus.disconnect();
      masterOut.disconnect();
    },
  };
}

function triggerKick(ctx: BaseAudioContext, dest: AudioNode, time: number, velocity: number): void {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(155, time);
  osc.frequency.exponentialRampToValueAtTime(44, time + 0.068);

  const clickOsc = ctx.createOscillator();
  const clickGain = ctx.createGain();
  clickOsc.type = 'triangle';
  clickOsc.frequency.setValueAtTime(320, time);
  clickOsc.frequency.exponentialRampToValueAtTime(85, time + 0.018);

  const peak = Math.min(1, velocity) * 0.95;
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.linearRampToValueAtTime(peak, time + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.19);

  clickGain.gain.setValueAtTime(peak * 0.45, time);
  clickGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.025);

  osc.connect(gain);
  clickOsc.connect(clickGain);
  gain.connect(dest);
  clickGain.connect(dest);

  osc.start(time);
  osc.stop(time + 0.2);
  clickOsc.start(time);
  clickOsc.stop(time + 0.03);
}

function triggerSub808(
  ctx: BaseAudioContext,
  dest: AudioNode,
  time: number,
  freqHz: number,
  stepDuration: number,
  glide: boolean,
  accent: boolean,
  chopGateDepth: number,
): void {
  const osc = ctx.createOscillator();
  const harmonic = ctx.createOscillator();
  const lowpass = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = 'sine';
  harmonic.type = 'triangle';

  const startFreq = glide ? freqHz * 0.85 : freqHz * 1.15;
  osc.frequency.setValueAtTime(startFreq, time);
  osc.frequency.exponentialRampToValueAtTime(freqHz, time + (glide ? 0.065 : 0.022));

  harmonic.frequency.setValueAtTime(startFreq * 2, time);
  harmonic.frequency.exponentialRampToValueAtTime(freqHz * 2, time + 0.025);

  lowpass.type = 'lowpass';
  lowpass.frequency.setValueAtTime(accent ? 360 : 270, time);

  const dur = stepDuration * 1.85;
  const amp = (accent ? 0.72 : 0.56) * (chopGateDepth > 0.4 ? 0.88 : 1);
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.linearRampToValueAtTime(amp, time + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);

  const harmGain = ctx.createGain();
  harmGain.gain.value = 0.24;

  osc.connect(lowpass);
  harmonic.connect(harmGain);
  harmGain.connect(lowpass);
  lowpass.connect(gain);
  gain.connect(dest);

  osc.start(time);
  harmonic.start(time);
  osc.stop(time + dur + 0.02);
  harmonic.stop(time + dur + 0.02);
}

function triggerCowbell(
  ctx: BaseAudioContext,
  dest: AudioNode,
  time: number,
  freqHz: number,
  ratio: number,
  stepDuration: number,
): void {
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const bp = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc1.type = 'square';
  osc2.type = 'square';
  osc1.frequency.setValueAtTime(freqHz, time);
  osc2.frequency.setValueAtTime(freqHz * ratio, time);

  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(Math.min(4800, Math.max(450, freqHz * 1.85)), time);
  bp.Q.setValueAtTime(2.1, time);

  const decay = Math.min(0.24, Math.max(0.09, stepDuration * 1.15));
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.linearRampToValueAtTime(0.32, time + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + decay);

  osc1.connect(bp);
  osc2.connect(bp);
  bp.connect(gain);
  gain.connect(dest);

  osc1.start(time);
  osc2.start(time);
  osc1.stop(time + decay + 0.02);
  osc2.stop(time + decay + 0.02);
}

function triggerSnareClap(ctx: BaseAudioContext, dest: AudioNode, time: number, velocity: number): void {
  const noiseSrc = ctx.createBufferSource();
  noiseSrc.buffer = getOrCreateNoiseBuffer(ctx);

  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(1750, time);
  bp.Q.setValueAtTime(1.1, time);

  const gain = ctx.createGain();
  const amp = Math.min(1, velocity) * 0.42;
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.linearRampToValueAtTime(amp, time + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.12);

  // Tamborzao rim-knock layer
  const rim = ctx.createOscillator();
  const rimGain = ctx.createGain();
  rim.type = 'triangle';
  rim.frequency.setValueAtTime(420, time);
  rim.frequency.exponentialRampToValueAtTime(195, time + 0.032);
  rimGain.gain.setValueAtTime(amp * 0.85, time);
  rimGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.045);

  noiseSrc.connect(bp);
  bp.connect(gain);
  gain.connect(dest);

  rim.connect(rimGain);
  rimGain.connect(dest);

  noiseSrc.start(time);
  noiseSrc.stop(time + 0.13);
  rim.start(time);
  rim.stop(time + 0.05);
}

function triggerHat(ctx: BaseAudioContext, dest: AudioNode, time: number, velocity: number): void {
  const src = ctx.createBufferSource();
  src.buffer = getOrCreateNoiseBuffer(ctx);

  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.setValueAtTime(7600, time);

  const gain = ctx.createGain();
  const amp = Math.min(1, velocity) * 0.18;
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.linearRampToValueAtTime(amp, time + 0.002);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.042);

  src.connect(hp);
  hp.connect(gain);
  gain.connect(dest);
  src.start(time);
  src.stop(time + 0.05);
}

function triggerVocalChop(
  ctx: BaseAudioContext,
  dest: AudioNode,
  time: number,
  vowel: VowelCode,
  pitchShiftSemitones: number,
  stepDuration: number,
): void {
  const osc = ctx.createOscillator();
  osc.type = 'sawtooth';
  const carrierHz = semitoneToHz(196, 0, pitchShiftSemitones * 0.65);
  osc.frequency.setValueAtTime(carrierHz, time);

  const { f1, f2 } = getFormantFrequencies(vowel);
  const filter1 = ctx.createBiquadFilter();
  filter1.type = 'bandpass';
  filter1.frequency.setValueAtTime(f1, time);
  filter1.Q.setValueAtTime(5.5, time);

  const filter2 = ctx.createBiquadFilter();
  filter2.type = 'bandpass';
  filter2.frequency.setValueAtTime(f2, time);
  filter2.Q.setValueAtTime(7.0, time);

  const gain = ctx.createGain();
  const dur = Math.min(0.14, stepDuration * 0.88);
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.linearRampToValueAtTime(0.24, time + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);

  osc.connect(filter1);
  osc.connect(filter2);
  filter1.connect(gain);
  filter2.connect(gain);
  gain.connect(dest);

  osc.start(time);
  osc.stop(time + dur + 0.02);
}

function triggerMemeSfx(
  ctx: BaseAudioContext,
  dest: AudioNode,
  time: number,
  kind: MemeSfxKind,
  rootHz: number,
  pitchShiftSemitones: number,
): void {
  if (kind === 'none') return;

  if (kind === 'car-rev') {
    const osc = ctx.createOscillator();
    const lp = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(58, time);
    osc.frequency.exponentialRampToValueAtTime(215, time + 0.14);
    osc.frequency.exponentialRampToValueAtTime(76, time + 0.34);

    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(920, time);
    lp.Q.setValueAtTime(4.2, time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.32, time + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.36);

    osc.connect(lp);
    lp.connect(gain);
    gain.connect(dest);
    osc.start(time);
    osc.stop(time + 0.38);
    return;
  }

  if (kind === 'brass-stab' || kind === 'horn-drop') {
    const offsets = kind === 'brass-stab' ? [12, 15, 19] : [12, 19, 24];
    for (const semitone of offsets) {
      const osc = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(
        semitoneToHz(rootHz, semitone, pitchShiftSemitones),
        time,
      );
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(2600, time);
      lp.frequency.exponentialRampToValueAtTime(640, time + 0.24);

      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(0.14, time + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.26);

      osc.connect(lp);
      lp.connect(gain);
      gain.connect(dest);
      osc.start(time);
      osc.stop(time + 0.28);
    }
    return;
  }

  if (kind === 'sub-alarm') {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    const hi = semitoneToHz(rootHz, 25, pitchShiftSemitones);
    const lo = semitoneToHz(rootHz, 24, pitchShiftSemitones);
    osc.frequency.setValueAtTime(hi, time);
    osc.frequency.linearRampToValueAtTime(lo, time + 0.28);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.22, time + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.3);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(time);
    osc.stop(time + 0.32);
    return;
  }

  // glitch-burst
  for (let i = 0; i < 3; i += 1) {
    const t = time + i * 0.036;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(880 + i * 440, t);
    gain.gain.setValueAtTime(0.18, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(t);
    osc.stop(t + 0.035);
  }
}

export function schedulePatchStep(
  ctx: BaseAudioContext,
  bus: FxRackBus,
  patch: SynthesisPatch,
  fx: FxRackState,
  stepIndex: number,
  barIndex: number,
  time: number,
  timing: EffectiveLoopTiming,
): void {
  const step = ((stepIndex % 16) + 16) % 16;

  // Chopped & Screwed beat stutter gating on odd off-steps
  if (fx.chopGateDepth > 0.3 && step % 4 === 2 && barIndex % 2 === 1) {
    return;
  }

  const kickVel = patch.kickSteps[step] ?? 0;
  if (kickVel > 0) {
    triggerKick(ctx, bus.subBus, time, kickVel);
    // Sidechain duck on lead bus
    bus.leadBus.gain.setValueAtTime(0.45, time);
    bus.leadBus.gain.linearRampToValueAtTime(1.0, time + Math.min(0.12, timing.stepDurationSeconds));
  }

  const bassStep = patch.bassPattern[step];
  if (bassStep) {
    const freqHz = semitoneToHz(
      patch.scaleRootHz,
      bassStep.offset,
      timing.pitchShiftSemitones,
    );
    triggerSub808(
      ctx,
      bus.subBus,
      time,
      freqHz,
      timing.stepDurationSeconds,
      Boolean(bassStep.glide),
      Boolean(bassStep.accent),
      fx.chopGateDepth,
    );
  }

  const snareVel = patch.snareSteps[step] ?? 0;
  if (snareVel > 0) {
    triggerSnareClap(ctx, bus.leadBus, time, snareVel);
  }

  const hatVel = patch.hatSteps[step] ?? 0;
  if (hatVel > 0) {
    triggerHat(ctx, bus.leadBus, time, hatVel);
  }

  const cowbellSemitone = patch.cowbellPattern[step];
  if (cowbellSemitone !== null && cowbellSemitone !== undefined) {
    const cowbellHz = semitoneToHz(
      patch.scaleRootHz * 4,
      cowbellSemitone,
      timing.pitchShiftSemitones,
    );
    triggerCowbell(
      ctx,
      bus.leadBus,
      time,
      cowbellHz,
      patch.cowbellRatio,
      timing.stepDurationSeconds,
    );
  }

  const chopVel = patch.chopSteps[step] ?? 0;
  if (chopVel > 0.5 && step % 2 === 0) {
    const vowel = patch.vocalVowels[(Math.floor(step / 4) + barIndex) % patch.vocalVowels.length];
    triggerVocalChop(
      ctx,
      bus.leadBus,
      time,
      vowel,
      timing.pitchShiftSemitones,
      timing.stepDurationSeconds,
    );
  }

  if (barIndex % 2 === 0 && step === patch.sfxStep) {
    triggerMemeSfx(
      ctx,
      bus.leadBus,
      time,
      patch.memeSfx,
      patch.scaleRootHz,
      timing.pitchShiftSemitones,
    );
  }
}
