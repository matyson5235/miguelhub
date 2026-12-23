import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { REAL_TRACKS } from './data/tracks';
import { TRACK_VIEWS } from './data/track-views';

const mostViewedRealTrack = [...REAL_TRACKS].sort(
  (a, b) => (TRACK_VIEWS.get(b.youtubeId) ?? -1) - (TRACK_VIEWS.get(a.youtubeId) ?? -1),
)[0];

describe('App', () => {
  beforeEach(() => {
    window.history.pushState({}, '', '/');
    window.localStorage.clear();
  });

  it('renders the site header', () => {
    render(<App />);
    expect(screen.getAllByText(/MIGUEL/i).length).toBeGreaterThan(0);
  });

  it('renders track cards', () => {
    render(<App />);
    expect(screen.getAllByTestId('track-card').length).toBeGreaterThan(0);
  });

  it('shows every real video and no synthetic source toggle', () => {
    render(<App />);
    const shown = Number(
      (screen.getByTestId('result-count').textContent ?? '').replace(/\D/g, ''),
    );
    expect(shown).toBe(REAL_TRACKS.length);
    expect(screen.queryByRole('group', { name: 'Filter by source' })).toBeNull();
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
    expect(folderNav().getByRole('button', { name: /Diddy's Car & Blud/i })).toBeTruthy();
    expect(folderNav().getByRole('button', { name: /^Neck Hurt/i })).toBeTruthy();
    expect(folderNav().getByRole('button', { name: /Phonk & Hardtekk/i })).toBeTruthy();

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

  it('shows folder sections for the real folders in folders view', async () => {
    const user = userEvent.setup();
    render(<App />);
    const viewToggle = within(screen.getByRole('group', { name: 'View mode' }));
    await user.click(viewToggle.getByRole('button', { name: 'Folders view' }));

    const sections = await screen.findAllByTestId('folder-section');
    const labels = sections.map((section) => section.getAttribute('aria-label'));
    expect(labels).not.toContain('Misery × Neck Hurt');
    expect(labels).toContain('Misery & Pupsies');
    expect(labels).toContain("Diddy's Car & Blud");
    expect(labels).toContain('Phonk & Hardtekk');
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

  it('opens Miguel Hub Shorts and liking tunes the feed', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Open Miguel Hub Shorts' }));
    const dialog = screen.getByRole('dialog', { name: 'Miguel Hub Shorts' });
    expect(within(dialog).getByTestId('shorts-slide')).toBeTruthy();

    await user.click(within(dialog).getByRole('button', { name: 'Like this track' }));

    expect(within(dialog).getByRole('button', { name: 'Unlike this track' })).toBeTruthy();
    expect(within(dialog).getByTestId('shorts-heart-burst')).toBeTruthy();
    expect(within(dialog).getByTestId('shorts-toast').textContent).toMatch(/like this|tuned/i);

    await user.click(within(dialog).getByRole('button', { name: 'Close Shorts' }));
    expect(screen.queryByRole('dialog', { name: 'Miguel Hub Shorts' })).toBeNull();
  });

  it('opens the Gem Roulette from the header and closes it', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Open Gem Roulette' }));
    const dialog = screen.getByRole('dialog', { name: 'Gem Roulette' });
    expect(within(dialog).getByTestId('gem-wheel')).toBeTruthy();
    expect(within(dialog).getByRole('button', { name: 'Spin the gem roulette' })).toBeTruthy();

    await user.click(within(dialog).getByRole('button', { name: 'Close Gem Roulette' }));
    expect(screen.queryByRole('dialog', { name: 'Gem Roulette' })).toBeNull();
  });

  it('sorts by created order by default', () => {
    render(<App />);

    expect(screen.getByLabelText('Sort tracks')).toHaveProperty('value', 'created');

    const firstCard = screen.getAllByTestId('track-card')[0];
    const firstTrack = REAL_TRACKS[0];

    expect(
      within(firstCard).getByRole('button', { name: `Play ${firstTrack.title}` }),
    ).toBeTruthy();
  });

  it('sorts by most viewed when chosen', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.selectOptions(screen.getByLabelText('Sort tracks'), 'views-desc');

    const firstCard = screen.getAllByTestId('track-card')[0];

    expect(
      within(firstCard).getByRole('button', { name: `Play ${mostViewedRealTrack.title}` }),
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
    window.history.pushState({}, '', '/?q=misery&folder=misery');
    render(<App />);
    expect(screen.getByLabelText('Search tracks')).toHaveProperty('value', 'misery');
    expect(screen.getByRole('button', { name: 'Remove filter “misery”' })).toBeTruthy();
  });

  it('copies a shareable link for favorites', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });
    const track = REAL_TRACKS[0];
    render(<App />);

    const firstCard = screen.getAllByTestId('track-card')[0];
    await user.click(
      within(firstCard).getByRole('button', { name: `Add ${track.title} to favorites` }),
    );
    await user.click(screen.getByRole('button', { name: /Share favorites \(1\)/ }));

    await waitFor(() => expect(writeText).toHaveBeenCalledTimes(1));
    const sharedUrl = String(writeText.mock.calls[0][0]);
    expect(sharedUrl).toContain('?favorites=');
    expect(new URL(sharedUrl).searchParams.get('favorites')).toBe(track.id);
    expect(screen.getByRole('button', { name: 'Favorites link copied' })).toBeTruthy();
  });

  it('shows shared favorites from a link and lets the visitor import them', async () => {
    const user = userEvent.setup();
    const track = REAL_TRACKS[0];
    window.history.pushState({}, '', `/?favorites=${encodeURIComponent(track.id)}`);
    render(<App />);

    const shared = screen.getByRole('region', { name: 'Shared favorites' });
    expect(within(shared).getByRole('heading', { name: 'Shared favorites' })).toBeTruthy();
    expect(within(shared).getByText('1 track shared with you.')).toBeTruthy();
    expect(within(shared).getByRole('button', { name: `Play ${track.title}` })).toBeTruthy();

    await user.click(within(shared).getByRole('button', { name: 'Add all to my favorites' }));
    expect(within(shared).getByText('Added 1 favorite to your list.')).toBeTruthy();
    await waitFor(() => {
      const raw = window.localStorage.getItem('miguelhub:state:v1');
      expect(raw).toBeTruthy();
      expect(JSON.parse(raw ?? '{}').favorites).toContain(track.id);
    });

    await user.click(within(shared).getByRole('button', { name: 'Dismiss' }));
    expect(screen.queryByRole('region', { name: 'Shared favorites' })).toBeNull();
    expect(window.location.search).not.toContain('favorites=');
  });

  it('opens the Spotify export dialog from a track card', async () => {
    const user = userEvent.setup();
    render(<App />);
    const firstCard = screen.getAllByTestId('track-card')[0];
    const exportButton = within(firstCard).getByRole('button', {
      name: /^Export .* to Spotify$/,
    });
    await user.click(exportButton);

    const dialog = await screen.findByRole('dialog', { name: 'Export to Spotify' });
    // Local .env.local may configure a client ID, so accept either state.
    const setupOrConnect = await within(dialog).findByText(
      /Spotify export needs a free Spotify Developer app client ID|Connect your Spotify account/,
    );
    expect(setupOrConnect).toBeTruthy();
    expect(screen.queryByTestId('player-dock')).toBeNull();

    await user.click(within(dialog).getByRole('button', { name: 'Close Spotify export' }));
    expect(screen.queryByRole('dialog', { name: 'Export to Spotify' })).toBeNull();
  });

  it('offers Spotify export for favorites and shared favorites', async () => {
    const user = userEvent.setup();
    const track = REAL_TRACKS[0];
    window.history.pushState({}, '', `/?favorites=${encodeURIComponent(track.id)}`);
    render(<App />);

    const shared = screen.getByRole('region', { name: 'Shared favorites' });
    await user.click(within(shared).getByRole('button', { name: 'Export to Spotify' }));
    let dialog = await screen.findByRole('dialog', { name: 'Export to Spotify' });
    expect(within(dialog).getByText(/1 track · creates a playlist/)).toBeTruthy();
    await user.click(within(dialog).getByRole('button', { name: 'Close Spotify export' }));

    const firstCard = screen.getAllByTestId('track-card')[0];
    await user.click(
      within(firstCard).getByRole('button', { name: `Add ${track.title} to favorites` }),
    );
    await user.click(screen.getByRole('button', { name: 'Export favorites to Spotify' }));
    dialog = await screen.findByRole('dialog', { name: 'Export to Spotify' });
    expect(within(dialog).getByText(/1 track · creates a playlist/)).toBeTruthy();
  });

  it('shows the Daily Gem and plays it', async () => {
    const user = userEvent.setup();
    render(<App />);

    const daily = screen.getByTestId('daily-gem');
    const play = within(daily).getByRole('button', { name: /^Play daily gem / });
    await user.click(play);

    expect(screen.getByTestId('player-dock')).toBeTruthy();
  });

  it('opens the command palette with Ctrl+K and plays a matching track', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.keyboard('{Control>}k{/Control}');
    const dialog = await screen.findByRole('dialog', { name: 'Command palette' });
    const input = within(dialog).getByLabelText('Search commands or tracks');
    await user.type(input, 'misery');

    const results = within(dialog).getAllByRole('button', { name: /^Play / });
    expect(results.length).toBeGreaterThan(0);
    await user.click(results[0]);

    expect(screen.queryByRole('dialog', { name: 'Command palette' })).toBeNull();
    expect(screen.getByTestId('player-dock')).toBeTruthy();
  });

  it('opens Wrapped from the footer and shows local listening stats', async () => {
    const user = userEvent.setup();
    render(<App />);

    const firstCard = screen.getAllByTestId('track-card')[0];
    await user.click(within(firstCard).getByRole('button', { name: /^Play / }));
    await user.click(screen.getByRole('button', { name: 'Your Wrapped' }));

    const dialog = screen.getByRole('dialog', { name: 'Your Miguel Wrapped' });
    expect(within(dialog).getByText('Total plays').parentElement?.textContent).toContain('1');
    expect(within(dialog).getByText('Most replayed')).toBeTruthy();
    expect(within(dialog).getByText(REAL_TRACKS[0].title)).toBeTruthy();

    await user.click(within(dialog).getByRole('button', { name: 'Reset listening stats' }));
    expect(within(dialog).getByText(/Wrapped is warming up/i)).toBeTruthy();

    await user.click(within(dialog).getByRole('button', { name: 'Close Wrapped' }));
    expect(screen.queryByRole('dialog', { name: 'Your Miguel Wrapped' })).toBeNull();
  });

  it('restores the last player queue after a reload and remembers volume', async () => {
    const user = userEvent.setup();
    const first = render(<App />);

    const firstCard = screen.getAllByTestId('track-card')[0];
    await user.click(within(firstCard).getByRole('button', { name: /^Play / }));
    const dock = screen.getByTestId('player-dock');
    await user.click(within(dock).getByRole('button', { name: 'Show video' }));
    const volume = within(dock).getByLabelText('Volume');
    expect(volume).toHaveProperty('value', '80');

    first.unmount();

    render(<App />);
    const restored = screen.getByTestId('player-dock');
    expect(within(restored).getByRole('button', { name: 'Play' })).toBeTruthy();
    expect(restored.textContent).toContain(REAL_TRACKS[0].title);

    await user.click(within(restored).getByRole('button', { name: 'Show video' }));
    expect(within(restored).getByLabelText('Volume')).toHaveProperty('value', '80');
    expect(within(restored).getByRole('group', { name: 'Sleep timer' })).toBeTruthy();
  });
});
