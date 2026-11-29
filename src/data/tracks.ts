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
  | 'mega-funk'
  | 'phonk-funk'
  | 'baile'
  | 'slowed';

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'neck-hurt', label: 'Neck Hurt' },
  { id: 'montagem', label: 'Montagem' },
  { id: 'mega-funk', label: 'Mega Funk' },
  { id: 'phonk-funk', label: 'Phonk Funk' },
  { id: 'baile', label: 'Baile Funk' },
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
    id: 'neck-hurt-slowed',
    title: 'NECK HURT — Slowed + Reverb',
    artist: 'VHM4D / slowed edit',
    youtubeId: 'Y_T6L2-XJnM',
    tags: ['neck hurt', 'slowed', 'reverb'],
    category: 'slowed',
  },
  {
    id: 'neck-hurt-tiktok',
    title: 'Neck Hurt (TikTok Mashup)',
    artist: 'Various',
    youtubeId: 'nPBjCoDzKcA',
    tags: ['neck hurt', 'mashup', 'tiktok'],
    category: 'neck-hurt',
  },
  {
    id: 'neck-hurt-phonk',
    title: 'Neck Hurt x Phonk Remix',
    artist: 'Phonk Edit',
    youtubeId: 'JX3qlQOcGVY',
    tags: ['neck hurt', 'phonk', 'remix'],
    category: 'phonk-funk',
  },
  // ── Montagem ───────────────────────────────────────────────────────────────
  {
    id: 'montagem-tropa',
    title: 'MONTAGEM DA TROPA',
    artist: 'DJ Yago Loko',
    youtubeId: 'fJRvtYETRtY',
    tags: ['montagem', 'tropa', 'viral'],
    category: 'montagem',
  },
  {
    id: 'montagem-automotivo',
    title: 'MONTAGEM AUTOMOTIVO REBAIXADO',
    artist: 'DJ Carlin',
    youtubeId: 'LHCob76kigE',
    tags: ['montagem', 'automotivo'],
    category: 'montagem',
  },
  {
    id: 'montagem-viral-2024',
    title: 'Montagem Viral 2024',
    artist: 'DJ GBR',
    youtubeId: 'YWUF7F1FHJI',
    tags: ['montagem', 'viral', '2024'],
    category: 'montagem',
  },
  {
    id: 'montagem-bruxo',
    title: 'MONTAGEM BRUXO DO FUNK',
    artist: 'MC Ryan SP',
    youtubeId: 'B2cDSAMFJG8',
    tags: ['montagem', 'bruxo', 'mc ryan'],
    category: 'montagem',
  },
  {
    id: 'montagem-beat-viral',
    title: 'BEAT MONTAGEM VIRAL',
    artist: 'DJ Ruan',
    youtubeId: 'GqnXiHQ_Rts',
    tags: ['montagem', 'beat', 'viral'],
    category: 'montagem',
  },
  // ── Mega Funk ──────────────────────────────────────────────────────────────
  {
    id: 'mega-funk-2024',
    title: 'MEGA FUNK 2024 — AS MELHORES',
    artist: 'DJ Vinicin',
    youtubeId: 'h7ArUgxtBDI',
    tags: ['mega funk', 'mix', '2024'],
    category: 'mega-funk',
  },
  {
    id: 'mega-funk-ravanelo',
    title: 'MEGA FUNK RAVANELO',
    artist: 'DJ Ravanelo',
    youtubeId: 'PN3hZJEXBw4',
    tags: ['mega funk', 'ravanelo'],
    category: 'mega-funk',
  },
  {
    id: 'mega-funk-nonstop',
    title: 'MEGA FUNK NONSTOP — Pancadão',
    artist: 'DJ Pedro SCR',
    youtubeId: 'PX-PPBpS_Zk',
    tags: ['mega funk', 'nonstop', 'pancadão'],
    category: 'mega-funk',
  },
  {
    id: 'mega-funk-so-paredão',
    title: 'MEGA FUNK SÓ PAREDÃO 2024',
    artist: 'Mix Funk',
    youtubeId: 'YuLiMB_UJCI',
    tags: ['mega funk', 'paredão', '2024'],
    category: 'mega-funk',
  },
  {
    id: 'mega-funk-bruxo',
    title: 'MEGA FUNK — BRUXO DO FUNK',
    artist: 'MC Ryan SP / Remix',
    youtubeId: 'JqLi8rDOC9Q',
    tags: ['mega funk', 'bruxo', 'viral'],
    category: 'mega-funk',
  },
  // ── Phonk Funk ─────────────────────────────────────────────────────────────
  {
    id: 'phonk-funk-mango',
    title: 'PHONK FUNK — MANGO EDIT',
    artist: 'Mango Phonk',
    youtubeId: 'JsP9gQTbdlw',
    tags: ['phonk', 'funk', 'mango'],
    category: 'phonk-funk',
  },
  {
    id: 'phonk-baile-mix',
    title: 'PHONK × BAILE FUNK MIX',
    artist: 'DJ Anomaly',
    youtubeId: 'PqNw-MjzP18',
    tags: ['phonk', 'baile', 'mix'],
    category: 'phonk-funk',
  },
  {
    id: 'phonk-nonstop-2024',
    title: 'PHONK FUNK NONSTOP 2024',
    artist: 'Various',
    youtubeId: 'MIjv3VEzMPg',
    tags: ['phonk', 'nonstop', '2024'],
    category: 'phonk-funk',
  },
  // ── Baile Funk ─────────────────────────────────────────────────────────────
  {
    id: 'baile-pancadao',
    title: 'BAILE FUNK — PANCADÃO PESADO',
    artist: 'DJ Marlboro / Mix',
    youtubeId: 'HoiCHMKXSPE',
    tags: ['baile', 'pancadão', 'heavy'],
    category: 'baile',
  },
  {
    id: 'baile-viral-carioca',
    title: 'FUNK CARIOCA — VIRAL 2024',
    artist: 'MC Negão da BL',
    youtubeId: 'YqsFLtRMRbg',
    tags: ['baile', 'carioca', 'viral'],
    category: 'baile',
  },
  {
    id: 'baile-rave-funk',
    title: 'RAVE DO FUNK — PESADÃO',
    artist: 'DJ Rennan da Penha',
    youtubeId: '8U-hnC2GTHU',
    tags: ['rave', 'funk', 'pesadão'],
    category: 'baile',
  },
  {
    id: 'baile-remix-2024',
    title: 'FUNK REMIX 2024 — GRAVÃO',
    artist: 'DJ GBR',
    youtubeId: 'RxJCDOaQ7Bs',
    tags: ['funk', 'remix', '2024'],
    category: 'baile',
  },
  // ── Slowed / Reverb ────────────────────────────────────────────────────────
  {
    id: 'slowed-montagem-tropa',
    title: 'Montagem Tropa — Slowed',
    artist: 'slowed edit',
    youtubeId: 'BDCsPl7a0vw',
    tags: ['slowed', 'montagem', 'chill'],
    category: 'slowed',
  },
  {
    id: 'slowed-mega-funk',
    title: 'Mega Funk — Slowed + Reverb',
    artist: 'slow mix',
    youtubeId: 'VmL7_sLXlgg',
    tags: ['slowed', 'reverb', 'mega funk'],
    category: 'slowed',
  },
  {
    id: 'slowed-baile-reverb',
    title: 'Baile Funk — Night Drive Slowed',
    artist: 'night drive edits',
    youtubeId: 'nQPvchGt2Zo',
    tags: ['slowed', 'baile', 'night'],
    category: 'slowed',
  },
];
