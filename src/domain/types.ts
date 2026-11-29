export type SubgenreId =
  | 'neck-hurt'
  | 'miguel-phonk'
  | 'brainrot-memes'
  | 'krushfunk-glitch'
  | 'cathedral-baile';

export type EditPresetId =
  | 'original'
  | 'slowed'
  | 'super-slowed'
  | 'ultra-slowed'
  | 'sped-up'
  | 'nightcore'
  | 'bass-boosted'
  | 'overdrive'
  | 'cathedral-reverb'
  | 'phonk-cowbell'
  | 'chopped-screwed'
  | '8d-spatial';

export type VowelCode = 'a' | 'e' | 'i' | 'o' | 'u';

export type MemeSfxKind =
  | 'none'
  | 'car-rev'
  | 'brass-stab'
  | 'glitch-burst'
  | 'horn-drop'
  | 'sub-alarm';

export interface BassStep {
  offset: number;
  glide?: boolean;
  accent?: boolean;
}

export interface SynthesisPatch {
  scaleRootHz: number;
  cowbellPattern: readonly (number | null)[];
  bassPattern: readonly (BassStep | null)[];
  kickSteps: readonly number[];
  snareSteps: readonly number[];
  hatSteps: readonly number[];
  chopSteps: readonly number[];
  vocalVowels: readonly VowelCode[];
  memeSfx: MemeSfxKind;
  sfxStep: number;
  cowbellRatio: number;
}

export interface FxRackState {
  speedRate: number;
  bassDriveDb: number;
  reverbWet: number;
  krushAmount: number;
  spatialPanRate: number;
  chopGateDepth: number;
  cowbellBoostDb: number;
}

export interface TrackFamily {
  id: string;
  index: number;
  title: string;
  subgenre: SubgenreId;
  subgenreLabel: string;
  baseBpm: number;
  musicalKey: string;
  tagline: string;
  tags: readonly string[];
  featured?: boolean;
  patch: SynthesisPatch;
}

export interface EditPreset {
  id: EditPresetId;
  label: string;
  shortLabel: string;
  description: string;
  speedMultiplier: number;
  pitchSemitones: number;
  energyDelta: number;
  fxDefaults: FxRackState;
}

export interface TrackVariant {
  id: string;
  familyId: string;
  familyTitle: string;
  presetId: EditPresetId;
  presetLabel: string;
  presetShortLabel: string;
  fullTitle: string;
  subgenre: SubgenreId;
  subgenreLabel: string;
  baseBpm: number;
  effectiveBpm: number;
  pitchSemitones: number;
  musicalKey: string;
  durationSeconds: number;
  energyScore: number;
  tagline: string;
  tags: readonly string[];
  featured: boolean;
  patch: SynthesisPatch;
  fxDefaults: FxRackState;
}

export interface CatalogFilter {
  query?: string;
  subgenre?: SubgenreId | 'all';
  presetId?: EditPresetId | 'all';
  minBpm?: number;
  maxBpm?: number;
  favoritesOnly?: boolean;
  favoriteIds?: ReadonlySet<string>;
  crateVariantIds?: ReadonlySet<string>;
  sortBy?: 'catalog' | 'bpm-desc' | 'bpm-asc' | 'energy-desc' | 'title-asc';
}

export interface GroupedFamilyResult {
  family: TrackFamily;
  variants: TrackVariant[];
}

export interface CatalogStats {
  familyCount: number;
  presetCount: number;
  totalVariants: number;
  subgenreCounts: Record<SubgenreId, number>;
}

export interface Crate {
  id: string;
  name: string;
  createdAt: number;
  variantIds: string[];
}

export interface SavedFxPreset {
  id: string;
  name: string;
  fx: FxRackState;
}

export interface CustomAudioSlot {
  id: string;
  fileName: string;
  durationSeconds: number;
  sampleRate: number;
}
