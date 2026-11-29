import { describe, expect, it } from 'vitest';
import { CrateStorage, type StorageLike } from './CrateStorage';

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value);
    },
    removeItem: (key) => {
      map.delete(key);
    },
  };
}

describe('CrateStorage', () => {
  it('persists favorite TrackVariant toggles across instances using the storage seam', () => {
    const backing = createMemoryStorage();
    const storeA = new CrateStorage(backing);

    expect(storeA.getFavorites()).toEqual([]);
    storeA.toggleFavorite('montagem-neck-hurt__super-slowed');
    storeA.toggleFavorite('mega-miguel-phonk__bass-boosted');
    expect(storeA.getFavorites()).toEqual([
      'montagem-neck-hurt__super-slowed',
      'mega-miguel-phonk__bass-boosted',
    ]);

    const storeB = new CrateStorage(backing);
    expect(storeB.getFavorites()).toEqual([
      'montagem-neck-hurt__super-slowed',
      'mega-miguel-phonk__bass-boosted',
    ]);

    storeB.toggleFavorite('montagem-neck-hurt__super-slowed');
    expect(storeB.getFavorites()).toEqual(['mega-miguel-phonk__bass-boosted']);
  });

  it('creates, updates, and deletes custom Crates while guarding duplicate track additions', () => {
    const store = new CrateStorage(createMemoryStorage());
    const crate = store.createCrate('Car Trunk Heavy');

    expect(crate.name).toBe('Car Trunk Heavy');
    expect(crate.variantIds).toEqual([]);

    store.addVariantToCrate(crate.id, 'resurrected-whip-funk__overdrive');
    store.addVariantToCrate(crate.id, 'resurrected-whip-funk__overdrive');
    store.addVariantToCrate(crate.id, 'mega-miguel-phonk__bass-boosted');

    const crates = store.getCrates();
    expect(crates).toHaveLength(1);
    expect(crates[0].variantIds).toEqual([
      'resurrected-whip-funk__overdrive',
      'mega-miguel-phonk__bass-boosted',
    ]);

    store.removeVariantFromCrate(crate.id, 'resurrected-whip-funk__overdrive');
    expect(store.getCrates()[0].variantIds).toEqual(['mega-miguel-phonk__bass-boosted']);

    store.deleteCrate(crate.id);
    expect(store.getCrates()).toEqual([]);
  });

  it('tracks recently played variants most-recent-first capped at 24 and recovers gracefully from corrupt storage JSON', () => {
    const backing = createMemoryStorage();
    backing.setItem('miguelhub:state:v1', '{not valid json!!!');

    const store = new CrateStorage(backing);
    expect(store.getFavorites()).toEqual([]);
    expect(store.getRecentlyPlayed()).toEqual([]);

    for (let i = 1; i <= 30; i += 1) {
      store.recordPlay(`variant-${i}`);
    }
    store.recordPlay('variant-5');

    const recent = store.getRecentlyPlayed();
    expect(recent).toHaveLength(24);
    expect(recent[0]).toBe('variant-5');
    expect(recent[1]).toBe('variant-30');
  });

  it('persists saved custom FX presets and ignores malformed crate entries lacking createdAt', () => {
    const backing = createMemoryStorage();
    backing.setItem(
      'miguelhub:state:v1',
      JSON.stringify({
        version: 1,
        favorites: [],
        crates: [{ id: 'bad', name: 'Missing Timestamp', variantIds: [] }],
        recentlyPlayed: [],
      }),
    );

    const store = new CrateStorage(backing);
    expect(store.getCrates()).toEqual([]);

    const saved = store.saveFxPreset('Trunk Smash', {
      speedRate: 0.78,
      bassDriveDb: 13,
      reverbWet: 0.45,
      krushAmount: 0.6,
      spatialPanRate: 0.1,
      chopGateDepth: 0.35,
      cowbellBoostDb: 3,
    });

    const reloaded = new CrateStorage(backing);
    expect(reloaded.getSavedFxPresets()).toHaveLength(1);
    expect(reloaded.getSavedFxPresets()[0].name).toBe('Trunk Smash');
    expect(reloaded.getSavedFxPresets()[0].fx.bassDriveDb).toBe(13);

    reloaded.deleteFxPreset(saved.id);
    expect(reloaded.getSavedFxPresets()).toEqual([]);
  });
});
