import { useCallback, useEffect, useRef, useState } from 'react';
import type { Track } from '../data/tracks';
import { syntheticTrackSeed } from '../data/generated-meme-tracks';

/**
 * Tiny deterministic Web Audio loop for fictional meme tracks. Every track
 * gets its own tempo, root note, and pattern derived from its id, so clicking
 * a generated card still plays something instead of a dead embed.
 */
export function SyntheticPreview({ track }: { track: Track }) {
  const seed = syntheticTrackSeed(track);
  const bpm = 96 + (seed % 92);
  const root = 55 * 2 ** (((seed >>> 4) % 12) / 12);
  const stepsPerBar = 16;
  const stepDuration = 60 / bpm / 4;

  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const nextTimeRef = useRef(0);
  const stepRef = useRef(0);
  const [playing, setPlaying] = useState(false);

  const stop = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setPlaying(false);
  }, []);

  const scheduleStep = useCallback(
    (ctx: AudioContext, when: number, step: number) => {
      const output = ctx.createGain();
      output.gain.value = 0.22;
      output.connect(ctx.destination);

      const kickOn = step % 4 === 0;
      const cowbellOn = step % 8 === 2 || step % 8 === 6;
      const bassOn = step % 2 === 0 || (seed >>> 8) % 5 === 0;

      if (kickOn) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.setValueAtTime(140, when);
        osc.frequency.exponentialRampToValueAtTime(42, when + 0.13);
        gain.gain.setValueAtTime(0.9, when);
        gain.gain.exponentialRampToValueAtTime(0.001, when + 0.18);
        osc.connect(gain).connect(output);
        osc.start(when);
        osc.stop(when + 0.2);
      }

      if (cowbellOn) {
        for (const ratio of [1.48, 2.02]) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'square';
          osc.frequency.setValueAtTime(540 * ratio, when);
          gain.gain.setValueAtTime(0.16, when);
          gain.gain.exponentialRampToValueAtTime(0.001, when + 0.09);
          osc.connect(gain).connect(output);
          osc.start(when);
          osc.stop(when + 0.1);
        }
      }

      if (bassOn) {
        const pattern = [1, 1, 1.5, 1, 1.25, 1, 0.75, 1.5];
        const freq = root * pattern[(step + seed) % pattern.length];
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, when);
        gain.gain.setValueAtTime(0.32, when);
        gain.gain.exponentialRampToValueAtTime(0.001, when + stepDuration * 1.7);
        osc.connect(gain).connect(output);
        osc.start(when);
        osc.stop(when + stepDuration * 1.8);
      }

      window.setTimeout(() => output.disconnect(), Math.ceil((stepDuration + 0.3) * 1000));
    },
    [root, seed, stepDuration],
  );

  const start = useCallback(async () => {
    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') await ctx.resume();
    nextTimeRef.current = ctx.currentTime + 0.05;
    stepRef.current = 0;
    setPlaying(true);
    timerRef.current = window.setInterval(() => {
      while (nextTimeRef.current < ctx.currentTime + 0.12) {
        scheduleStep(ctx, nextTimeRef.current, stepRef.current);
        stepRef.current = (stepRef.current + 1) % stepsPerBar;
        nextTimeRef.current += stepDuration;
      }
    }, 25);
  }, [scheduleStep, stepDuration, stepsPerBar]);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      void ctxRef.current?.close();
      ctxRef.current = null;
    },
    [],
  );

  return (
    <div
      className="synthetic-preview"
      style={{
        background: `linear-gradient(135deg, hsl(${seed % 360} 65% 18%), hsl(${(seed >>> 7) % 360} 70% 8%))`,
      }}
    >
      <p className="synthetic-kicker">Fictional meme track · synthesized live</p>
      <p className="synthetic-title">{track.title}</p>
      <button
        type="button"
        className="synthetic-play-btn"
        onClick={() => (playing ? stop() : void start())}
        style={{ touchAction: 'manipulation' }}
      >
        {playing ? 'Stop preview' : 'Play synth preview'}
      </button>
    </div>
  );
}
