import { computeEffectiveBpm } from '../audio/MontagemDSPGraph';
import type {
  CatalogFilter,
  CatalogStats,
  EditPreset,
  GroupedFamilyResult,
  SubgenreId,
  TrackFamily,
  TrackVariant,
} from '../domain/types';
import { EDIT_PRESETS } from './editPresets';
import { TRACK_FAMILIES } from './families';

const BASE_LOOP_BARS = 8;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function computeVariant(family: TrackFamily, preset: EditPreset): TrackVariant {
  const effectiveBpm = computeEffectiveBpm(family.baseBpm, preset.speedMultiplier);
  const rawSeconds = (BASE_LOOP_BARS * 4 * 60) / Math.max(40, effectiveBpm);
  const durationSeconds = Math.round(rawSeconds * 10) / 10;

  const baseEnergy = Math.round(clamp((family.baseBpm - 115) * 1.4 + 55, 45, 92));
  const energyScore = clamp(baseEnergy + preset.energyDelta, 25, 100);

  return {
    id: `${family.id}__${preset.id}`,
    familyId: family.id,
    familyTitle: family.title,
    presetId: preset.id,
    presetLabel: preset.label,
    presetShortLabel: preset.shortLabel,
    fullTitle: `${family.title} — ${preset.label}`,
    subgenre: family.subgenre,
    subgenreLabel: family.subgenreLabel,
    baseBpm: family.baseBpm,
    effectiveBpm,
    pitchSemitones: preset.pitchSemitones,
    musicalKey: family.musicalKey,
    durationSeconds,
    energyScore,
    tagline: family.tagline,
    tags: [...family.tags, preset.id, preset.label.toLowerCase()],
    featured: Boolean(family.featured),
    patch: family.patch,
    fxDefaults: { ...preset.fxDefaults },
  };
}

export class CatalogEngine {
  private readonly families: readonly TrackFamily[];
  private readonly presets: readonly EditPreset[];
  private readonly variants: readonly TrackVariant[];
  private readonly variantById: ReadonlyMap<string, TrackVariant>;

  constructor(
    families: readonly TrackFamily[] = TRACK_FAMILIES,
    presets: readonly EditPreset[] = EDIT_PRESETS,
  ) {
    this.families = families;
    this.presets = presets;

    const built: TrackVariant[] = [];
    const lookup = new Map<string, TrackVariant>();

    for (const family of this.families) {
      for (const preset of this.presets) {
        const variant = computeVariant(family, preset);
        built.push(variant);
        lookup.set(variant.id, variant);
      }
    }

    this.variants = built;
    this.variantById = lookup;
  }

  getFamilies(): readonly TrackFamily[] {
    return this.families;
  }

  getPresets(): readonly EditPreset[] {
    return this.presets;
  }

  getStats(): CatalogStats {
    const subgenreCounts: Record<SubgenreId, number> = {
      'neck-hurt': 0,
      'miguel-phonk': 0,
      'brainrot-memes': 0,
      'krushfunk-glitch': 0,
      'cathedral-baile': 0,
    };

    for (const variant of this.variants) {
      subgenreCounts[variant.subgenre] += 1;
    }

    return {
      familyCount: this.families.length,
      presetCount: this.presets.length,
      totalVariants: this.variants.length,
      subgenreCounts,
    };
  }

  getVariantById(id: string): TrackVariant | undefined {
    return this.variantById.get(id);
  }

  getFeaturedDrops(): TrackVariant[] {
    const preferredPresets = [
      'super-slowed',
      'bass-boosted',
      'overdrive',
      'sped-up',
      'phonk-cowbell',
      'cathedral-reverb',
    ];
    const featuredFamilies = this.families.filter((f) => f.featured);
    return featuredFamilies
      .slice(0, 6)
      .map((family, idx) =>
        this.variantById.get(`${family.id}__${preferredPresets[idx % preferredPresets.length]}`),
      )
      .filter((v): v is TrackVariant => Boolean(v));
  }

  queryVariants(filter: CatalogFilter): TrackVariant[] {
    const normalizedQuery = filter.query?.trim().toLowerCase() ?? '';
    const subgenre = filter.subgenre ?? 'all';
    const presetId = filter.presetId ?? 'all';

    const matched = this.variants.filter((variant) => {
      if (subgenre !== 'all' && variant.subgenre !== subgenre) {
        return false;
      }
      if (presetId !== 'all' && variant.presetId !== presetId) {
        return false;
      }
      if (filter.minBpm !== undefined && variant.effectiveBpm < filter.minBpm) {
        return false;
      }
      if (filter.maxBpm !== undefined && variant.effectiveBpm > filter.maxBpm) {
        return false;
      }
      if (filter.favoritesOnly && (!filter.favoriteIds || !filter.favoriteIds.has(variant.id))) {
        return false;
      }
      if (filter.crateVariantIds && !filter.crateVariantIds.has(variant.id)) {
        return false;
      }
      if (normalizedQuery.length > 0) {
        const haystack = `${variant.fullTitle} ${variant.subgenreLabel} ${variant.tagline} ${variant.tags.join(' ')}`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) {
          return false;
        }
      }
      return true;
    });

    return this.sortVariants(matched, filter.sortBy ?? 'catalog');
  }

  queryGroupedFamilies(filter: CatalogFilter): GroupedFamilyResult[] {
    const matchingVariants = this.queryVariants({ ...filter, sortBy: 'catalog' });
    const byFamily = new Map<string, TrackVariant[]>();

    for (const variant of matchingVariants) {
      const group = byFamily.get(variant.familyId);
      if (group) {
        group.push(variant);
      } else {
        byFamily.set(variant.familyId, [variant]);
      }
    }

    const groups: GroupedFamilyResult[] = [];
    for (const family of this.families) {
      const variants = byFamily.get(family.id);
      if (variants && variants.length > 0) {
        groups.push({ family, variants });
      }
    }

    const sortBy = filter.sortBy ?? 'catalog';
    switch (sortBy) {
      case 'bpm-desc':
        return groups.sort((a, b) => b.family.baseBpm - a.family.baseBpm);
      case 'bpm-asc':
        return groups.sort((a, b) => a.family.baseBpm - b.family.baseBpm);
      case 'energy-desc':
        return groups.sort(
          (a, b) =>
            Math.max(...b.variants.map((v) => v.energyScore)) -
            Math.max(...a.variants.map((v) => v.energyScore)),
        );
      case 'title-asc':
        return groups.sort((a, b) => a.family.title.localeCompare(b.family.title));
      default:
        return groups;
    }
  }

  private sortVariants(items: TrackVariant[], sortBy: NonNullable<CatalogFilter['sortBy']>): TrackVariant[] {
    if (sortBy === 'catalog') {
      return items;
    }
    const copy = [...items];
    switch (sortBy) {
      case 'bpm-desc':
        return copy.sort((a, b) => b.effectiveBpm - a.effectiveBpm);
      case 'bpm-asc':
        return copy.sort((a, b) => a.effectiveBpm - b.effectiveBpm);
      case 'energy-desc':
        return copy.sort((a, b) => b.energyScore - a.energyScore);
      case 'title-asc':
        return copy.sort((a, b) => a.fullTitle.localeCompare(b.fullTitle));
      default:
        return copy;
    }
  }
}
