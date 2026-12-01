import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CATEGORIES, TRACKS, type Category, type Track } from './data/tracks';
import {
  LEGAL_NAV,
  LegalPage,
  isLegalSlug,
  type LegalSlug,
} from './pages/LegalPages';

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

type SortMode = 'default' | 'title-asc' | 'title-desc' | 'artist-asc';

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
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${track.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
            title={track.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
          />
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

function TrackCard({ track, onPlay }: { track: Track; onPlay: (t: Track) => void }) {
  return (
    <article
      className="track-card"
      onClick={() => onPlay(track)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onPlay(track);
        }
      }}
      role="button"
      aria-label={`Play ${track.title}`}
    >
      <div className="card-thumb">
        <img
          src={`https://i.ytimg.com/vi/${track.youtubeId}/mqdefault.jpg`}
          alt={track.title}
          loading="lazy"
          decoding="async"
        />
        <div className="card-play-btn" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <polygon points="5,3 19,12 5,21" />
          </svg>
        </div>
      </div>
      <div className="card-body">
        <p className="card-title">{track.title}</p>
        <p className="card-artist">{track.artist}</p>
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

// ─── Main App ─────────────────────────────────────────────────────────────

const PAGE_SIZE = 48;
const PLAY_ALL_INITIAL = 6;
const PLAY_ALL_DEFAULT_CAP = 32;

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortMode>('default');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [activeTrack, setActiveTrack] = useState<Track | null>(null);
  const [playAllTracks, setPlayAllTracks] = useState<Track[]>([]);
  const [playAllActiveCount, setPlayAllActiveCount] = useState(0);
  const [playAllCap, setPlayAllCap] = useState(PLAY_ALL_DEFAULT_CAP);
  const [legal, navigateLegal] = useLegalRoute();
  const loadMoreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [activeCategory, query, sortBy]);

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

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { all: TRACKS.length };
    for (const t of TRACKS) {
      map[t.category] = (map[t.category] ?? 0) + 1;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = TRACKS.filter((t) => {
      const matchCat = activeCategory === 'all' || t.category === activeCategory;
      const matchQ =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.artist.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q));
      return matchCat && matchQ;
    });

    if (sortBy === 'title-asc') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortBy === 'title-desc') {
      return [...list].sort((a, b) => b.title.localeCompare(a.title));
    }
    if (sortBy === 'artist-asc') {
      return [...list].sort((a, b) => a.artist.localeCompare(b.artist));
    }
    return list;
  }, [activeCategory, query, sortBy]);

  const visibleTracks = useMemo(
    () => filtered.slice(0, visibleCount),
    [filtered, visibleCount],
  );

  useEffect(() => {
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
  }, [visibleCount, filtered.length]);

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
          <span className="track-count">{TRACKS.length} tracks</span>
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

          {/* ── Category filter ────────────────────────────────────────────── */}
          <nav className="cat-nav" aria-label="Filter by category">
            <div className="cat-nav-inner">
              <button
                type="button"
                className={`cat-btn ${activeCategory === 'all' ? 'cat-btn-active' : ''}`}
                onClick={() => setActiveCategory('all')}
                style={{ touchAction: 'manipulation' }}
              >
                All <span className="cat-count">{categoryCounts.all}</span>
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`cat-btn ${activeCategory === cat.id ? 'cat-btn-active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                  style={{ touchAction: 'manipulation' }}
                >
                  {cat.label} <span className="cat-count">{categoryCounts[cat.id] ?? 0}</span>
                </button>
              ))}
            </div>
          </nav>

          {/* ── Grid ───────────────────────────────────────────────────────── */}
          <main className="grid-section" id="vault">
            <div className="grid-toolbar">
              <span className="grid-result-count">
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
                      setActiveTrack(null);
                      setPlayAllCap(PLAY_ALL_DEFAULT_CAP);
                      setPlayAllTracks(filtered);
                      setPlayAllActiveCount(Math.min(PLAY_ALL_INITIAL, filtered.length));
                    }}
                    disabled={filtered.length === 0}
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
                    onChange={(e) => setSortBy(e.target.value as SortMode)}
                    aria-label="Sort tracks"
                  >
                    <option value="default">Curated Order</option>
                    <option value="title-asc">Title A–Z</option>
                    <option value="title-desc">Title Z–A</option>
                    <option value="artist-asc">Artist A–Z</option>
                  </select>
                </label>
              </div>
            </div>

            {filtered.length === 0 ? (
              <p className="empty-state">No tracks match — try a different filter.</p>
            ) : (
              <>
                <div className="track-grid">
                  {visibleTracks.map((t) => (
                    <TrackCard key={t.id} track={t} onPlay={setActiveTrack} />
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
