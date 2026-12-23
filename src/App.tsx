import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Gem, Search } from 'lucide-react';
import {
  COLLECTIONS,
  FOLDER_MAP,
  FOLDERS,
  REAL_TRACKS,
  SUBFILTERS,
  type Category,
  type FolderMeta,
  type Track,
} from './data/tracks';
import { CURATED_FOLDER_TRACK_IDS } from './data/curated-folders';
import {
  LEGAL_NAV,
  LegalPage,
  isLegalSlug,
  type LegalSlug,
} from './pages/LegalPages';
import { useAuth } from './auth/useAuth';
import { useRoom } from './rooms/useRoom';
import { useFavorites } from './hooks/useFavorites';
import { useSpotify } from './hooks/useSpotify';
import { useProfile } from './account/useProfile';
import { useCatalogFilters } from './hooks/useCatalogFilters';
import { isStorageBlocked, useOnlineStatus } from './hooks/useOnlineStatus';
import {
  TOTAL_TRACK_COUNT,
  refFromId,
  resolveRef,
  summarizeFolders,
  trackToRef,
  type SortMode,
  type TrackRef,
} from './catalog/catalog';
import {
  buildFavoritesShareUrl,
  readSharedFavorites,
  removeSharedFavoritesParam,
} from './lib/favoritesShare';
import { sanitizePlaylistName } from './lib/spotifyExport';
import { RoomPanel } from './components/RoomPanel';
import { AccountPanel } from './components/AccountPanel';
import { PlayerDock } from './components/PlayerDock';
import { SpotifyExportDialog } from './components/SpotifyExportDialog';
import { TrackCard } from './components/TrackCard';
import { ShortsFeed } from './components/ShortsFeed';
import { GemRoulette } from './components/GemRoulette';
import { ScrollProgress } from './components/ScrollProgress';
import { DailyGem } from './components/DailyGem';
import { CommandPalette } from './components/CommandPalette';
import { WrappedDialog } from './components/WrappedDialog';
import { buildGemPool } from './gems/roulette';
import { dailyGemKey, pickDailyGem } from './gems/daily';
import {
  clearPlayerSession,
  loadPlayerSession,
  savePlayerSession,
} from './lib/playerSession';
import {
  loadListeningStats,
  recordListen,
  resetListeningStats,
  saveListeningStats,
  type ListeningStats,
} from './stats/listening';
import { resetShortsProfile } from './shorts/recommend';
import './styles/animations.css';
import './styles/features.css';

function pathToLegal(pathname: string): LegalSlug | null {
  const segment = pathname.replace(/^\//, '').replace(/\/$/, '');
  return isLegalSlug(segment) ? segment : null;
}

function useLegalRoute(): [LegalSlug | null, (slug: LegalSlug | null) => void] {
  const [legal, setLegal] = useState<LegalSlug | null>(() =>
    typeof window !== 'undefined' ? pathToLegal(window.location.pathname) : null,
  );

  useEffect(() => {
    const onPop = () => setLegal(pathToLegal(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((slug: LegalSlug | null) => {
    const next = slug ? `/${slug}` : '/';
    if (window.location.pathname !== next) {
      window.history.pushState({}, '', next);
    }
    setLegal(slug);
    window.scrollTo(0, 0);
  }, []);

  return [legal, navigate];
}

// ─── Folders view ─────────────────────────────────────────────────────────

function FolderSection({
  folder,
  tracks,
  onOpenFolder,
  onPlay,
  favorites,
  onToggleFavorite,
  onExportSpotify,
}: {
  folder: FolderMeta;
  tracks: Track[];
  onOpenFolder: (id: Category) => void;
  onPlay: (t: Track) => void;
  favorites: ReadonlySet<string>;
  onToggleFavorite: (id: string) => void;
  onExportSpotify: (t: Track) => void;
}) {
  const total = tracks.length;
  return (
    <section className="folder-section" data-testid="folder-section" aria-label={folder.label}>
      <div className="folder-head">
        <div>
          <h3 className="folder-title">{folder.label}</h3>
          <p className="folder-count">
            {total} {total === 1 ? 'track' : 'tracks'}
          </p>
        </div>
        <button
          type="button"
          className="folder-open-btn"
          onClick={() => onOpenFolder(folder.id)}
          style={{ touchAction: 'manipulation' }}
        >
          Open folder
        </button>
      </div>
      <div className="folder-preview">
        {tracks.slice(0, 4).map((t) => (
          <TrackCard
            key={t.id}
            track={t}
            onPlay={onPlay}
            favorite={favorites.has(t.id)}
            onToggleFavorite={onToggleFavorite}
            onExportSpotify={onExportSpotify}
          />
        ))}
      </div>
    </section>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────

interface PlayerState {
  queue: readonly TrackRef[];
  index: number;
  playing: boolean;
  expanded: boolean;
  playToken: number;
}

const INITIAL_PLAYER: PlayerState = {
  queue: [],
  index: 0,
  playing: false,
  expanded: false,
  playToken: 0,
};

function loadInitialPlayer(): PlayerState {
  const saved = loadPlayerSession();
  if (!saved) return INITIAL_PLAYER;
  return {
    ...INITIAL_PLAYER,
    queue: saved.queue,
    index: saved.index,
  };
}

export default function App() {
  const auth = useAuth();
  const room = useRoom(auth.user);
  const { favorites, toggleFavorite, addFavorites } = useFavorites(auth.user);
  const spotify = useSpotify();
  const profileApi = useProfile(auth.user);
  const catalog = useCatalogFilters(favorites);
  const {
    filters,
    result,
    visibleRefs,
    hasMore,
    loadMore,
    collectionCounts,
    folderCounts,
    setCollection,
    setCategory,
    setSubFilter,
    setQuery,
    setSortBy,
    setViewMode,
    startShuffle,
    clearFilters,
  } = catalog;

  const online = useOnlineStatus();
  const storageBlocked = useMemo(() => isStorageBlocked(), []);
  const [legal, navigateLegal] = useLegalRoute();
  const [roomOpen, setRoomOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [shortsOpen, setShortsOpen] = useState(false);
  const [gemsOpen, setGemsOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [wrappedOpen, setWrappedOpen] = useState(false);
  const [stats, setStats] = useState<ListeningStats>(() => loadListeningStats());
  const [player, setPlayer] = useState<PlayerState>(() => loadInitialPlayer());
  const [sharedFavorites, setSharedFavorites] = useState<string[]>(() =>
    typeof window !== 'undefined' ? readSharedFavorites(window.location.search) : [],
  );
  const [shareNotice, setShareNotice] = useState<string | null>(null);
  const [importNotice, setImportNotice] = useState<string | null>(null);
  const [spotifyDialog, setSpotifyDialog] = useState<{
    tracks: Track[];
    defaultPlaylistName: string;
  } | null>(null);
  const shareNoticeTimer = useRef<number | null>(null);
  const inRoom = room.status === 'in-room';
  const { consumePending: consumeSpotifyPending, pending: pendingSpotifyExport } = spotify;

  const searchRef = useRef<HTMLInputElement>(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const lastListenRef = useRef('');

  const currentRef = player.queue[player.index];
  const activeTrack = currentRef !== undefined ? resolveRef(currentRef) : undefined;
  const activeTrackId = activeTrack?.id;

  const dailyKey = useMemo(() => dailyGemKey(), []);
  const dailyGem = useMemo(() => pickDailyGem(REAL_TRACKS, dailyKey), [dailyKey]);
  const topGemPool = useMemo(() => buildGemPool(REAL_TRACKS, { limit: 160 }), []);

  // Remember the queue so a reload offers a paused "continue listening" dock.
  useEffect(() => {
    if (player.queue.length === 0) clearPlayerSession();
    else savePlayerSession(player.queue, player.index);
  }, [player.index, player.queue]);

  // Count one play per fresh playToken (card click, next/prev, gem, palette).
  useEffect(() => {
    if (!activeTrack || player.playToken === 0) return;
    const signature = `${player.playToken}:${activeTrack.id}`;
    if (lastListenRef.current === signature) return;
    lastListenRef.current = signature;
    setStats((previous) => {
      const next = recordListen(previous, activeTrack);
      saveListeningStats(next);
      return next;
    });
  }, [activeTrack, player.playToken]);

  // Close account settings if the user signs out.
  useEffect(() => {
    if (!auth.user && accountOpen) setAccountOpen(false);
  }, [accountOpen, auth.user]);

  const sharedTracks = useMemo(
    () =>
      sharedFavorites
        .map((id) => refFromId(id))
        .filter((ref): ref is TrackRef => ref !== null)
        .map((ref) => resolveRef(ref)),
    [sharedFavorites],
  );

  useEffect(() => {
    if (!pendingSpotifyExport) return;
    const tracks = pendingSpotifyExport.trackIds
      .map((id) => refFromId(id))
      .filter((ref): ref is TrackRef => ref !== null)
      .map((ref) => resolveRef(ref));
    consumeSpotifyPending();
    if (tracks.length > 0) {
      setSpotifyDialog({
        tracks,
        defaultPlaylistName: sanitizePlaylistName(pendingSpotifyExport.playlistName),
      });
    }
  }, [consumeSpotifyPending, pendingSpotifyExport]);

  const openSpotifyExport = useCallback((track: Track) => {
    setSpotifyDialog({
      tracks: [track],
      defaultPlaylistName: sanitizePlaylistName(`Miguel Hub · ${track.title}`),
    });
  }, []);

  const openSpotifyFavorites = useCallback(() => {
    const tracks = [...favorites]
      .map((id) => refFromId(id))
      .filter((ref): ref is TrackRef => ref !== null)
      .map((ref) => resolveRef(ref));
    if (tracks.length === 0) return;
    setSpotifyDialog({
      tracks,
      defaultPlaylistName: 'Miguel Hub Favorites',
    });
  }, [favorites]);

  const openSpotifyShared = useCallback(() => {
    if (sharedTracks.length === 0) return;
    setSpotifyDialog({
      tracks: sharedTracks,
      defaultPlaylistName: 'Miguel Hub Shared Favorites',
    });
  }, [sharedTracks]);

  useEffect(
    () => () => {
      if (shareNoticeTimer.current) window.clearTimeout(shareNoticeTimer.current);
    },
    [],
  );

  const shareFavoritesLink = useCallback(async () => {
    if (favorites.size === 0) return;
    const url = buildFavoritesShareUrl([...favorites]);
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(url);
      setShareNotice('Favorites link copied');
      if (shareNoticeTimer.current) window.clearTimeout(shareNoticeTimer.current);
      shareNoticeTimer.current = window.setTimeout(() => setShareNotice(null), 2500);
    } catch {
      window.prompt('Copy your favorites link:', url);
    }
  }, [favorites]);

  const importSharedFavorites = useCallback(() => {
    const added = addFavorites(sharedFavorites);
    setImportNotice(
      added > 0
        ? `Added ${added} ${added === 1 ? 'favorite' : 'favorites'} to your list.`
        : 'All of these tracks are already in your favorites.',
    );
  }, [addFavorites, sharedFavorites]);

  const dismissSharedFavorites = useCallback(() => {
    setSharedFavorites([]);
    setImportNotice(null);
    const search = removeSharedFavoritesParam(window.location.search);
    const next = `${window.location.pathname}${search}${window.location.hash}`;
    window.history.replaceState(window.history.state, '', next);
  }, []);

  const handleCardPlay = useCallback(
    (track: Track) => {
      if (inRoom && auth.user) {
        setRoomOpen(true);
        void room.addTrack(track, auth.user);
        return;
      }
      const ref = trackToRef(track);
      if (ref === null) return;
      setPlayer((prev) => {
        const refs = result.refs;
        const index = refs.indexOf(ref);
        const queue: readonly TrackRef[] = index >= 0 ? refs : [ref];
        return {
          queue,
          index: index >= 0 ? index : 0,
          playing: true,
          expanded: false,
          playToken: prev.playToken + 1,
        };
      });
    },
    [auth.user, inRoom, result.refs, room],
  );

  const togglePlay = useCallback(() => {
    setPlayer((prev) => (prev.queue.length ? { ...prev, playing: !prev.playing } : prev));
  }, []);

  const advance = useCallback((delta: number) => {
    setPlayer((prev) => {
      if (!prev.queue.length) return prev;
      const length = prev.queue.length;
      const index = (prev.index + delta + length) % length;
      return { ...prev, index, playing: true, playToken: prev.playToken + 1 };
    });
  }, []);

  const handleNext = useCallback(() => advance(1), [advance]);
  const handlePrev = useCallback(() => advance(-1), [advance]);

  const handleEnded = useCallback(() => {
    setPlayer((prev) => {
      if (!prev.queue.length) return prev;
      const length = prev.queue.length;
      if (prev.index + 1 >= length) {
        return { ...prev, playing: false };
      }
      return { ...prev, index: prev.index + 1, playToken: prev.playToken + 1 };
    });
  }, []);

  const toggleExpand = useCallback(() => {
    setPlayer((prev) => ({ ...prev, expanded: !prev.expanded }));
  }, []);

  const closePlayer = useCallback(() => {
    setPlayer((prev) => ({
      ...prev,
      queue: [],
      index: 0,
      playing: false,
      expanded: false,
    }));
  }, []);

  const openShorts = useCallback(() => {
    // Pause the main player so two videos never play over each other.
    setPlayer((prev) => (prev.queue.length ? { ...prev, playing: false } : prev));
    setRoomOpen(false);
    setAccountOpen(false);
    setGemsOpen(false);
    setPaletteOpen(false);
    setWrappedOpen(false);
    setShortsOpen(true);
  }, []);

  const openGems = useCallback(() => {
    setPlayer((prev) => (prev.queue.length ? { ...prev, playing: false } : prev));
    setRoomOpen(false);
    setAccountOpen(false);
    setShortsOpen(false);
    setPaletteOpen(false);
    setWrappedOpen(false);
    setGemsOpen(true);
  }, []);

  const openPalette = useCallback(() => {
    setRoomOpen(false);
    setAccountOpen(false);
    setShortsOpen(false);
    setGemsOpen(false);
    setWrappedOpen(false);
    setPaletteOpen(true);
  }, []);

  const openWrapped = useCallback(() => {
    setRoomOpen(false);
    setAccountOpen(false);
    setShortsOpen(false);
    setGemsOpen(false);
    setPaletteOpen(false);
    setWrappedOpen(true);
  }, []);

  const playGem = useCallback((track: Track, queue: readonly Track[]) => {
    const target = trackToRef(track);
    if (target === null) return;
    const refs = queue
      .map((item) => trackToRef(item))
      .filter((ref): ref is TrackRef => ref !== null);
    const index = refs.indexOf(target);
    setPlayer((prev) => ({
      queue: index >= 0 && refs.length > 0 ? refs : [target],
      index: index >= 0 ? index : 0,
      playing: true,
      expanded: false,
      playToken: prev.playToken + 1,
    }));
    setGemsOpen(false);
  }, []);

  const playRandomGem = useCallback(() => {
    if (topGemPool.length === 0) return;
    const winner = topGemPool[Math.floor(Math.random() * topGemPool.length)];
    playGem(winner, topGemPool);
  }, [playGem, topGemPool]);

  const playFromWrapped = useCallback(
    (track: Track) => {
      setWrappedOpen(false);
      handleCardPlay(track);
    },
    [handleCardPlay],
  );

  const handleApplyPaletteQuery = useCallback(
    (query: string) => {
      setCollection('all');
      setCategory('all');
      setSubFilter('all');
      setViewMode('grid');
      setQuery(query);
    },
    [setCategory, setCollection, setQuery, setSubFilter, setViewMode],
  );

  const handleOpenPaletteFolder = useCallback(
    (category: Category) => {
      const folder = FOLDER_MAP[category];
      setCollection(folder.collection);
      setCategory(category);
      setViewMode('grid');
      window.requestAnimationFrame(() => {
        document.getElementById('vault')?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
      });
    },
    [setCategory, setCollection, setViewMode],
  );

  const handleResetShortsTaste = useCallback(() => {
    resetShortsProfile();
  }, []);

  const handleResetStats = useCallback(() => {
    setStats(resetListeningStats());
  }, []);

  // Keyboard shortcuts: "/" search, Ctrl/Cmd+K palette, Space play/pause, Alt+←/→ prev/next.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        Boolean(target) &&
        (target!.tagName === 'INPUT' ||
          target!.tagName === 'TEXTAREA' ||
          target!.tagName === 'SELECT' ||
          target!.isContentEditable);

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (legal) return;
        if (paletteOpen) {
          setPaletteOpen(false);
          return;
        }
        if (!shortsOpen && !gemsOpen && !roomOpen && !accountOpen && !wrappedOpen) {
          openPalette();
        }
        return;
      }

      if (shortsOpen || gemsOpen || paletteOpen || wrappedOpen) return;
      if (event.key === '/' && !typing && !accountOpen && !roomOpen && !legal) {
        event.preventDefault();
        searchRef.current?.focus();
        return;
      }
      if (typing || accountOpen || roomOpen || legal) return;
      if (player.queue.length === 0) return;
      if (event.key === ' ' && !event.altKey && !event.ctrlKey && !event.metaKey) {
        event.preventDefault();
        togglePlay();
      } else if (event.altKey && event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      } else if (event.altKey && event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [
    accountOpen,
    gemsOpen,
    handleNext,
    handlePrev,
    legal,
    openPalette,
    paletteOpen,
    player.queue.length,
    roomOpen,
    shortsOpen,
    togglePlay,
    wrappedOpen,
  ]);

  // Mobile-friendly infinite scroll; the button stays as a fallback.
  useEffect(() => {
    if (filters.viewMode === 'folders' || !hasMore) return;
    const el = loadMoreRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) loadMore();
      },
      { rootMargin: '300px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, loadMore, filters.viewMode, visibleRefs.length]);

  const visibleFolders = useMemo(
    () =>
      filters.collection === 'favorites'
        ? []
        : FOLDERS.filter(
            (folder) =>
              filters.collection === 'all' || folder.collection === filters.collection,
          ).filter((folder) => (folderCounts[folder.id] ?? 0) > 0),
    [filters.collection, folderCounts],
  );

  const folderGroups = useMemo(() => {
    if (filters.viewMode !== 'folders') return [];
    const summary = summarizeFolders(result, 4);
    const order = new Map<Category, number>(FOLDERS.map((folder, i) => [folder.id, i]));
    return visibleFolders
      // Curated crates overlay folders that are already listed here.
      .filter((folder) => !(folder.id in CURATED_FOLDER_TRACK_IDS))
      .map((folder) => {
        const entry = summary.get(folder.id);
        return {
          folder,
          count: entry?.count ?? 0,
          tracks: (entry?.previewRefs ?? []).map((ref) => resolveRef(ref)),
        };
      })
      .filter((group) => group.count > 0)
      .sort((a, b) => (order.get(a.folder.id) ?? 0) - (order.get(b.folder.id) ?? 0));
  }, [filters.viewMode, result, visibleFolders]);

  const activeChips: { key: string; label: string; clear: () => void }[] = [];
  if (filters.collection !== 'all') {
    const label = COLLECTIONS.find((item) => item.id === filters.collection)?.label ?? filters.collection;
    activeChips.push({ key: 'collection', label, clear: () => setCollection('all') });
  }
  if (filters.category !== 'all') {
    activeChips.push({
      key: 'category',
      label: FOLDER_MAP[filters.category]?.label ?? filters.category,
      clear: () => setCategory('all'),
    });
  }
  if (filters.subFilter !== 'all') {
    const label = SUBFILTERS.find((item) => item.id === filters.subFilter)?.label ?? filters.subFilter;
    activeChips.push({ key: 'sub', label, clear: () => setSubFilter('all') });
  }
  if (filters.query.trim()) {
    activeChips.push({
      key: 'query',
      label: `“${filters.query.trim()}”`,
      clear: () => setQuery(''),
    });
  }

  const displayName =
    profileApi.profile?.displayName ??
    auth.user?.displayName ??
    'Account';
  const avatarHue = profileApi.profile?.avatarHue ?? 0;

  return (
    <>
      <ScrollProgress />
      <a href="#vault" className="skip-link">
        Skip to tracks
      </a>

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <header className="site-header">
        <div className="header-inner">
          <a
            href="/"
            className="brand"
            id="top"
            onClick={(event) => {
              event.preventDefault();
              navigateLegal(null);
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="brand-icon">
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            <span>Miguel <strong>Hub</strong></span>
          </a>
          <div className="header-actions">
            <button
              type="button"
              className="cmd-toggle"
              onClick={openPalette}
              aria-label="Open command palette"
              title="Command palette (Ctrl+K)"
              style={{ touchAction: 'manipulation' }}
            >
              <Search size={14} aria-hidden="true" />
              <kbd className="cmd-toggle-key">Ctrl K</kbd>
            </button>
            <button
              type="button"
              className="gem-toggle"
              onClick={openGems}
              aria-label="Open Gem Roulette"
              style={{ touchAction: 'manipulation' }}
            >
              <Gem size={13} aria-hidden="true" />
              <span className="gem-label-long">Roulette</span>
              <span className="gem-label-short">Gems</span>
            </button>
            <button
              type="button"
              className="shorts-toggle"
              onClick={openShorts}
              aria-label="Open Miguel Hub Shorts"
              style={{ touchAction: 'manipulation' }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <polygon points="6,3 21,12 6,21" />
              </svg>
              Shorts
            </button>
            <span className="track-count">{TOTAL_TRACK_COUNT.toLocaleString('en')} tracks</span>
            {auth.configured &&
              (auth.user ? (
                <button
                  type="button"
                  className="auth-chip account-chip"
                  onClick={() => {
                    setAccountOpen(true);
                    setRoomOpen(false);
                    setGemsOpen(false);
                  }}
                  aria-label="Account settings"
                  title={profileApi.profile?.username ? `@${profileApi.profile.username}` : 'Account settings'}
                  style={{ touchAction: 'manipulation' }}
                >
                  <span
                    className="avatar"
                    aria-hidden="true"
                    style={{ background: `hsl(${avatarHue} 62% 42%)` }}
                  >
                    {displayName.trim().charAt(0).toUpperCase() || '?'}
                  </span>
                  <span className="auth-chip-name">{displayName}</span>
                </button>
              ) : (
                <button
                  type="button"
                  className="auth-chip"
                  onClick={() => void auth.signIn()}
                  style={{ touchAction: 'manipulation' }}
                >
                  Sign in
                </button>
              ))}
            <button
              type="button"
              className={`room-toggle ${inRoom ? 'room-toggle-active' : ''}`}
              onClick={() => {
                setRoomOpen((open) => !open);
                setAccountOpen(false);
                setGemsOpen(false);
              }}
              style={{ touchAction: 'manipulation' }}
            >
              {inRoom ? `Room ${room.code}` : 'Play together'}
            </button>
          </div>
        </div>
      </header>

      {!online && (
        <p className="offline-banner" role="status">
          You are offline. Browsing the catalog still works; video playback needs a connection.
        </p>
      )}

      {legal ? (
        <LegalPage slug={legal} onNavigate={navigateLegal} />
      ) : (
        <>
          {/* ── Hero ─────────────────────────────────────────────────────── */}
          <section className="hero">
            <h1 className="hero-title" style={{ marginBottom: '24px' }}>
              Miguel Hub
            </h1>
            <div className="search-wrap">
              <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                ref={searchRef}
                className="search-input"
                type="search"
                placeholder="Search tracks, artists, tags…  (press /)"
                value={filters.query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Search tracks"
                enterKeyHint="search"
              />
            </div>
            <div className="hero-ctas">
              <button
                type="button"
                className="gem-hero-cta"
                onClick={openGems}
                style={{ touchAction: 'manipulation' }}
              >
                <Gem size={15} aria-hidden="true" />
                Spin the Gem Roulette
                <span>best songs only</span>
              </button>
              <button
                type="button"
                className="shorts-hero-cta"
                onClick={openShorts}
                style={{ touchAction: 'manipulation' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="6,3 21,12 6,21" />
                </svg>
                Open Miguel Hub Shorts
                <span>swipe the vault</span>
              </button>
            </div>
            {dailyGem && (
              <DailyGem
                track={dailyGem}
                dayKey={dailyKey}
                favorite={favorites.has(dailyGem.id)}
                onPlay={handleCardPlay}
                onToggleFavorite={toggleFavorite}
                onOpenRoulette={openGems}
              />
            )}
          </section>

          {/* ── Collections (tier 1) ─────────────────────────────────────── */}
          <nav className="collection-nav" aria-label="Filter by collection">
            <div className="collection-nav-inner">
              {COLLECTIONS.map((col) => (
                <button
                  key={col.id}
                  type="button"
                  className={`collection-pill ${filters.collection === col.id ? 'collection-pill-active' : ''}`}
                  onClick={() => setCollection(col.id)}
                  style={{ touchAction: 'manipulation' }}
                >
                  {col.label} <span className="cat-count">{collectionCounts[col.id] ?? 0}</span>
                </button>
              ))}
            </div>
          </nav>

          {/* ── Folders (tier 2) ─────────────────────────────────────────── */}
          <nav className="cat-nav" aria-label="Filter by folder">
            <div className="cat-nav-inner">
              <button
                type="button"
                className={`cat-btn ${filters.category === 'all' ? 'cat-btn-active' : ''}`}
                onClick={() => setCategory('all')}
                style={{ touchAction: 'manipulation' }}
              >
                All {filters.collection === 'all' ? 'Folders' : 'in view'}
                <span className="cat-count">{collectionCounts[filters.collection] ?? 0}</span>
              </button>
              {visibleFolders.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`cat-btn ${filters.category === cat.id ? 'cat-btn-active' : ''}`}
                  onClick={() => setCategory(cat.id)}
                  style={{ touchAction: 'manipulation' }}
                >
                  {cat.label} <span className="cat-count">{folderCounts[cat.id] ?? 0}</span>
                </button>
              ))}
            </div>
          </nav>

          {/* ── Grid ─────────────────────────────────────────────────────── */}
          <main className="grid-section" id="vault">
            {sharedFavorites.length > 0 && (
              <section className="shared-favorites" aria-label="Shared favorites">
                <div className="shared-favorites-head">
                  <div>
                    <h2 className="shared-favorites-title">Shared favorites</h2>
                    <p className="shared-favorites-sub">
                      {sharedFavorites.length}{' '}
                      {sharedFavorites.length === 1 ? 'track' : 'tracks'} shared with you.
                    </p>
                  </div>
                  <div className="shared-favorites-actions">
                    <button
                      type="button"
                      className="share-favorites-btn spotify-btn"
                      onClick={openSpotifyShared}
                      style={{ touchAction: 'manipulation' }}
                    >
                      Export to Spotify
                    </button>
                    <button
                      type="button"
                      className="share-favorites-btn"
                      onClick={importSharedFavorites}
                      style={{ touchAction: 'manipulation' }}
                    >
                      Add all to my favorites
                    </button>
                    <button
                      type="button"
                      className="room-secondary"
                      onClick={dismissSharedFavorites}
                      style={{ touchAction: 'manipulation' }}
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
                {importNotice && (
                  <p className="shared-favorites-note" role="status">
                    {importNotice}
                  </p>
                )}
                <div className="track-grid">
                  {sharedTracks.map((track, index) => (
                    <TrackCard
                      key={track.id}
                      track={track}
                      onPlay={handleCardPlay}
                      favorite={favorites.has(track.id)}
                      onToggleFavorite={toggleFavorite}
                      onExportSpotify={openSpotifyExport}
                      priority={index < 4 ? 'auto' : 'lazy'}
                      active={track.id === activeTrackId}
                    />
                  ))}
                </div>
              </section>
            )}

            <div className="filter-bar">
              <div className="subfilter-chips" role="group" aria-label="Filter by speed or format">
                {SUBFILTERS.map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    className={`subfilter-chip ${filters.subFilter === chip.id ? 'subfilter-chip-active' : ''}`}
                    aria-label={`Filter: ${chip.label}`}
                    aria-pressed={filters.subFilter === chip.id}
                    onClick={() => setSubFilter(chip.id)}
                    style={{ touchAction: 'manipulation' }}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>

              <div className="view-toggle" role="group" aria-label="View mode">
                <button
                  type="button"
                  className={`view-toggle-btn ${filters.viewMode === 'grid' ? 'view-toggle-btn-active' : ''}`}
                  aria-label="Grid view"
                  aria-pressed={filters.viewMode === 'grid'}
                  onClick={() => setViewMode('grid')}
                  style={{ touchAction: 'manipulation' }}
                >
                  Grid
                </button>
                <button
                  type="button"
                  className={`view-toggle-btn ${filters.viewMode === 'folders' ? 'view-toggle-btn-active' : ''}`}
                  aria-label="Folders view"
                  aria-pressed={filters.viewMode === 'folders'}
                  onClick={() => setViewMode('folders')}
                  style={{ touchAction: 'manipulation' }}
                >
                  Folders
                </button>
              </div>
            </div>

            {activeChips.length > 0 && (
              <div className="active-filters" role="group" aria-label="Active filters">
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    className="filter-chip"
                    onClick={chip.clear}
                    aria-label={`Remove filter ${chip.label}`}
                    style={{ touchAction: 'manipulation' }}
                  >
                    {chip.label} <span aria-hidden="true">×</span>
                  </button>
                ))}
                <button
                  type="button"
                  className="clear-filters-btn"
                  onClick={clearFilters}
                  style={{ touchAction: 'manipulation' }}
                >
                  Clear all
                </button>
              </div>
            )}

            <div className="grid-toolbar">
              <span className="grid-result-count" data-testid="result-count">
                Showing {result.total} {result.total === 1 ? 'track' : 'tracks'}
              </span>
              <div className="toolbar-controls">
                {favorites.size > 0 && (
                  <>
                    <button
                      type="button"
                      className="share-favorites-btn spotify-btn"
                      onClick={openSpotifyFavorites}
                      aria-label="Export favorites to Spotify"
                      title="Create a Spotify playlist from your favorites"
                      style={{ touchAction: 'manipulation' }}
                    >
                      Spotify ({favorites.size})
                    </button>
                    <button
                      type="button"
                      className="share-favorites-btn"
                      onClick={() => void shareFavoritesLink()}
                      title="Copy a link to your favorites"
                      style={{ touchAction: 'manipulation' }}
                    >
                      {shareNotice ?? `Share favorites (${favorites.size})`}
                    </button>
                  </>
                )}
                <label className="sort-label">
                  <span>Sort</span>
                  <select
                    className="sort-select"
                    value={filters.sortBy}
                    onChange={(event) => {
                      const next = event.target.value as SortMode;
                      if (next === 'shuffle') startShuffle();
                      else setSortBy(next);
                    }}
                    aria-label="Sort tracks"
                  >
                    <option value="created">Created Order</option>
                    <option value="views-desc">Most Viewed</option>
                    <option value="title-asc">Title A–Z</option>
                    <option value="title-desc">Title Z–A</option>
                    <option value="artist-asc">Artist A–Z</option>
                    <option value="shuffle">Shuffle</option>
                  </select>
                </label>
              </div>
            </div>

            {result.total === 0 ? (
              <p className="empty-state">No tracks match — try a different filter.</p>
            ) : filters.viewMode === 'folders' ? (
              <div className="folder-list">
                {folderGroups.map(({ folder, tracks }) => (
                  <FolderSection
                    key={folder.id}
                    folder={folder}
                    tracks={tracks}
                    onOpenFolder={(id) => {
                      setViewMode('grid');
                      setCategory(id);
                    }}
                    onPlay={handleCardPlay}
                    favorites={favorites}
                    onToggleFavorite={toggleFavorite}
                    onExportSpotify={openSpotifyExport}
                  />
                ))}
              </div>
            ) : (
              <>
                <div className="track-grid">
                  {visibleRefs.map((ref, index) => {
                    const track = resolveRef(ref);
                    return (
                      <TrackCard
                        key={track.id}
                        track={track}
                        onPlay={handleCardPlay}
                        favorite={favorites.has(track.id)}
                        onToggleFavorite={toggleFavorite}
                        onExportSpotify={openSpotifyExport}
                        priority={index === 0 ? 'high' : index < 4 ? 'auto' : 'lazy'}
                        active={track.id === activeTrackId}
                      />
                    );
                  })}
                </div>
                {hasMore && (
                  <div className="load-more-wrap" ref={loadMoreRef}>
                    <button
                      type="button"
                      className="load-more-btn"
                      onClick={loadMore}
                      style={{ touchAction: 'manipulation' }}
                    >
                      Load more ({result.total - visibleRefs.length} remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </main>
        </>
      )}

      {/* ── Footer ─────────────────────────────────────────────────────── */}
      <footer className="site-footer">
        <div className="footer-row">
          <span>Miguel Hub · {TOTAL_TRACK_COUNT.toLocaleString('en')} tracks</span>
          {!legal && (
            <span className="footer-row-actions">
              <button
                type="button"
                className="footer-link-btn"
                onClick={openWrapped}
                style={{ touchAction: 'manipulation' }}
              >
                Your Wrapped
              </button>
              <span>Click any card to play · / search · Ctrl+K commands · Space play</span>
            </span>
          )}
        </div>
        {storageBlocked && (
          <p className="storage-note">
            Browser storage is blocked, so favorites and settings will not persist on this device.
          </p>
        )}
        <nav className="footer-legal" aria-label="Legal">
          {LEGAL_NAV.map((item) => (
            <a
              key={item.slug}
              href={`/${item.slug}`}
              className={legal === item.slug ? 'footer-legal-active' : undefined}
              onClick={(event) => {
                event.preventDefault();
                navigateLegal(item.slug);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </footer>

      {shortsOpen && !legal && (
        <ShortsFeed
          tracks={REAL_TRACKS}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onClose={() => setShortsOpen(false)}
        />
      )}

      {gemsOpen && !legal && (
        <GemRoulette
          tracks={REAL_TRACKS}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onPlayGem={playGem}
          onClose={() => setGemsOpen(false)}
        />
      )}

      {paletteOpen && !legal && (
        <CommandPalette
          favoritesCount={favorites.size}
          onClose={() => setPaletteOpen(false)}
          onPlayTrack={handleCardPlay}
          onApplyQuery={handleApplyPaletteQuery}
          onOpenFolder={handleOpenPaletteFolder}
          onOpenGem={openGems}
          onOpenShorts={openShorts}
          onOpenWrapped={openWrapped}
          onRandomGem={playRandomGem}
          onShuffle={startShuffle}
          onClearFilters={clearFilters}
          onToggleView={() =>
            setViewMode(filters.viewMode === 'grid' ? 'folders' : 'grid')
          }
          onResetShortsTaste={handleResetShortsTaste}
        />
      )}

      {wrappedOpen && !legal && (
        <WrappedDialog
          stats={stats}
          favoritesCount={favorites.size}
          onPlayTrack={playFromWrapped}
          onReset={handleResetStats}
          onClose={() => setWrappedOpen(false)}
        />
      )}

      {roomOpen && !legal && (
        <RoomPanel auth={auth} room={room} onClose={() => setRoomOpen(false)} />
      )}

      {accountOpen && auth.user && !legal && (
        <AccountPanel auth={auth} profileApi={profileApi} onClose={() => setAccountOpen(false)} />
      )}

      {!legal && player.queue.length > 0 && (
        <PlayerDock
          queue={player.queue}
          index={player.index}
          playing={player.playing}
          expanded={player.expanded}
          playToken={player.playToken}
          onTogglePlay={togglePlay}
          onNext={handleNext}
          onPrev={handlePrev}
          onEnded={handleEnded}
          onToggleExpand={toggleExpand}
          onClose={closePlayer}
          onExportSpotify={openSpotifyExport}
        />
      )}

      {spotifyDialog && !legal && (
        <SpotifyExportDialog
          key={`${spotifyDialog.tracks.length}:${spotifyDialog.tracks[0]?.id ?? ''}:${spotifyDialog.defaultPlaylistName}`}
          tracks={spotifyDialog.tracks}
          defaultPlaylistName={spotifyDialog.defaultPlaylistName}
          spotify={spotify}
          onClose={() => setSpotifyDialog(null)}
        />
      )}
    </>
  );
}

