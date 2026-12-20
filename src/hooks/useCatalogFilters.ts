import { useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react';
import {
  COLLECTIONS,
  FOLDER_MAP,
  SUBFILTERS,
  type Category,
  type CollectionId,
  type SubFilterId,
} from '../data/tracks';
import {
  COLLECTION_COUNTS,
  FOLDER_COUNTS,
  queryCatalog,
  type CatalogResult,
  type SortMode,
  type SourceFilter,
  type TrackRef,
} from '../catalog/catalog';

export type ViewMode = 'grid' | 'folders';

export interface FilterState {
  collection: CollectionId;
  category: Category | 'all';
  subFilter: SubFilterId;
  source: SourceFilter;
  query: string;
  sortBy: SortMode;
  viewMode: ViewMode;
  shuffleSeed: number;
}

export const PAGE_SIZE = 48;
export const DEFAULT_SORT: SortMode = 'views-desc';

const COLLECTION_IDS = new Set<string>(COLLECTIONS.map((item) => item.id));
const SUBFILTER_IDS = new Set<string>(SUBFILTERS.map((item) => item.id));
const SORT_MODES = new Set<string>([
  'created',
  'views-desc',
  'title-asc',
  'title-desc',
  'artist-asc',
  'shuffle',
]);
const SOURCE_MODES = new Set<string>(['all', 'videos', 'synthetic']);

export const DEFAULT_FILTERS: FilterState = {
  collection: 'all',
  category: 'all',
  subFilter: 'all',
  source: 'all',
  query: '',
  sortBy: DEFAULT_SORT,
  viewMode: 'grid',
  shuffleSeed: 1,
};

function homePath(): boolean {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname;
  return path === '/' || path === '' || path === '/index.html';
}

/** Parse shareable filter state from `?folder=...&q=...&sort=...`. */
export function parseFiltersFromUrl(search: string): FilterState {
  const params = new URLSearchParams(search);
  const pick = (key: string, allowed: Set<string>) => {
    const value = params.get(key);
    return value && allowed.has(value) ? value : null;
  };

  const collection = pick('collection', COLLECTION_IDS) as CollectionId | null;
  const folder = params.get('folder');
  const category = folder && folder in FOLDER_MAP ? (folder as Category) : 'all';
  const sub = pick('sub', SUBFILTER_IDS) as SubFilterId | null;
  const sort = pick('sort', SORT_MODES) as SortMode | null;
  const source = pick('source', SOURCE_MODES) as SourceFilter | null;
  const view = pick('view', new Set(['grid', 'folders'])) as ViewMode | null;
  const seedRaw = Number(params.get('seed'));
  const shuffleSeed = Number.isFinite(seedRaw) && seedRaw > 0 ? Math.floor(seedRaw) : 1;

  return {
    collection: collection ?? 'all',
    category,
    subFilter: sub ?? 'all',
    source: source ?? 'all',
    query: params.get('q') ?? '',
    sortBy: sort ?? DEFAULT_SORT,
    viewMode: view ?? 'grid',
    shuffleSeed,
  };
}

function writeFiltersToUrl(state: FilterState): void {
  if (!homePath()) return;
  const params = new URLSearchParams(window.location.search);

  const setOrDelete = (key: string, value: string, defaultValue: string) => {
    if (value && value !== defaultValue) params.set(key, value);
    else params.delete(key);
  };

  setOrDelete('collection', state.collection, DEFAULT_FILTERS.collection);
  setOrDelete('folder', state.category, DEFAULT_FILTERS.category);
  setOrDelete('sub', state.subFilter, DEFAULT_FILTERS.subFilter);
  setOrDelete('source', state.source, DEFAULT_FILTERS.source);
  setOrDelete('q', state.query.trim(), DEFAULT_FILTERS.query);
  setOrDelete('sort', state.sortBy, DEFAULT_FILTERS.sortBy);
  setOrDelete('view', state.viewMode, DEFAULT_FILTERS.viewMode);
  if (state.sortBy === 'shuffle' && state.shuffleSeed > 1) {
    params.set('seed', String(state.shuffleSeed));
  } else {
    params.delete('seed');
  }

  const search = params.toString();
  const next = `${window.location.pathname}${search ? `?${search}` : ''}${window.location.hash}`;
  const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (next !== current) {
    window.history.replaceState(window.history.state, '', next);
  }
}

export interface CatalogFiltersApi {
  filters: FilterState;
  result: CatalogResult;
  visibleRefs: readonly TrackRef[];
  visibleCount: number;
  hasMore: boolean;
  loadMore: () => void;
  collectionCounts: Record<string, number>;
  folderCounts: Record<string, number>;
  setCollection: (collection: CollectionId) => void;
  setCategory: (category: Category | 'all') => void;
  setSubFilter: (subFilter: SubFilterId) => void;
  setSource: (source: SourceFilter) => void;
  setQuery: (query: string) => void;
  setSortBy: (sortBy: SortMode) => void;
  setViewMode: (viewMode: ViewMode) => void;
  startShuffle: () => void;
  clearFilters: () => void;
}

export function useCatalogFilters(favorites: ReadonlySet<string>): CatalogFiltersApi {
  const [filters, setFilters] = useState<FilterState>(() =>
    typeof window !== 'undefined'
      ? parseFiltersFromUrl(window.location.search)
      : { ...DEFAULT_FILTERS },
  );
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const deferredQuery = useDeferredValue(filters.query);

  // Keep the URL shareable/restorable without polluting history on every key.
  useEffect(() => {
    writeFiltersToUrl(filters);
  }, [filters]);

  // Browser back/forward restores the filter state from the URL.
  useEffect(() => {
    const onPop = () => setFilters(parseFiltersFromUrl(window.location.search));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const update = useCallback((patch: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  }, []);

  const setCollection = useCallback(
    (collection: CollectionId) => update({ collection, category: 'all' }),
    [update],
  );
  const setCategory = useCallback((category: Category | 'all') => update({ category }), [update]);
  const setSubFilter = useCallback((subFilter: SubFilterId) => update({ subFilter }), [update]);
  const setSource = useCallback((source: SourceFilter) => update({ source }), [update]);
  const setQuery = useCallback((query: string) => update({ query }), [update]);
  const setSortBy = useCallback(
    (sortBy: SortMode) => {
      setFilters((prev) =>
        sortBy === 'shuffle'
          ? { ...prev, sortBy, shuffleSeed: prev.shuffleSeed + 1 }
          : { ...prev, sortBy },
      );
    },
    [],
  );
  const setViewMode = useCallback((viewMode: ViewMode) => update({ viewMode }), [update]);
  const startShuffle = useCallback(() => {
    setFilters((prev) => ({ ...prev, shuffleSeed: prev.shuffleSeed + 1, sortBy: 'shuffle' }));
  }, []);
  const clearFilters = useCallback(() => {
    setFilters((prev) => ({
      ...prev,
      collection: 'all',
      category: 'all',
      subFilter: 'all',
      source: 'all',
      query: '',
    }));
  }, []);

  const result = useMemo(
    () =>
      queryCatalog({
        collection: filters.collection,
        category: filters.category,
        subFilter: filters.subFilter,
        source: filters.source,
        query: deferredQuery,
        sortBy: filters.sortBy,
        shuffleSeed: filters.shuffleSeed,
        favorites,
      }),
    [
      deferredQuery,
      favorites,
      filters.category,
      filters.collection,
      filters.shuffleSeed,
      filters.sortBy,
      filters.source,
      filters.subFilter,
    ],
  );

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [
    filters.category,
    filters.collection,
    filters.query,
    filters.sortBy,
    filters.source,
    filters.subFilter,
    filters.viewMode,
    filters.shuffleSeed,
  ]);

  const visibleRefs = useMemo(
    () => result.refs.slice(0, visibleCount),
    [result.refs, visibleCount],
  );

  const loadMore = useCallback(() => {
    setVisibleCount((count) => Math.min(count + PAGE_SIZE, result.total));
  }, [result.total]);

  const collectionCounts = useMemo<Record<string, number>>(
    () => ({ ...COLLECTION_COUNTS, favorites: favorites.size }),
    [favorites],
  );

  return {
    filters,
    result,
    visibleRefs,
    visibleCount,
    hasMore: visibleCount < result.total,
    loadMore,
    collectionCounts,
    folderCounts: FOLDER_COUNTS,
    setCollection,
    setCategory,
    setSubFilter,
    setSource,
    setQuery,
    setSortBy,
    setViewMode,
    startShuffle,
    clearFilters,
  };
}
