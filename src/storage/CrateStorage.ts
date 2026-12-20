import type { Crate, FxRackState, SavedFxPreset } from '../domain/types';

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

interface PersistedVaultState {
  version: 1;
  favorites: string[];
  crates: Crate[];
  recentlyPlayed: string[];
  fxPresets: SavedFxPreset[];
}

const STORAGE_KEY = 'miguelhub:state:v1';
const MAX_RECENT = 24;

function defaultState(): PersistedVaultState {
  return {
    version: 1,
    favorites: [],
    crates: [],
    recentlyPlayed: [],
    fxPresets: [],
  };
}

function getBrowserStorageFallback(): StorageLike {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    // Content blockers / private mode can throw on the localStorage getter.
  }
  const memory = new Map<string, string>();
  return {
    getItem: (key) => memory.get(key) ?? null,
    setItem: (key, value) => {
      memory.set(key, value);
    },
    removeItem: (key) => {
      memory.delete(key);
    },
  };
}

function isValidFxRackState(fx: unknown): fx is FxRackState {
  if (!fx || typeof fx !== 'object') return false;
  const candidate = fx as Record<string, unknown>;
  return (
    typeof candidate.speedRate === 'number' &&
    typeof candidate.bassDriveDb === 'number' &&
    typeof candidate.reverbWet === 'number' &&
    typeof candidate.krushAmount === 'number' &&
    typeof candidate.spatialPanRate === 'number' &&
    typeof candidate.chopGateDepth === 'number' &&
    typeof candidate.cowbellBoostDb === 'number'
  );
}

export class CrateStorage {
  private readonly storage: StorageLike;
  private state: PersistedVaultState;

  constructor(storage: StorageLike = getBrowserStorageFallback()) {
    this.storage = storage;
    this.state = this.loadState();
  }

  getFavorites(): string[] {
    return [...this.state.favorites];
  }

  replaceFavorites(ids: readonly string[]): string[] {
    this.state.favorites = [...new Set(ids)];
    this.saveState();
    return this.getFavorites();
  }

  isFavorite(variantId: string): boolean {
    return this.state.favorites.includes(variantId);
  }

  toggleFavorite(variantId: string): string[] {
    if (this.state.favorites.includes(variantId)) {
      this.state.favorites = this.state.favorites.filter((id) => id !== variantId);
    } else {
      this.state.favorites = [...this.state.favorites, variantId];
    }
    this.saveState();
    return this.getFavorites();
  }

  getCrates(): Crate[] {
    return this.state.crates.map((crate) => ({
      ...crate,
      variantIds: [...crate.variantIds],
    }));
  }

  createCrate(rawName: string): Crate {
    const trimmed = rawName.trim() || 'Untitled Crate';
    const crate: Crate = {
      id: `crate-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      name: trimmed,
      createdAt: Date.now(),
      variantIds: [],
    };
    this.state.crates = [...this.state.crates, crate];
    this.saveState();
    return { ...crate, variantIds: [] };
  }

  addVariantToCrate(crateId: string, variantId: string): void {
    this.state.crates = this.state.crates.map((crate) => {
      if (crate.id !== crateId || crate.variantIds.includes(variantId)) {
        return crate;
      }
      return {
        ...crate,
        variantIds: [...crate.variantIds, variantId],
      };
    });
    this.saveState();
  }

  removeVariantFromCrate(crateId: string, variantId: string): void {
    this.state.crates = this.state.crates.map((crate) => {
      if (crate.id !== crateId) {
        return crate;
      }
      return {
        ...crate,
        variantIds: crate.variantIds.filter((id) => id !== variantId),
      };
    });
    this.saveState();
  }

  deleteCrate(crateId: string): void {
    this.state.crates = this.state.crates.filter((crate) => crate.id !== crateId);
    this.saveState();
  }

  getRecentlyPlayed(): string[] {
    return [...this.state.recentlyPlayed];
  }

  recordPlay(variantId: string): string[] {
    const deduped = this.state.recentlyPlayed.filter((id) => id !== variantId);
    this.state.recentlyPlayed = [variantId, ...deduped].slice(0, MAX_RECENT);
    this.saveState();
    return this.getRecentlyPlayed();
  }

  getSavedFxPresets(): SavedFxPreset[] {
    return this.state.fxPresets.map((p) => ({ ...p, fx: { ...p.fx } }));
  }

  saveFxPreset(rawName: string, fx: FxRackState): SavedFxPreset {
    const name = rawName.trim() || 'Custom Rig FX';
    const preset: SavedFxPreset = {
      id: `fx-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      name,
      fx: { ...fx },
    };
    this.state.fxPresets = [...this.state.fxPresets, preset];
    this.saveState();
    return { ...preset, fx: { ...preset.fx } };
  }

  deleteFxPreset(presetId: string): void {
    this.state.fxPresets = this.state.fxPresets.filter((p) => p.id !== presetId);
    this.saveState();
  }

  private loadState(): PersistedVaultState {
    try {
      const raw = this.storage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw) as Partial<PersistedVaultState>;
      if (!parsed || typeof parsed !== 'object') return defaultState();
      return {
        version: 1,
        favorites: Array.isArray(parsed.favorites)
          ? parsed.favorites.filter((x): x is string => typeof x === 'string')
          : [],
        crates: Array.isArray(parsed.crates)
          ? parsed.crates
              .filter(
                (c): c is Crate =>
                  Boolean(c) &&
                  typeof c.id === 'string' &&
                  typeof c.name === 'string' &&
                  typeof c.createdAt === 'number' &&
                  Array.isArray(c.variantIds),
              )
              .map((c) => ({
                id: c.id,
                name: c.name,
                createdAt: c.createdAt,
                variantIds: c.variantIds.filter((id): id is string => typeof id === 'string'),
              }))
          : [],
        recentlyPlayed: Array.isArray(parsed.recentlyPlayed)
          ? parsed.recentlyPlayed.filter((x): x is string => typeof x === 'string').slice(0, MAX_RECENT)
          : [],
        fxPresets: Array.isArray(parsed.fxPresets)
          ? parsed.fxPresets.filter(
              (p): p is SavedFxPreset =>
                Boolean(p) &&
                typeof p.id === 'string' &&
                typeof p.name === 'string' &&
                isValidFxRackState(p.fx),
            )
          : [],
      };
    } catch {
      return defaultState();
    }
  }

  private saveState(): void {
    try {
      this.storage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Storage quota or restricted mode should never crash playback.
    }
  }
}
