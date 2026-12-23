import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Track } from '../data/tracks';
import { GEM_SPIN_MS, GemRoulette } from './GemRoulette';

function makeTrack(id: string, category: Track['category'], title: string): Track {
  return {
    id,
    title,
    artist: `Artist ${id}`,
    youtubeId: `yt-${id}`,
    tags: ['meme'],
    category,
  };
}

const tracks = [
  makeTrack('t1', 'rap-battles', 'Rap Gem One'),
  makeTrack('t2', 'miguel', 'Miguel Gem Two'),
  makeTrack('t3', 'brainrot', 'Brainrot Gem Three'),
  makeTrack('t4', 'phonk', 'Phonk Gem Four'),
];

describe('GemRoulette', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('spins the wheel, reveals a winning gem and plays it', () => {
    vi.useFakeTimers();
    const onPlayGem = vi.fn();
    const onToggleFavorite = vi.fn();
    const onClose = vi.fn();

    render(
      <GemRoulette
        tracks={tracks}
        favorites={new Set()}
        onToggleFavorite={onToggleFavorite}
        onPlayGem={onPlayGem}
        onClose={onClose}
      />,
    );

    expect(screen.getByRole('dialog', { name: 'Gem Roulette' })).toBeTruthy();
    const reel = screen.getByTestId('gem-wheel');
    expect(reel).toBeTruthy();
    expect(reel.querySelectorAll('.case-item').length).toBeGreaterThan(10);

    const spin = screen.getByRole('button', { name: 'Spin the gem roulette' });
    fireEvent.click(spin);

    expect(screen.getByRole('button', { name: 'Spin the gem roulette' })).toHaveProperty(
      'disabled',
      true,
    );
    expect(screen.getByText(/vault is deciding/i)).toBeTruthy();

    act(() => {
      vi.advanceTimersByTime(GEM_SPIN_MS + 50);
    });

    const result = screen.getByTestId('gem-result');
    expect(within(result).getByRole('heading')).toBeTruthy();
    expect(within(result).getByTestId('gem-rarity').textContent).toMatch(
      /Rare special|Covert|Classified|Restricted|Mil-spec/,
    );
    expect(within(result).getByRole('button', { name: /play this gem/i })).toBeTruthy();

    fireEvent.click(within(result).getByRole('button', { name: /play this gem/i }));
    expect(onPlayGem).toHaveBeenCalledTimes(1);
    expect(tracks).toContain(onPlayGem.mock.calls[0][0]);
    expect(Array.isArray(onPlayGem.mock.calls[0][1])).toBe(true);
  });

  it('closes with Escape and can save the winning gem to favorites', () => {
    vi.useFakeTimers();
    const onPlayGem = vi.fn();
    const onToggleFavorite = vi.fn();
    const onClose = vi.fn();

    render(
      <GemRoulette
        tracks={tracks}
        favorites={new Set()}
        onToggleFavorite={onToggleFavorite}
        onPlayGem={onPlayGem}
        onClose={onClose}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Spin the gem roulette' }));
    act(() => {
      vi.advanceTimersByTime(GEM_SPIN_MS + 50);
    });

    fireEvent.click(screen.getByRole('button', { name: 'Save gem to favorites' }));
    expect(onToggleFavorite).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('still rolls the reel when reduced motion is requested', () => {
    vi.useFakeTimers();
    vi.stubGlobal('matchMedia', (query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    render(
      <GemRoulette
        tracks={tracks}
        favorites={new Set()}
        onToggleFavorite={vi.fn()}
        onPlayGem={vi.fn()}
        onClose={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Spin the gem roulette' }));
    const track = screen.getByTestId('gem-wheel').querySelector('.case-reel-track');
    expect(track?.classList.contains('is-spinning')).toBe(true);
    expect((track as HTMLElement).style.getPropertyValue('--case-duration')).toBe('1100ms');
    expect((track as HTMLElement).style.getPropertyValue('--case-from')).not.toBe(
      (track as HTMLElement).style.getPropertyValue('--case-to'),
    );

    act(() => {
      vi.advanceTimersByTime(1150);
    });
    expect(screen.getByTestId('gem-result')).toBeTruthy();
  });

  it('lets the user mute and unmute case sounds', () => {
    render(
      <GemRoulette
        tracks={tracks}
        favorites={new Set()}
        onToggleFavorite={vi.fn()}
        onPlayGem={vi.fn()}
        onClose={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Mute case sounds' }));
    expect(screen.getByRole('button', { name: 'Unmute case sounds' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Unmute case sounds' }));
    expect(screen.getByRole('button', { name: 'Mute case sounds' })).toBeTruthy();
  });
});
