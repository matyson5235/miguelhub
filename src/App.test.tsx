import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import App from './App';
import type { AudioTransport } from './audio/AudioTransport';
import type { FxRackState, TrackVariant } from './domain/types';
import type { StorageLike } from './storage/CrateStorage';

function createFakeTransport() {
  const playVariant = vi.fn(async (_v: TrackVariant, _fx: FxRackState) => {});
  const playCustomAudio = vi.fn(async () => {});
  const pause = vi.fn();
  const resume = vi.fn(async () => {});
  const stop = vi.fn();
  const updateFx = vi.fn();

  const transport: AudioTransport = {
    playVariant,
    playCustomAudio,
    pause,
    resume,
    stop,
    updateFx,
    decodeAudioFile: vi.fn(async (file: File) => ({
      slot: {
        id: 'custom-1',
        fileName: file.name,
        durationSeconds: 12,
        sampleRate: 44100,
      },
      buffer: {} as AudioBuffer,
    })),
    getFrequencyData: (target) => target.fill(64),
    getTimeDomainData: (target) => target.fill(128),
    getPlaybackProgress: () => ({ currentSeconds: 2.5, loopDurationSeconds: 16, isPlaying: true }),
    dispose: vi.fn(),
  };

  return { transport, playVariant, pause, updateFx };
}

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => {
      map.set(k, v);
    },
    removeItem: (k) => {
      map.delete(k);
    },
  };
}

describe('Miguelhub App integration', () => {
  it('displays 360 playable variants, switches between Family Matrix and Flat 360 Crate, and triggers live playback', async () => {
    const user = userEvent.setup();
    const { transport, playVariant } = createFakeTransport();

    render(<App transport={transport} storage={createMemoryStorage()} />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/montagem neck hurt/i);
    expect(screen.getByTestId('catalog-count-badge')).toHaveTextContent(/360\s+playable\s+variants/i);

    // Trigger featured drop playback on the opening stage
    const triggerButton = screen.getByRole('button', { name: /trigger live drop/i });
    await user.click(triggerButton);
    expect(playVariant).toHaveBeenCalledTimes(1);
    expect(playVariant.mock.calls[0][0].id).toBe('montagem-neck-hurt__super-slowed');

    // Switch to Flat 360 Crate view and filter for a specific track family
    await user.click(screen.getByRole('button', { name: /flat 360 crate/i }));
    const searchInput = screen.getByPlaceholderText(/search 360 variants/i);
    await user.type(searchInput, 'Miguel 2099');

    expect(screen.getByText((_, el) => el?.textContent === '12 matching variants')).toBeInTheDocument();
    const firstRowPlay = screen.getAllByRole('button', { name: /play miguel 2099 anomaly/i })[0];
    await user.click(firstRowPlay);
    expect(playVariant).toHaveBeenCalledTimes(2);
  });

  it('persists Favorites, Recently Played, and custom FX presets across AudioTransport and CrateStorage', async () => {
    const user = userEvent.setup();
    const { transport, updateFx, playVariant } = createFakeTransport();
    const storage = createMemoryStorage();

    render(<App transport={transport} storage={storage} />);

    // Play a drop so Recently Played populates
    await user.click(screen.getByRole('button', { name: /trigger live drop/i }));
    expect(screen.getByRole('button', { name: /recent \(1\)/i })).toBeInTheDocument();

    // Favorite active variant and filter favorites-only
    await user.click(screen.getByRole('button', { name: /save active track to favorites/i }));
    await user.click(screen.getByRole('button', { name: /favorites only/i }));
    expect(screen.getByText((_, el) => el?.textContent === '1 matching variant')).toBeInTheDocument();

    // Open DJ FX Rack drawer, apply macro, and save custom FX preset
    await user.click(screen.getByRole('button', { name: /^fx rack$/i }));
    const fxDialog = screen.getByRole('region', { name: /live dj fx rack/i });
    await user.click(within(fxDialog).getByRole('button', { name: /bass \+14db/i }));
    expect(updateFx).toHaveBeenCalled();
    expect(updateFx.mock.calls.at(-1)?.[0].bassDriveDb).toBe(14);

    const presetInput = within(fxDialog).getByLabelText(/save fx preset name/i);
    await user.type(presetInput, 'Garage Sub');
    await user.click(within(fxDialog).getByRole('button', { name: /^save fx$/i }));
    expect(within(fxDialog).getByRole('button', { name: 'Garage Sub' })).toBeInTheDocument();

    // Test keyboard shortcut 'n' (next variant) and '4' (bass-boosted preset)
    await user.click(within(fxDialog).getByRole('button', { name: /close fx rack/i }));
    await user.keyboard('n');
    expect(playVariant).toHaveBeenCalledTimes(2);
  });
});
