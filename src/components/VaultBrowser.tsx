import {
  Clock,
  FolderPlus,
  Heart,
  Layers,
  ListMusic,
  Minus,
  Play,
  Plus,
  Search,
  Trash2,
  Volume2,
} from 'lucide-react';
import { useState } from 'react';
import { SUBGENRE_META } from '../catalog/families';
import type {
  CatalogFilter,
  Crate,
  EditPreset,
  EditPresetId,
  GroupedFamilyResult,
  SubgenreId,
  TrackVariant,
} from '../domain/types';

export type VaultViewMode = 'grouped' | 'flat';

interface VaultBrowserProps {
  viewMode: VaultViewMode;
  onChangeViewMode: (mode: VaultViewMode) => void;
  filter: CatalogFilter;
  onChangeFilter: (next: CatalogFilter) => void;
  groupedResults: GroupedFamilyResult[];
  flatResults: TrackVariant[];
  presets: readonly EditPreset[];
  activeVariantId: string;
  isPlaying: boolean;
  hasCustomAudio: boolean;
  favoriteIds: ReadonlySet<string>;
  recentIds: readonly string[];
  recentOnly: boolean;
  onToggleRecentOnly: () => void;
  crates: Crate[];
  activeCrateId: string | 'all';
  onSelectCrateFilter: (crateId: string | 'all') => void;
  onCreateCrate: (name: string) => void;
  onDeleteCrate: (crateId: string) => void;
  onAddVariantToCrate: (crateId: string, variantId: string) => void;
  onRemoveVariantFromCrate: (crateId: string, variantId: string) => void;
  onPlayVariant: (variant: TrackVariant) => void;
  onToggleFavorite: (variantId: string) => void;
}

const FLAT_BATCH_SIZE = 48;

function parseBpmInput(raw: string): number | undefined {
  const digits = raw.replace(/\D/g, '');
  return digits ? Number(digits) : undefined;
}

export function VaultBrowser({
  viewMode,
  onChangeViewMode,
  filter,
  onChangeFilter,
  groupedResults,
  flatResults,
  presets,
  activeVariantId,
  isPlaying,
  hasCustomAudio,
  favoriteIds,
  recentIds,
  recentOnly,
  onToggleRecentOnly,
  crates,
  activeCrateId,
  onSelectCrateFilter,
  onCreateCrate,
  onDeleteCrate,
  onAddVariantToCrate,
  onRemoveVariantFromCrate,
  onPlayVariant,
  onToggleFavorite,
}: VaultBrowserProps) {
  const [visibleFlatCount, setVisibleFlatCount] = useState(FLAT_BATCH_SIZE);
  const [newCrateName, setNewCrateName] = useState('');

  const effectiveTargetCrate =
    activeCrateId !== 'all' && crates.some((c) => c.id === activeCrateId)
      ? activeCrateId
      : crates[0]?.id ?? '';

  const matchingCount = flatResults.length;
  const visibleFlat = flatResults.slice(0, visibleFlatCount);

  const updateFilter = (next: CatalogFilter) => {
    setVisibleFlatCount(FLAT_BATCH_SIZE);
    onChangeFilter(next);
  };

  const handleResetFilters = () => {
    onSelectCrateFilter('all');
    if (recentOnly) onToggleRecentOnly();
    updateFilter({
      query: '',
      subgenre: 'all',
      presetId: 'all',
      favoritesOnly: false,
      sortBy: 'catalog',
    });
  };

  const handleCrateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCrateName.trim()) return;
    onCreateCrate(newCrateName);
    setNewCrateName('');
  };

  return (
    <section id="vault-browser" className="vault-section" aria-label="360 TrackVariant Vault">
      <div className="vault-header">
        <div>
          <h2 className="vault-heading">360-Variant Sound Vault</h2>
          <p className="vault-desc">
            Every TrackFamily carries 12 distinct playable edits across Slowed, Super Slowed,
            Sped Up, Bass Boosted, Overdrive, Cathedral, Phonk Cowbell, Chopped, and 8D Spatial.
          </p>
        </div>

        <div className="view-switch" role="group" aria-label="Catalog view mode">
          <button
            type="button"
            className={`view-switch-btn ${viewMode === 'grouped' ? 'view-switch-btn-active' : ''}`}
            onClick={() => onChangeViewMode('grouped')}
          >
            <Layers size={15} strokeWidth={2} aria-hidden="true" />
            Family Matrix (30 &times; 12)
          </button>
          <button
            type="button"
            className={`view-switch-btn ${viewMode === 'flat' ? 'view-switch-btn-active' : ''}`}
            onClick={() => onChangeViewMode('flat')}
          >
            <ListMusic size={15} strokeWidth={2} aria-hidden="true" />
            Flat 360 Crate
          </button>
        </div>
      </div>

      <div className="filter-panel">
        <div className="filter-top-row">
          <div className="field-wrap">
            <Search size={16} strokeWidth={2} className="field-icon" aria-hidden="true" />
            <input
              type="search"
              className="rig-input rig-input-with-icon"
              placeholder="Search 360 variants, Miguel, Neck Hurt, Whip, UI..."
              aria-label="Search 360 variants"
              value={filter.query ?? ''}
              onChange={(e) => updateFilter({ ...filter, query: e.target.value })}
            />
          </div>

          <select
            className="rig-select"
            aria-label="Filter by edit preset"
            value={filter.presetId ?? 'all'}
            onChange={(e) =>
              updateFilter({
                ...filter,
                presetId: e.target.value as EditPresetId | 'all',
              })
            }
          >
            <option value="all">All 12 Edit Presets</option>
            {presets.map((preset) => (
              <option key={preset.id} value={preset.id}>
                {preset.label}
              </option>
            ))}
          </select>

          <div className="bpm-pair">
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              className="rig-input tabular"
              placeholder="Min BPM"
              aria-label="Minimum effective BPM"
              value={filter.minBpm ?? ''}
              onChange={(e) => updateFilter({ ...filter, minBpm: parseBpmInput(e.target.value) })}
            />
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              className="rig-input tabular"
              placeholder="Max BPM"
              aria-label="Maximum effective BPM"
              value={filter.maxBpm ?? ''}
              onChange={(e) => updateFilter({ ...filter, maxBpm: parseBpmInput(e.target.value) })}
            />
          </div>

          <select
            className="rig-select"
            aria-label="Sort catalog"
            value={filter.sortBy ?? 'catalog'}
            onChange={(e) =>
              updateFilter({
                ...filter,
                sortBy: e.target.value as CatalogFilter['sortBy'],
              })
            }
          >
            <option value="catalog">Sort: Catalog Order</option>
            <option value="bpm-desc">Sort: BPM High to Low</option>
            <option value="bpm-asc">Sort: BPM Low to High</option>
            <option value="energy-desc">Sort: Highest Energy</option>
            <option value="title-asc">Sort: Title A-Z</option>
          </select>

          <button type="button" className="nav-btn" onClick={handleResetFilters}>
            Reset
          </button>
        </div>

        <div className="subgenre-bar" role="group" aria-label="Filter by subgenre">
          <button
            type="button"
            className={`subgenre-pill ${(filter.subgenre ?? 'all') === 'all' ? 'subgenre-pill-active' : ''}`}
            onClick={() => updateFilter({ ...filter, subgenre: 'all' })}
          >
            All Waves (360)
          </button>
          {(Object.keys(SUBGENRE_META) as SubgenreId[]).map((subId) => {
            const meta = SUBGENRE_META[subId];
            const active = filter.subgenre === subId;
            return (
              <button
                key={subId}
                type="button"
                className={`subgenre-pill ${active ? 'subgenre-pill-active' : ''}`}
                onClick={() => updateFilter({ ...filter, subgenre: subId })}
              >
                {meta.shortLabel}
              </button>
            );
          })}
        </div>

        <div className="filter-meta-row">
          <div className="filter-toggles">
            <button
              type="button"
              className={`chip-toggle ${filter.favoritesOnly ? 'chip-toggle-active' : ''}`}
              onClick={() =>
                updateFilter({ ...filter, favoritesOnly: !filter.favoritesOnly })
              }
            >
              <Heart size={14} strokeWidth={2} aria-hidden="true" />
              Favorites Only ({favoriteIds.size})
            </button>

            <button
              type="button"
              className={`chip-toggle ${recentOnly ? 'chip-toggle-active' : ''}`}
              onClick={() => {
                setVisibleFlatCount(FLAT_BATCH_SIZE);
                onToggleRecentOnly();
              }}
            >
              <Clock size={14} strokeWidth={2} aria-hidden="true" />
              Recent ({recentIds.length})
            </button>

            {crates.length > 0 && (
              <select
                className="rig-select"
                style={{ width: 'auto', minHeight: 34, padding: '4px 32px 4px 10px' }}
                aria-label="Filter by saved crate"
                value={activeCrateId}
                onChange={(e) => {
                  setVisibleFlatCount(FLAT_BATCH_SIZE);
                  onSelectCrateFilter(e.target.value);
                }}
              >
                <option value="all">All Crates</option>
                {crates.map((c) => (
                  <option key={c.id} value={c.id}>
                    Crate: {c.name} ({c.variantIds.length})
                  </option>
                ))}
              </select>
            )}

            {activeCrateId !== 'all' && (
              <button
                type="button"
                className="chip-toggle"
                onClick={() => onDeleteCrate(activeCrateId)}
                title="Delete selected crate"
              >
                <Trash2 size={14} strokeWidth={2} aria-hidden="true" />
                Delete Crate
              </button>
            )}
          </div>

          <form className="crate-builder-bar" onSubmit={handleCrateSubmit}>
            <input
              type="text"
              className="rig-input"
              style={{ width: 185, minHeight: 36, padding: '6px 10px' }}
              placeholder="New crate name..."
              aria-label="New crate name"
              value={newCrateName}
              onChange={(e) => setNewCrateName(e.target.value)}
            />
            <button type="submit" className="chip-toggle">
              <FolderPlus size={14} strokeWidth={2} aria-hidden="true" />
              Create Crate
            </button>
          </form>

          <div className="results-summary">
            <span className="tabular">{matchingCount}</span> matching{' '}
            {matchingCount === 1 ? 'variant' : 'variants'}
          </div>
        </div>
      </div>

      {matchingCount === 0 ? (
        <div className="empty-crate">
          <p>No TrackVariants match the active search, BPM, or crate filters.</p>
          <button type="button" className="nav-btn nav-btn-armed" onClick={handleResetFilters}>
            Reset Vault Filters
          </button>
        </div>
      ) : viewMode === 'grouped' ? (
        <div className="family-list">
          {groupedResults.map(({ family, variants }) => {
            const isFamilyPlaying =
              !hasCustomAudio &&
              variants.some((v) => v.id === activeVariantId);
            return (
              <article
                key={family.id}
                className={`family-card ${isFamilyPlaying ? 'family-card-active' : ''}`}
              >
                <div className="family-top">
                  <div>
                    <div className="family-heading-group">
                      <span className="family-index tabular">
                        #{String(family.index).padStart(2, '0')}
                      </span>
                      <h3 className="family-name">{family.title}</h3>
                      <span
                        className={`family-subgenre ${isFamilyPlaying ? 'family-subgenre-active' : ''}`}
                      >
                        {SUBGENRE_META[family.subgenre].shortLabel}
                      </span>
                    </div>
                    <p className="family-tagline">{family.tagline}</p>
                  </div>

                  <div className="family-stats">
                    <span className="count-pill">
                      <span className="tabular">{family.baseBpm}</span> BPM · {family.musicalKey}
                    </span>
                    <button
                      type="button"
                      className={`icon-btn ${isFamilyPlaying && isPlaying ? 'icon-btn-active' : ''}`}
                      onClick={() => onPlayVariant(variants[0])}
                      aria-label={`Play ${family.title}`}
                    >
                      {isFamilyPlaying && isPlaying ? (
                        <Volume2 size={15} strokeWidth={2} aria-hidden="true" />
                      ) : (
                        <Play size={15} strokeWidth={2} aria-hidden="true" />
                      )}
                      {variants[0].presetShortLabel}
                    </button>
                  </div>
                </div>

                <div className="variant-grid" role="group" aria-label={`${family.title} variants`}>
                  {variants.map((variant) => {
                    const isVariantActive = !hasCustomAudio && activeVariantId === variant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        className={`variant-cell-btn ${isVariantActive ? 'variant-cell-btn-active' : ''}`}
                        onClick={() => onPlayVariant(variant)}
                        aria-label={`Play ${variant.fullTitle}`}
                      >
                        <span>{variant.presetShortLabel}</span>
                        <span className="variant-bpm tabular">{variant.effectiveBpm}</span>
                      </button>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <>
          <div className="flat-list">
            {visibleFlat.map((variant, idx) => {
              const isRowActive = !hasCustomAudio && activeVariantId === variant.id;
              const isFav = favoriteIds.has(variant.id);
              const inActiveCrate =
                activeCrateId !== 'all' &&
                crates.some((c) => c.id === activeCrateId && c.variantIds.includes(variant.id));

              return (
                <div
                  key={variant.id}
                  className={`flat-row ${isRowActive ? 'flat-row-active' : ''}`}
                >
                  <span className="tabular" style={{ fontSize: 13, color: 'var(--ink-muted)' }}>
                    {String(idx + 1).padStart(3, '0')}
                  </span>

                  <div className="flat-title-block">
                    <div className="flat-title">{variant.fullTitle}</div>
                    <div className="flat-sub">{variant.subgenreLabel}</div>
                  </div>

                  <span className="flat-col-hide-md" style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>
                    {variant.presetLabel}
                  </span>

                  <span className="tabular flat-col-hide-md" style={{ fontSize: 13 }}>
                    {variant.effectiveBpm} BPM
                  </span>

                  <span className="tabular flat-col-hide-md" style={{ fontSize: 13 }}>
                    E:{variant.energyScore}
                  </span>

                  <div className="flat-actions">
                    <button
                      type="button"
                      className={`icon-btn ${isRowActive && isPlaying ? 'icon-btn-active' : ''}`}
                      onClick={() => onPlayVariant(variant)}
                      aria-label={`Play ${variant.fullTitle}`}
                    >
                      <Play size={14} strokeWidth={2} aria-hidden="true" />
                      {isRowActive && isPlaying ? 'Live' : 'Play'}
                    </button>

                    <button
                      type="button"
                      className={`icon-btn ${isFav ? 'icon-btn-fav' : ''}`}
                      onClick={() => onToggleFavorite(variant.id)}
                      aria-label={`Toggle favorite for ${variant.fullTitle}`}
                    >
                      <Heart size={14} strokeWidth={2} aria-hidden="true" />
                    </button>

                    {activeCrateId !== 'all' && inActiveCrate ? (
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => onRemoveVariantFromCrate(activeCrateId, variant.id)}
                        title="Remove from active crate"
                        aria-label={`Remove ${variant.fullTitle} from crate`}
                      >
                        <Minus size={14} strokeWidth={2} aria-hidden="true" />
                      </button>
                    ) : crates.length > 0 && effectiveTargetCrate ? (
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => onAddVariantToCrate(effectiveTargetCrate, variant.id)}
                        title={`Add to crate ${crates.find((c) => c.id === effectiveTargetCrate)?.name ?? ''}`}
                        aria-label={`Add ${variant.fullTitle} to crate`}
                      >
                        <Plus size={14} strokeWidth={2} aria-hidden="true" />
                      </button>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>

          {visibleFlatCount < flatResults.length && (
            <div className="load-more-wrap">
              <button
                type="button"
                className="secondary-stage-btn"
                onClick={() => setVisibleFlatCount((c) => c + FLAT_BATCH_SIZE)}
              >
                Show Next {Math.min(FLAT_BATCH_SIZE, flatResults.length - visibleFlatCount)} Variants
              </button>
              <button
                type="button"
                className="secondary-stage-btn"
                onClick={() => setVisibleFlatCount(flatResults.length)}
              >
                Expand All {flatResults.length} Variants
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
