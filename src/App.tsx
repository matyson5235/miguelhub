import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import {
  COLLECTIONS,
  FOLDERS,
  SUBFILTERS,
  TRACKS,
  matchesSubFilter,
  type Category,
  type CollectionId,
  type FolderMeta,
  type SubFilterId,
  type Track,
} from './data/tracks';
import {
  CURATED_FOLDER_TRACK_IDS,
  isTrackInCuratedFolder,
} from './data/curated-folders';
import { TRACK_VIEWS } from './data/track-views';
import {
  LEGAL_NAV,
  LegalPage,
  isLegalSlug,
  type LegalSlug,
} from './pages/LegalPages';
import { useAuth } from './auth/useAuth';
import { useRoom } from './rooms/useRoom';
import { db, isFirebaseConfigured } from './lib/firebase';
import { onValue, ref, set } from 'firebase/database';
import { RoomPanel } from './components/RoomPanel';
import { SyntheticPreview } from './components/SyntheticPreview';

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

type SortMode = 'created' | 'views-desc' | 'title-asc' | 'title-desc' | 'artist-asc' | 'shuffle';
type ViewMode = 'grid' | 'folders';

const VIEW_FORMAT = new Intl.NumberFormat('en', {
  notation: 'compact',
  maximumFractionDigits: 1,
});

function formatViews(views: number): string {
  return VIEW_FORMAT.format(views);
}

function viewsOf(track: Track): number {
  return TRACK_VIEWS.get(track.youtubeId) ?? -1;
}

/** Stable color seed for fictional track thumbnails. */
function hashCode(value: string): number {
  let h = 0;
  for (let i = 0; i < value.length; i += 1) {
    h = (Math.imul(h, 31) + value.charCodeAt(i)) >>> 0;
  }
  return h;
}

/** Small deterministic PRNG so a shuffle order stays stable across re-renders. */
function seededOrder(seed: number) {
  return (a: Track, b: Track) => {
    const hash = (track: Track) => {
      let h = seed ^ 0x9e3779b9;
      for (let i = 0; i < track.id.length; i += 1) {
        h = Math.imul(h ^ track.id.charCodeAt(i), 0x85ebca6b);
        h ^= h >>> 13;
      }
      return h >>> 0;
    };
    return hash(a) - hash(b);
  };
}

// ─── YouTube embed modal ───────────────────────────────────────────────────

function YTModal({ track, onClose }: { track: Track; onClose: () => void }) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      ref={overlayRef}
      className="modal-overlay"
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={track.title}
    >
      <div className="modal-box">
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close"
          type="button"
          style={{ touchAction: 'manipulation' }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <div className="modal-meta">
          <p className="modal-title">{track.title}</p>
          <p className="modal-artist">{track.artist}</p>
        </div>
        <div className="embed-wrap">
          {track.synthetic ? (
            <SyntheticPreview track={track} />
          ) : (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${track.youtubeId}?autoplay=1&playsinline=1&rel=0&modestbranding=1`}
              title={track.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
            />
          )}
        </div>
        <div className="modal-tags">
          {track.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Track card ───────────────────────────────────────────────────────────

function TrackCard({
  track,
  onPlay,
  favorite,
  onToggleFavorite,
  priority = 'lazy',
}: {
  track: Track;
  onPlay: (t: Track) => void;
  favorite: boolean;
  onToggleFavorite: (id: string) => void;
  priority?: 'high' | 'auto' | 'lazy';
}) {
  const views = TRACK_VIEWS.get(track.youtubeId);
  return (
    <article className="track-card" data-testid="track-card" onClick={() => onPlay(track)}>
      <div className="card-thumb">
        <button
          type="button"
          className="card-open"
          aria-label={`Play ${track.title}`}
          onClick={(e) => {
            e.stopPropagation();
            onPlay(track);
          }}
        >
          {track.synthetic ? (
            <div
              className="card-thumb-synth"
              aria-hidden="true"
              style={{
                background: `linear-gradient(135deg, hsl(${hashCode(track.id) % 360} 65% 24%), hsl(${(hashCode(track.id) >>> 5) % 360} 70% 8%))`,
              }}
            >
              <span>{track.title.split(' ')[0]}</span>
            </div>
          ) : (
            <img
              src={`https://i.ytimg.com/vi_webp/${track.youtubeId}/mqdefault.webp`}
              alt=""
              width={320}
              height={180}
              loading={priority === 'lazy' ? 'lazy' : 'eager'}
              fetchPriority={
                priority === 'high' ? 'high' : priority === 'auto' ? 'auto' : 'low'
              }
              decoding="async"
              onError={(e) => {
                const img = e.currentTarget;
                if (img.dataset.fallback) return;
                img.dataset.fallback = '1';
                img.src = `https://i.ytimg.com/vi/${track.youtubeId}/mqdefault.jpg`;
              }}
            />
          )}
          <span className="card-play-btn" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <polygon points="5,3 19,12 5,21" />
            </svg>
          </span>
        </button>
        <button
          type="button"
          className={`fav-btn ${favorite ? 'fav-btn-active' : ''}`}
          aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(track.id);
          }}
          style={{ touchAction: 'manipulation' }}
        >
          {favorite ? '★' : '☆'}
        </button>
      </div>
      <div className="card-body">
        <p className="card-title">{track.title}</p>
        <p className="card-artist">
          {track.artist}
          {views != null ? ` · ${formatViews(views)} views` : ''}
        </p>
        <div className="card-tags">
          {track.tags.slice(0, 2).map((t) => (
            <span key={t} className="tag tag-sm">
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

// ─── Folders view ─────────────────────────────────────────────────────────

function FolderSection({
  folder,
  tracks,
  total,
  onOpenFolder,
  onPlay,
  favorites,
  onToggleFavorite,
}: {
  folder: FolderMeta;
  tracks: Track[];
  total: number;
  onOpenFolder: (id: Category) => void;
  onPlay: (t: Track) => void;
  favorites: Set<string>;
  onToggleFavorite: (id: string) => void;
}) {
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
          />
        ))}
      </div>
    </section>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────

const PAGE_SIZE = 48;
const PLAY_ALL_INITIAL = 6;
const PLAY_ALL_DEFAULT_CAP = 32;

// Catalog-wide counts are static, so compute them once at module load instead
// of looping over 12k+ tracks on the first render.
const BASE_COLLECTION_COUNTS: Record<string, number> = (() => {
  const idsByCollection: Record<string, Set<string>> = {
    all: new Set(TRACKS.map((track) => track.id)),
  };
  for (const track of TRACKS) {
    for (const folder of FOLDERS) {
      if (
        track.category !== folder.id &&
        !isTrackInCuratedFolder(folder.id, track.id)
      ) {
        continue;
      }
      (idsByCollection[folder.collection] ??= new Set<string>()).add(track.id);
    }
  }
  const counts: Record<string, number> = {};
  for (const [collectionId, ids] of Object.entries(idsByCollection)) {
    counts[collectionId] = ids.size;
  }
  return counts;
})();

const FOLDER_COUNTS: Record<string, number> = (() => {
  const map: Record<string, number> = {};
  for (const track of TRACKS) {
    map[track.category] = (map[track.category] ?? 0) + 1;
  }
  for (const folderId of Object.keys(CURATED_FOLDER_TRACK_IDS)) {
    const ids = new Set<string>();
    for (const track of TRACKS) {
      if (
        track.category === folderId ||
        isTrackInCuratedFolder(folderId, track.id)
      ) {
        ids.add(track.id);
      }
    }
    map[folderId] = ids.size;
  }
  return map;
})();

export default function App() {
    const [collection, setCollection] = useState<CollectionId>('all');
  const auth = useAuth();
  const room = useRoom(auth.user);
  const [favorites, setFavorites] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem('miguelhub.favorites');
      return new Set(raw ? (JSON.parse(raw) as string[]) : []);
    } catch {
      return new Set();
    }
  });

    const uid = auth.user?.uid ?? null;

  const toggleFavorite = useCallback(
    (id: string) => {
      setFavorites((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);

        if (uid && db) {
          const obj: Record<string, true> = {};
          for (const item of next) obj[item] = true;
          void set(ref(db, `users/${uid}/favorites`), Object.keys(obj).length ? obj : null);
        } else {
          try {
            localStorage.setItem('miguelhub.favorites', JSON.stringify([...next]));
          } catch {
            // Storage may be blocked.
          }
        }
        return next;
      });
    },
    [uid],
  );

  // Load favorites from Firebase for the signed-in user.
  useEffect(() => {
    if (!uid || !db) return;
    const favRef = ref(db, `users/${uid}/favorites`);
    const unsubscribe = onValue(favRef, (snapshot) => {
      if (!snapshot.exists()) {
        // Migrate any local favorites into the account once.
        let local: string[] = [];
        try {
          local = JSON.parse(localStorage.getItem('miguelhub.favorites') || '[]');
        } catch {
          local = [];
        }
        if (local.length) {
          const obj: Record<string, true> = {};
          for (const id of local) obj[id] = true;
          void set(favRef, obj);
        } else {
          setFavorites(new Set());
        }
        return;
      }
      const value = snapshot.val() as Record<string, boolean> | null;
      setFavorites(new Set(value ? Object.keys(value) : []));
    });
    return () => unsubscribe();
  }, [uid]);

  // Fall back to browser storage when signed out.
  useEffect(() => {
    if (uid || !isFirebaseConfigured) return;
    try {
      const raw = localStorage.getItem('miguelhub.favorites');
      setFavorites(new Set(raw ? (JSON.parse(raw) as string[]) : []));
    } catch {
      setFavorites(new Set());
    }
  }, [uid]);
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');
  const [subFilter, setSubFilter] = useState<SubFilterId>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [sortBy, setSortBy] = useState<SortMode>('created');
  const [shuffleSeed, setShuffleSeed] = useState(1);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [activeTrack, setActiveTrack] = useState<Track | null>(null);
  const [playAllTracks, setPlayAllTracks] = useState<Track[]>([]);
  const [playAllActiveCount, setPlayAllActiveCount] = useState(0);
  const [playAllCap, setPlayAllCap] = useState(PLAY_ALL_DEFAULT_CAP);
  const [legal, navigateLegal] = useLegalRoute();
    const [roomOpen, setRoomOpen] = useState(false);
  const inRoom = room.status === 'in-room';
  const loadMoreRef = useRef<HTMLDivElement>(null);

  // In a room a card adds to the shared queue; alone it opens the player.
  const handleCardPlay = (track: Track) => {
    if (inRoom && auth.user) {
      setRoomOpen(true);
      void room.addTrack(track, auth.user);
      return;
    }
    setActiveTrack(track);
  };

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [activeCategory, collection, query, sortBy, subFilter, viewMode]);

  useEffect(() => {
    if (playAllTracks.length === 0) {
      setPlayAllActiveCount(0);
      return;
    }
    const target = Math.min(playAllTracks.length, playAllCap);
    if (playAllActiveCount >= target) return;

    const timer = window.setTimeout(() => {
      setPlayAllActiveCount((c) => Math.min(c + 2, target));
    }, 250);
    return () => window.clearTimeout(timer);
  }, [playAllTracks.length, playAllActiveCount, playAllCap]);

  // Collections can overlap (a curated folder overlays its source folders),
  // so counts come from the precomputed unique-id sets; favorites is dynamic.
  const collectionCounts = useMemo<Record<string, number>>(
    () => ({ ...BASE_COLLECTION_COUNTS, favorites: favorites.size }),
    [favorites],
  );
  const folderCounts = FOLDER_COUNTS;

  const visibleFolders = useMemo(
    () =>
      collection === 'favorites'
        ? []
        : FOLDERS.filter(
            (folder) => collection === 'all' || folder.collection === collection,
          ).filter((folder) => (folderCounts[folder.id] ?? 0) > 0),
    [collection, folderCounts],
  );

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    const list = TRACKS.filter((t) => {
      const inCollection =
        collection === 'all' ||
        (collection === 'favorites' && favorites.has(t.id)) ||
        FOLDERS.some(
          (f) =>
            f.collection === collection &&
            (f.id === t.category || isTrackInCuratedFolder(f.id, t.id)),
        );
      const inCategory =
        activeCategory === 'all' ||
        t.category === activeCategory ||
        isTrackInCuratedFolder(activeCategory, t.id);
      const matchQ =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.artist.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q));
      return inCollection && inCategory && matchQ && matchesSubFilter(t, subFilter);
    });

    if (sortBy === 'views-desc') {
      return [...list].sort((a, b) => viewsOf(b) - viewsOf(a));
    }
    if (sortBy === 'title-asc') return [...list].sort((a, b) => a.title.localeCompare(b.title));
    if (sortBy === 'title-desc') return [...list].sort((a, b) => b.title.localeCompare(a.title));
    if (sortBy === 'artist-asc') return [...list].sort((a, b) => a.artist.localeCompare(b.artist));
    if (sortBy === 'shuffle') return [...list].sort(seededOrder(shuffleSeed));
    return list;
  }, [activeCategory, collection, deferredQuery, sortBy, shuffleSeed, subFilter, favorites]);

  const visibleTracks = useMemo(
    () => filtered.slice(0, visibleCount),
    [filtered, visibleCount],
  );

  const folderGroups = useMemo(
    () =>
      visibleFolders
        // A curated crate is an overlay over folders that are already listed
        // here, so rendering it too would show the same card twice.
        .filter((folder) => !(folder.id in CURATED_FOLDER_TRACK_IDS))
        .map((folder) => ({
          folder,
          tracks: filtered.filter((t) => t.category === folder.id),
        }))
        .filter((group) => group.tracks.length > 0),
    [filtered, visibleFolders],
  );

  useEffect(() => {
    if (viewMode === 'folders') return;
    const el = loadMoreRef.current;
    if (!el || visibleCount >= filtered.length || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((c) => Math.min(c + PAGE_SIZE, filtered.length));
        }
      },
      { rootMargin: '300px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visibleCount, filtered.length, viewMode]);

  const selectCollection = (next: CollectionId) => {
    setCollection(next);
    setActiveCategory('all');
    setPlayAllTracks([]);
    setPlayAllActiveCount(0);
  };

  const selectCategory = (next: Category | 'all') => {
    setActiveCategory(next);
    setPlayAllTracks([]);
    setPlayAllActiveCount(0);
  };

  const startShuffle = () => {
    setShuffleSeed((s) => s + 1);
    setSortBy('shuffle');
  };

  return (
    <>
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <header className="site-header">
        <div className="header-inner">
          <a
            href="/"
            className="brand"
            id="top"
            onClick={(e) => {
              e.preventDefault();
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
            <span className="track-count">{TRACKS.length} tracks</span>
            {auth.configured &&
              (auth.user ? (
                <button
                  type="button"
                  className="auth-chip"
                  onClick={() => void auth.signOut()}
                  title="Sign out"
                  style={{ touchAction: 'manipulation' }}
                >
                  {auth.user.displayName?.split(' ')[0] ?? 'Signed in'}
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
              onClick={() => setRoomOpen((open) => !open)}
              style={{ touchAction: 'manipulation' }}
            >
              {inRoom ? `Room ${room.code}` : 'Play together'}
            </button>
          </div>
        </div>
      </header>

      {legal ? (
        <LegalPage slug={legal} onNavigate={navigateLegal} />
      ) : (
        <>
          {/* ── Hero ───────────────────────────────────────────────────────── */}
          <section className="hero">
            <h1 className="hero-title" style={{ marginBottom: '24px' }}>Miguel Hub</h1>
            <div className="search-wrap">
              <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                className="search-input"
                type="search"
                placeholder="Search tracks, artists, tags…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search tracks"
              />
            </div>
          </section>

          {/* ── Collections (tier 1) ───────────────────────────────────────── */}
          <nav className="collection-nav" aria-label="Filter by collection">
            <div className="collection-nav-inner">
              {COLLECTIONS.map((col) => (
                <button
                  key={col.id}
                  type="button"
                  className={`collection-pill ${collection === col.id ? 'collection-pill-active' : ''}`}
                  onClick={() => selectCollection(col.id)}
                  style={{ touchAction: 'manipulation' }}
                >
                  {col.label} <span className="cat-count">{collectionCounts[col.id] ?? 0}</span>
                </button>
              ))}
            </div>
          </nav>

          {/* ── Folders (tier 2) ───────────────────────────────────────────── */}
          <nav className="cat-nav" aria-label="Filter by folder">
            <div className="cat-nav-inner">
              <button
                type="button"
                className={`cat-btn ${activeCategory === 'all' ? 'cat-btn-active' : ''}`}
                onClick={() => selectCategory('all')}
                style={{ touchAction: 'manipulation' }}
              >
                All {collection === 'all' ? 'Folders' : 'in view'}
                <span className="cat-count">{collectionCounts[collection] ?? 0}</span>
              </button>
              {visibleFolders.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`cat-btn ${activeCategory === cat.id ? 'cat-btn-active' : ''}`}
                  onClick={() => selectCategory(cat.id)}
                  style={{ touchAction: 'manipulation' }}
                >
                  {cat.label} <span className="cat-count">{folderCounts[cat.id] ?? 0}</span>
                </button>
              ))}
            </div>
          </nav>

          {/* ── Grid ───────────────────────────────────────────────────────── */}
          <main className="grid-section" id="vault">
            <div className="filter-bar">
              <div className="subfilter-chips" role="group" aria-label="Filter by speed or format">
                {SUBFILTERS.map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    className={`subfilter-chip ${subFilter === chip.id ? 'subfilter-chip-active' : ''}`}
                    aria-label={`Filter: ${chip.label}`}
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
                  className={`view-toggle-btn ${viewMode === 'grid' ? 'view-toggle-btn-active' : ''}`}
                  aria-label="Grid view"
                  onClick={() => setViewMode('grid')}
                  style={{ touchAction: 'manipulation' }}
                >
                  Grid
                </button>
                <button
                  type="button"
                  className={`view-toggle-btn ${viewMode === 'folders' ? 'view-toggle-btn-active' : ''}`}
                  aria-label="Folders view"
                  onClick={() => setViewMode('folders')}
                  style={{ touchAction: 'manipulation' }}
                >
                  Folders
                </button>
              </div>
            </div>

            <div className="grid-toolbar">
              <span className="grid-result-count" data-testid="result-count">
                Showing {filtered.length} {filtered.length === 1 ? 'track' : 'tracks'}
              </span>
              <div className="toolbar-controls">
                {playAllTracks.length > 0 ? (
                  <button
                    type="button"
                    className="play-all-btn play-all-btn-active"
                    onClick={() => {
                      setPlayAllTracks([]);
                      setPlayAllActiveCount(0);
                    }}
                    style={{ touchAction: 'manipulation' }}
                  >
                    Stop All ({playAllActiveCount})
                  </button>
                ) : (
                  <button
                    type="button"
                    className="play-all-btn"
                    onClick={() => {
                      const embeddable = filtered.filter((track) => !track.synthetic);
                      setActiveTrack(null);
                      setPlayAllCap(PLAY_ALL_DEFAULT_CAP);
                      setPlayAllTracks(embeddable);
                      setPlayAllActiveCount(
                        Math.min(PLAY_ALL_INITIAL, embeddable.length),
                      );
                    }}
                    disabled={!filtered.some((track) => !track.synthetic)}
                    style={{ touchAction: 'manipulation' }}
                  >
                    Play All
                  </button>
                )}
                <label className="sort-label">
                  <span>Sort</span>
                  <select
                    className="sort-select"
                    value={sortBy}
                    onChange={(e) => {
                      const next = e.target.value as SortMode;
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

            {filtered.length === 0 ? (
              <p className="empty-state">No tracks match — try a different filter.</p>
            ) : viewMode === 'folders' ? (
              <div className="folder-list">
                {folderGroups.map(({ folder, tracks }) => (
                  <FolderSection
                    key={folder.id}
                    folder={folder}
                    tracks={tracks}
                    total={tracks.length}
                    onOpenFolder={(id) => {
                      setViewMode('grid');
                      selectCategory(id);
                    }}
                    onPlay={handleCardPlay}
                    favorites={favorites}
                    onToggleFavorite={toggleFavorite}
                  />
                ))}
              </div>
            ) : (
              <>
                <div className="track-grid">
                  {visibleTracks.map((t, index) => (
                    <TrackCard
                      key={t.id}
                      track={t}
                      onPlay={handleCardPlay}
                      favorite={favorites.has(t.id)}
                      onToggleFavorite={toggleFavorite}
                      priority={index === 0 ? 'high' : index < 4 ? 'auto' : 'lazy'}
                    />
                  ))}
                </div>
                {visibleCount < filtered.length && (
                  <div className="load-more-wrap" ref={loadMoreRef}>
                    <button
                      type="button"
                      className="load-more-btn"
                      onClick={() => setVisibleCount((c) => Math.min(c + PAGE_SIZE, filtered.length))}
                      style={{ touchAction: 'manipulation' }}
                    >
                      Load more ({filtered.length - visibleCount} remaining)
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
          <span>Miguel Hub · {TRACKS.length} tracks</span>
          {!legal && <span>Click any card to play</span>}
        </div>
        <nav className="footer-legal" aria-label="Legal">
          {LEGAL_NAV.map((item) => (
            <a
              key={item.slug}
              href={`/${item.slug}`}
              className={legal === item.slug ? 'footer-legal-active' : undefined}
              onClick={(e) => {
                e.preventDefault();
                navigateLegal(item.slug);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </footer>

      {roomOpen && !legal && (
        <RoomPanel auth={auth} room={room} onClose={() => setRoomOpen(false)} />
      )}

      {/* ── Modal ──────────────────────────────────────────────────────── */}
      {activeTrack && !legal && (
        <YTModal track={activeTrack} onClose={() => setActiveTrack(null)} />
      )}

      {/* ── Play All Concurrent Embeds ─────────────────────────────────── */}
      {playAllTracks.length > 0 && !legal && (
        <section className="play-all-panel" aria-label="Playing all tracks">
          <div className="play-all-panel-header">
            <span>
              Playing <strong>{playAllActiveCount}</strong> of{' '}
              <strong>{playAllTracks.length}</strong> tracks
            </span>
            <div className="toolbar-controls">
              {playAllActiveCount < playAllTracks.length &&
                playAllCap < playAllTracks.length && (
                  <button
                    type="button"
                    className="load-more-btn"
                    style={{ padding: '6px 12px', touchAction: 'manipulation' }}
                    onClick={() =>
                      setPlayAllCap((c) => Math.min(c + 12, playAllTracks.length))
                    }
                  >
                    +12 More
                  </button>
                )}
              <button
                type="button"
                className="play-all-btn play-all-btn-active"
                onClick={() => {
                  setPlayAllTracks([]);
                  setPlayAllActiveCount(0);
                }}
                style={{ touchAction: 'manipulation' }}
              >
                Stop All
              </button>
            </div>
          </div>
          <div className="play-all-rack">
            {playAllTracks.slice(0, playAllActiveCount).map((t) => (
              <iframe
                key={`all-${t.id}`}
                src={`https://www.youtube.com/embed/${t.youtubeId}?autoplay=1&enablejsapi=1&playsinline=1&controls=0&rel=0`}
                title={t.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                onLoad={(e) => {
                  try {
                    e.currentTarget.contentWindow?.postMessage(
                      JSON.stringify({ event: 'command', func: 'playVideo', args: [] }),
                      '*',
                    );
                  } catch {
                    // ignore cross-origin postMessage errors
                  }
                }}
              />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
