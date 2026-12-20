import { describe, expect, it } from 'vitest';
import { CatalogEngine } from './CatalogEngine';

describe('CatalogEngine', () => {
  it('contains at least 300 distinct playable TrackVariants across 30 TrackFamilies and 12 EditPresets', () => {
    const engine = new CatalogEngine();
    const stats = engine.getStats();

    expect(stats.familyCount).toBe(30);
    expect(stats.presetCount).toBe(12);
    expect(stats.totalVariants).toBe(360);
    expect(stats.totalVariants).toBeGreaterThanOrEqual(300);

    const allVariants = engine.queryVariants({});
    expect(allVariants).toHaveLength(360);

    const ids = new Set(allVariants.map((variant) => variant.id));
    expect(ids.size).toBe(360);
  });

  it('computes authentic effective BPM and pitch shifts per EditPreset without changing base family BPM', () => {
    const engine = new CatalogEngine();
    const neckHurtGrouped = engine.queryGroupedFamilies({ query: 'Neck Hurt' });

    expect(neckHurtGrouped.length).toBeGreaterThanOrEqual(1);
    const mainNeckHurt = neckHurtGrouped[0];
    expect(mainNeckHurt.family.title).toBe('Montagem Neck Hurt');

    const original = mainNeckHurt.variants.find((v) => v.presetId === 'original');
    const superSlowed = mainNeckHurt.variants.find((v) => v.presetId === 'super-slowed');
    const spedUp = mainNeckHurt.variants.find((v) => v.presetId === 'sped-up');

    expect(original).toBeDefined();
    expect(superSlowed).toBeDefined();
    expect(spedUp).toBeDefined();

    expect(original!.effectiveBpm).toBe(mainNeckHurt.family.baseBpm);
    expect(superSlowed!.effectiveBpm).toBeLessThan(original!.effectiveBpm);
    expect(spedUp!.effectiveBpm).toBeGreaterThan(original!.effectiveBpm);
    expect(superSlowed!.fxDefaults.speedRate).toBeCloseTo(0.72, 2);
    expect(superSlowed!.fxDefaults.reverbWet).toBeGreaterThan(0.4);
  });

  it('filters variants accurately by subgenre, edit preset, BPM range, favorites, and search query', () => {
    const engine = new CatalogEngine();

    const brainrotBass = engine.queryVariants({
      subgenre: 'brainrot-memes',
      presetId: 'bass-boosted',
    });
    expect(brainrotBass).toHaveLength(6);
    expect(brainrotBass.every((v) => v.subgenre === 'brainrot-memes' && v.presetId === 'bass-boosted')).toBe(true);

    const miguelOnly = engine.queryVariants({ query: 'miguel' });
    expect(miguelOnly.length).toBeGreaterThanOrEqual(72); // at least 6 Miguel families x 12 edits

    const favIds = new Set([brainrotBass[0].id, miguelOnly[0].id]);
    const favFiltered = engine.queryVariants({
      favoritesOnly: true,
      favoriteIds: favIds,
    });
    expect(favFiltered.map((v) => v.id).sort()).toEqual([...favIds].sort());

    const fastTracks = engine.queryVariants({ minBpm: 185 });
    expect(fastTracks.length).toBeGreaterThan(0);
    expect(fastTracks.every((v) => v.effectiveBpm >= 185)).toBe(true);
  });

  it('exposes clean lookup by variant ID and safe handling for unknown IDs', () => {
    const engine = new CatalogEngine();
    const first = engine.queryVariants({})[0];

    expect(engine.getVariantById(first.id)).toEqual(first);
    expect(engine.getVariantById('non-existent-id')).toBeUndefined();
  });

  it('sorts grouped families when sortBy is specified and derives featured drops from featured families', () => {
    const engine = new CatalogEngine();
    const descending = engine.queryGroupedFamilies({ sortBy: 'bpm-desc' });
    expect(descending[0].family.baseBpm).toBeGreaterThanOrEqual(descending[1].family.baseBpm);
    expect(descending[0].family.baseBpm).toBeGreaterThanOrEqual(
      descending[descending.length - 1].family.baseBpm,
    );

    const featured = engine.getFeaturedDrops();
    expect(featured.length).toBeGreaterThanOrEqual(5);
    expect(featured.every((v) => v.featured)).toBe(true);
  });
});
