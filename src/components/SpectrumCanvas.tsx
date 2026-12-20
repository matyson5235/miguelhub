import { useEffect, useRef } from 'react';
import type { AudioTransport } from '../audio/AudioTransport';
import type { SynthesisPatch } from '../domain/types';

interface SpectrumCanvasProps {
  transport: AudioTransport;
  isPlaying: boolean;
  armedPatch?: SynthesisPatch;
  variant?: 'monitor' | 'mini';
  onPeakChange?: (dbLabel: string) => void;
}

export function SpectrumCanvas({
  transport,
  isPlaying,
  armedPatch,
  variant = 'monitor',
  onPeakChange,
}: SpectrumCanvasProps) {
  const barCount = variant === 'mini' ? 16 : 32;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const peaksRef = useRef<Float32Array>(new Float32Array(barCount));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      ctx = null;
    }
    if (!ctx) return;

    const freqData = new Uint8Array(new ArrayBuffer(128));
    const waveData = new Uint8Array(new ArrayBuffer(128));
    const reducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let lastReportTime = 0;
    let lastReportedSilent = true;

    const getStandbyEnergy = (idx: number): number => {
      if (!armedPatch) return 0.14;
      const stepIdx = idx % 16;
      const kick = armedPatch.kickSteps[stepIdx] ?? 0;
      const snare = armedPatch.snareSteps[stepIdx] ?? 0;
      const cowbell = armedPatch.cowbellPattern[stepIdx] !== null ? 0.35 : 0;
      const subShape = idx < barCount * 0.28 ? 0.28 : 0;
      return Math.min(0.68, Math.max(0.08, subShape + kick * 0.25 + snare * 0.2 + cowbell * 0.4));
    };

    const drawFrame = (now: number) => {
      const rect = canvas.getBoundingClientRect();
      const fallbackW = variant === 'mini' ? 92 : 480;
      const fallbackH = variant === 'mini' ? 36 : 190;
      const width = Math.max(80, Math.round(rect.width || fallbackW));
      const height = Math.max(32, Math.round(rect.height || fallbackH));
      const dpr = Math.min(2, window.devicePixelRatio || 1);

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.fillStyle = '#0E1013';
      ctx!.fillRect(0, 0, width, height);

      // Calibrated dBFS & Hz graticule on primary monitor
      if (variant === 'monitor') {
        ctx!.strokeStyle = '#1D222B';
        ctx!.lineWidth = 1;
        const dbLabels = ['0dB', '-12', '-24'];
        ctx!.font = '500 10px "JetBrains Mono", monospace';
        ctx!.fillStyle = '#6A7282';
        for (let g = 1; g <= 3; g += 1) {
          const y = Math.round((height / 4) * g) + 0.5;
          ctx!.beginPath();
          ctx!.moveTo(0, y);
          ctx!.lineTo(width, y);
          ctx!.stroke();
          ctx!.fillText(dbLabels[g - 1] ?? '', 6, y - 3);
        }

        const freqLabels = ['60Hz', '250Hz', '1kHz', '4kHz', '12kHz'];
        for (let f = 0; f < freqLabels.length; f += 1) {
          const x = Math.round((width / freqLabels.length) * f + 24);
          ctx!.fillText(freqLabels[f], x, height - 3);
        }
      }

      if (isPlaying) {
        transport.getFrequencyData(freqData);
        transport.getTimeDomainData(waveData);
      } else {
        freqData.fill(0);
        waveData.fill(128);
      }

      const barGap = variant === 'mini' ? 2 : 4;
      const bottomPad = variant === 'monitor' ? 16 : 3;
      const topPad = variant === 'monitor' ? 12 : 3;
      const usableH = Math.max(12, height - bottomPad - topPad);
      const barWidth = Math.max(2, (width - barGap * (barCount + 1)) / barCount);
      let maxNorm = 0;

      for (let i = 0; i < barCount; i += 1) {
        const binIndex = Math.min(freqData.length - 1, Math.floor(i * (variant === 'mini' ? 3.5 : 1.9)));
        const norm = isPlaying ? Math.min(1, freqData[binIndex] / 255) : getStandbyEnergy(i);
        if (isPlaying && norm > maxNorm) maxNorm = norm;

        if (isPlaying) {
          if (norm >= peaksRef.current[i]) {
            peaksRef.current[i] = norm;
          } else {
            peaksRef.current[i] = Math.max(0, peaksRef.current[i] - (reducedMotion ? 0.08 : 0.015));
          }
        } else {
          peaksRef.current[i] = 0;
        }

        const x = barGap + i * (barWidth + barGap);
        const barH = Math.max(2, Math.round(norm * usableH));
        const y = height - bottomPad - barH;

        if (!isPlaying) {
          ctx!.fillStyle = '#252B37';
        } else {
          ctx!.fillStyle = norm > 0.82 ? '#FF441A' : norm > 0.08 ? '#D8FF2A' : '#252B36';
        }
        ctx!.fillRect(x, y, barWidth, barH);

        if (isPlaying && peaksRef.current[i] > 0.05) {
          const peakY = height - bottomPad - Math.max(2, Math.round(peaksRef.current[i] * usableH));
          ctx!.fillStyle = peaksRef.current[i] > 0.82 ? '#FF441A' : '#F2F0E9';
          ctx!.fillRect(x, Math.max(2, peakY - 3), barWidth, 2);
        }
      }

      // Oscilloscope trace overlay
      if (variant === 'monitor') {
        ctx!.beginPath();
        ctx!.strokeStyle = isPlaying ? '#F2F0E9' : '#656D7D';
        ctx!.lineWidth = isPlaying ? 1.75 : 1.25;
        const stepX = width / (waveData.length - 1);
        for (let i = 0; i < waveData.length; i += 1) {
          const standbyWave = !isPlaying && armedPatch
            ? Math.sin(i * 0.16) * (armedPatch.kickSteps[i % 16] ? 10 : 3)
            : 0;
          const v = isPlaying ? waveData[i] / 128.0 : 1 + standbyWave / (height / 2);
          const y = (v * height) / 2;
          const x = i * stepX;
          if (i === 0) ctx!.moveTo(x, y);
          else ctx!.lineTo(x, y);
        }
        ctx!.stroke();
      }

      if (onPeakChange) {
        const isSilent = !isPlaying || maxNorm <= 0.01;
        const transitionDetected = isSilent !== lastReportedSilent;
        if (transitionDetected || now - lastReportTime > 90) {
          lastReportTime = now;
          lastReportedSilent = isSilent;
          if (isSilent) {
            onPeakChange('-INF dBFS');
          } else {
            const db = Math.max(-48, Math.min(0, Math.round(20 * Math.log10(maxNorm) * 10) / 10));
            onPeakChange(`${db.toFixed(1)} dBFS`);
          }
        }
      }

      if (isPlaying && !reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    rafId = window.requestAnimationFrame(drawFrame);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [transport, isPlaying, armedPatch, variant, barCount, onPeakChange]);

  return (
    <div className={variant === 'mini' ? 'spectrum-frame spectrum-frame-mini' : 'spectrum-frame'}>
      <canvas
        ref={canvasRef}
        className="spectrum-canvas"
        aria-label={
          variant === 'mini'
            ? 'Deck audio level monitor'
            : 'Live SPL audio spectrum and oscilloscope monitor'
        }
      />
    </div>
  );
}
