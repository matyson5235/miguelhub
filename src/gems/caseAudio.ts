import type { CaseRarity } from './case';

/**
 * Tiny WebAudio synth for the CS2-style case opening: a quick reel tick and a
 * short rarity-scaled reveal arpeggio. Everything degrades to silence when the
 * browser blocks or lacks AudioContext.
 */
type AudioCtor = new () => AudioContext;

let audioContext: AudioContext | null = null;

function getAudioCtor(): AudioCtor | null {
  if (typeof window === 'undefined') return null;
  const candidate = window as typeof window & { webkitAudioContext?: AudioCtor };
  return window.AudioContext ?? candidate.webkitAudioContext ?? null;
}

export function isCaseAudioSupported(): boolean {
  return getAudioCtor() !== null;
}

function getContext(): AudioContext | null {
  if (audioContext) return audioContext;
  const Ctor = getAudioCtor();
  if (!Ctor) return null;
  try {
    audioContext = new Ctor();
    return audioContext;
  } catch {
    return null;
  }
}

function resumeContext(ctx: AudioContext): void {
  try {
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {
        // Context may have been closed mid-resume; ignore.
      });
    }
  } catch {
    // Ignore synchronous resume errors.
  }
}

function tone(
  ctx: AudioContext,
  frequency: number,
  startAt: number,
  duration: number,
  volume: number,
  type: OscillatorType = 'triangle',
): void {
  try {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, startAt);
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, volume), startAt + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(startAt);
    oscillator.stop(startAt + duration + 0.02);
  } catch {
    // Audio nodes can fail if the context was interrupted; never break the spin.
  }
}

export function playCaseTick(): void {
  const ctx = getContext();
  if (!ctx) return;
  resumeContext(ctx);
  const now = ctx.currentTime;
  tone(ctx, 1650, now, 0.028, 0.022, 'square');
}

export function playCaseReveal(rarity: CaseRarity): void {
  const ctx = getContext();
  if (!ctx) return;
  resumeContext(ctx);
  const notes: Record<CaseRarity, number[]> = {
    milspec: [392, 523.25],
    restricted: [440, 554.37, 659.25],
    classified: [523.25, 659.25, 783.99],
    covert: [523.25, 659.25, 783.99, 1046.5],
    gold: [523.25, 659.25, 783.99, 1046.5, 1318.51],
  };
  const sequence = notes[rarity];
  const now = ctx.currentTime + 0.01;
  const isRare = rarity !== 'milspec';
  sequence.forEach((frequency, index) => {
    tone(ctx, frequency, now + index * 0.075, isRare ? 0.42 : 0.3, 0.06, 'triangle');
    if (isRare) {
      tone(ctx, frequency * 2, now + index * 0.075, 0.2, 0.018, 'sine');
    }
  });
  if (rarity === 'gold' || rarity === 'covert') {
    const shimmerStart = now + sequence.length * 0.075;
    [1567.98, 2093, 2637.02].forEach((frequency, index) => {
      tone(ctx, frequency, shimmerStart + index * 0.05, 0.34, 0.026, 'sine');
    });
  }
}

export function closeCaseAudio(): void {
  const ctx = audioContext;
  audioContext = null;
  if (!ctx) return;
  try {
    void ctx.close().catch(() => {
      // Already closed or blocked; nothing left to clean up.
    });
  } catch {
    // Already closed or blocked.
  }
}
