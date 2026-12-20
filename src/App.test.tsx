import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from './App';
import { REAL_TRACKS } from './data/tracks';
import { TRACK_VIEWS } from './data/track-views';
import {
  GENERATED_TRACK_COUNT,
  syntheticTrackAt,
} from './data/generated-meme-tracks';

const mostViewedRealTrack = [...REAL_TRACKS].sort(
  (a, b) => (TRACK_VIEWS.get(b.youtubeId) ?? -1) - (TRACK_VIEWS.get(a.youtubeId) ?? -1),
)[0];

describe('App', () => {
  beforeEach(() => {
    window.history.pushState({}, '', '/');
    window.localStorage.clear();
  });

  it('ships at least 100,000 fictional meme tracks', () => {
    expect(GENERATED_TRACK_COUNT).toBeGreaterThanOrEqual(100_000);
    expect(syntheticTrackAt(0).synthetic).toBe(true);
  });

  it('renders the site header', () => {
    render(<App />);
    expect(screen.getAllByText(/MIGUEL/i).length).toBeGreaterThan(0);
  });

  it('renders track cards', () => {
    render(<App />);
    expect(screen.getAllByRole('button').length).toBeGreaterThan(0);
  });

  it('opens privacy policy from the footer', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('link', { name: 'Privacy Policy' }));
    expect(screen.getByRole('heading', { name: 'Privacy Policy' })).toBeTruthy();
  });

  it('narrows the folder tabs to the selected collection', async () => {
    const user = userEvent.setup();
    render(<App />);
    const folderNav = () => within(screen.getByRole('navigation', { name: 'Filter by folder' }));
    expect(folderNav().getByRole('button', { name: /Misery & Pupsies/i })).toBeTruthy();
    expect(folderNav().getByRole('button', { name: /^Neck Hurt/i })).toBeTruthy();

    await user.click(screen.getByRole('button', { name: /^Funk & Montagem/i }));

    expect(folderNav().queryByRole('button', { name: /Misery & Pupsies/i })).toBeNull();
    expect(folderNav().getByRole('button', { name: /Miguel Funk/i })).toBeTruthy();
    expect(folderNav().getByRole('button', { name: /^Neck Hurt/i })).toBeTruthy();
  });

  it('filters the catalog with a speed sub-chip', async () => {
    const user = userEvent.setup();
    render(<App />);
    const count = () => screen.getByTestId('result-count').textContent ?? '';
    const before = Number(count().replace(/\D/g, ''));

    await user.click(screen.getByRole('button', { name: 'Filter: Slowed' }));

    const after = Number(count().replace(/\D/g, ''));
    expect(after).toBeGreaterThan(0);
    expect(after).toBeLessThan(before);
  });

  it('can scope results to real YouTube videos only', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Source: Videos' }));
    const count = Number(
      (screen.getByTestId('result-count').textContent ?? '').replace(/\D/g, ''),
    );
    expect(count).toBe(REAL_TRACKS.length);
  });

  it('opens the dedicated Misery × Neck Hurt folder with 100+ tracks', async () => {
    const user = userEvent.setup();
    render(<App />);
    const folderNav = within(screen.getByRole('navigation', { name: 'Filter by folder' }));
    const folder = folderNav.getByRole('button', { name: /Misery × Neck Hurt/i });
    const claimed = Number((folder.textContent ?? '').replace(/\D/g, ''));

    expect(claimed).toBeGreaterThanOrEqual(100);
    await user.click(folder);

    const count = Number((screen.getByTestId('result-count').textContent ?? '').replace(/\D/g, ''));
    expect(count).toBe(claimed);
  });

  it('does not repeat curated tracks under their source folders in folders view', async () => {
    const user = userEvent.setup();
    render(<App />);
    const viewToggle = within(screen.getByRole('group', { name: 'View mode' }));
    await user.click(viewToggle.getByRole('button', { name: 'Folders view' }));

    const sections = await screen.findAllByTestId('folder-section');
    const labels = sections.map((section) => section.getAttribute('aria-label'));
    expect(labels).not.toContain('Misery × Neck Hurt');
    expect(labels).toContain('Misery & Pupsies');
  });

  it('keeps the collection pill count in sync with the grid', async () => {
    const user = userEvent.setup();
    render(<App />);
    const collections = within(screen.getByRole('navigation', { name: 'Filter by collection' }));
    const pill = collections.getByRole('button', { name: /Meme & Brainrot/i });
    const claimed = Number((pill.textContent ?? '').replace(/\D/g, ''));

    await user.click(pill);

    const shown = Number((screen.getByTestId('result-count').textContent ?? '').replace(/\D/g, ''));
    expect(claimed).toBeGreaterThan(0);
    expect(shown).toBe(claimed);
  });

  it('switches between grid and folders view', async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(screen.queryAllByTestId('folder-section')).toHaveLength(0);

    const viewToggle = within(screen.getByRole('group', { name: 'View mode' }));
    await user.click(viewToggle.getByRole('button', { name: 'Folders view' }));
    expect((await screen.findAllByTestId('folder-section')).length).toBeGreaterThan(0);

    await user.click(screen.getAllByRole('button', { name: 'Open folder' })[0]);
    expect(screen.queryAllByTestId('folder-section')).toHaveLength(0);
    expect(document.querySelector('.track-grid')).not.toBeNull();
  });

  it('keeps the result count when sorting by shuffle', async () => {
    const user = userEvent.setup();
    render(<App />);
    const before = screen.getByTestId('result-count').textContent;

    await user.selectOptions(screen.getByLabelText('Sort tracks'), 'shuffle');

    expect(screen.getByLabelText('Sort tracks')).toHaveProperty('value', 'shuffle');
    expect(screen.getByTestId('result-count').textContent).toBe(before);
  });

  it('sorts by most viewed by default so real videos show first', () => {
    render(<App />);

    expect(screen.getByLabelText('Sort tracks')).toHaveProperty('value', 'views-desc');

    const firstCard = screen.getAllByTestId('track-card')[0];

    expect(
      within(firstCard).getByRole('button', { name: `Play ${mostViewedRealTrack.title}` }),
    ).toBeTruthy();
  });

  it('puts real videos first when sorting by created order', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.selectOptions(screen.getByLabelText('Sort tracks'), 'created');

    const firstTrack = REAL_TRACKS[0];
    const firstCard = screen.getAllByTestId('track-card')[0];

    expect(
      within(firstCard).getByRole('button', { name: `Play ${firstTrack.title}` }),
    ).toBeTruthy();
  });

  it('opens the player dock when a real track card is clicked', async () => {
    const user = userEvent.setup();
    render(<App />);

    const firstCard = screen.getAllByTestId('track-card')[0];
    await user.click(within(firstCard).getByRole('button', { name: /^Play / }));

    expect(screen.getByTestId('player-dock')).toBeTruthy();
  });

  it('restores filters from the URL query string', () => {
    window.history.pushState({}, '', '/?q=misery&source=videos');
    render(<App />);
    expect(screen.getByLabelText('Search tracks')).toHaveProperty('value', 'misery');
    expect(screen.getByRole('button', { name: 'Remove filter “misery”' })).toBeTruthy();
  });
});
