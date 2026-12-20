import type { CustomAudioSlot, FxRackState, TrackVariant } from '../domain/types';
import type { AudioTransport, PlaybackSnapshot } from './AudioTransport';
import {
  createFxRackBus,
  getEffectiveLoopTiming,
  schedulePatchStep,
  type FxRackBus,
} from './MontagemDSPGraph';

const LOOKAHEAD_MS = 25;
const SCHEDULE_AHEAD_SECONDS = 0.14;

export class MontagemSynthEngine implements AudioTransport {
  private ctx: AudioContext | null = null;
  private bus: FxRackBus | null = null;
  private timerId: number | null = null;

  private activeVariant: TrackVariant | null = null;
  private activeCustom: { slot: CustomAudioSlot; buffer: AudioBuffer } | null = null;
  private customSource: AudioBufferSourceNode | null = null;

  private fx: FxRackState = {
    speedRate: 1.0,
    bassDriveDb: 3,
    reverbWet: 0.14,
    krushAmount: 0.12,
    spatialPanRate: 0,
    chopGateDepth: 0,
    cowbellBoostDb: 0,
  };

  private isPlaying = false;
  private stepIndex = 0;
  private nextNoteTime = 0;
  private playStartContextTime = 0;
  private pausedVariantElapsedSeconds = 0;
  private customOffsetSeconds = 0;
  private readonly createAudioContext?: () => AudioContext;

  constructor(createAudioContext?: () => AudioContext) {
    this.createAudioContext = createAudioContext;
  }

  private ensureContext(): { ctx: AudioContext; bus: FxRackBus } {
    if (!this.ctx) {
      if (this.createAudioContext) {
        this.ctx = this.createAudioContext();
      } else {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        this.ctx = new AudioCtx();
      }
    }
    if (!this.bus) {
      this.bus = createFxRackBus(this.ctx, this.fx, true);
    }
    return { ctx: this.ctx, bus: this.bus };
  }

  async playVariant(variant: TrackVariant, fx: FxRackState): Promise<void> {
    this.stopSourceOnly();
    this.activeCustom = null;
    this.activeVariant = variant;
    this.fx = { ...fx };

    const { ctx, bus } = this.ensureContext();
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    bus.updateFx(this.fx, ctx.currentTime);

    this.stepIndex = 0;
    this.pausedVariantElapsedSeconds = 0;
    this.nextNoteTime = ctx.currentTime + 0.005;
    this.playStartContextTime = this.nextNoteTime;
    this.isPlaying = true;
    this.startSchedulerLoop();
  }

  async playCustomAudio(
    slot: CustomAudioSlot,
    buffer: AudioBuffer,
    fx: FxRackState,
  ): Promise<void> {
    this.stopSourceOnly();
    this.activeVariant = null;
    this.activeCustom = { slot, buffer };
    this.fx = { ...fx };

    const { ctx, bus } = this.ensureContext();
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    bus.updateFx(this.fx, ctx.currentTime);

    this.customOffsetSeconds = 0;
    this.startCustomBufferNode(0);
    this.isPlaying = true;
  }

  pause(): void {
    if (!this.isPlaying || !this.ctx) return;
    if (this.activeVariant) {
      const timing = getEffectiveLoopTiming(this.activeVariant.baseBpm, this.fx.speedRate);
      const loopDurationSeconds = timing.barDurationSeconds * 8;
      this.pausedVariantElapsedSeconds =
        Math.max(0, this.ctx.currentTime - this.playStartContextTime) % loopDurationSeconds;
    } else if (this.activeCustom) {
      const elapsed = (this.ctx.currentTime - this.playStartContextTime) * this.fx.speedRate;
      const dur = Math.max(0.1, this.activeCustom.buffer.duration);
      this.customOffsetSeconds = (this.customOffsetSeconds + elapsed) % dur;
    }
    this.stopSourceOnly();
    this.isPlaying = false;
  }

  async resume(): Promise<void> {
    if (this.isPlaying) return;
    const { ctx, bus } = this.ensureContext();
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    bus.updateFx(this.fx, ctx.currentTime);

    if (this.activeVariant) {
      this.nextNoteTime = ctx.currentTime + 0.03;
      this.playStartContextTime = this.nextNoteTime - this.pausedVariantElapsedSeconds;
      this.isPlaying = true;
      this.startSchedulerLoop();
      return;
    }

    if (this.activeCustom) {
      this.startCustomBufferNode(this.customOffsetSeconds);
      this.isPlaying = true;
    }
  }

  stop(): void {
    this.stopSourceOnly();
    this.isPlaying = false;
    this.stepIndex = 0;
    this.pausedVariantElapsedSeconds = 0;
    this.customOffsetSeconds = 0;
  }

  updateFx(fx: FxRackState): void {
    this.fx = { ...fx };
    if (this.ctx && this.bus) {
      this.bus.updateFx(this.fx, this.ctx.currentTime);
    }
    if (this.customSource && this.ctx) {
      this.customSource.playbackRate.setTargetAtTime(this.fx.speedRate, this.ctx.currentTime, 0.02);
    }
  }

  async decodeAudioFile(file: File): Promise<{ slot: CustomAudioSlot; buffer: AudioBuffer }> {
    const { ctx } = this.ensureContext();
    const arrayBuffer = await file.arrayBuffer();
    const decoded = await ctx.decodeAudioData(arrayBuffer);
    return {
      slot: {
        id: `custom-${Date.now().toString(36)}`,
        fileName: file.name,
        durationSeconds: Math.round(decoded.duration * 10) / 10,
        sampleRate: decoded.sampleRate,
      },
      buffer: decoded,
    };
  }

  getFrequencyData(target: Uint8Array<ArrayBuffer>): void {
    if (this.bus?.analyser && this.isPlaying) {
      this.bus.analyser.getByteFrequencyData(target);
      return;
    }
    target.fill(0);
  }

  getTimeDomainData(target: Uint8Array<ArrayBuffer>): void {
    if (this.bus?.analyser && this.isPlaying) {
      this.bus.analyser.getByteTimeDomainData(target);
      return;
    }
    target.fill(128);
  }

  getPlaybackProgress(): PlaybackSnapshot {
    if (this.activeVariant) {
      const timing = getEffectiveLoopTiming(this.activeVariant.baseBpm, this.fx.speedRate);
      const loopDurationSeconds = timing.barDurationSeconds * 8;
      if (!this.isPlaying || !this.ctx) {
        return {
          currentSeconds: this.pausedVariantElapsedSeconds,
          loopDurationSeconds,
          isPlaying: false,
        };
      }
      const elapsed = Math.max(0, this.ctx.currentTime - this.playStartContextTime);
      return {
        currentSeconds: elapsed % loopDurationSeconds,
        loopDurationSeconds,
        isPlaying: true,
      };
    }

    if (this.activeCustom) {
      const dur = Math.max(0.1, this.activeCustom.buffer.duration / Math.max(0.45, this.fx.speedRate));
      if (!this.isPlaying || !this.ctx) {
        return {
          currentSeconds: this.customOffsetSeconds / Math.max(0.45, this.fx.speedRate),
          loopDurationSeconds: dur,
          isPlaying: false,
        };
      }
      const elapsed = Math.max(0, this.ctx.currentTime - this.playStartContextTime);
      return {
        currentSeconds: (this.customOffsetSeconds / Math.max(0.45, this.fx.speedRate) + elapsed) % dur,
        loopDurationSeconds: dur,
        isPlaying: true,
      };
    }

    return { currentSeconds: 0, loopDurationSeconds: 16, isPlaying: false };
  }

  dispose(): void {
    this.stop();
    if (this.bus) {
      this.bus.dispose();
      this.bus = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }

  private startCustomBufferNode(offsetSeconds: number): void {
    if (!this.ctx || !this.bus || !this.activeCustom) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.activeCustom.buffer;
    src.loop = true;
    src.playbackRate.value = this.fx.speedRate;
    src.connect(this.bus.leadBus);
    this.playStartContextTime = this.ctx.currentTime;
    src.start(0, offsetSeconds);
    this.customSource = src;
  }

  private startSchedulerLoop(): void {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
    }
    this.schedulerTick();
    this.timerId = window.setInterval(() => {
      this.schedulerTick();
    }, LOOKAHEAD_MS);
  }

  private schedulerTick(): void {
    if (!this.isPlaying || !this.ctx || !this.bus || !this.activeVariant) {
      return;
    }
    const timing = getEffectiveLoopTiming(this.activeVariant.baseBpm, this.fx.speedRate);

    while (this.nextNoteTime < this.ctx.currentTime + SCHEDULE_AHEAD_SECONDS) {
      const barIndex = Math.floor(this.stepIndex / 16);
      schedulePatchStep(
        this.ctx,
        this.bus,
        this.activeVariant.patch,
        this.fx,
        this.stepIndex,
        barIndex,
        this.nextNoteTime,
        timing,
      );
      this.nextNoteTime += timing.stepDurationSeconds;
      this.stepIndex += 1;
    }
  }

  private stopSourceOnly(): void {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.customSource) {
      try {
        this.customSource.stop();
        this.customSource.disconnect();
      } catch {
        // Already stopped
      }
      this.customSource = null;
    }
  }
}
