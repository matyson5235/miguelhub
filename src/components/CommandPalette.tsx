import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Gem, Layers, ListMusic, Play, RotateCcw, Search, Sparkles, Trash2, X } from 'lucide-react';
import { FOLDERS, FOLDER_MAP, type Category, type Track } from '../data/tracks';
import { quickSearchTracks } from '../catalog/catalog';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface CommandPaletteProps {
  favoritesCount: number;
  onClose: () => void;
  onPlayTrack: (track: Track) => void;
  onApplyQuery: (query: string) => void;
  onOpenFolder: (category: Category) => void;
  onOpenGem: () => void;
  onOpenShorts: () => void;
  onOpenWrapped: () => void;
  onRandomGem: () => void;
  onShuffle: () => void;
  onClearFilters: () => void;
  onToggleView: () => void;
  onResetShortsTaste: () => void;
}

interface PaletteAction {
  id: string;
  label: string;
  detail: string;
  icon: ReactNode;
  run: () => void;
}

type PaletteEntry =
  | { kind: 'track'; key: string; track: Track }
  | { kind: 'action'; key: string; action: PaletteAction };

export function CommandPalette({
  favoritesCount,
  onClose,
  onPlayTrack,
  onApplyQuery,
  onOpenFolder,
  onOpenGem,
  onOpenShorts,
  onOpenWrapped,
  onRandomGem,
  onShuffle,
  onClearFilters,
  onToggleView,
  onResetShortsTaste,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const rootRef = useFocusTrap<HTMLDivElement>(true, onClose);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const trimmed = query.trim();
  const trackResults = useMemo(() => quickSearchTracks(trimmed, 6), [trimmed]);

  const baseActions = useMemo<PaletteAction[]>(
    () => [
      {
        id: 'roulette',
        label: 'Spin the Gem Roulette',
        detail: 'Weighted wheel of the best tracks',
        icon: <Gem size={16} aria-hidden="true" />,
        run: onOpenGem,
      },
      {
        id: 'random-gem',
        label: 'Play a random gem',
        detail: 'Instant certified banger from the top vault',
        icon: <Play size={16} aria-hidden="true" />,
        run: onRandomGem,
      },
      {
        id: 'shorts',
        label: 'Open Miguel Hub Shorts',
        detail: 'Swipe a personalized feed',
        icon: <Sparkles size={16} aria-hidden="true" />,
        run: onOpenShorts,
      },
      {
        id: 'wrapped',
        label: 'Open Your Wrapped',
        detail: 'Local listening stats and top folders',
        icon: <ListMusic size={16} aria-hidden="true" />,
        run: onOpenWrapped,
      },
      {
        id: 'shuffle',
        label: 'Shuffle the vault',
        detail: 'Shuffle the current catalog results',
        icon: <Sparkles size={16} aria-hidden="true" />,
        run: onShuffle,
      },
      {
        id: 'view',
        label: 'Toggle grid / folders view',
        detail: 'Switch between track cards and folder sections',
        icon: <Layers size={16} aria-hidden="true" />,
        run: onToggleView,
      },
      {
        id: 'clear',
        label: 'Clear all filters',
        detail: 'Reset search, collection, folder and format chips',
        icon: <Trash2 size={16} aria-hidden="true" />,
        run: onClearFilters,
      },
      {
        id: 'reset-shorts',
        label: 'Reset Shorts taste',
        detail: 'Forget likes, dislikes and skips for a fresh feed',
        icon: <RotateCcw size={16} aria-hidden="true" />,
        run: onResetShortsTaste,
      },
    ],
    [onClearFilters, onOpenGem, onOpenShorts, onOpenWrapped, onRandomGem, onResetShortsTaste, onShuffle, onToggleView],
  );

  const folderActions = useMemo<PaletteAction[]>(
    () =>
      FOLDERS.map((folder) => ({
        id: `folder-${folder.id}`,
        label: `Open ${folder.label}`,
        detail: 'Jump to folder',
        icon: <Layers size={16} aria-hidden="true" />,
        run: () => onOpenFolder(folder.id),
      })),
    [onOpenFolder],
  );

  const entries = useMemo<PaletteEntry[]>(() => {
    const lower = trimmed.toLowerCase();
    const matches = (action: PaletteAction) =>
      !lower ||
      action.label.toLowerCase().includes(lower) ||
      action.detail.toLowerCase().includes(lower);

    const actions = [...baseActions, ...folderActions].filter(matches);
    const result: PaletteEntry[] = [];

    for (const track of trackResults) {
      result.push({ kind: 'track', key: `track-${track.id}`, track });
    }

    if (trimmed) {
      result.push({
        kind: 'action',
        key: 'search-vault',
        action: {
          id: 'search-vault',
          label: `Search the vault for “${trimmed}”`,
          detail: 'Apply as a catalog filter',
          icon: <Search size={16} aria-hidden="true" />,
          run: () => onApplyQuery(trimmed),
        },
      });
    }

    for (const action of actions) {
      result.push({ kind: 'action', key: `action-${action.id}`, action });
    }
    return result;
  }, [baseActions, folderActions, onApplyQuery, trackResults, trimmed]);

  useEffect(() => {
    setActiveIndex(0);
  }, [trimmed]);

  useEffect(() => {
    if (activeIndex >= entries.length) {
      setActiveIndex(Math.max(0, entries.length - 1));
    }
  }, [activeIndex, entries.length]);

  const activate = (entry: PaletteEntry | undefined) => {
    if (!entry) return;
    if (entry.kind === 'track') {
      onPlayTrack(entry.track);
    } else {
      entry.action.run();
    }
    onClose();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (entries.length > 0) setActiveIndex((index) => (index + 1) % entries.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (entries.length > 0) {
        setActiveIndex((index) => (index - 1 + entries.length) % entries.length);
      }
    } else if (event.key === 'Enter') {
      event.preventDefault();
      activate(entries[activeIndex] ?? entries[0]);
    }
  };

  return (
    <div
      className="cmd-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={rootRef}
        className="cmd-root"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        tabIndex={-1}
      >
        <div className="cmd-search-row">
          <Search size={18} aria-hidden="true" className="cmd-search-icon" />
          <input
            ref={inputRef}
            data-autofocus
            className="cmd-input"
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search tracks or run a command…"
            aria-label="Search commands or tracks"
            autoComplete="off"
            spellCheck={false}
          />
          <button
            type="button"
            className="cmd-close"
            onClick={onClose}
            aria-label="Close command palette"
            style={{ touchAction: 'manipulation' }}
          >
            <X size={17} aria-hidden="true" />
          </button>
        </div>

        <div className="cmd-results" role="group" aria-label="Commands and tracks">
          {entries.length === 0 ? (
            <p className="cmd-empty">No commands or tracks match “{trimmed}”.</p>
          ) : (
            <>
              {trackResults.length > 0 && (
                <p className="cmd-group-label" aria-hidden="true">
                  {trackResults.length === 1 ? 'Track' : 'Tracks'}
                </p>
              )}
              {entries.map((entry, index) => {
                const active = index === activeIndex;
                if (entry.kind === 'track') {
                  const { track } = entry;
                  const folder = FOLDER_MAP[track.category]?.label ?? track.category;
                  return (
                    <button
                      key={entry.key}
                      type="button"
                      className={`cmd-item ${active ? 'is-active' : ''}`}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => activate(entry)}
                      aria-label={`Play ${track.title} by ${track.artist}`}
                      style={{ touchAction: 'manipulation' }}
                    >
                      <img
                        className="cmd-thumb"
                        src={`https://i.ytimg.com/vi/${track.youtubeId}/default.jpg`}
                        alt=""
                        width={36}
                        height={36}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="cmd-item-text">
                        <span className="cmd-item-label">{track.title}</span>
                        <span className="cmd-item-detail">
                          {track.artist} · {folder}
                        </span>
                      </span>
                      <Play size={14} aria-hidden="true" className="cmd-item-icon" />
                    </button>
                  );
                }
                if (index > 0 && entries[index - 1]?.kind === 'track') {
                  return (
                    <div key={entry.key} className="cmd-action-wrap">
                      <p className="cmd-group-label" aria-hidden="true">
                        Actions
                      </p>
                      <button
                        type="button"
                        className={`cmd-item ${active ? 'is-active' : ''}`}
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={() => activate(entry)}
                        aria-label={entry.action.label}
                        style={{ touchAction: 'manipulation' }}
                      >
                        <span className="cmd-item-icon">{entry.action.icon}</span>
                        <span className="cmd-item-text">
                          <span className="cmd-item-label">{entry.action.label}</span>
                          <span className="cmd-item-detail">{entry.action.detail}</span>
                        </span>
                      </button>
                    </div>
                  );
                }
                return (
                  <button
                    key={entry.key}
                    type="button"
                    className={`cmd-item ${active ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => activate(entry)}
                    aria-label={entry.action.label}
                    style={{ touchAction: 'manipulation' }}
                  >
                    <span className="cmd-item-icon">{entry.action.icon}</span>
                    <span className="cmd-item-text">
                      <span className="cmd-item-label">{entry.action.label}</span>
                      <span className="cmd-item-detail">{entry.action.detail}</span>
                    </span>
                  </button>
                );
              })}
            </>
          )}
        </div>

        <footer className="cmd-footer">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> navigate · <kbd>Enter</kbd> select · <kbd>Esc</kbd> close
          </span>
          <span className="cmd-footer-tip">
            {favoritesCount > 0
              ? `${favoritesCount} ${favoritesCount === 1 ? 'favorite' : 'favorites'} in vault`
              : 'Tip: like tracks to build your vault'}
          </span>
        </footer>
      </div>
    </div>
  );
}
