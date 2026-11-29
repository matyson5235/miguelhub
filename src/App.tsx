import { Disc3, SlidersHorizontal, Upload } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { AudioTransport } from './audio/AudioTransport';
import { MontagemSynthEngine } from './audio/MontagemSynthEngine';
import {
  renderCustomBufferToWavBlob,
  renderVariantToWavBlob,
} from './audio/WavExporter';
import { CatalogEngine } from './catalog/CatalogEngine';
import { DeckPlayerBar } from './components/DeckPlayerBar';
import { FxRackDrawer } from './components/FxRackDrawer';
import { ShowcaseStage } from './components/ShowcaseStage';
import { VaultBrowser, type VaultViewMode } from './components/VaultBrowser';
import type {
  CatalogFilter,
  Crate,
  CustomAudioSlot,
  EditPresetId,
  FxRackState,
  SavedFxPreset,
  TrackVariant,
} from './domain/types';
import { CrateStorage, type StorageLike } from './storage/CrateStorage';

export interface AppProps {
  transport?: AudioTransport;
  storage?: StorageLike;
}

const HOTKEY_PRESETS: readonly EditPresetId[] = [
  'original',
  'slowed',
  'super-slowed',
  'bass-boosted',
  'overdrive',
  '8d-spatial',
];

export default function App({ transport: injectedTransport, storage }: AppProps) {
  const catalog = useMemo(() => new CatalogEngine(), []);
  const stats = useMemo(() => catalog.getStats(), [catalog]);
  const presets = useMemo(() => catalog.getPresets(), [catalog]);
  const featuredDrops = useMemo(() => catalog.getFeaturedDrops(), [catalog]);

  const store = useMemo(() => new CrateStorage(storage), [storage]);

  const ownedTransportRef = useRef<AudioTransport | null>(null);
  const transport = useMemo(() => {
    if (injectedTransport) return injectedTransport;
    if (!ownedTransportRef.current) {
      ownedTransportRef.current = new MontagemSynthEngine();
    }
    return ownedTransportRef.current;
  }, [injectedTransport]);

  useEffect(() => {
    return () => {
      if (ownedTransportRef.current) {
        ownedTransportRef.current.dispose();
        ownedTransportRef.current = null;
      }
    };
  }, []);

  const initialVariant = useMemo(
    () =>
      catalog.getVariantById('montagem-neck-hurt__super-slowed') ??
      catalog.queryVariants({})[0],
    [catalog],
  );

  const [activeVariant, setActiveVariant] = useState<TrackVariant>(initialVariant);
  const [activeCustom, setActiveCustom] = useState<{
    slot: CustomAudioSlot;
    buffer: AudioBuffer;
  } | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [fxState, setFxState] = useState<FxRackState>(() => ({
    ...initialVariant.fxDefaults,
  }));
  const [hasLoadedInTransport, setHasLoadedInTransport] = useState(false);

  const [viewMode, setViewMode] = useState<VaultViewMode>('grouped');
  const [filter, setFilter] = useState<CatalogFilter>({
    query: '',
    subgenre: 'all',
    presetId: 'all',
    favoritesOnly: false,
    sortBy: 'catalog',
  });
  const [favoriteList, setFavoriteList] = useState<string[]>(() => store.getFavorites());
  const [recentList, setRecentList] = useState<string[]>(() => store.getRecentlyPlayed());
  const [recentOnly, setRecentOnly] = useState(false);
  const [crates, setCrates] = useState<Crate[]>(() => store.getCrates());
  const [savedFxPresets, setSavedFxPresets] = useState<SavedFxPreset[]>(() =>
    store.getSavedFxPresets(),
  );
  const [activeCrateId, setActiveCrateId] = useState<string | 'all'>('all');

  const [isFxOpen, setIsFxOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [progress, setProgress] = useState({ currentSeconds: 0, loopDurationSeconds: 16 });

  const favoriteIds = useMemo(() => new Set(favoriteList), [favoriteList]);
  const crateVariantIds = useMemo(() => {
    if (recentOnly) {
      const recentSet = new Set(recentList);
      if (activeCrateId === 'all') return recentSet;
      const crateSet = new Set(crates.find((c) => c.id === activeCrateId)?.variantIds ?? []);
      return new Set([...recentSet].filter((id) => crateSet.has(id)));
    }
    if (activeCrateId === 'all') return undefined;
    const found = crates.find((c) => c.id === activeCrateId);
    return found ? new Set(found.variantIds) : undefined;
  }, [activeCrateId, crates, recentList, recentOnly]);

  const effectiveFilter = useMemo<CatalogFilter>(
    () => ({
      ...filter,
      favoriteIds,
      crateVariantIds,
    }),
    [filter, favoriteIds, crateVariantIds],
  );

  const flatResults = useMemo(
    () => catalog.queryVariants(effectiveFilter),
    [catalog, effectiveFilter],
  );

  const groupedResults = useMemo(
    () => catalog.queryGroupedFamilies(effectiveFilter),
    [catalog, effectiveFilter],
  );

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      const snap = transport.getPlaybackProgress();
      setProgress({
        currentSeconds: snap.currentSeconds,
        loopDurationSeconds: snap.loopDurationSeconds,
      });
    }, 150);
    return () => window.clearInterval(interval);
  }, [isPlaying, transport]);

  const playVariant = useCallback(
    async (variant: TrackVariant, preserveCustomFx = false) => {
      setErrorMessage(null);
      const nextFx = preserveCustomFx ? fxState : { ...variant.fxDefaults };
      setActiveCustom(null);
      setActiveVariant(variant);
      setFxState(nextFx);
      setIsPlaying(true);
      setHasLoadedInTransport(true);
      setRecentList(store.recordPlay(variant.id));
      try {
        await transport.playVariant(variant, nextFx);
      } catch (err) {
        setIsPlaying(false);
        setErrorMessage(
          err instanceof Error ? err.message : 'Browser blocked audio start; click Play again.',
        );
      }
    },
    [fxState, store, transport],
  );

  const handleTogglePlay = useCallback(async () => {
    setErrorMessage(null);
    if (isPlaying) {
      transport.pause();
      setIsPlaying(false);
      return;
    }

    try {
      if (hasLoadedInTransport) {
        await transport.resume();
        setIsPlaying(true);
      } else if (activeCustom) {
        await transport.playCustomAudio(activeCustom.slot, activeCustom.buffer, fxState);
        setHasLoadedInTransport(true);
        setIsPlaying(true);
      } else {
        await playVariant(activeVariant, true);
      }
    } catch (err) {
      setIsPlaying(false);
      setErrorMessage(err instanceof Error ? err.message : 'Unable to start audio playback.');
    }
  }, [activeCustom, activeVariant, fxState, hasLoadedInTransport, isPlaying, playVariant, transport]);

  const handleStepTrack = useCallback(
    (delta: number) => {
      const list = flatResults.length > 0 ? flatResults : catalog.queryVariants({});
      const currentIdx = list.findIndex((v) => v.id === activeVariant.id);
      const safeIdx = currentIdx === -1 ? 0 : currentIdx;
      const nextIdx = (safeIdx + delta + list.length) % list.length;
      void playVariant(list[nextIdx]);
    },
    [activeVariant.id, catalog, flatResults, playVariant],
  );

  const handleRandomDrop = useCallback(() => {
    const pool = flatResults.length > 0 ? flatResults : catalog.queryVariants({});
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) {
      void playVariant(pick);
    }
  }, [catalog, flatResults, playVariant]);

  const handleSelectPresetForActiveFamily = useCallback(
    (presetId: EditPresetId) => {
      const next = catalog.getVariantById(`${activeVariant.familyId}__${presetId}`);
      if (next) {
        void playVariant(next);
      }
    },
    [activeVariant.familyId, catalog, playVariant],
  );

  const handleChangeFx = useCallback(
    (next: FxRackState) => {
      setFxState(next);
      transport.updateFx(next);
    },
    [transport],
  );

  const handleResetFx = useCallback(() => {
    const base = { ...activeVariant.fxDefaults };
    setFxState(base);
    transport.updateFx(base);
  }, [activeVariant.fxDefaults, transport]);

  const handleSaveFxPreset = useCallback(
    (name: string) => {
      store.saveFxPreset(name, fxState);
      setSavedFxPresets(store.getSavedFxPresets());
    },
    [fxState, store],
  );

  const handleDeleteFxPreset = useCallback(
    (presetId: string) => {
      store.deleteFxPreset(presetId);
      setSavedFxPresets(store.getSavedFxPresets());
    },
    [store],
  );

  const handleToggleFavorite = useCallback(
    (variantId: string) => {
      setFavoriteList(store.toggleFavorite(variantId));
    },
    [store],
  );

  const handleCreateCrate = useCallback(
    (name: string) => {
      const created = store.createCrate(name);
      setCrates(store.getCrates());
      setActiveCrateId(created.id);
    },
    [store],
  );

  const handleDeleteCrate = useCallback(
    (crateId: string) => {
      store.deleteCrate(crateId);
      setCrates(store.getCrates());
      if (activeCrateId === crateId) {
        setActiveCrateId('all');
      }
    },
    [activeCrateId, store],
  );

  const handleAddVariantToCrate = useCallback(
    (crateId: string, variantId: string) => {
      store.addVariantToCrate(crateId, variantId);
      setCrates(store.getCrates());
    },
    [store],
  );

  const handleRemoveVariantFromCrate = useCallback(
    (crateId: string, variantId: string) => {
      store.removeVariantFromCrate(crateId, variantId);
      setCrates(store.getCrates());
    },
    [store],
  );

  const handleLoadLocalFile = useCallback(
    async (file: File) => {
      setErrorMessage(null);
      try {
        const decoded = await transport.decodeAudioFile(file);
        await transport.playCustomAudio(decoded.slot, decoded.buffer, fxState);
        setActiveCustom(decoded);
        setHasLoadedInTransport(true);
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
        setErrorMessage(
          `Could not decode "${file.name}". Try a standard MP3, WAV, or OGG file.`,
        );
      }
    },
    [fxState, transport],
  );

  const handleClearCustomSlot = useCallback(() => {
    transport.stop();
    setActiveCustom(null);
    setHasLoadedInTransport(false);
    setIsPlaying(false);
  }, [transport]);

  const handleExportWav = useCallback(async () => {
    setErrorMessage(null);
    setIsExporting(true);
    try {
      const blob = activeCustom
        ? await renderCustomBufferToWavBlob(activeCustom.buffer, fxState)
        : await renderVariantToWavBlob(activeVariant, fxState, 8);

      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      const fileSlug = activeCustom
        ? `${activeCustom.slot.fileName.replace(/\.[^.]+$/, '')}-miguelhub-fx`
        : activeVariant.id;
      anchor.href = url;
      anchor.download = `${fileSlug}.wav`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    } catch {
      setErrorMessage('WAV export failed in this browser context. Try playing a drop first.');
    } finally {
      setIsExporting(false);
    }
  }, [activeCustom, activeVariant, fxState]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

      if (event.code === 'Space') {
        if (tag === 'BUTTON' || tag === 'A') return;
        event.preventDefault();
        void handleTogglePlay();
      } else if (event.key.toLowerCase() === 'r') {
        event.preventDefault();
        handleRandomDrop();
      } else if (event.key === 'ArrowRight' || event.key.toLowerCase() === 'n') {
        event.preventDefault();
        handleStepTrack(1);
      } else if (event.key === 'ArrowLeft' || event.key.toLowerCase() === 'p') {
        event.preventDefault();
        handleStepTrack(-1);
      } else if (event.key >= '1' && event.key <= '6') {
        const presetId = HOTKEY_PRESETS[Number(event.key) - 1];
        if (presetId) {
          event.preventDefault();
          handleSelectPresetForActiveFamily(presetId);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    handleRandomDrop,
    handleSelectPresetForActiveFamily,
    handleStepTrack,
    handleTogglePlay,
  ]);

  const progressRatio =
    progress.loopDurationSeconds > 0
      ? progress.currentSeconds / progress.loopDurationSeconds
      : 0;

  return (
    <div>
      <header className="rig-header">
        <div className="rig-header-inner">
          <a href="#top" className="brand-mark" id="top">
            <Disc3 size={22} strokeWidth={2} className="brand-accent" aria-hidden="true" />
            <span className="brand-word">
              MIGUEL<span className="brand-accent">HUB</span>
            </span>
            <span className="brand-rig-code tabular header-hide-mobile">// SPL-360</span>
          </a>

          <div className="header-actions">
            <span className="count-pill" data-testid="catalog-count-badge">
              <span className="tabular">{stats.totalVariants}</span>{' '}
              <span className="header-hide-mobile">Playable </span>Variants
            </span>
            <a href="#vault-browser" className="nav-btn header-hide-mobile">
              Browse Crate
            </a>
            <button
              type="button"
              className="nav-btn header-hide-mobile"
              onClick={() => setIsFxOpen(true)}
            >
              <Upload size={15} strokeWidth={2} aria-hidden="true" />
              Drop Audio
            </button>
            <button
              type="button"
              className={`nav-btn ${isFxOpen ? 'nav-btn-armed' : ''}`}
              onClick={() => setIsFxOpen((open) => !open)}
            >
              <SlidersHorizontal size={15} strokeWidth={2} aria-hidden="true" />
              DJ FX Rack
            </button>
          </div>
        </div>
      </header>

      <main>
        <ShowcaseStage
          activeVariant={activeVariant}
          activeCustomSlot={activeCustom?.slot ?? null}
          isPlaying={isPlaying}
          fxState={fxState}
          featuredDrops={featuredDrops}
          presets={presets}
          transport={transport}
          onTogglePlay={() => void handleTogglePlay()}
          onSelectVariant={(v) => void playVariant(v)}
          onSelectPresetForActiveFamily={handleSelectPresetForActiveFamily}
          onRandomDrop={handleRandomDrop}
          onOpenFxRack={() => setIsFxOpen(true)}
        />

        <VaultBrowser
          viewMode={viewMode}
          onChangeViewMode={setViewMode}
          filter={filter}
          onChangeFilter={setFilter}
          groupedResults={groupedResults}
          flatResults={flatResults}
          presets={presets}
          activeVariantId={activeVariant.id}
          isPlaying={isPlaying}
          hasCustomAudio={Boolean(activeCustom)}
          favoriteIds={favoriteIds}
          recentIds={recentList}
          recentOnly={recentOnly}
          onToggleRecentOnly={() => setRecentOnly((v) => !v)}
          crates={crates}
          activeCrateId={activeCrateId}
          onSelectCrateFilter={setActiveCrateId}
          onCreateCrate={handleCreateCrate}
          onDeleteCrate={handleDeleteCrate}
          onAddVariantToCrate={handleAddVariantToCrate}
          onRemoveVariantFromCrate={handleRemoveVariantFromCrate}
          onPlayVariant={(v) => void playVariant(v)}
          onToggleFavorite={handleToggleFavorite}
        />
      </main>

      <footer className="rig-footer">
        <span>
          Miguelhub · {stats.familyCount} Montagem &amp; Phonk Families &times; {stats.presetCount}{' '}
          DJ Edit Presets
        </span>
        <span className="tabular">
          Keys: Space Play · N/P Step · R Random · 1-6 Edit Preset
        </span>
      </footer>

      <FxRackDrawer
        open={isFxOpen}
        fxState={fxState}
        activeCustomSlot={activeCustom?.slot ?? null}
        savedFxPresets={savedFxPresets}
        errorMessage={errorMessage}
        onChangeFx={handleChangeFx}
        onResetFx={handleResetFx}
        onSaveFxPreset={handleSaveFxPreset}
        onDeleteFxPreset={handleDeleteFxPreset}
        onLoadLocalFile={(file) => void handleLoadLocalFile(file)}
        onClearCustomSlot={handleClearCustomSlot}
        onClose={() => setIsFxOpen(false)}
      />

      <DeckPlayerBar
        activeVariant={activeVariant}
        activeCustomSlot={activeCustom?.slot ?? null}
        isPlaying={isPlaying}
        progressRatio={progressRatio}
        currentSeconds={progress.currentSeconds}
        loopDurationSeconds={progress.loopDurationSeconds}
        fxState={fxState}
        isFavorite={favoriteIds.has(activeVariant.id)}
        isFxOpen={isFxOpen}
        isExporting={isExporting}
        transport={transport}
        onTogglePlay={() => void handleTogglePlay()}
        onPrevTrack={() => handleStepTrack(-1)}
        onNextTrack={() => handleStepTrack(1)}
        onRandomDrop={handleRandomDrop}
        onToggleFavorite={() => handleToggleFavorite(activeVariant.id)}
        onToggleFxDrawer={() => setIsFxOpen((open) => !open)}
        onExportWav={() => void handleExportWav()}
      />
    </div>
  );
}
