export interface Track {
  id: string;
  title: string;
  artist: string;
  youtubeId: string;
  tags: string[];
  category: Category;
}

export type Category =
  | 'neck-hurt'
  | 'montagem'
  | 'brainrot'
  | 'phonk-funk'
  | 'vhm4d'
  | 'slowed';

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'neck-hurt', label: 'Neck Hurt' },
  { id: 'montagem', label: 'Montagem' },
  { id: 'brainrot', label: 'Brainrot' },
  { id: 'phonk-funk', label: 'Phonk Funk' },
  { id: 'vhm4d', label: 'VHM4D' },
  { id: 'slowed', label: 'Slowed / Reverb' },
];

export const TRACKS: Track[] = [
  // ── Neck Hurt ──────────────────────────────────────────────────────────────
  {
    id: 'neck-hurt-original',
    title: 'MONTAGEM NECK HURT MANGO FUNK',
    artist: 'VHM4D',
    youtubeId: 'kGDC5r01hV0',
    tags: ['neck hurt', 'montagem', 'viral'],
    category: 'neck-hurt',
  },
  {
    id: 'neck-hurt-official',
    title: 'MONTAGEM NECK HURT MANGO FUNK (Official Audio)',
    artist: 'VHM4D',
    youtubeId: '9r5lTmOPQGY',
    tags: ['neck hurt', 'official'],
    category: 'neck-hurt',
  },
  {
    id: 'neck-hurt-sped',
    title: 'MONTAGEM NECK HURT MANGO FUNK (Sped Up)',
    artist: 'VHM4D',
    youtubeId: 'bZBOG-H6vSM',
    tags: ['neck hurt', 'sped up'],
    category: 'neck-hurt',
  },
  {
    id: 'neck-hurt-instrumental',
    title: 'MONTAGEM NECK HURT MANGO FUNK (Instrumental)',
    artist: 'TG DRIEN',
    youtubeId: 'WTcDFJBGIoY',
    tags: ['neck hurt', 'instrumental'],
    category: 'neck-hurt',
  },
  {
    id: 'neck-hurt-supersonic',
    title: 'Montagem SuperSonic Neck Hurts Version',
    artist: 'Dj Zicozin',
    youtubeId: '1RUB4DGa48Y',
    tags: ['neck hurt', 'supersonic'],
    category: 'neck-hurt',
  },
  {
    id: 'neck-hurt-slowed',
    title: 'MONTAGEM NECK HURT MANGO FUNK (Super Slowed)',
    artist: 'VHM4D',
    youtubeId: 'DBf1TONpLu0',
    tags: ['neck hurt', 'slowed'],
    category: 'slowed',
  },

  // ── Montagem ───────────────────────────────────────────────────────────────
  {
    id: 'montagem-xonada-samir',
    title: 'MONTAGEM XONADA',
    artist: 'Dj Samir, MXZI, DJ JAVI26',
    youtubeId: 'pUklUX8ITeo',
    tags: ['montagem', 'phonk', 'xonada'],
    category: 'montagem',
  },
  {
    id: 'montagem-xonada-vibe',
    title: 'MONTAGEM XONADA',
    artist: 'TheGoodVibe',
    youtubeId: 'JjPtDl6EJ3o',
    tags: ['montagem', 'xonada'],
    category: 'montagem',
  },
  {
    id: 'montagem-perigosa',
    title: 'MONTAGEM PERIGOSA',
    artist: 'DJ Samir, KVRXD, SEKIMANE',
    youtubeId: 'Jg6gdbxky-0',
    tags: ['montagem', 'phonk', 'perigosa'],
    category: 'montagem',
  },
  {
    id: 'montagem-rebola',
    title: 'MONTAGEM REBOLA (Super Slowed)',
    artist: 'ATLXS, DJ FKU',
    youtubeId: 'QVcbfQDViAk',
    tags: ['montagem', 'rebola', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'montagem-bailao',
    title: 'MONTAGEM BAILÃO',
    artist: 'TheGoodVibe',
    youtubeId: 'B9KFb_fmvV8',
    tags: ['montagem', 'bailão'],
    category: 'montagem',
  },
  {
    id: 'montagem-pr-funk',
    title: 'S3BZS — MONTAGEM PR FUNK',
    artist: 'The Vibe Guide',
    youtubeId: 'sOmLdai2ohw',
    tags: ['montagem', 'pr funk'],
    category: 'montagem',
  },
  {
    id: 'montagem-lost-media',
    title: 'MONTAGEM LOST MEDIA — DJ ZENITE (Ultra Slowed)',
    artist: 'Alphoeus',
    youtubeId: 'aQ0FZLaxEDk',
    tags: ['montagem', 'slowed', 'lost media'],
    category: 'slowed',
  },
  {
    id: 'montagem-vozes-funk',
    title: 'MONTAGEM VOZES DO FUNK — MEGA SLOWED',
    artist: 'RHODAFUNK',
    youtubeId: '2GgFNKoexms',
    tags: ['montagem', 'vozes', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'montagem-delirio',
    title: 'ZXVREN — MONTAGEM DELÍRIO (Super Slowed)',
    artist: 'phonk',
    youtubeId: 'X-r4nYoeo1k',
    tags: ['montagem', 'delírio', 'slowed'],
    category: 'slowed',
  },

  // ── Brainrot ───────────────────────────────────────────────────────────────
  {
    id: 'brainrot-all-animals',
    title: 'ALL BRAINROT ANIMALS MEME FUNK',
    artist: 'RioX',
    youtubeId: 'wphp1gY2ke8',
    tags: ['brainrot', 'animals', 'meme'],
    category: 'brainrot',
  },
  {
    id: 'brainrot-all-animals-2',
    title: 'ALL BRAINROT ANIMALS MEME FUNK [PART 2]',
    artist: 'RioX',
    youtubeId: 'BUDka8wbY8o',
    tags: ['brainrot', 'animals', 'meme', 'part 2'],
    category: 'brainrot',
  },
  {
    id: 'brainrot-viral-top10',
    title: 'TOP 10 MOST VIRAL BRAINROT ANIMAL MEME PHONK/FUNK 2025',
    artist: 'XHellBeats',
    youtubeId: 'rz4tiSN8nSw',
    tags: ['brainrot', 'viral', 'phonk'],
    category: 'brainrot',
  },
  {
    id: 'brainrot-trending',
    title: 'Trending Brainrot Animal Meme Funks',
    artist: 'XHellBeats',
    youtubeId: 'ZlTQ9Bk1IAA',
    tags: ['brainrot', 'trending', 'meme'],
    category: 'brainrot',
  },
  {
    id: 'brainrot-family',
    title: 'Brainrot Family Funk (Ultra Slowed)',
    artist: 'KPHK',
    youtubeId: 'QnA3EyEgK7E',
    tags: ['brainrot', 'family', 'slowed'],
    category: 'slowed',
  },

  // ── Phonk / Mega Funk Mixes ────────────────────────────────────────────────
  {
    id: 'viral-top10-montagem',
    title: 'TOP 10 MOST VIRAL MONTAGEM PHONK/FUNK 2025',
    artist: 'Superior',
    youtubeId: 'MX0T6lZ8IQo',
    tags: ['viral', 'phonk', 'montagem', 'mix'],
    category: 'phonk-funk',
  },
  {
    id: 'viral-phonk-funk-2026',
    title: 'Most Viral Phonk/Funk 2026',
    artist: 'NTL Funk',
    youtubeId: '6tbsgiKiE9A',
    tags: ['viral', 'phonk', 'funk', '2026'],
    category: 'phonk-funk',
  },
  {
    id: 'mega-mix-2026',
    title: 'TOP 100 VIRAL PHONK / FUNK / HARDTEKK 2026 — 2.5HR Mix',
    artist: 'Lado',
    youtubeId: 'Fzb9m5N1GMg',
    tags: ['mix', 'phonk', 'hardtekk', 'viral'],
    category: 'phonk-funk',
  },

  // ── VHM4D ─────────────────────────────────────────────────────────────────
  {
    id: 'vhm4d-baby-laugh',
    title: 'BABY LAUGH JERSEY FUNK',
    artist: 'VHM4D',
    youtubeId: 'w6N4bm7mQ_A',
    tags: ['vhm4d', 'jersey funk', 'baby laugh'],
    category: 'vhm4d',
  },
  {
    id: 'vhm4d-crumbl',
    title: 'CRUMBL FUNK',
    artist: 'VHM4D',
    youtubeId: 'ixSTPc81dUQ',
    tags: ['vhm4d', 'crumbl'],
    category: 'vhm4d',
  },
  {
    id: 'vhm4d-narwhals',
    title: 'Narwhals Funk — VHM4D',
    artist: 'VHM4D / 5DZM Music',
    youtubeId: '8sb39Xu3Vrw',
    tags: ['vhm4d', 'narwhals'],
    category: 'vhm4d',
  },
  {
    id: 'vhm4d-ng-articulation',
    title: 'NG ARTICULATION FUNK',
    artist: 'VHM4D',
    youtubeId: 'kz60xxYd4ZA',
    tags: ['vhm4d', 'articulation'],
    category: 'vhm4d',
  },
  {
    id: 'vhm4d-old-speaker',
    title: 'Old Speaker Funk',
    artist: 'VHM4D',
    youtubeId: 'VyfVQDj-Yvc',
    tags: ['vhm4d', 'old speaker'],
    category: 'vhm4d',
  },
  {
    id: 'vhm4d-laugh-funk',
    title: 'LAUGH FUNK',
    artist: 'VHM4D',
    youtubeId: '6l2lMbYdk-0',
    tags: ['vhm4d', 'laugh funk'],
    category: 'vhm4d',
  },
];
