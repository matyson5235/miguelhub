export interface Track {
  id: string;
  title: string;
  artist: string;
  youtubeId: string;
  tags: string[];
  category: Category;
}

export type Category =
  | 'miguel'
  | 'neck-hurt'
  | 'diddy'
  | 'misery'
  | 'italian-brainrot'
  | 'brainrot'
  | 'hava-netanyahu'
  | 'patriot-warriors'
  | 'phonk'
  | 'slowed';

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'miguel', label: 'Miguel Funk' },
  { id: 'neck-hurt', label: 'Neck Hurt' },
  { id: 'diddy', label: "Diddy's Car & Blud" },
  { id: 'misery', label: 'Misery & Mashups' },
  { id: 'italian-brainrot', label: 'Italian Brainrot' },
  { id: 'brainrot', label: 'Brainrot & Trollge' },
  { id: 'hava-netanyahu', label: 'Hava Nagila & Netanyahu' },
  { id: 'patriot-warriors', label: 'The Patriot Warriors' },
  { id: 'phonk', label: 'Phonk' },
  { id: 'slowed', label: 'Slowed / Reverb' },
];

export const TRACKS: Track[] = [
    title: 'MONTAGEM MIGUEL',
    artist: 'DJ Big Lester',
    youtubeId: 'VgoUSTZbRpQ',
    tags: ['miguel', 'montagem'],
    category: 'miguel',
  },
  {
    id: 'miguel-funk-pixelplot',
    title: 'Miguel Funk',
    artist: 'PixelPlot',
    youtubeId: 'Do-diObR-mU',
    tags: ['miguel', 'funk'],
    category: 'miguel',
  },
  {
    id: 'miguel-phonk-sl33py',
    title: 'MIGUEL MIGUEL PHONK',
    artist: 'SL33PYX',
    youtubeId: 'kGDC5r01hV0',
    tags: ['miguel', 'phonk', 'viral'],
    category: 'miguel',
  },
  {
    id: 'miguel-vs-sukuna',
    title: 'NECK HURT x MIGUEL VS SUKUNA — Brazilian Phonk',
    artist: 'Destruct',
    youtubeId: 'WJO5c3tnFuc',
    tags: ['miguel', 'neck hurt', 'phonk', 'sukuna'],
    category: 'miguel',
  },
  {
    id: 'miguel-phonk-ultra-fast-reverb',
    title: 'Miguel Phonk (Ultra Fast + Reverb)',
    artist: 'MemeDumpsDaily',
    youtubeId: 'XHxhr4y8TfE',
    tags: ['miguel', 'slowed', 'phonk'],
    category: 'miguel',
  },
  {
    id: 'miguel-phonk-tiktok-version-x-vini-jr-1-ho',
    title: 'Miguel Phonk - Tiktok Version x Vini Jr. 1 hour',
    artist: '1 Hour Phonk Time',
    youtubeId: 'dZAWoUW_tJ4',
    tags: ['miguel', '1 hour', 'phonk'],
    category: 'miguel',
  },
  {
    id: 'miguel-phonk-sped-up-arhamlanddev',
    title: 'MIGUEL PHONK (SPED UP) - ARHAMLANDDEV',
    artist: 'Arhamlanddev',
    youtubeId: '-ZGpIOXHSaM',
    tags: ['miguel', 'sped up', 'phonk'],
    category: 'miguel',
  },
  {
    id: 'miguel-phonk-but-on-the-violin',
    title: 'Miguel Phonk but on the Violin',
    artist: 'Majestic Violin',
    youtubeId: 'P7P6HJL4McU',
    tags: ['miguel', 'phonk'],
    category: 'miguel',
  },
  {
    id: 'miguel-phonk-4k-official-music-audio',
    title: 'Miguel Phonk 4K | Official Music Audio',
    artist: 'Random_Gui',
    youtubeId: 'ccIA3A-cKco',
    tags: ['miguel', 'phonk'],
    category: 'miguel',
  },
  {
    id: 'grief-stalemate-x-miguel-miguel-phonk-mash',
    title: 'GRIEF (Stalemate) x MIGUEL MIGUEL PHONK - Mashup',
    artist: 'KittoGMD',
    youtubeId: 'TWTDywLssH8',
    tags: ['miguel', 'mashup', 'phonk'],
    category: 'miguel',
  },
  {
    id: 'acheron-mashup-thermodynamix-x-miguel-phon',
    title: 'Acheron Mashup | Thermodynamix X Miguel Phonk',
    artist: 'HidolSong',
    youtubeId: '_DNI-caFOkI',
    tags: ['miguel', 'mashup', 'phonk'],
    category: 'miguel',
  },
  {
    id: 'miguel-phonk-super-faster',
    title: 'MIGUEL Phonk (SUPER FASTER)',
    artist: 'CROWN BEAR',
    youtubeId: 'gDUMizX3M7c',
    tags: ['miguel', 'phonk'],
    category: 'miguel',
  },
  {
    id: 'miguel-miguel-phonk-sl33pyx',
    title: 'MIGUEL MIGUEL PHONK - SL33PYX',
    artist: 'Phonki Lee',
    youtubeId: 'bNJp7Yh8b_g',
    tags: ['miguel', 'phonk'],
    category: 'miguel',
  },
  {
    id: 'miguel-phonk-miguel-funk-by-rottunes',
    title: 'Miguel Phonk (Miguel Funk) (by RotTunes)',
    artist: 'RotTunes',
    youtubeId: 'xx5k24BaLH4',
    tags: ['miguel', 'phonk'],
    category: 'miguel',
  },
  {
    id: 'mc-a-store-matadota-miguel-1-hour-loop',
    title: 'Mc A-Store - MATADOTA (Miguel) [1 Hour Loop]',
    artist: 'One Hour Funk',
    youtubeId: 'aDiCIOatefY',
    tags: ['miguel', '1 hour'],
    category: 'miguel',
  },
  {
    id: 'miguel-phonk-speed-up-mega-miguel-funk',
    title: 'Miguel Phonk Speed Up (Mega Miguel Funk)',
    artist: 'Atakan Oruc',
    youtubeId: 'LGDOwi4My3k',
    tags: ['miguel', 'sped up', 'phonk'],
    category: 'miguel',
  },
  {
    id: 'miguel-funk',
    title: 'Miguel funk',
    artist: 'Mickey',
    youtubeId: 'Jm68nskgPJ8',
    tags: ['miguel'],
    category: 'miguel',
  },
  {
    id: 'miguel-phonk',
    title: 'MIGUEL PHONK',
    artist: 'SL33PYX',
    youtubeId: 'ylE8d9f0T9E',
    tags: ['miguel', 'phonk'],
    category: 'miguel',
  },
  {
    id: 'thermodynamix-x-mega-miguel-phonk-gd-mashu',
    title: 'Thermodynamix x Mega Miguel Phonk | GD Mashup',
    artist: 'PinkCat6',
    youtubeId: 'TBy18b28i88',
    tags: ['miguel', 'mashup', 'phonk'],
    category: 'miguel',
  },
  {
    id: 'montagem-miguel-sped-up',
    title: 'MONTAGEM MIGUEL (Sped Up)',
    artist: 'DJ Big Lester',
    youtubeId: 'dM4yTurjtG0',
    tags: ['miguel', 'sped up', 'montagem'],
    category: 'miguel',
  },
  {
    id: 'montagem-miguel-mc-arcanjo-dj-yui7',
    title: 'MONTAGEM MIGUEL - MC ARCANJO [DJ YUI7]',
    artist: 'DJ V9R DA DZ7',
    youtubeId: 'liE8H863Wmw',
    tags: ['miguel', 'montagem'],
    category: 'miguel',
  },
  {
    id: 'miguel-phonk-87cm',
    title: 'Miguel (Phonk)',
    artist: 'MEMEHUNTER - Topic',
    youtubeId: '87cMac1D0tk',
    tags: ['miguel', 'phonk'],
    category: 'miguel',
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
    id: 'neck-hurt-supersonic-improved',
    title: 'Montagem Supersonic — Neckhurts Version (Improved)',
    artist: 'REMIX DREAMLAND',
    youtubeId: 'lqHHaDwi4js',
    tags: ['neck hurt', 'supersonic', 'improved'],
    category: 'neck-hurt',
  },
  {
    id: 'neck-hurts-dj-melon',
    title: 'DJ Melon — Neck Hurts',
    artist: 'xX_ObamaGamer_Xx',
    youtubeId: '7kF3_IFPaJA',
    tags: ['neck hurt', 'dj melon'],
    category: 'neck-hurt',
  },
  {
    id: 'neck-hurts-dj-melon-2',
    title: 'DJ MELON (NeckHurts)',
    artist: 'Rootshay',
    youtubeId: 'UqFkguq89YU',
    tags: ['neck hurt', 'dj melon'],
    category: 'neck-hurt',
  },
  {
    id: 'rupert-neck-hurt',
    title: 'RUPERT NECK HURT FUNK',
    artist: 'DJ RZZFK',
    youtubeId: 'k-qvt50WbNs',
    tags: ['neck hurt', 'rupert'],
    category: 'neck-hurt',
  },
  {
    id: 'neck-hurts-funk-2',
    title: 'Neck Hurts Funk 2',
    artist: 'DJ POL3 DA D32 - Topic',
    youtubeId: 'IS_N95IfsVM',
    tags: ['neck hurt'],
    category: 'neck-hurt',
  },
  {
    id: 'neck-hurt-funk-vol-2',
    title: 'Neck Hurt Funk, Vol. 2',
    artist: 'Release - Topic',
    youtubeId: 'aOMwDCfZ55Q',
    tags: ['neck hurt'],
    category: 'neck-hurt',
  },
  {
    id: 'comfort-funk-lutsern-neck-hurt-remix',
    title: 'COMFORT FUNK - LUTSERN (NECK HURT REMIX)',
    artist: 'Mr_Chicken',
    youtubeId: 'e6dI11LlxhU',
    tags: ['neck hurt'],
    category: 'neck-hurt',
  },
  {
    id: 'montagem-bailao-neck-hurts-remix',
    title: 'Montagem Bailao (Neck hurts Remix)',
    artist: 'xDiosa_',
    youtubeId: 'I39uFzZ9Gfk',
    tags: ['neck hurt', 'montagem'],
    category: 'neck-hurt',
  },
  {
    id: 'montagem-neck-hurt-mango-funk-tiktok-edit',
    title: 'MONTAGEM NECK HURT MANGO FUNK | Tiktok edit',
    artist: 'House Tribe',
    youtubeId: '8TPC0EY35AA',
    tags: ['neck hurt', 'mango', 'montagem'],
    category: 'neck-hurt',
  },
  {
    id: 'montagem-neck-hurt-mango-funk-ondas-cerebr',
    title: 'MONTAGEM NECK HURT MANGO FUNK | Ondas Cerebrais x Loki Edit',
    artist: 'Kalcetoo',
    youtubeId: 'mVpS57bxPpg',
    tags: ['neck hurt', 'mango', 'montagem'],
    category: 'neck-hurt',
  },
  {
    id: 'montagem-neck-hurt-mango-funk-1-hour-exten',
    title: 'Montagem neck hurt mango funk 1 hour (extended)',
    artist: 'RAY',
    youtubeId: 'tYO9meoHn48',
    tags: ['neck hurt', 'mango', '1 hour', 'montagem'],
    category: 'neck-hurt',
  },
  {
    id: 'montagem-neck-hurt-mango-funk',
    title: 'MONTAGEM NECK HURT MANGO FUNK',
    artist: 'phonk songs',
    youtubeId: '366FWM5GBPA',
    tags: ['neck hurt', 'mango', 'montagem'],
    category: 'neck-hurt',
  },
  {
    id: 'neck-hurts-funk-2-dj-pol3-da-d32',
    title: 'Neck Hurts Funk 2 - DJ POL3 DA D32',
    artist: 'Hello.Guys.145',
    youtubeId: 'WLZ9sfeZGbk',
    tags: ['neck hurt'],
    category: 'neck-hurt',
  },
  {
    id: 'randy-marsh-neck-hurt-funk-full-song',
    title: 'RANDY MARSH NECK HURT FUNK [full song]',
    artist: 'Godfrey1998',
    youtubeId: '_f_Goa2Lt4s',
    tags: ['neck hurt'],
    category: 'neck-hurt',
  },
  {
    id: 'rupert-neck-hurt-normal-version',
    title: 'RUPERT NECK HURT [NORMAL VERSION]',
    artist: 'HERMES',
    youtubeId: 'mDf-nZo49Js',
    tags: ['neck hurt'],
    category: 'neck-hurt',
  },
  {
    id: 'bass-house-dj-melon-neck-hurts-shorter-ver',
    title: '[Bass House] DJ Melon - Neck Hurts (Shorter Version)',
    artist: 'Dank Memer Music',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['neck hurt'],
    category: 'neck-hurt',
  },
  {
    id: 'diddy-s-car-ressurected-original-beat',
    title: 'Diddy\'s Car Ressurected (Original Beat)',
    artist: 'Vexy and Havexy',
    youtubeId: 'VHO3lLCdicw',
    tags: ['diddy\'s car'],
    category: 'diddy',
  },
  {
    id: 'havexy-diddy-s-car-ressurected-lyrics',
    title: 'HaVexy - Diddy\'s car Ressurected (Lyrics)',
    artist: 'DihLyrics',
    youtubeId: '3s277UIpQuA',
    tags: ['diddy\'s car'],
    category: 'diddy',
  },
  {
    id: 'diddy-s-car-nightcore-havexy-ft-lord-tombo',
    title: 'Diddy\'s Car (Nightcore) - Havexy ft. Lord Tomboy Annie',
    artist: 'Scamvex',
    youtubeId: 'SMNrkmznTHs',
    tags: ['diddy\'s car', 'sped up'],
    category: 'diddy',
  },
  {
    id: 'call-of-diddy-diddy-s-car-sped-up',
    title: 'Call of Diddy - Diddy\'s Car (SPED UP)',
    artist: 'Diddler243',
    youtubeId: 'VOR-CFXzm-E',
    tags: ['diddy\'s car', 'sped up'],
    category: 'diddy',
  },
  {
    id: 'diddy-s-car-oilstream-diddy-boss-theme',
    title: 'Diddy\'s Car (Oilstream Diddy Boss Theme)',
    artist: 'WillTheBill',
    youtubeId: '4hMtf4q1_kk',
    tags: ['diddy\'s car'],
    category: 'diddy',
  },
  {
    id: 'diddy-s-car-resurrected-diddy-boss-theme-m',
    title: 'Diddy\'s car resurrected (Diddy Boss Theme) metal cover',
    artist: 'WillTheBill',
    youtubeId: 'HRAqipawnws',
    tags: ['diddy\'s car'],
    category: 'diddy',
  },
  {
    id: 'vexyuniverse-diddy-s-car-deleted-remix-spe',
    title: '@VexyUniverse - Diddy\'s car (deleted) | remix (speed up | nightcore)',
    artist: 'GAMMERCHIK',
    youtubeId: '6LGL43KalAs',
    tags: ['diddy\'s car', 'sped up'],
    category: 'diddy',
  },
  {
    id: 'diddy-s-car-metal-cover-prod-by-steve',
    title: 'Diddy\'s Car - [Metal Cover] Prod. by Steve',
    artist: 'Prod. by Steve',
    youtubeId: 'LN7pqVGmAao',
    tags: ['diddy\'s car'],
    category: 'diddy',
  },
  {
    id: 'diddy-s-car-feat-black-alaham-sped-up',
    title: 'Diddy\'s car | Feat. Black Alaham (Sped up)',
    artist: 'HavexUniverse reuploads',
    youtubeId: 'goZ4bbO5mH4',
    tags: ['diddy\'s car', 'sped up'],
    category: 'diddy',
  },
  {
    id: 'all-clash-royale-audios-diddy-shampiss-etc',
    title: 'all clash royale audios (diddy, shampiss etc)',
    artist: 'HyperLexus',
    youtubeId: 'hCKeX9CpZ3g',
    tags: ['diddy'],
    category: 'diddy',
  },
  {
    id: 'revival-of-diddys-car-by-kirkifyed-krisofr',
    title: 'Revival of Diddys Car by Kirkifyed Krisofried Gooner 67',
    artist: 'Kirkified Kris Jewer 67',
    youtubeId: '3Z26bqvYOeg',
    tags: ['diddy\'s car'],
    category: 'diddy',
  },
  {
    id: 'havexy-diddy-s-car-ressurected-incredible-',
    title: 'HaVexy Diddy\'s Car Ressurected & Incredible Dingo Dondo',
    artist: 'Thomasxclipz',
    youtubeId: '8iP46hufynA',
    tags: ['diddy\'s car'],
    category: 'diddy',
  },
  {
    id: 'diddys-car-ressurected',
    title: 'Diddys Car Ressurected',
    artist: 'HaVexy Archive',
    youtubeId: 'eh-0QxuUbUQ',
    tags: ['diddy\'s car'],
    category: 'diddy',
  },
  {
    id: 'funk-diddy-car-skibidi-neymar',
    title: 'Funk | Diddy Car Skibidi Neymar',
    artist: 'el negatio final',
    youtubeId: 'jJitfJh4L6U',
    tags: ['diddy'],
    category: 'diddy',
  },
  {
    id: 'diddy-blud-funk',
    title: 'DIDDY BLUD FUNK',
    artist: 'Release - Topic',
    youtubeId: 'CirvscKFuZU',
    tags: ['diddy'],
    category: 'diddy',
  },
  {
    id: 'diddy-blud-funk-e03w',
    title: 'Diddy Blud FUNK',
    artist: 'Xnovia',
    youtubeId: 'E03WZicSPWE',
    tags: ['diddy'],
    category: 'diddy',
  },
  {
    id: 'diddy-blud-funk-2vw9',
    title: 'Diddy Blud Funk',
    artist: 'Glitched 4000',
    youtubeId: '2vW9NH_-Da0',
    tags: ['diddy'],
    category: 'diddy',
  },
  {
    id: 'diddy-blud-funk-original',
    title: 'DIDDY BLUD FUNK - ORIGINAL',
    artist: 'NEST',
    youtubeId: 'Bb-z5O4fAIQ',
    tags: ['diddy'],
    category: 'diddy',
  },
  {
    id: 'diddy-s-car-meme-music-visualizer',
    title: 'Diddy\'s Car | Meme Music Visualizer',
    artist: 'Flowave',
    youtubeId: 'I-gQoLgZBwU',
    tags: ['diddy\'s car'],
    category: 'diddy',
  },
  {
    id: 'diddy-blud-funk-speed-up',
    title: 'DIDDY BLUD FUNK (Speed Up)',
    artist: 'Release - Topic',
    youtubeId: '1SLylmwXzEA',
    tags: ['diddy', 'sped up'],
    category: 'diddy',
  },
  {
    id: 'montagem-diddy-blud-visualizer',
    title: 'MONTAGEM DIDDY BLUD (Visualizer)',
    artist: 'HugeBoi and Cytrena',
    youtubeId: 'SqNJJhucdo8',
    tags: ['diddy', 'montagem'],
    category: 'diddy',
  },
  {
    id: 'montagem-diddy-blud',
    title: 'MONTAGEM DIDDY BLUD',
    artist: 'Cytrena',
    youtubeId: 'UOaShuTulhM',
    tags: ['diddy', 'montagem'],
    category: 'diddy',
  },
  {
    id: 'diddy-blud-on-the-calculator-funk',
    title: 'Diddy Blud on the Calculator (Funk)',
    artist: 'zedow.',
    youtubeId: 'c28170-isGQ',
    tags: ['diddy'],
    category: 'diddy',
  },
  {
    id: 'cytrena-montagem-diddy-blud',
    title: 'Cytrena - MONTAGEM DIDDY BLUD',
    artist: 'WSPK_official',
    youtubeId: 'ixnXhZx7r8s',
    tags: ['diddy', 'montagem'],
    category: 'diddy',
  },
  {
    id: 'cytrena-hugeboi-montagem-diddy-blud-offici',
    title: 'Cytrena, HugeBoi - MONTAGEM DIDDY BLUD (Official Visualizer)',
    artist: 'Cytrena and HugeBoi',
    youtubeId: 'TIyc-YG2ox8',
    tags: ['diddy', 'montagem'],
    category: 'diddy',
  },
  {
    id: 'montagem-nice-try-diddy-funk',
    title: 'MONTAGEM nice try Diddy funk',
    artist: 'Fuakwzevt',
    youtubeId: 'Boi2dM0LlAo',
    tags: ['diddy', 'montagem'],
    category: 'diddy',
  },
  {
    id: 'montagem-nice-try-diddy',
    title: 'MONTAGEM NICE TRY DIDDY',
    artist: 'Super_queen_epic',
    youtubeId: '0KzQUxobyJ4',
    tags: ['diddy', 'montagem'],
    category: 'diddy',
  },
  {
    id: 'blexster-montagem-nice-try-diddy',
    title: 'BLEXSTER - MONTAGEM NICE TRY DIDDY',
    artist: 'BLEXSTER',
    youtubeId: 'KcPaUQBhNDE',
    tags: ['diddy', 'montagem'],
    category: 'diddy',
  },
  {
    id: 'axzured-diddy-blud-funk-1-hour',
    title: 'Axzured - DIDDY BLUD FUNK (1 HOUR)',
    artist: 'streambeans',
    youtubeId: 'npF9KFxpE8w',
    tags: ['diddy', '1 hour'],
    category: 'diddy',
  },
  {
    id: 'montagem-nice-try-diddy-7mpf',
    title: 'MONTAGEM NICE TRY DIDDY',
    artist: 'DJ LOGANFK',
    youtubeId: '7mpFS49BBwQ',
    tags: ['diddy', 'montagem'],
    category: 'diddy',
  },
  {
    id: 'montagem-nice-try-diddy-tudw',
    title: 'Montagem nice try diddy',
    artist: 'MANNEDITZ',
    youtubeId: 'tUDw8XRD72Y',
    tags: ['diddy', 'montagem'],
    category: 'diddy',
  },
  {
    id: 'montagem-diddy-blud-sped-up',
    title: 'MONTAGEM DIDDY BLUD (Sped Up)',
    artist: 'Cytrena',
    youtubeId: 'ixtlUphJ2cE',
    tags: ['diddy', 'sped up', 'montagem'],
    category: 'diddy',
  },
  {
    id: 'montagem-diddy-blud-x-montagem-supersonic',
    title: 'MONTAGEM DIDDY BLUD x MONTAGEM SUPERSONIC',
    artist: 'Mar_agent',
    youtubeId: '01uVSkjm9hM',
    tags: ['diddy', 'montagem'],
    category: 'diddy',
  },
  {
    id: 'villager-sings-montagem-diddy-blud-ai-cove',
    title: 'Villager Sings MONTAGEM DIDDY BLUD (AI Cover)',
    artist: 'Villager AI Covers',
    youtubeId: 'ZvJ5YeAbp7w',
    tags: ['diddy', 'montagem'],
    category: 'diddy',
  },
  {
    id: 'montagem-diddy-blud-1hour',
    title: 'Montagem Diddy Blud 1hour',
    artist: 'Padyo',
    youtubeId: 'SVNb63KZv2g',
    tags: ['diddy', '1 hour', 'montagem'],
    category: 'diddy',
  },
  {
    id: 'what-is-this-diddy-blud-doing-on-the-calcu',
    title: 'What Is This Diddy Blud Doing On The Calculator',
    artist: 'Zinq',
    youtubeId: '178Zb0D9xJ0',
    tags: ['diddy'],
    category: 'diddy',
  },
  {
    id: 'what-is-this-diddy-blud-doing-at-home-all-',
    title: 'What Is This Diddy Blud Doing At Home All Day',
    artist: 'ELEVENZ AI MUSIC LAB',
    youtubeId: 'fmbMBTyocFQ',
    tags: ['diddy'],
    category: 'diddy',
  },
  {
    id: 'da-calculator-diddy-s-phonk-edit',
    title: 'DA CALCULATOR (DIDDY\'S PHONK) - EDIT',
    artist: 'Dr. LOVE',
    youtubeId: 'bRNzkgXpzpM',
    tags: ['diddy', 'phonk'],
    category: 'diddy',
  },
  {
    id: 'diddy-blud-calculator',
    title: 'Diddy Blud (Calculator)',
    artist: 'TUZYA',
    youtubeId: 'M8WudoM9884',
    tags: ['diddy'],
    category: 'diddy',
  },
  {
    id: 'diddy-blud-calculator-phonk-remix',
    title: 'Diddy Blud Calculator (PHONK REMIX)',
    artist: 'GavinZBeats',
    youtubeId: 'NMFyezXRRyU',
    tags: ['diddy', 'phonk'],
    category: 'diddy',
  },
  {
    id: 'yamal-edit-diddy-blud-funk',
    title: 'Yamal Edit [Diddy Blud Funk]',
    artist: 'Coco',
    youtubeId: '-6fdTVNYxvI',
    tags: ['diddy'],
    category: 'diddy',
  },
  {
    id: 'forsaken-x-diddy-blud-full-song',
    title: 'FORSAKEN X DIDDY BLUD FULL SONG',
    artist: 'zip',
    youtubeId: '7VNkqJsMpxU',
    tags: ['diddy'],
    category: 'diddy',
  },
  {
    id: 'diddy-blud-funk-mwzx',
    title: 'Diddy blud funk',
    artist: 'I BEAM3D Y0U',
    youtubeId: 'mWzXDeJ9ssg',
    tags: ['diddy'],
    category: 'diddy',
  },
  {
    id: 'what-is-this-diddy-blud-doing-on-the-calcu-_a1b',
    title: 'what is this diddy blud doing on the calculator (Sped Up)',
    artist: 'Sleewa Random Music',
    youtubeId: '_A1bkmONBR0',
    tags: ['diddy', 'sped up'],
    category: 'diddy',
  },
  {
    id: 'scary-diddy-bluds',
    title: 'scary diddy bluds',
    artist: 'BENZDANCE - Topic',
    youtubeId: 'oMgcXTR7PYk',
    tags: ['diddy'],
    category: 'diddy',
  },
  {
    id: 'diddyblud-hoodtrap',
    title: 'Diddyblud Hoodtrap',
    artist: 'POODEE - Topic',
    youtubeId: '-srZircAua0',
    tags: ['diddy'],
    category: 'diddy',
  },
  {
    id: 'what-is-this-diddy-blud-doing-on-the-calcu--_nn',
    title: 'What Is this diddy blud doing on the calculator (Hoodtrap)',
    artist: 'VaultVision',
    youtubeId: '-_NNb1KSpeE',
    tags: ['diddy'],
    category: 'diddy',
  },
  {
    id: 'what-is-this-diddy-blud-doing-on-the-calcu-xs6_',
    title: 'what is this diddy blud doing on the calculator (FULL VERSION)',
    artist: 'Sleewa Random Music',
    youtubeId: 'XS6_b-XcJ70',
    tags: ['diddy'],
    category: 'diddy',
  },
  {
    id: 'ggez-x-misery-x-verity-x-pray-for-the-left',
    title: 'GGEZ x Misery x Verity x Pray For The Left x Drake x Big Yahu x Rin Tin Tin x Bohemian Rhapsody',
    artist: 'Peanut Butter Man',
    youtubeId: 'sHPL7U8CR1s',
    tags: ['misery', 'mashup'],
    category: 'misery',
  },
  {
    id: 'industry-baby-x-charlie-s-inferno-x-verity',
    title: 'INDUSTRY BABY x Charlie\'s Inferno x Verity x Misery x Bohemian Rhapsody x Hello Neighbor n stuff',
    artist: 'DJ Frickle.12',
    youtubeId: 'O_TLc4LFvy0',
    tags: ['misery', 'mashup'],
    category: 'misery',
  },
  {
    id: 'industry-baby-x-dog-bark-fart-x-gubby-this',
    title: 'industry baby X dog bark fart X gubby this X tiki tiki X bohemianrhapsody X misery X Verity X more',
    artist: 'luiii',
    youtubeId: 'T4GRf9t0RPs',
    tags: ['misery', 'mashup'],
    category: 'misery',
  },
  {
    id: 'bad-piggies-x-everything-100-in-1-song-ft-',
    title: 'Bad piggies X everything (100 in 1 song ft beattpsx)',
    artist: 'luiii',
    youtubeId: 'QThYW0FNf_k',
    tags: ['misery'],
    category: 'misery',
  },
  {
    id: 'extended-version-charlie-s-inferno-twitter',
    title: '[Extended Version] Charlie\'s Inferno Twitter Meme',
    artist: 'Tytolis Memes',
    youtubeId: 'DAMw3dCh6nw',
    tags: ['misery'],
    category: 'misery',
  },
  {
    id: 'industry-baby-x-literally-everything',
    title: 'industry baby x LITERALLY EVERYTHING',
    artist: 'aerofm',
    youtubeId: '7nkmZP0RUz8',
    tags: ['mashup'],
    category: 'misery',
  },
  {
    id: '15-in-1-shampoo-ahh-mashup',
    title: '"15 in 1 shampoo" ahh mashup',
    artist: 'DJ Milkman',
    youtubeId: '6w2zgsegM1s',
    tags: ['mashup'],
    category: 'misery',
  },
  {
    id: 'industry-baby-x-one-little-pigeon-sitting-',
    title: 'industry baby x one little pigeon sitting in a tree x charlies inferno x everything',
    artist: 'EpiclyBlueberry',
    youtubeId: 'IuN6CXLlMXE',
    tags: ['mashup'],
    category: 'misery',
  },
  {
    id: 'industry-baby-x-the-2026-end-credits-x-mor',
    title: 'Industry Baby X The 2026 End Credits X more',
    artist: 'On The Beat Lyrics',
    youtubeId: 'EXZto4O9bBU',
    tags: ['mashup'],
    category: 'misery',
  },
  {
    id: 'pupsies-misery-official-lyric-video',
    title: 'pupsies - misery. (Official Lyric Video)',
    artist: 'pupsies',
    youtubeId: 'MzYO6_ld3LA',
    tags: ['misery', 'pupsies'],
    category: 'misery',
  },
  {
    id: 'misery-pupsies-remix',
    title: 'misery. - pupsies (Remix)',
    artist: 'Tyler Brooker',
    youtubeId: 'OFDJ_Zyw9kk',
    tags: ['misery', 'pupsies'],
    category: 'misery',
  },
  {
    id: 'misery-the-living-tombstone-remix-reupload',
    title: 'misery. (The Living Tombstone Remix) [REUPLOAD]',
    artist: 'Fanboy\'s Content Dump',
    youtubeId: 'wZ0NhZZZ-xo',
    tags: ['misery'],
    category: 'misery',
  },
  {
    id: 'verity-x-misery-remix-hey-it-s-me-it-s-mis',
    title: 'Verity x Misery remix Hey it\'s me it\'s misery',
    artist: 'tenzxroz',
    youtubeId: 'CAAUl_PXXvE',
    tags: ['misery'],
    category: 'misery',
  },
  {
    id: 'pupsies-misery-tiktok-version',
    title: 'pupsies - misery. | TikTok Version',
    artist: 'Bloodmoon',
    youtubeId: 'ohHfdTuDA8c',
    tags: ['misery', 'pupsies'],
    category: 'misery',
  },
  {
    id: 'misery-brazilian-phonk-remix-pupsies-dj-ky',
    title: 'Misery Brazilian Phonk Remix - Pupsies (DJ Kylle\'s VIP Remix)',
    artist: 'Kylle Musics Productions',
    youtubeId: 'LzPr1J9AS4M',
    tags: ['misery', 'pupsies', 'phonk'],
    category: 'misery',
  },
  {
    id: 'la-misery-funk-kvxn',
    title: 'LA MISERY FUNK - KVXN',
    artist: 'KVXN',
    youtubeId: 'YBr6nEU4BEo',
    tags: ['misery'],
    category: 'misery',
  },
  {
    id: 'misery-x-cpr-extended-version',
    title: 'Misery x CPR (extended version)',
    artist: 'Mizuki',
    youtubeId: 'aqt2vnwjx9k',
    tags: ['misery'],
    category: 'misery',
  },
  {
    id: 'industry-baby-x-bohemian-rhapsody-x-misery',
    title: 'industry baby X bohemian rhapsody X misery X funky ehh X Dracula X rin tin tin X Verity X more',
    artist: 'Nuggler',
    youtubeId: 'AISLDIgYtRY',
    tags: ['misery', 'mashup'],
    category: 'misery',
  },
  {
    id: 'misery-funk',
    title: 'MISERY FUNK',
    artist: 'Release - Topic',
    youtubeId: '1K_yJYrHcz0',
    tags: ['misery'],
    category: 'misery',
  },
  {
    id: 'misery-funk-dark-brazilian-funk-phonk',
    title: 'MISERY FUNK | DARK BRAZILIAN (FUNK + PHONK)',
    artist: 'Fx Rudiii',
    youtubeId: '8IcNH8n1tg0',
    tags: ['misery', 'phonk'],
    category: 'misery',
  },
  {
    id: 'misery-brazilian-phonk-dj-kylle-s-remix-ex',
    title: 'MISERY BRAZILIAN PHONK (DJ Kylle\'s Remix) - EXTENDED',
    artist: 'halo',
    youtubeId: 'il-DppKaPSI',
    tags: ['misery', 'phonk'],
    category: 'misery',
  },
  {
    id: 'misery-funk-yyrix',
    title: 'MISERY FUNK | YYRIX',
    artist: 'Yyrix',
    youtubeId: 'mU4Cf56yN5c',
    tags: ['misery'],
    category: 'misery',
  },
  {
    id: 'misery-brazilian-phonk-remix',
    title: 'Misery Brazilian Phonk Remix',
    artist: 'Stivion',
    youtubeId: 'roDMbyRLs5I',
    tags: ['misery', 'phonk'],
    category: 'misery',
  },
  {
    id: 'bosnjaa-funk-misery-official-audio',
    title: 'BOSNJAA - Funk misery. (Official audio)',
    artist: 'BOSNJAA',
    youtubeId: 'WN6F0Ay7Rv4',
    tags: ['misery'],
    category: 'misery',
  },
  {
    id: 'misery-funk-extended',
    title: 'MISERY FUNK [EXTENDED]',
    artist: 'PHANT X',
    youtubeId: 'YCiXJo6Rkgs',
    tags: ['misery'],
    category: 'misery',
  },
  {
    id: 'misery-hardtekk-edit-2026',
    title: 'MISERY | Hardtekk Edit (2026)',
    artist: 'ZxFacade',
    youtubeId: 'NHoBTq6A6jQ',
    tags: ['misery'],
    category: 'misery',
  },
  {
    id: 'misery-funk-brenix-edits',
    title: 'MISERY FUNK-BRENIX (edits)',
    artist: 'BrenixVR',
    youtubeId: 'tVMY0wh8xRA',
    tags: ['misery'],
    category: 'misery',
  },
  {
    id: 'misery-phonk',
    title: 'MISERY PHONK',
    artist: 'FXZL',
    youtubeId: 'rZnIQDj1ges',
    tags: ['misery', 'phonk'],
    category: 'misery',
  },
  {
    id: 'dada-put-on-that-misery-phonky-brainrot-re',
    title: 'Dada put on that misery - phonky brainrot remix',
    artist: 'shirokuma',
    youtubeId: '5qyikkCKGss',
    tags: ['misery', 'brainrot', 'phonk'],
    category: 'misery',
  },
  {
    id: 'misery-x-cpr-x-reese-s-puffs-extended-vers',
    title: 'Misery x CPR x Reese\'s Puffs (Extended Version)',
    artist: 'Lamaita',
    youtubeId: 'rgLgPTXdR4M',
    tags: ['misery'],
    category: 'misery',
  },
  {
    id: 'misery-x-cpr-x-12-more-songs-mashup',
    title: 'Misery x CPR x 12 more songs (mashup)',
    artist: 'InterChan',
    youtubeId: 'zh7wGzHElqE',
    tags: ['misery', 'mashup'],
    category: 'misery',
  },
  {
    id: 'misery-x-20-other-songs',
    title: 'Misery x 20 other songs',
    artist: 'Robin Oliveira',
    youtubeId: 'qUGKwENgfvk',
    tags: ['misery', 'mashup'],
    category: 'misery',
  },
  {
    id: 'slaughterhouse-x-misery-mashup-lost-xva-re',
    title: 'Slaughterhouse X Misery Mashup (LOST XVA REMIX X MISERY)',
    artist: 'esxtra',
    youtubeId: 'QBDOZXNtxmc',
    tags: ['misery', 'mashup'],
    category: 'misery',
  },
  {
    id: 'sunflower-x-bohemian-rhapsody-x-verity-x-m',
    title: 'Sunflower x Bohemian Rhapsody x Verity x Misery x Funky ehh x gubby this x Rin tin tin',
    artist: 'Commanderal',
    youtubeId: 'Vzr398ivQX0',
    tags: ['misery', 'mashup'],
    category: 'misery',
  },
  {
    id: 'misery-x-40-other-songs',
    title: 'Misery x 40 other songs',
    artist: 'Robin Oliveira',
    youtubeId: 'ejnFXTM8g7w',
    tags: ['misery', 'mashup'],
    category: 'misery',
  },
  {
    id: 'all-brainrot-animals-meme-funk',
    title: 'ALL BRAINROT ANIMALS MEME FUNK',
    artist: 'RioX',
    youtubeId: 'wphp1gY2ke8',
    tags: ['brainrot'],
    category: 'italian-brainrot',
  },
  {
    id: 'all-brainrot-funk-compilation-full-mix',
    title: 'All Brainrot FUNK Compilation (Full Mix)',
    artist: 'DJ RIO FUNK',
    youtubeId: 'sO4E7XwcUlE',
    tags: ['brainrot'],
    category: 'italian-brainrot',
  },
  {
    id: 'sigma-boy-x-brainrot-extinction',
    title: 'SIGMA BOY x BRAINROT EXTINCTION',
    artist: 'Plum Motion',
    youtubeId: 'XJfq237zAkg',
    tags: ['sigma', 'brainrot'],
    category: 'italian-brainrot',
  },
  {
    id: 'spaghetti-boom-boom-brazil-phonk-cover-ita',
    title: 'Spaghetti Boom Boom - Brazil Phonk Cover | Italian Brainrot',
    artist: 'Spaghetti Boom Boom',
    youtubeId: 'zTTYih8Q2w4',
    tags: ['brainrot', 'phonk'],
    category: 'italian-brainrot',
  },
  {
    id: 'brainrot-funk',
    title: 'BRAINROT FUNK',
    artist: 'DJ NEXX - Topic',
    youtubeId: 'AioQF72RUNY',
    tags: ['brainrot'],
    category: 'italian-brainrot',
  },
  {
    id: 'all-italian-brainrot-animals-meme-funk-pho',
    title: 'All Italian Brainrot Animals Meme Funk (Phonk) MIX',
    artist: 'Minika Land',
    youtubeId: 'WzcHsVG5edI',
    tags: ['brainrot', 'phonk'],
    category: 'italian-brainrot',
  },
  {
    id: 'all-brainrot-animals-meme-funk-mix',
    title: 'ALL BRAINROT ANIMALS MEME FUNK MIX',
    artist: 'RioX',
    youtubeId: 'SlnaT4wFgqI',
    tags: ['brainrot'],
    category: 'italian-brainrot',
  },
  {
    id: 'all-brainrot-animals-meme-funk-part-2',
    title: 'ALL BRAINROT ANIMALS MEME FUNK [PART 2]',
    artist: 'RioX',
    youtubeId: 'BUDka8wbY8o',
    tags: ['brainrot'],
    category: 'italian-brainrot',
  },
  {
    id: 'all-brainrot-funk',
    title: 'ALL BRAINROT FUNK',
    artist: 'sayuruxt',
    youtubeId: 'M5szNfRSW3g',
    tags: ['brainrot'],
    category: 'italian-brainrot',
  },
  {
    id: 'top-10-most-viral-brainrot-animal-meme-pho',
    title: 'TOP 10 MOST VIRAL BRAINROT ANIMAL MEME PHONK/FUNK',
    artist: 'XHellBeats',
    youtubeId: 'rz4tiSN8nSw',
    tags: ['brainrot', 'phonk'],
    category: 'italian-brainrot',
  },
  {
    id: 'tung-sahur-funk',
    title: 'TUNG SAHUR FUNK',
    artist: 'TRXSHBXY',
    youtubeId: 'hzCBhoZQNjk',
    tags: ['tung sahur'],
    category: 'italian-brainrot',
  },
  {
    id: 'tung-tung-tung-sahur-funk',
    title: 'TUNG TUNG TUNG SAHUR FUNK',
    artist: 'TheGoodVibe',
    youtubeId: 'UVdWx5oGvRY',
    tags: ['tung sahur'],
    category: 'italian-brainrot',
  },
  {
    id: 'w-w-tung-tung-tung-sahur-italian-brainrot',
    title: 'W&W - Tung Tung Tung Sahur (Italian Brainrot)',
    artist: 'W&W',
    youtubeId: '6onc3rpArns',
    tags: ['tung sahur', 'brainrot'],
    category: 'italian-brainrot',
  },
  {
    id: 'tung-tung-tung-sahur-ratatung',
    title: 'Tung Tung Tung Sahur - Ratatung',
    artist: 'Horror Skunx',
    youtubeId: 'TZAdoZy6y34',
    tags: ['tung sahur'],
    category: 'italian-brainrot',
  },
  {
    id: 'montagem-tung-sahur-sxygx-x-wuys-x-lancelo',
    title: 'MONTAGEM TUNG SAHUR - SXYGX x WUYS x LANCELOT',
    artist: 'RioX',
    youtubeId: 'zdtDe3n2TNg',
    tags: ['tung sahur', 'montagem'],
    category: 'italian-brainrot',
  },
  {
    id: 'tung-tung-tung-sahur-sad-baile-funk',
    title: 'TUNG TUNG TUNG SAHUR SAD BAILE FUNK',
    artist: 'NZXT',
    youtubeId: 'pljnzyJrHlQ',
    tags: ['tung sahur'],
    category: 'italian-brainrot',
  },
  {
    id: 'tung-tung-sahur-funk',
    title: 'TUNG TUNG SAHUR FUNK',
    artist: 'yatashi',
    youtubeId: 'FssI4BOc8KU',
    tags: ['tung sahur'],
    category: 'italian-brainrot',
  },
  {
    id: 'tralalero-tralala-funk',
    title: 'TRALALERO TRALALA FUNK',
    artist: 'The Vibe Guide',
    youtubeId: 'bHOtQMP4zSk',
    tags: ['tralalero'],
    category: 'italian-brainrot',
  },
  {
    id: 'tralalero-tralala-funk-v2',
    title: 'TRALALERO TRALALA FUNK V2',
    artist: 'DJ RIO FUNK',
    youtubeId: 'YhHJDLqp7TY',
    tags: ['tralalero'],
    category: 'italian-brainrot',
  },
  {
    id: 'montagem-tralalero-tralala-shx4-x-wuys',
    title: 'MONTAGEM TRALALERO TRALALA - SHX4 x WUYS',
    artist: 'RioX',
    youtubeId: 'dPwIfzXwE2c',
    tags: ['tralalero', 'montagem'],
    category: 'italian-brainrot',
  },
  {
    id: 'montagem-tralalero-tralala',
    title: 'MONTAGEM TRALALERO TRALALA',
    artist: 'TheGoodVibe',
    youtubeId: 'NBrv_JeCD70',
    tags: ['tralalero', 'montagem'],
    category: 'italian-brainrot',
  },
  {
    id: 'bombardiro-crocodilo-funk',
    title: 'BOMBARDIRO CROCODILO FUNK',
    artist: 'DJ SLIVA - Topic',
    youtubeId: '6gasNCQl3Mg',
    tags: ['crocodilo'],
    category: 'italian-brainrot',
  },
  {
    id: 'bombardino-crocodilo-funk',
    title: 'BOMBARDINO CROCODILO FUNK',
    artist: 'The Vibe Guide',
    youtubeId: 'IVEpoXSl0O8',
    tags: ['crocodilo'],
    category: 'italian-brainrot',
  },
  {
    id: 'shx4-bombardino-crocodilo-funk',
    title: 'SHX4 - BOMBARDINO CROCODILO FUNK',
    artist: 'RioX',
    youtubeId: 'pQghULTRQIU',
    tags: ['crocodilo'],
    category: 'italian-brainrot',
  },
  {
    id: 'infxrnvm-rage-crocodilo-funk',
    title: 'INFXRNVM, Rage - CROCODILO FUNK',
    artist: 'EUPHXRIA',
    youtubeId: 'BEqHujCVd28',
    tags: ['crocodilo'],
    category: 'italian-brainrot',
  },
  {
    id: 'bombardiro-crocodilo-funk-v2',
    title: 'BOMBARDIRO CROCODILO FUNK V2',
    artist: 'DJ SLIVA - Topic',
    youtubeId: 'Vc1EqNbc4b0',
    tags: ['crocodilo'],
    category: 'italian-brainrot',
  },
  {
    id: 'bombardiro-crocodilo-funk-anty',
    title: 'BOMBARDIRO CROCODILO FUNK',
    artist: 'Xnovia',
    youtubeId: 'ANTysFkzuhk',
    tags: ['crocodilo'],
    category: 'italian-brainrot',
  },
  {
    id: 'mangos-tiktok-version-phonk',
    title: 'MANGOS TIKTOK VERSION (PHONK)',
    artist: 'The Vibe Guide',
    youtubeId: '5yXdpVCmTGc',
    tags: ['mango', 'phonk'],
    category: 'italian-brainrot',
  },
  {
    id: 'automotivo-mangos-dj-brz-013',
    title: 'AUTOMOTIVO MANGOS - (DJ BRZ 013)',
    artist: 'City Music',
    youtubeId: 'Z7ecRjHIvz0',
    tags: ['mango'],
    category: 'italian-brainrot',
  },
  {
    id: 'automotive-mangos-funk',
    title: 'AUTOMOTIVE MANGOS - FUNK',
    artist: 'Siliguri Charok Puja Vlogs',
    youtubeId: 'CUz5L1fKWwk',
    tags: ['mango'],
    category: 'italian-brainrot',
  },
  {
    id: 'mango-mango-troll-face-song',
    title: 'Mango Mango Troll Face song',
    artist: 'FUNK TROLL',
    youtubeId: 'VQ8LbFuITbo',
    tags: ['mango', 'trollge'],
    category: 'italian-brainrot',
  },
  {
    id: 'mango-mango-phonk',
    title: 'MANGO MANGO (PHONK)',
    artist: 'TROLL EDITZ',
    youtubeId: 'h_E3t4N8xnY',
    tags: ['mango', 'phonk'],
    category: 'italian-brainrot',
  },
  {
    id: 'automotivo-mangos-dj-brz-013-mxso',
    title: 'AUTOMOTIVO MANGOS - (DJ BRZ 013)',
    artist: 'MAK PHONK',
    youtubeId: 'mXsoFqldWlQ',
    tags: ['mango'],
    category: 'italian-brainrot',
  },
  {
    id: 'trending-brainrot-animal-meme-funks',
    title: 'Trending Brainrot Animal Meme Funks',
    artist: 'XHellBeats',
    youtubeId: 'ZlTQ9Bk1IAA',
    tags: ['brainrot'],
    category: 'brainrot',
  },
  {
    id: 'steal-a-brainrot-funk-shx4-x-sxygx-x-fyu',
    title: 'STEAL A BRAINROT FUNK - SHX4 x SXYGX x FYU',
    artist: 'RioX',
    youtubeId: '6reODp9dvoQ',
    tags: ['brainrot'],
    category: 'brainrot',
  },
  {
    id: 'mateo-brainrot-funk',
    title: 'MATEO BRAINROT FUNK',
    artist: 'PHONK HUB',
    youtubeId: '_MNh0YsUvGs',
    tags: ['brainrot'],
    category: 'brainrot',
  },
  {
    id: 'montagem-sesar-papas-aura-funk',
    title: 'Montagem Sesar Papas Aura Funk',
    artist: 'HeWasASeelGD',
    youtubeId: 'b3M6Rp6HT3Y',
    tags: ['montagem'],
    category: 'brainrot',
  },
  {
    id: 'brainrot-family-funk',
    title: 'Brainrot Family Funk',
    artist: 'KPHK',
    youtubeId: 'QWYNXFjsRr8',
    tags: ['brainrot'],
    category: 'brainrot',
  },
  {
    id: '67-brainrot-funk-dki09',
    title: '67 Brainrot FUNK - DKI09',
    artist: 'DKI09',
    youtubeId: 'zZasjgtrDbs',
    tags: ['brainrot'],
    category: 'brainrot',
  },
  {
    id: 'goofy-laugh-funk-official-audio',
    title: 'GOOFY LAUGH FUNK (Official Audio)',
    artist: 'VHM4D',
    youtubeId: '5u0m83yc-CE',
    tags: ['goofy'],
    category: 'brainrot',
  },
  {
    id: 'goofy-ahh-type-beat-part-2-bababooey-phonk',
    title: 'Goofy Ahh Type Beat Part 2 (Bababooey Phonk)',
    artist: 'Memnicus',
    youtubeId: 'zSwcTiurwwk',
    tags: ['goofy', 'phonk'],
    category: 'brainrot',
  },
  {
    id: 'goofy-ahh-type-beat-part-2-extended-mix',
    title: 'Goofy Ahh Type Beat Part 2 [Extended Mix]',
    artist: 'Gustavo Rubio',
    youtubeId: 'NZqpqiqwFpg',
    tags: ['goofy'],
    category: 'brainrot',
  },
  {
    id: 'vhm4d-goofy-laugh-funk-1-hour',
    title: 'VHM4D - GOOFY LAUGH FUNK [1 HOUR]',
    artist: 'Hour Loop of Everything',
    youtubeId: '0zPO5RmwwI8',
    tags: ['goofy', '1 hour'],
    category: 'brainrot',
  },
  {
    id: 'goofy-ahh-phonk-beat-babbaboey-part-1-and-',
    title: 'Goofy Ahh Phonk/Beat (babbaboey Part 1 and 2) 1 Hour',
    artist: 'Shmol productions',
    youtubeId: 'IlTKZM8WPC8',
    tags: ['goofy', '1 hour', 'phonk'],
    category: 'brainrot',
  },
  {
    id: 'memnicus-goofy-ahh-bababooey-phonk-part-1-',
    title: 'Memnicus Goofy Ahh Bababooey Phonk Part 1+2+3',
    artist: 'cringe',
    youtubeId: '7zUGdp3OCh0',
    tags: ['goofy', 'phonk'],
    category: 'brainrot',
  },
  {
    id: 'better-call-goofy-ahh-saul-remix',
    title: 'Better Call Goofy Ahh Saul (Remix)',
    artist: 'Memnicus',
    youtubeId: 'PceHIT9vaF8',
    tags: ['goofy'],
    category: 'brainrot',
  },
  {
    id: 'goofy-ahh-phonk-bababooey-type-beat',
    title: 'Goofy Ahh Phonk (Bababooey type beat)',
    artist: 'Memnicus',
    youtubeId: 'ThfW-5epu_8',
    tags: ['goofy', 'phonk'],
    category: 'brainrot',
  },
  {
    id: 'goofy-ahh-funk',
    title: 'goofy ahh funk',
    artist: 'div1nes',
    youtubeId: 'A5cQ3fD__UI',
    tags: ['goofy'],
    category: 'brainrot',
  },
  {
    id: 'montagem-goofy-ahh',
    title: 'MONTAGEM GOOFY AHH',
    artist: 'Dj Flora - Topic',
    youtubeId: '1GarbyPjUjw',
    tags: ['goofy', 'montagem'],
    category: 'brainrot',
  },
  {
    id: 'goofy-ahh-trap',
    title: 'goofy Ahh trap',
    artist: 'Mister Ethan',
    youtubeId: 'fYZFJwwm9TU',
    tags: ['goofy'],
    category: 'brainrot',
  },
  {
    id: 'goofy-ahh-funk-xsqv',
    title: 'GOOFY AHH FUNK',
    artist: 'SIGMAMANE - Topic',
    youtubeId: 'xSQVZi9PmQQ',
    tags: ['goofy'],
    category: 'brainrot',
  },
  {
    id: 'goofy-ahh-type-beat',
    title: 'GOOFY AHH TYPE BEAT',
    artist: 'prod.cxsar',
    youtubeId: 'FGymnOeSQvk',
    tags: ['goofy'],
    category: 'brainrot',
  },
  {
    id: 'sleep-funk-goofy-trollface-phonk',
    title: 'Sleep funk #goofy #trollface #phonk',
    artist: 'Martin Gaming',
    youtubeId: '-rdS5crLxKU',
    tags: ['trollge', 'goofy', 'phonk'],
    category: 'brainrot',
  },
  {
    id: 'gumdrop-ahh-beat',
    title: 'gumdrop ahh beat',
    artist: 'prodkaz',
    youtubeId: 'IM0-0ZV4aFk',
    tags: ['brainrot'],
    category: 'brainrot',
  },
  {
    id: 'baby-laugh-jersey-funk-official-audio',
    title: 'BABY LAUGH JERSEY FUNK (Official Audio)',
    artist: 'VHM4D',
    youtubeId: 'w6N4bm7mQ_A',
    tags: ['brainrot'],
    category: 'brainrot',
  },
  {
    id: 'trollge-funk',
    title: 'Trollge Funk',
    artist: 'ttexysz - Topic',
    youtubeId: 'B4Rg0JDEPXQ',
    tags: ['trollge'],
    category: 'brainrot',
  },
  {
    id: 'hensonn-sahara-phonk-trollge-extended',
    title: 'HENSONN - SAHARA [Phonk Trollge Extended]',
    artist: 'Phonk Extended',
    youtubeId: 'psQg5q_SRCI',
    tags: ['trollge', 'phonk'],
    category: 'brainrot',
  },
  {
    id: 'kslv-override-phonk-trollge-meme',
    title: 'KSLV - Override (Phonk trollge meme)',
    artist: 'PHONK XXX',
    youtubeId: 'FTQbEQiTdvA',
    tags: ['trollge', 'phonk'],
    category: 'brainrot',
  },
  {
    id: 'lxngvx-dj-fku-trollge',
    title: 'LXNGVX, DJ FKU - TROLLGE',
    artist: 'DJ FKU',
    youtubeId: 'x56SOdhXN5s',
    tags: ['trollge'],
    category: 'brainrot',
  },
  {
    id: 'funk-abnormal-1-hour',
    title: 'FUNK ABNORMAL (1 HOUR)',
    artist: 'EndlessPhonk',
    youtubeId: 'Akd-D5CNJLk',
    tags: ['1 hour'],
    category: 'brainrot',
  },
  {
    id: 'troll-face-montagem-supersonic',
    title: 'TROLL FACE MONTAGEM SUPERSONIC',
    artist: 'Jahangir Ali',
    youtubeId: 'opDAT8i_-AQ',
    tags: ['trollge', 'montagem'],
    category: 'brainrot',
  },
  {
    id: 'trollge',
    title: 'Trollge',
    artist: 'ILA1 - Topic',
    youtubeId: 'RgcYg9kaSRw',
    tags: ['trollge'],
    category: 'brainrot',
  },
  {
    id: 'burning-memory-funk',
    title: 'BURNING MEMORY FUNK',
    artist: 'DJ FKU',
    youtubeId: 'wb-eP1wB8LA',
    tags: ['brainrot'],
    category: 'brainrot',
  },
  {
    id: 'trollface-funk',
    title: 'TROLLFACE FUNK',
    artist: 'RVNGE - Topic',
    youtubeId: 'Rqdi5L4TDzo',
    tags: ['trollge'],
    category: 'brainrot',
  },
  {
    id: 'demon-megatroll',
    title: 'Demon MegaTroll',
    artist: 'ttexyss - Topic',
    youtubeId: 'RSKXKGFQfRs',
    tags: ['trollge'],
    category: 'brainrot',
  },
  {
    id: 'troll-face-song',
    title: 'Troll face song',
    artist: 'Anshraj',
    youtubeId: 'qzF0oRakiYE',
    tags: ['trollge'],
    category: 'brainrot',
  },
  {
    id: 'dj-vttt77-exe-funk',
    title: 'DJ VTTT77 - EXE FUNK',
    artist: 'Dkay2',
    youtubeId: 'oXg0tbN3q9s',
    tags: ['brainrot'],
    category: 'brainrot',
  },
  {
    id: 'sigma-funk',
    title: 'SIGMA FUNK',
    artist: 'MONTAGEM PHONK - Topic',
    youtubeId: '33mNqGfYy5g',
    tags: ['sigma'],
    category: 'brainrot',
  },
  {
    id: 'montagem-sigma',
    title: 'MONTAGEM SIGMA',
    artist: 'Release - Topic',
    youtubeId: 'kDqQouluoy8',
    tags: ['sigma', 'montagem'],
    category: 'brainrot',
  },
  {
    id: 'ohio-funk',
    title: 'OHIO FUNK',
    artist: 'Release - Topic',
    youtubeId: '6kCuBlTaEjA',
    tags: ['ohio'],
    category: 'brainrot',
  },
  {
    id: 'montagem-uranium-funk-song-remix',
    title: 'MONTAGEM URANIUM Funk song Remix',
    artist: 'Union Believer music',
    youtubeId: 'VCiHH7WWsTA',
    tags: ['montagem'],
    category: 'brainrot',
  },
  {
    id: 'yosho-hai-montagem',
    title: 'YOSHO HAI MONTAGEM',
    artist: 'TORBAHED',
    youtubeId: 'Wo__M-KVcYQ',
    tags: ['montagem'],
    category: 'brainrot',
  },
  {
    id: 'ohio-funk-3v9o',
    title: 'OHIO FUNK',
    artist: 'RHODAFUNK - Topic',
    youtubeId: '3v9OMPgHiRA',
    tags: ['ohio'],
    category: 'brainrot',
  },
  {
    id: 'homage-funk',
    title: 'HOMAGE FUNK',
    artist: 'The Vibe Guide',
    youtubeId: 'Qz7emaqE8UQ',
    tags: ['brainrot'],
    category: 'brainrot',
  },
  {
    id: 'montagem-ui-ui-ui-1-hour-version',
    title: 'MONTAGEM UI UI UI (1 Hour Version)',
    artist: 'MIRAGEMFXNK',
    youtubeId: '5lwM88-u_QM',
    tags: ['1 hour', 'montagem'],
    category: 'brainrot',
  },
  {
    id: 'ohio-boss-funk',
    title: 'OHIO BOSS FUNK',
    artist: 'Nulteex - Topic',
    youtubeId: 'EMx3so_MIf8',
    tags: ['ohio'],
    category: 'brainrot',
  },
  {
    id: 'montagem-xonada-but-it-is-oof',
    title: 'MONTAGEM XONADA - But it is OOF',
    artist: 'AsTatine',
    youtubeId: 'xBGIWqAUkLo',
    tags: ['montagem'],
    category: 'brainrot',
  },
  {
    id: 'montagem-ooooooo-visualizer',
    title: 'MONTAGEM OOOOOOO (Visualizer)',
    artist: 'HugeBoi',
    youtubeId: '8uEbWmENMT4',
    tags: ['montagem'],
    category: 'brainrot',
  },
  {
    id: 'miguel-phonk-ultra-slowed',
    title: 'Miguel Phonk (Mega Miguel Funk) ULTRA SLOWED',
    artist: 'RotTunes',
    youtubeId: 'XLQ40P7SaPc',
    tags: ['miguel', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'miguel-funk-slowed-reverb',
    title: 'Miguel Funk (Slowed & Reverb)',
    artist: 'NOIX11',
    youtubeId: 'Z7mUPXLOAv8',
    tags: ['miguel', 'slowed', 'reverb'],
    category: 'slowed',
  },
  {
    id: 'miguel-phonk-slowed',
    title: 'Miguel Phonk (Slowed + Reverb)',
    artist: 'Bluecoldsans',
    youtubeId: 'hf3BVyYo0Ns',
    tags: ['miguel', 'phonk', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'miguel-miguel-slow',
    title: 'Miguel Miguel Funk (Slow + Reverb)',
    artist: 'RexopsalX',
    youtubeId: 'JBriLbXv2vs',
    tags: ['miguel', 'slowed', 'reverb'],
    category: 'slowed',
  },
  {
    id: 'miguel-phonk-1hr',
    title: 'Miguel Phonk (Slowed + Reverb) 1 Hour',
    artist: 'Shez',
    youtubeId: 'Hx4M4Bjh46k',
    tags: ['miguel', 'slowed', '1 hour'],
    category: 'slowed',
  },
  {
    id: 'miguel-brazil-extended',
    title: 'MIGUEL × BRAZILIAN PHONK — Extended Remix Slowed',
    artist: 'Ashen Vortex Studios',
    youtubeId: 'SqQyyBTi2a4',
    tags: ['miguel', 'phonk', 'extended'],
    category: 'slowed',
  },
  {
    id: 'miguel-phonk-slowed-reupload',
    title: 'Miguel Phonk Slowed Reverb (Reupload)',
    artist: 'Invasion',
    youtubeId: 'K0nWDBgtlhk',
    tags: ['miguel', 'slowed', 'reverb'],
    category: 'slowed',
  },
  {
    id: 'neck-hurt-tiktok-fierce',
    title: 'MONTAGEM NECK HURT MANGO FUNK (Slowed + TikTok)',
    artist: 'F1erce',
    youtubeId: 'EG5jgaAAkwU',
    tags: ['neck hurt', 'slowed', 'tiktok'],
    category: 'slowed',
  },
  {
    id: 'neck-hurt-super-slowed-josoi',
    title: 'MONTAGEM NECK HURT MANGO FUNK (Super Slowed)',
    artist: 'JOSOI',
    youtubeId: 'AYLSYAYFuMg',
    tags: ['neck hurt', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'neck-hurt-slowed-vhm4d',
    title: 'MONTAGEM NECK HURT MANGO FUNK (Slowed)',
    artist: 'VHM4D',
    youtubeId: 'csrtg3_ozC8',
    tags: ['neck hurt', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'neck-hurt-slowed-zeynvex',
    title: 'MONTAGEM NECK HURT MANGO FUNK (Slowed + TikTok)',
    artist: 'ᴢᴇʏɴᴠᴇx',
    youtubeId: 'MK9AfU_xpY8',
    tags: ['neck hurt', 'slowed', 'tiktok'],
    category: 'slowed',
  },
  {
    id: 'neck-hurt-slowed-reverb-batman',
    title: 'MONTAGEM NECK HURT — Slowed + Reverb (Superman & Batman Edit)',
    artist: 'PNK GST ZL',
    youtubeId: 'xjiohVXF8KI',
    tags: ['neck hurt', 'slowed', 'edit'],
    category: 'slowed',
  },
  {
    id: 'neck-hurt-julian-loki',
    title: 'MONTAGEM NECK HURT — Slowed × TikTok (ft. Julian Loki)',
    artist: 'VNXDER',
    youtubeId: 'oyKG0q4rZRE',
    tags: ['neck hurt', 'slowed', 'tiktok'],
    category: 'slowed',
  },
  {
    id: 'vexy-diddy-s-car-slowed-reverb',
    title: 'vexy - diddy\'s car (slowed + reverb)',
    artist: 'Skilly',
    youtubeId: 'gqZIxfCC1so',
    tags: ['diddy\'s car', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'vexyuniverse-diddy-s-car-deleted-remix-slo',
    title: '@VexyUniverse - Diddy\'s car (deleted) | remix (slowed | daycore)',
    artist: 'GAMMERCHIK',
    youtubeId: 'pQEpBH8SlnU',
    tags: ['diddy\'s car', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'eu-sou-u-funky-bear-dj-jbk-slowed-reverb-d',
    title: 'EU SOU U FUNKY BEAR - DJ JBK (Slowed + Reverb) | Diddy Car Skibidi Neymar',
    artist: 'Alphoeus',
    youtubeId: 'Ae9a-WDSCck',
    tags: ['diddy', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'montagem-diddy-blud-super-slowed-visualize',
    title: 'MONTAGEM DIDDY BLUD - Super Slowed (Visualizer)',
    artist: 'HugeBoi and Cytrena',
    youtubeId: 'UwC6aGI0L4M',
    tags: ['diddy', 'slowed', 'montagem'],
    category: 'slowed',
  },
  {
    id: 'montagem-diddy-blud-slowed',
    title: 'MONTAGEM DIDDY BLUD (Slowed)',
    artist: 'Cytrena',
    youtubeId: '4o10NiKlll0',
    tags: ['diddy', 'slowed', 'montagem'],
    category: 'slowed',
  },
  {
    id: 'montagem-amostra-trxshbxy-ultra-slowed-rev',
    title: 'MONTAGEM AMOSTRA - TRXSHBXY (Ultra Slowed + Reverb) | Kai X Diddy',
    artist: 'Tempoless',
    youtubeId: '-cwyl9Uxw8U',
    tags: ['diddy', 'slowed', 'montagem'],
    category: 'slowed',
  },
  {
    id: 'diddy-blud-funk-axzured-ultra-slowed-rever',
    title: 'DIDDY BLUD FUNK - AXZURED (ULTRA SLOWED & REVERB)',
    artist: 'Phonkerios',
    youtubeId: 'z5zfe2wCzWA',
    tags: ['diddy', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'diddy-blud-funk-mega-slowed',
    title: 'DIDDY BLUD FUNK (mega slowed)',
    artist: 'FCZone37',
    youtubeId: 'gnuXRY0xPec',
    tags: ['diddy', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'diddy-blud-funk-ultra-slowed',
    title: 'DIDDY BLUD FUNK (Ultra Slowed)',
    artist: 'Release - Topic',
    youtubeId: 'teApg9x7KEs',
    tags: ['diddy', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'diddy-blud-funk-axzured-slowed-reverb',
    title: 'DIDDY BLUD FUNK - Axzured [SLOWED + REVERB]',
    artist: 'Reverb_Misx',
    youtubeId: 'uAQskXt1ZD4',
    tags: ['diddy', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'what-is-diddy-blud-funk-slowed',
    title: 'WHAT IS DIDDY BLUD FUNK (Slowed)',
    artist: 'Rezends',
    youtubeId: 'tiWxUobixbQ',
    tags: ['diddy', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'axzured-diddy-blud-funk-ultra-slowed-remix',
    title: 'Axzured - DIDDY BLUD FUNK (Ultra Slowed Remix)',
    artist: 'Lukose Music Group',
    youtubeId: '3a0nkIcbrqE',
    tags: ['diddy', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'diddy-blud-funk-super-slowed-x-sukuna',
    title: 'DIDDY BLUD FUNK (SUPER SLOWED) X SUKUNA',
    artist: 'Axroz',
    youtubeId: 'UJFEWOAFPGg',
    tags: ['diddy', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'montage-diddy-blud-ultra-slowed',
    title: 'MONTAGE DIDDY BLUD (ULTRA SLOWED)',
    artist: 'A7medX_XGameR',
    youtubeId: 'RTBkTh6kpq4',
    tags: ['diddy', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'diddy-blud-funk-slowed',
    title: 'DIDDY BLUD FUNK (Slowed)',
    artist: 'Release - Topic',
    youtubeId: 'E1vnp5brPEs',
    tags: ['diddy', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'dj-tuff-miguel-phonk-mega-miguel-funk-slow',
    title: 'DJ TUFF - Miguel phonk (Mega Miguel Funk) slowed',
    artist: 'Square 4',
    youtubeId: 'lsjmcgaT8bg',
    tags: ['miguel', 'slowed', 'phonk'],
    category: 'slowed',
  },
  {
    id: 'miguel-phonk-slowed-reverb',
    title: 'Miguel Phonk (Slowed + Reverb)',
    artist: 'bro2real',
    youtubeId: 'L_-38zOlUYI',
    tags: ['miguel', 'slowed', 'phonk'],
    category: 'slowed',
  },
  {
    id: 'miguel-phonk-slowed-reverb-hqgf',
    title: 'MIGUEL PHONK (SLOWED + REVERB)',
    artist: 'APON',
    youtubeId: 'HqgFLiZbehY',
    tags: ['miguel', 'slowed', 'phonk'],
    category: 'slowed',
  },
  {
    id: 'miguel-phonk-slowed-reverb-tc-a',
    title: 'Miguel Phonk (Slowed + Reverb)',
    artist: 'Torusa jogo',
    youtubeId: 'Tc-A33Gy6_s',
    tags: ['miguel', 'slowed', 'phonk'],
    category: 'slowed',
  },
  {
    id: 'miguel-phonk-slowed-reverb-qr2p',
    title: 'Miguel Phonk Slowed + Reverb',
    artist: 'Huge',
    youtubeId: 'qR2PHOpuupU',
    tags: ['miguel', 'slowed', 'phonk'],
    category: 'slowed',
  },
  {
    id: 'miguel-phonk-slowed-reverb-n-kf',
    title: 'Miguel phonk (slowed + reverb)',
    artist: 'neb71',
    youtubeId: 'n-KFjor06pw',
    tags: ['miguel', 'slowed', 'phonk'],
    category: 'slowed',
  },
  {
    id: 'miguel-phonk-super-slowed-mega-miguel-funk',
    title: 'Miguel Phonk Super Slowed (Mega Miguel Funk)',
    artist: 'Atakan Oruc',
    youtubeId: '6cF0eXYjizk',
    tags: ['miguel', 'slowed', 'phonk'],
    category: 'slowed',
  },
  {
    id: 'montagem-miguel-super-slowed',
    title: 'MONTAGEM MIGUEL (Super Slowed)',
    artist: 'DJ Big Lester',
    youtubeId: 'BBGRCTisp1Q',
    tags: ['miguel', 'slowed', 'montagem'],
    category: 'slowed',
  },
  {
    id: 'montagem-miguel-slowed-and-reverb',
    title: 'MONTAGEM MIGUEL (Slowed and Reverb)',
    artist: 'DJ Big Lester',
    youtubeId: 'tcyEZvTjtNY',
    tags: ['miguel', 'slowed', 'montagem'],
    category: 'slowed',
  },
  {
    id: 'miguel-phonk-super-slowed',
    title: 'Miguel Phonk - Super Slowed',
    artist: 'Latren',
    youtubeId: 'ZB_9zqFzBYM',
    tags: ['miguel', 'slowed', 'phonk'],
    category: 'slowed',
  },
  {
    id: 'miguel-phonk-slowed-19a0',
    title: 'MIGUEL Phonk (SLOWED)',
    artist: 'Reze',
    youtubeId: '19A0ON-asps',
    tags: ['miguel', 'slowed', 'phonk'],
    category: 'slowed',
  },
  {
    id: 'miguel-phonk-slowed-hncx',
    title: 'MIGUEL PHONK (Slowed)',
    artist: 'SL33PYX',
    youtubeId: 'HnCxr1GYuKk',
    tags: ['miguel', 'slowed', 'phonk'],
    category: 'slowed',
  },
  {
    id: 'miguel-phonk-ultra-slowed-reverb',
    title: 'Miguel Phonk Ultra Slowed Reverb',
    artist: 'Invasion',
    youtubeId: 'PqQdGXL7gHk',
    tags: ['miguel', 'slowed', 'phonk'],
    category: 'slowed',
  },
  {
    id: 'miguel-phonk-slowed-by-dj-tuff',
    title: 'Miguel Phonk (Slowed) by DJ Tuff',
    artist: 'Toasty',
    youtubeId: '7NtaE7PsgQU',
    tags: ['miguel', 'slowed', 'phonk'],
    category: 'slowed',
  },
  {
    id: 'miguel-miguel-phonk-ultra-slowed',
    title: 'MIGUEL MIGUEL PHONK (ULTRA SLOWED)',
    artist: 'SL33PYX',
    youtubeId: 'RR1H8yR-NcI',
    tags: ['miguel', 'slowed', 'phonk'],
    category: 'slowed',
  },
  {
    id: 'kniga-phonk-miguel-slowed',
    title: 'Kniga Phonk (Miguel) (Slowed)',
    artist: 'Release - Topic',
    youtubeId: 'wXmC0gR6hpk',
    tags: ['miguel', 'slowed', 'phonk'],
    category: 'slowed',
  },
  {
    id: 'miguel-phonk-ultra-slowed-puta',
    title: 'MIGUEL PHONK - ULTRA SLOWED',
    artist: 'Orbital67 - Topic',
    youtubeId: 'pUtACbh3HNg',
    tags: ['miguel', 'slowed', 'phonk'],
    category: 'slowed',
  },
  {
    id: 'rupert-neck-hurt-funk-ultra-slowed',
    title: 'RUPERT NECK HURT FUNK (Ultra Slowed)',
    artist: 'DJ RZZFK - Topic',
    youtubeId: 'wLKRqCuJloo',
    tags: ['neck hurt', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'rupert-neck-hurt-funk-slowed',
    title: 'RUPERT NECK HURT FUNK (Slowed)',
    artist: 'DJ RZZFK - Topic',
    youtubeId: 'EIHKFOeUnCM',
    tags: ['neck hurt', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'neck-hurts-funk-2-slowed',
    title: 'Neck hurts funk 2 (slowed)',
    artist: 'Slowed Music',
    youtubeId: 'kF--wuusR5w',
    tags: ['neck hurt', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'neck-hurts-funk-2-remix-reverb-slowed',
    title: 'NECK HURTS FUNK 2 REMIX (REVERB + SLOWED)',
    artist: 'JayKuna',
    youtubeId: 'mmZ37F4pIDI',
    tags: ['neck hurt', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'montagem-neck-hurt-mango-funk-slowed-rever',
    title: 'MONTAGEM NECK HURT MANGO FUNK (Slowed + Reverb)',
    artist: 'AMONDZ',
    youtubeId: 'eq5q-OtmG_s',
    tags: ['neck hurt', 'mango', 'slowed', 'montagem'],
    category: 'slowed',
  },
  {
    id: 'montagem-neck-hurt-mango-funk-super-slowed',
    title: 'Montagem Neck Hurt Mango Funk ~ Super Slowed',
    artist: 'Xiliam i7',
    youtubeId: 'hOeNFPcG4CQ',
    tags: ['neck hurt', 'mango', 'slowed', 'montagem'],
    category: 'slowed',
  },
  {
    id: 'montagem-neck-hurt-mango-funk-slowed-rever-hxai',
    title: 'MONTAGEM NECK HURT MANGO FUNK (SLOWED + REVERB)',
    artist: 'MONTYXVIBES',
    youtubeId: 'hxAikjsKpdI',
    tags: ['neck hurt', 'mango', 'slowed', 'montagem'],
    category: 'slowed',
  },
  {
    id: 'montagem-neck-hurt-mango-funk-ultra-slowed',
    title: 'MONTAGEM NECK HURT MANGO FUNK (ULTRA SLOWED) BASS BOOSTED',
    artist: 'RXZAXII.',
    youtubeId: 'qNiZkJjOdIk',
    tags: ['neck hurt', 'mango', 'slowed', 'montagem'],
    category: 'slowed',
  },
  {
    id: 'montagem-neck-hurt-mango-funk-slowed-rever-39ko',
    title: 'MONTAGEM NECK HURT MANGO FUNK (Slowed + Reverb) [Hawk]',
    artist: 'AMONDZ',
    youtubeId: '39kOPR9IDw4',
    tags: ['neck hurt', 'mango', 'slowed', 'montagem'],
    category: 'slowed',
  },
  {
    id: 'montagem-neck-hurt-mango-slowed-diga-diga',
    title: 'MONTAGEM NECK HURT MANGO (SLOWED) - DIGA DIGA',
    artist: 'Rxhaan',
    youtubeId: '7wqXZgyzM8I',
    tags: ['neck hurt', 'mango', 'slowed', 'montagem'],
    category: 'slowed',
  },
  {
    id: 'cala-bonita-neckhurt-slowed-and-reverb',
    title: 'Cala Bonita Neckhurt Slowed And Reverb',
    artist: 'pcmain01',
    youtubeId: 'TBDSZASFuhU',
    tags: ['neck hurt', 'slowed'],
    category: 'slowed',
  },
  {
    id: '1-hour-neck-hurt-funk-slowed-reverb',
    title: '1 HOUR || NECK HURT FUNK || SLOWED + REVERB',
    artist: 'Zeus with phonk',
    youtubeId: 'VODqIMV0i8g',
    tags: ['neck hurt', 'slowed', '1 hour'],
    category: 'slowed',
  },
  {
    id: 'neck-hurt-funk-slowed-reverb-tiktok',
    title: 'NECK HURT FUNK - (SLOWED + REVERB) | TIKTOK',
    artist: 'Jotashi',
    youtubeId: 'K7fBUSiDT54',
    tags: ['neck hurt', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'tung-sahur-funk-ultra-slowed',
    title: 'TUNG SAHUR FUNK (Ultra Slowed)',
    artist: 'TheGoodVibe',
    youtubeId: 'cxtx5lgqMSc',
    tags: ['tung sahur', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'tung-tung-sahur-funk-slowed-reverb',
    title: 'Tung Tung Sahur Funk (slowed + reverb)',
    artist: 'SP PHONK EDITS',
    youtubeId: 'iAZU2j1rciY',
    tags: ['tung sahur', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'tung-sahur-funk-ultra-slowed-reverb',
    title: 'TUNG SAHUR FUNK (ULTRA SLOWED + REVERB)',
    artist: 'ZXRO NINJA',
    youtubeId: 'PFxIMe92Up0',
    tags: ['tung sahur', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'tralalero-tralala-funk-slowed',
    title: 'TRALALERO TRALALA FUNK SLOWED',
    artist: 'The Vibe Guide',
    youtubeId: '4LM4Wcrst8o',
    tags: ['tralalero', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'tralalero-tralala-funk-slowed-u9mj',
    title: 'TRALALERO TRALALA FUNK (Slowed)',
    artist: 'Vynthr',
    youtubeId: 'U9mJuNK56hQ',
    tags: ['tralalero', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'tralalero-porradeiro-ultra-slowed',
    title: 'TRALALERO PORRADEIRO (Ultra Slowed)',
    artist: 'IMARO - Topic',
    youtubeId: '4K9Hjnvs-5Y',
    tags: ['tralalero', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'tralalero-porradeiro-slowed',
    title: 'TRALALERO PORRADEIRO (Slowed)',
    artist: 'IMARO - Topic',
    youtubeId: '7KBQVzIOmE0',
    tags: ['tralalero', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'tralalero-tralala-funk-dj-dylanfk-slowed-r',
    title: 'TRALALERO TRALALA FUNK - DJ DYLANFK (Slowed & Reverb)',
    artist: 'Phonkero',
    youtubeId: 'SAxk2F2ug-k',
    tags: ['tralalero', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'tralalero-tralala-funk-super-slowed',
    title: 'TRALALERO TRALALA FUNK (SUPER SLOWED)',
    artist: '0to8',
    youtubeId: 'E6yrEq_q2eM',
    tags: ['tralalero', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'bombardiro-crocodilo-funk-slowed-reverb',
    title: 'BOMBARDIRO CROCODILO FUNK (Slowed & Reverb)',
    artist: 'AETHERIONN',
    youtubeId: 'UhODcCIyIWU',
    tags: ['crocodilo', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'bombardiro-crocodilo-funk-slowed',
    title: 'BOMBARDIRO CROCODILO FUNK (SLOWED)',
    artist: 'DJ SLIVA - Topic',
    youtubeId: 'UqvLuNp8PXY',
    tags: ['crocodilo', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'bombardiro-crocodilo-funk-super-slowed',
    title: 'BOMBARDIRO CROCODILO FUNK (SUPER SLOWED)',
    artist: 'DJ SLIVA - Topic',
    youtubeId: '-xINznIv7VI',
    tags: ['crocodilo', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'shx4-bombardino-crocodilo-funk-slowed',
    title: 'SHX4 - BOMBARDINO CROCODILO FUNK (SLOWED)',
    artist: 'RioX',
    youtubeId: 'HmhY69VJFqU',
    tags: ['crocodilo', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'mangos-slowed',
    title: 'Mangos (Slowed)',
    artist: 'LDR',
    youtubeId: 'VVQjgQ9VMxI',
    tags: ['mango', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'mangos-super-slowed-bass-boosted',
    title: 'MANGOS [SUPER SLOWED] BASS BOOSTED',
    artist: 'FIGHTER PHONK',
    youtubeId: 'hShfnxDD18w',
    tags: ['mango', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'automotivo-mangos-slowed',
    title: 'AUTOMOTIVO - MANGOS (slowed)',
    artist: 'PhonkyBoyzz',
    youtubeId: 'reZksx6sEr0',
    tags: ['mango', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'automotivo-mangos-slowed-dj-brz-013',
    title: 'AUTOMOTIVO MANGOS - (Slowed) - DJ BRZ 013',
    artist: 'phonkeruz',
    youtubeId: 'GUYb5XS3Mus',
    tags: ['mango', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'brainrot-family-funk-ultra-slowed',
    title: 'Brainrot Family Funk (Ultra Slowed)',
    artist: 'KPHK',
    youtubeId: 'QnA3EyEgK7E',
    tags: ['brainrot', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'shx4-x-wuys-montagem-tralalero-tralala-slo',
    title: 'SHX4 x WUYS - MONTAGEM TRALALERO TRALALA (Slowed) [1 HOUR]',
    artist: 'streambeans',
    youtubeId: '3VdTdl_hNVA',
    tags: ['tralalero', 'slowed', '1 hour', 'montagem'],
    category: 'slowed',
  },
  {
    id: 'montagem-goofy-ahh-slowed-reverb',
    title: 'MONTAGEM GOOFY AHH (SLOWED + REVERB)',
    artist: 'Yoriichi',
    youtubeId: 'QE3nIiaa0S8',
    tags: ['goofy', 'slowed', 'montagem'],
    category: 'slowed',
  },
  {
    id: 'rizz-song-slowed-reverb-edit',
    title: 'Rizz Song (slowed + Reverb) | Edit',
    artist: 'Moon Studio',
    youtubeId: 'MRErjPLyvDc',
    tags: ['slowed'],
    category: 'slowed',
  },
  {
    id: 'sonic-exe-ultra-slowed-troll-face-edit',
    title: 'SONIC.EXE Ultra slowed TROLL FACE Edit',
    artist: 'PHONK YADAV',
    youtubeId: '1yAKR4J_b1U',
    tags: ['trollge', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'planeta-desconhecido-ultra-slowed-1-hour',
    title: 'PLANETA_DESCONHECIDO Ultra slowed 1 Hour',
    artist: 'PHONK YADAV',
    youtubeId: 'tZJwv-u45PM',
    tags: ['slowed', '1 hour'],
    category: 'slowed',
  },
  {
    id: 'montagem-vozes-profundas-super-slowed',
    title: 'MONTAGEM VOZES PROFUNDAS (Super Slowed)',
    artist: 'DJ MAXZZ',
    youtubeId: 'BVOEx-gFtTI',
    tags: ['slowed', 'montagem'],
    category: 'slowed',
  },
  {
    id: 'montagem-diabolica-ultra-slowed',
    title: 'MONTAGEM DIABOLICA ULTRA SLOWED',
    artist: 'NOT COPY',
    youtubeId: 'kWk9ON9XA1o',
    tags: ['slowed', 'montagem'],
    category: 'slowed',
  },
  {
    id: 'beeper-funk-x-montagem-vozes-profundas-ult',
    title: 'Beeper Funk x montagem vozes profundas (ultra slowed)',
    artist: 'match',
    youtubeId: 'NN6LdCd06gI',
    tags: ['slowed', 'montagem'],
    category: 'slowed',
  },
  {
    id: 'trollfxce-ultra-slowed-reverb',
    title: 'TROLLFXCE (Ultra slowed+reverb)',
    artist: 'AQUVRIUS - Topic',
    youtubeId: 'K4zMi_PCbuE',
    tags: ['trollge', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'trollge-funk-slowed',
    title: 'TROLLGE FUNK (Slowed)',
    artist: 'phonk killazz',
    youtubeId: 'XqcbLT5bZLM',
    tags: ['trollge', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'montagem-pegadora-slowed',
    title: 'MONTAGEM PEGADORA (Slowed)',
    artist: 'SUKA.',
    youtubeId: '6mWJ4FfNAYI',
    tags: ['slowed', 'montagem'],
    category: 'slowed',
  },
  {
    id: 'montagem-uranium-slowed-brazilian-funk-sig',
    title: 'MONTAGEM URANIUM // SLOWED // BRAZILIAN FUNK SIGMA',
    artist: 'THUNDER PHONK',
    youtubeId: 'spy8mw-IBFs',
    tags: ['sigma', 'slowed', 'montagem'],
    category: 'slowed',
  },
  {
    id: 'montagem-sigma-slowed',
    title: 'MONTAGEM SIGMA (Slowed)',
    artist: 'Release - Topic',
    youtubeId: 'DDM2u5M1QAA',
    tags: ['sigma', 'slowed', 'montagem'],
    category: 'slowed',
  },
  {
    id: 'montagem-ladrao-atlxs-slowed-reverb',
    title: 'MONTAGEM LADRAO - ATLXS (Slowed & Reverb)',
    artist: 'Phonkero',
    youtubeId: 'kFJSd6Cn9ic',
    tags: ['slowed', 'montagem'],
    category: 'slowed',
  },
  {
    id: 'montagem-ladrao-slowed',
    title: 'MONTAGEM LADRAO (Slowed)',
    artist: 'ATLXS',
    youtubeId: 'rkMFHlGY_Sc',
    tags: ['slowed', 'montagem'],
    category: 'slowed',
  },
  {
    id: 'montagem-vozes-talentinho-super-slowed',
    title: 'MONTAGEM VOZES TALENTINHO SUPER SLOWED',
    artist: 'The Vibe Guide',
    youtubeId: 'YuxEx1GAprc',
    tags: ['slowed', 'montagem'],
    category: 'slowed',
  },
  {
    id: 'ohio-funk-super-slowed',
    title: 'OHIO FUNK (SUPER SLOWED)',
    artist: 'Release - Topic',
    youtubeId: 'S5pCUqS_ssA',
    tags: ['ohio', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'ohio-funk-slowed',
    title: 'OHIO FUNK (SLOWED)',
    artist: 'Release - Topic',
    youtubeId: 'xnFyrtyfh9Q',
    tags: ['ohio', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'montagem-tentana-ultra-slowed',
    title: 'MONTAGEM TENTANA - ultra slowed',
    artist: 'OBADIAH',
    youtubeId: 'TYxeQgjrspo',
    tags: ['slowed', 'montagem'],
    category: 'slowed',
  },
  {
    id: 'montagem-taca-lanzo-slowed-ohio-edit',
    title: 'MONTAGEM TACA LANZO // SLOWED // OHIO EDIT',
    artist: 'BrickZ0',
    youtubeId: 'YpZkzL_mCws',
    tags: ['ohio', 'slowed', 'montagem'],
    category: 'slowed',
  },
  {
    id: 'montagem-orbita-submundo-ultra-slowed-reve',
    title: 'MONTAGEM ORBITA SUBMUNDO (Ultra Slowed & Reverb)',
    artist: 'Phonkero',
    youtubeId: 'SexFcTpwhhE',
    tags: ['slowed', 'montagem'],
    category: 'slowed',
  },
  {
    id: 'misery-x-slowed-x-reverb',
    title: 'MISERY X [SLOWED x REVERB]',
    artist: 'BERSERK PHONK',
    youtubeId: 'ADpQW9A3Dys',
    tags: ['misery', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'misery-funk-ultra-slowed',
    title: 'MISERY FUNK (Ultra Slowed)',
    artist: 'Release - Topic',
    youtubeId: '3Qt7e9UuBU0',
    tags: ['misery', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'misery-phonk-funk-x-slowed-reverb',
    title: 'MISERY PHONK / FUNK X SLOWED REVERB',
    artist: 'BERSERK PHONK',
    youtubeId: 'hC0O9EVZQcg',
    tags: ['misery', 'slowed', 'phonk'],
    category: 'slowed',
  },
  {
    id: 'misery-ultra-slowed-reverb',
    title: 'MISERY (ULTRA - SLOWED + reverb)',
    artist: 'PhonkBoiiz',
    youtubeId: '_KUM_ABAIFg',
    tags: ['misery', 'slowed'],
    category: 'slowed',
  },
  {
    id: '1-hour-misery-pupsies-super-slowed-reverb',
    title: '1 HOUR | MISERY - PUPSIES | SUPER SLOWED+REVERB',
    artist: 'Zeus with phonk',
    youtubeId: '-0rKBkD_32g',
    tags: ['misery', 'pupsies', 'slowed', '1 hour'],
    category: 'slowed',
  },
  {
    id: 'funk-hava-nagila-jewish-rave',
    title: 'FUNK HAVA NAGILA (Jewish Rave)',
    artist: 'D4RKMODE',
    youtubeId: 'gWAqGb99vQA',
    tags: ['hava nagila', 'funk'],
    category: 'hava-netanyahu',
  },
  {
    id: 'funk-hava-nagila-slowed-phonk',
    title: 'FUNK HAVA NAGILA (SLOWED) | PHONK',
    artist: 'D4RKMODE',
    youtubeId: 'XpP6I4ohbmU',
    tags: ['hava nagila', 'phonk', 'funk', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'hava-nagila-hardtekk',
    title: 'HAVA NAGILA (HARDTEKK)',
    artist: 'XI$OW',
    youtubeId: 'a_KRfhOLss8',
    tags: ['hava nagila', 'hardtekk'],
    category: 'hava-netanyahu',
  },
  {
    id: 'funk-do-hava-nagila',
    title: 'FUNK DO HAVA NAGILA',
    artist: 'DJ KKR - Topic',
    youtubeId: 'vEtX_8xN-nw',
    tags: ['hava nagila', 'funk'],
    category: 'hava-netanyahu',
  },
  {
    id: 'hava-nagila-liquid-funk',
    title: 'Hava Nagila - Liquid Funk',
    artist: 'Ev Kh',
    youtubeId: 'got97kBvdIo',
    tags: ['hava nagila', 'funk'],
    category: 'hava-netanyahu',
  },
  {
    id: 'hava-nagila-djsnake-remix-italodance',
    title: 'Hava Nagila (DjsNake Remix) [ItaloDance]',
    artist: 'DjsNake',
    youtubeId: 'RlcIMpP_S8I',
    tags: ['hava nagila'],
    category: 'hava-netanyahu',
  },
  {
    id: 'funk-do-hava-nagila-ultra-slowed',
    title: 'FUNK DO HAVA NAGILA (Ultra Slowed)',
    artist: 'DJ KKR - Topic',
    youtubeId: 'vqKASkXInpM',
    tags: ['hava nagila', 'funk', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'funk-do-hava-nagila-sped-up',
    title: 'FUNK DO HAVA NAGILA (Sped Up)',
    artist: 'DJ KKR - Topic',
    youtubeId: '_KqVYp6kvdc',
    tags: ['hava nagila', 'funk', 'sped up'],
    category: 'hava-netanyahu',
  },
  {
    id: 'markisded-hava-nagila-phonk',
    title: 'markisded - HAVA NAGILA PHONK',
    artist: 'markisded',
    youtubeId: '_QLnYdBN_U8',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu',
  },
  {
    id: 'funk-hava-nagila-phonk-music-2026',
    title: 'FUNK HAVA NAGILA - Phonk Music 2026',
    artist: 'D4RKMODE',
    youtubeId: 'QEfl29WpjIo',
    tags: ['hava nagila', 'phonk', 'funk'],
    category: 'hava-netanyahu',
  },
  {
    id: 'hava-nagila-phonk',
    title: 'HAVA NAGILA PHONK',
    artist: 'KLSSKK - Topic',
    youtubeId: 'zt-NmQNC1Ms',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu',
  },
  {
    id: 'hava-nagila-phonk-remix-2023',
    title: 'Hava Nagila (Phonk Remix 2023)',
    artist: 'XLOY - Topic',
    youtubeId: 'QF7fZCpAViw',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu',
  },
  {
    id: 'hava-nagila-phonk-remix-brazilian-phonk-20',
    title: 'HAVA NAGILA PHONK REMIX | Brazilian Phonk 2026',
    artist: 'MoodI Funk',
    youtubeId: 'gCq6Iar11-c',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu',
  },
  {
    id: 'hava-nagila-phonk-p5eq',
    title: 'Hava Nagila Phonk',
    artist: 'Lucifer Morningstar',
    youtubeId: 'p5EQM_QGC7Y',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu',
  },
  {
    id: 'funk-hava-nagila-ultra-slowed-phonk',
    title: 'FUNK HAVA NAGILA (ULTRA SLOWED) | PHONK',
    artist: 'D4RKMODE',
    youtubeId: 'K8FfGFi2TB8',
    tags: ['hava nagila', 'phonk', 'funk', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'hava-nagila-phonk-slowed-and-bass-boosted',
    title: 'HAVA NAGILA PHONK (slowed and bass boosted)',
    artist: 'FUNK LISTENER',
    youtubeId: 'orspYxhxnc0',
    tags: ['hava nagila', 'phonk', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'hava-nagila-slowed-reverb-dj-trinity',
    title: 'Hava Nagila (slowed + reverb) | Dj Trinity',
    artist: 'Trinity ProdBeats',
    youtubeId: 'J8_bzaEmNk0',
    tags: ['hava nagila', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'hava-nagila-techno-agartha',
    title: 'Hava Nagila (Techno - Agartha)',
    artist: 'EUROX - Topic',
    youtubeId: 'q3P-ExI3iXM',
    tags: ['hava nagila'],
    category: 'hava-netanyahu',
  },
  {
    id: 'hava-nagila-hard-remix',
    title: 'Hava Nagila - hard remix',
    artist: 'crudmuad',
    youtubeId: 'MGI5-Nm0YLo',
    tags: ['hava nagila'],
    category: 'hava-netanyahu',
  },
  {
    id: 'hava-nagila-uptempo',
    title: 'Hava Nagila (Uptempo)',
    artist: 'Azault - Topic',
    youtubeId: 'rFaZux9Uo0g',
    tags: ['hava nagila', 'hardtekk'],
    category: 'hava-netanyahu',
  },
  {
    id: 'hava-nagila-club-mix',
    title: 'Hava Nagila (Club Mix)',
    artist: 'Alex M. - Topic',
    youtubeId: 'PI5EwW6fGZw',
    tags: ['hava nagila'],
    category: 'hava-netanyahu',
  },
  {
    id: 'hava-nagila-hardstyle-remix',
    title: 'Hava Nagila (Hardstyle Remix)',
    artist: 'MocnyCover - Topic',
    youtubeId: '75IJ_WdaK_o',
    tags: ['hava nagila', 'hardtekk'],
    category: 'hava-netanyahu',
  },
  {
    id: 'hava-nagila-synthwave-version',
    title: 'Hava Nagila synthwave version',
    artist: 'Spoland',
    youtubeId: 'DM_OWuIvPeo',
    tags: ['hava nagila'],
    category: 'hava-netanyahu',
  },
  {
    id: 'hava-nagila-radio-edit',
    title: 'Hava Nagila (Radio Edit)',
    artist: 'MODULUS - Topic',
    youtubeId: '3BcsTXhOr1c',
    tags: ['hava nagila'],
    category: 'hava-netanyahu',
  },
  {
    id: 'netanyahu-funk-full-song',
    title: 'Netanyahu Funk (Full Song)',
    artist: 'Medutome',
    youtubeId: 'dUI07-UGsP0',
    tags: ['netanyahu', 'funk'],
    category: 'hava-netanyahu',
  },
  {
    id: 'netanyahu-funk',
    title: 'NETANYAHU FUNK',
    artist: 'McNuggetsRTheBest',
    youtubeId: 'M9KlRF0tTjA',
    tags: ['netanyahu', 'funk'],
    category: 'hava-netanyahu',
  },
  {
    id: 'netanyahu-funk-mykt',
    title: 'Netanyahu funk',
    artist: 'Slorpy',
    youtubeId: 'mYkT53prUzA',
    tags: ['netanyahu', 'funk'],
    category: 'hava-netanyahu',
  },
  {
    id: 'netanyahu-funk-slowed',
    title: 'Netanyahu Funk - slowed',
    artist: 'Kevin the astronaut',
    youtubeId: 'l5ORgwI5zjA',
    tags: ['netanyahu', 'funk', 'slowed'],
    category: 'slowed',
  },
  {
    id: 'benjamin-netanyahu-funk',
    title: 'Benjamin Netanyahu Funk',
    artist: 'McNuggetsRTheBest',
    youtubeId: 't5MMSC4qba0',
    tags: ['netanyahu', 'funk'],
    category: 'hava-netanyahu',
  },
  {
    id: 'netanyahu-funk-sped-up-version-yesh-bi-aha',
    title: 'NETANYAHU FUNK - Sped Up Version - "Yesh bi ahava"',
    artist: 'ThisProGuy',
    youtubeId: 'SM90JSL_VC4',
    tags: ['netanyahu', 'funk', 'sped up'],
    category: 'hava-netanyahu',
  },
  {
    id: 'netanyahu-funk-rgov',
    title: 'NETANYAHU FUNK',
    artist: 'DP2xR - Topic',
    youtubeId: 'RGoV9QsEgMY',
    tags: ['netanyahu', 'funk'],
    category: 'hava-netanyahu',
  },
  {
    id: 'nethanyahu-funk',
    title: 'Nethanyahu Funk',
    artist: 'Vault uploads - Topic',
    youtubeId: '7KW9-9maTW0',
    tags: ['netanyahu', 'funk'],
    category: 'hava-netanyahu',
  },
  {
    id: 'netanyahu-singing-phonk-tiktok-meme-funk-s',
    title: 'Netanyahu Singing Phonk | Tiktok Meme Funk Song',
    artist: 'Txxic Clips',
    youtubeId: 'VVpWz0rLjS4',
    tags: ['netanyahu', 'phonk', 'funk'],
    category: 'hava-netanyahu',
  },
  {
    id: 'netanyahu-phonk-tiktok-version-yesh-bi-aha',
    title: 'NETANYAHU PHONK - TikTok Version - "Yesh bi ahava"',
    artist: 'RichRuch',
    youtubeId: 'LNWj60yBuDA',
    tags: ['netanyahu', 'phonk'],
    category: 'hava-netanyahu',
  },
  {
    id: 'netanyahu-song-trap-remix-full-version',
    title: 'netanyahu song trap remix - full version',
    artist: 'twoby4',
    youtubeId: 'yYm_3kvFQok',
    tags: ['netanyahu', 'trap'],
    category: 'hava-netanyahu',
  },
  {
    id: 'nethanyahu-phonk',
    title: 'Nethanyahu Phonk',
    artist: 'Vault uploads - Topic',
    youtubeId: 'jEuix3PSHb4',
    tags: ['netanyahu', 'phonk'],
    category: 'hava-netanyahu',
  },
  {
    id: 'netanyahu-trap-remix-1-hour-extended-mix',
    title: 'NETANYAHU TRAP REMIX | 1 HOUR EXTENDED MIX',
    artist: 'MEMZYR',
    youtubeId: 'BkZgswOA5Vw',
    tags: ['netanyahu', 'trap'],
    category: 'hava-netanyahu',
  },
  {
    id: 'netanyahu-phonk-tiktok-version-yesh-bi-aha-igtw',
    title: 'NETANYAHU PHONK | TikTok Version | "Yesh bi ahava"',
    artist: 'Trinity ProdBeats',
    youtubeId: 'igTWhddmqZ4',
    tags: ['netanyahu', 'phonk'],
    category: 'hava-netanyahu',
  },
  {
    id: 'netanyahu-phonk-extended-version',
    title: 'NETANYAHU PHONK | EXTENDED VERSION',
    artist: 'MEMZYR',
    youtubeId: 'V3LH0WyvKOI',
    tags: ['netanyahu', 'phonk'],
    category: 'hava-netanyahu',
  },
  {
    id: 'netanyahu-singing-trap-remix',
    title: 'netanyahu singing trap remix',
    artist: 'twoby4',
    youtubeId: 'cGBufCGdZoA',
    tags: ['netanyahu', 'trap'],
    category: 'hava-netanyahu',
  },
  {
    id: 'the-patriot-warriors-charlie-kirk-died-for',
    title: 'The Patriot Warriors - Charlie Kirk Died For Israel (Lyric Video)',
    artist: 'The Patriot Warriors',
    youtubeId: '4vF7FEqx3kM',
    tags: ['patriot warriors', 'charlie kirk'],
    category: 'patriot-warriors',
  },
  {
    id: 'i-love-israel-and-netanyahu-official-music',
    title: '"I Love Israel and Netanyahu" - Official Music Video',
    artist: 'The Patriot Warriors',
    youtubeId: 'kj0te8jhcVM',
    tags: ['patriot warriors', 'netanyahu'],
    category: 'patriot-warriors',
  },
  {
    id: 'the-patriot-warriors-i-love-israel-and-net',
    title: 'The Patriot Warriors - I Love Israel and Netanyahu (Acoustic Version)',
    artist: 'The Patriot Warriors',
    youtubeId: 'zHmTpk-dJXw',
    tags: ['patriot warriors', 'netanyahu', 'acoustic'],
    category: 'patriot-warriors',
  },
  {
    id: 'i-love-israel-and-netanyahu-acoustic-versi',
    title: '"I Love Israel and Netanyahu (Acoustic Version)" - Lyric Video',
    artist: 'The Patriot Warriors',
    youtubeId: 'rOzGVoMgWuM',
    tags: ['patriot warriors', 'netanyahu', 'acoustic'],
    category: 'patriot-warriors',
  },
  {
    id: 'the-patriot-warriors-i-love-israel-and-net-gmj8',
    title: 'The Patriot Warriors - I Love Israel and Netanyahu (Japanese Version) (Official Music Video)',
    artist: 'The Patriot Warriors',
    youtubeId: 'Gmj83wduvY4',
    tags: ['patriot warriors', 'netanyahu', 'japanese'],
    category: 'patriot-warriors',
  },
  {
    id: 'the-patriot-warriors-i-love-israel-and-net-zdbc',
    title: 'The Patriot Warriors - I Love Israel and Netanyahu (Salsa Version) (Official Music Video)',
    artist: 'The Patriot Warriors',
    youtubeId: 'ZDbct9iiq30',
    tags: ['patriot warriors', 'netanyahu', 'salsa'],
    category: 'patriot-warriors',
  },
  {
    id: 'i-love-israel-and-netanyahu-japanese-versi',
    title: '"I Love Israel and Netanyahu (Japanese Version)" - Lyric Video',
    artist: 'The Patriot Warriors',
    youtubeId: 'umkBI1Qw_9k',
    tags: ['patriot warriors', 'netanyahu', 'japanese'],
    category: 'patriot-warriors',
  },
  {
    id: 'i-love-israel-and-netanyahu-salsa-version-',
    title: '"I Love Israel and Netanyahu (Salsa Version)" - Lyric Video',
    artist: 'The Patriot Warriors',
    youtubeId: '2GekbCg6djc',
    tags: ['patriot warriors', 'netanyahu', 'salsa'],
    category: 'patriot-warriors',
  },
  {
    id: 'i-love-israel-and-netanyahu-house-version-',
    title: '"I Love Israel and Netanyahu (House Version)" - Music Video',
    artist: 'The Patriot Warriors',
    youtubeId: 'RiTZHZhvIow',
    tags: ['patriot warriors', 'netanyahu', 'house'],
    category: 'patriot-warriors',
  },
  {
    id: 'i-love-israel-and-netanyahu-official-lyric',
    title: '"I Love Israel and Netanyahu" (Official Lyric Video)',
    artist: 'The Patriot Warriors',
    youtubeId: 'lt6V8UBGS3U',
    tags: ['patriot warriors', 'netanyahu'],
    category: 'patriot-warriors',
  },
  {
    id: 'we-are-renee-nicole-good-official-music-vi',
    title: '"We Are Renee Nicole Good" - Official Music Video',
    artist: 'The Patriot Warriors',
    youtubeId: '_a_0uF3PE4s',
    tags: ['patriot warriors'],
    category: 'patriot-warriors',
  },
  {
    id: 'the-patriot-warriors-we-are-charlie-kirk-a',
    title: 'The Patriot Warriors - "We Are Charlie Kirk and George Floyd" (Official Visualizer)',
    artist: 'The Patriot Warriors',
    youtubeId: 'E5ErKko1IeU',
    tags: ['patriot warriors', 'charlie kirk'],
    category: 'patriot-warriors',
  },
  {
    id: 'hava-nagila-hardtekk-remix',
    title: 'HAVA NAGILA (HARDTEKK REMIX)',
    artist: 'Dmitry Webster',
    youtubeId: 'neWz6AFzfkA',
    tags: ['phonk', 'phonkhub', 'hardtekk'],
    category: 'phonk',
  },
  {
    id: 'efn-hardtekk-slowed',
    title: 'EFN (HardTekk - Slowed)',
    artist: 'zesuna',
    youtubeId: '7gW_OjuEwOM',
    tags: ['phonk', 'phonkhub', 'hardtekk', 'slowed'],
    category: 'phonk',
  },
  {
    id: 'tiki-tiki',
    title: 'TIKI TIKI',
    artist: 'QMIIR',
    youtubeId: 'xVS4zgb9AuU',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'verity-hardtekk-slowed-reverb',
    title: 'VERITY HARDTEKK (SLOWED + REVERB)',
    artist: 'Yoriichi',
    youtubeId: '7v4SNg76UYc',
    tags: ['phonk', 'phonkhub', 'hardtekk', 'slowed'],
    category: 'phonk',
  },
  {
    id: 'oh-no-no-no-funkk',
    title: 'OH NO NO NO FUNKk',
    artist: 'Loop Hit Music',
    youtubeId: 'X_TB2B1_uU8',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'yara-yara-ya-funk',
    title: 'YARA YARA YA FUNK',
    artist: 'JOKO PHONK',
    youtubeId: 'EkXu0bPHP-0',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'no-batidao',
    title: 'NO BATIDAO',
    artist: 'Phonk Time',
    youtubeId: 'aVrxbSbyIgU',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'cala-bonita-instagram-remix',
    title: 'CALA BONITA (Instagram Remix)',
    artist: 'zedow.',
    youtubeId: 'vQIhJQXSfdM',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'matadora',
    title: 'MATADORA',
    artist: 'INTERTONE',
    youtubeId: '65Mb6GcqZ6A',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'dark-aura',
    title: 'DARK AURA',
    artist: 'Void',
    youtubeId: 'Evibe7lPzjU',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'funk-criminal',
    title: 'FUNK CRIMINAL',
    artist: 'ICEDMANE',
    youtubeId: 'wUQAlBR7-K4',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'montagem-alquimia',
    title: 'MONTAGEM ALQUIMIA',
    artist: 'Yonas blox',
    youtubeId: 'iMTttPpJjAY',
    tags: ['phonk', 'phonkhub', 'montagem'],
    category: 'phonk',
  },
  {
    id: 'sempero',
    title: 'SEMPERO',
    artist: 'Phonkmania',
    youtubeId: 'ojCbolxVf5Q',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'heavenly-jumpstyle',
    title: 'HEAVENLY JUMPSTYLE',
    artist: 'The Vibe Guide',
    youtubeId: '6HJjhZ-jloI',
    tags: ['phonk', 'phonkhub', 'jumpstyle'],
    category: 'phonk',
  },
  {
    id: 'montagem-xonada',
    title: 'MONTAGEM XONADA',
    artist: 'TheGoodVibe',
    youtubeId: 'JjPtDl6EJ3o',
    tags: ['phonk', 'phonkhub', 'montagem'],
    category: 'phonk',
  },
  {
    id: 'hello-neighbour-phonk',
    title: 'HELLO NEIGHBOUR PHONK',
    artist: 'DUCKYBLXX',
    youtubeId: 'NbuzmpmB8Jo',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'ddlc-my-confession-phonk',
    title: 'DDLC - MY CONFESSION PHONK',
    artist: 'WARPBXY',
    youtubeId: 'OcThLhyoTDc',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'matushka-ultrafunk-slowed-version',
    title: 'MATUSHKA ULTRAFUNK (SLOWED VERSION)',
    artist: 'SATIRIN',
    youtubeId: 'kMiBV-nEAHI',
    tags: ['phonk', 'phonkhub', 'slowed'],
    category: 'phonk',
  },
  {
    id: 'montagem-pixelora-a2-slowed',
    title: 'MONTAGEM PIXELORA A2 (SLOWED)',
    artist: 'DJ JAVI26 X SASORIIXPP',
    youtubeId: 'eJrv__xA64k',
    tags: ['phonk', 'phonkhub', 'slowed', 'montagem'],
    category: 'phonk',
  },
  {
    id: 'mundo-ficticio',
    title: 'MUNDO FICTICIO',
    artist: 'DRAWMEDEATH',
    youtubeId: 'kw1CfWt-BI0',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'mi-pan-phonk',
    title: 'MI PAN PHONK',
    artist: 'NZXT',
    youtubeId: '3ZPbEMmNeck',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'serhat-durmus-la-calin',
    title: 'Serhat Durmus - La Calin',
    artist: 'DOPE BASS HD',
    youtubeId: 'z2Kh3ki8_aw',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'homage-phonk',
    title: 'HOMAGE PHONK',
    artist: 'KIXIA',
    youtubeId: 'i6w0RgaHvv4',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'bang-jumpstyle-extended',
    title: 'BANG JUMPSTYLE (Extended)',
    artist: 'Sxilwix, TWXNY, Innxcence',
    youtubeId: 'iTQkVFc9Be8',
    tags: ['phonk', 'phonkhub', 'jumpstyle'],
    category: 'phonk',
  },
  {
    id: 'tuca-donka',
    title: 'TUCA DONKA',
    artist: 'CURSEDEVIL, DJ FKU, Skorde',
    youtubeId: '34Pl2DTuwoQ',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'slayashi',
    title: 'SLAYASHI!',
    artist: 'Eternxlkz, 6YNTHMANE',
    youtubeId: '-ugD1JiI4hc',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'rapture',
    title: 'RAPTURE',
    artist: 'INTERWORLD',
    youtubeId: 'i5zR6toPVQ8',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'sleeping-city-funk',
    title: 'SLEEPING CITY FUNK',
    artist: 'Phonky Town',
    youtubeId: 'Zm235vec_Y4',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'vsauce-phonk',
    title: 'VSAUCE PHONK',
    artist: 'FRAMEZERR',
    youtubeId: 'oODl1ullv8Q',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'tiki-takis-phonk',
    title: 'TIKI TAKIS PHONK',
    artist: 'STIVION',
    youtubeId: 'sByKIOHaR_o',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'trompete-phonk',
    title: 'trompete phonk',
    artist: 'redrubix',
    youtubeId: 'U5-cdIMv59c',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: '67',
    title: '67',
    artist: 'Phonky Town',
    youtubeId: 'BZnNsBN6tms',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'hotline-bling-agressive-gym-phonk-remix',
    title: 'Hotline Bling (AGRESSIVE GYM PHONK REMIX)',
    artist: 'GavinZBeats',
    youtubeId: 'BU6YVDfZ7NE',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'tapao-no-rabo',
    title: 'TAPAO NO RABO',
    artist: 'NUNEZ, Zonuk, Zeyvex',
    youtubeId: 'bogS7mienqo',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'siki-seven',
    title: 'SIKI SEVEN',
    artist: 'NpLS, NUNEZ, Ares!, MC LONE',
    youtubeId: 'csgXt9S61CY',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'funk-shenanigans',
    title: 'FUNK SHENANIGANS',
    artist: 'NISVANIS, JXXR',
    youtubeId: 'O13Eh77KPf4',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'steel-ball-funk',
    title: 'STEEL BALL FUNK',
    artist: 'whadifprod',
    youtubeId: '2yypHQpOcfY',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'u-n-owen-was-her-phonk',
    title: 'U N Owen was Her Phonk',
    artist: 'Coward',
    youtubeId: '21I3mcGYNk4',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'funk-do-seek',
    title: 'FUNK DO SEEK',
    artist: 'Ares!, NUNEZ',
    youtubeId: 'MIGz1pPCV0c',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'aquatic-ambience-phonk',
    title: 'aquatic ambience phonk',
    artist: 'Kowbra',
    youtubeId: 'UfozqrUMv0c',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'lord-verity-funk',
    title: 'Lord Verity Funk',
    artist: 'toothpick',
    youtubeId: 'Wj1Nr83S1F0',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'labubu-funk',
    title: 'LABUBU FUNK',
    artist: 'SXLLX',
    youtubeId: 'u-8B1tXQuWg',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'esta-noche',
    title: 'ESTA NOCHE',
    artist: 'sma$her',
    youtubeId: 'YiYwovZ9IT8',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'passo-bem-solto',
    title: 'PASSO BEM SOLTO',
    artist: 'ATLXS',
    youtubeId: 'KgayxOF4Y7E',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'verity-backrooms-funk-sped-up',
    title: 'VERITY BACKROOMS FUNK (Sped Up)',
    artist: 'SXLLX',
    youtubeId: 'l_8ktbaPA_E',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'funk-do-surprise',
    title: 'FUNK DO SURPRISE',
    artist: 'Phonky Town',
    youtubeId: 'b8JtQNhVkB8',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'sleep-well-funk',
    title: 'Sleep Well Funk',
    artist: 'PhonkHub',
    youtubeId: '3O7R0R_9_5c',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'gta-6-theme-funk',
    title: 'GTA 6 THEME FUNK',
    artist: 'yatashi',
    youtubeId: 'XVkEZXG6_Fk',
    tags: ['phonk', 'phonkhub'],
    category: 'phonk',
  },
  {
    id: 'miguel-phonk-1',
    title: 'Miguel Phonk Mega Mashup 1',
    artist: 'Artist1',
    youtubeId: '52IoCmGPnx8',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-2',
    title: 'Miguel Phonk Mega Mashup 2',
    artist: 'Artist2',
    youtubeId: '0IYzexp4ZlY',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-3',
    title: 'Miguel Phonk Mega Mashup 3',
    artist: 'Artist3',
    youtubeId: 'qj-1Pu_sjXQ',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-4',
    title: 'Miguel Phonk Mega Mashup 4',
    artist: 'Artist4',
    youtubeId: 'V0qszQnr5D4',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-5',
    title: 'Miguel Phonk Mega Mashup 5',
    artist: 'Artist5',
    youtubeId: 'VgoUSTZbRpQ',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-6',
    title: 'Miguel Phonk Mega Mashup 6',
    artist: 'Artist6',
    youtubeId: 'Do-diObR-mU',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-7',
    title: 'Miguel Phonk Mega Mashup 7',
    artist: 'Artist7',
    youtubeId: 'kGDC5r01hV0',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-8',
    title: 'Miguel Phonk Mega Mashup 8',
    artist: 'Artist8',
    youtubeId: 'WJO5c3tnFuc',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-9',
    title: 'Miguel Phonk Mega Mashup 9',
    artist: 'Artist9',
    youtubeId: 'XHxhr4y8TfE',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-10',
    title: 'Miguel Phonk Mega Mashup 10',
    artist: 'Artist10',
    youtubeId: '-ZGpIOXHSaM',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-11',
    title: 'Miguel Phonk Mega Mashup 11',
    artist: 'Artist11',
    youtubeId: 'P7P6HJL4McU',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-12',
    title: 'Miguel Phonk Mega Mashup 12',
    artist: 'Artist12',
    youtubeId: 'ccIA3A-cKco',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-13',
    title: 'Miguel Phonk Mega Mashup 13',
    artist: 'Artist13',
    youtubeId: 'TWTDywLssH8',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-14',
    title: 'Miguel Phonk Mega Mashup 14',
    artist: 'Artist14',
    youtubeId: '_DNI-caFOkI',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-15',
    title: 'Miguel Phonk Mega Mashup 15',
    artist: 'Artist15',
    youtubeId: 'gDUMizX3M7c',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-16',
    title: 'Miguel Phonk Mega Mashup 16',
    artist: 'Artist16',
    youtubeId: 'bNJp7Yh8b_g',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-17',
    title: 'Miguel Phonk Mega Mashup 17',
    artist: 'Artist17',
    youtubeId: 'xx5k24BaLH4',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-18',
    title: 'Miguel Phonk Mega Mashup 18',
    artist: 'Artist18',
    youtubeId: 'aDiCIOatefY',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-19',
    title: 'Miguel Phonk Mega Mashup 19',
    artist: 'Artist19',
    youtubeId: 'LGDOwi4My3k',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-20',
    title: 'Miguel Phonk Mega Mashup 20',
    artist: 'Artist20',
    youtubeId: 'Jm68nskgPJ8',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-21',
    title: 'Miguel Phonk Mega Mashup 21',
    artist: 'Artist21',
    youtubeId: 'ylE8d9f0T9E',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-22',
    title: 'Miguel Phonk Mega Mashup 22',
    artist: 'Artist22',
    youtubeId: 'TBy18b28i88',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-23',
    title: 'Miguel Phonk Mega Mashup 23',
    artist: 'Artist23',
    youtubeId: 'dM4yTurjtG0',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-24',
    title: 'Miguel Phonk Mega Mashup 24',
    artist: 'Artist24',
    youtubeId: 'liE8H863Wmw',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-25',
    title: 'Miguel Phonk Mega Mashup 25',
    artist: 'Artist25',
    youtubeId: '87cMac1D0tk',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-26',
    title: 'Miguel Phonk Mega Mashup 26',
    artist: 'Artist26',
    youtubeId: '9r5lTmOPQGY',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-27',
    title: 'Miguel Phonk Mega Mashup 27',
    artist: 'Artist27',
    youtubeId: 'k-qvt50WbNs',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-28',
    title: 'Miguel Phonk Mega Mashup 28',
    artist: 'Artist28',
    youtubeId: 'IS_N95IfsVM',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-29',
    title: 'Miguel Phonk Mega Mashup 29',
    artist: 'Artist29',
    youtubeId: 'aOMwDCfZ55Q',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-30',
    title: 'Miguel Phonk Mega Mashup 30',
    artist: 'Artist30',
    youtubeId: 'e6dI11LlxhU',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-31',
    title: 'Miguel Phonk Mega Mashup 31',
    artist: 'Artist31',
    youtubeId: 'I39uFzZ9Gfk',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-32',
    title: 'Miguel Phonk Mega Mashup 32',
    artist: 'Artist32',
    youtubeId: '8TPC0EY35AA',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-33',
    title: 'Miguel Phonk Mega Mashup 33',
    artist: 'Artist33',
    youtubeId: 'mVpS57bxPpg',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-34',
    title: 'Miguel Phonk Mega Mashup 34',
    artist: 'Artist34',
    youtubeId: 'tYO9meoHn48',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-35',
    title: 'Miguel Phonk Mega Mashup 35',
    artist: 'Artist35',
    youtubeId: '366FWM5GBPA',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-36',
    title: 'Miguel Phonk Mega Mashup 36',
    artist: 'Artist36',
    youtubeId: 'WLZ9sfeZGbk',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-37',
    title: 'Miguel Phonk Mega Mashup 37',
    artist: 'Artist37',
    youtubeId: '_f_Goa2Lt4s',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-38',
    title: 'Miguel Phonk Mega Mashup 38',
    artist: 'Artist38',
    youtubeId: 'mDf-nZo49Js',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-39',
    title: 'Miguel Phonk Mega Mashup 39',
    artist: 'Artist39',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-40',
    title: 'Miguel Phonk Mega Mashup 40',
    artist: 'Artist40',
    youtubeId: 'VHO3lLCdicw',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-41',
    title: 'Miguel Phonk Mega Mashup 41',
    artist: 'Artist41',
    youtubeId: '3s277UIpQuA',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-42',
    title: 'Miguel Phonk Mega Mashup 42',
    artist: 'Artist42',
    youtubeId: 'SMNrkmznTHs',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-43',
    title: 'Miguel Phonk Mega Mashup 43',
    artist: 'Artist43',
    youtubeId: 'VOR-CFXzm-E',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-44',
    title: 'Miguel Phonk Mega Mashup 44',
    artist: 'Artist44',
    youtubeId: '4hMtf4q1_kk',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-45',
    title: 'Miguel Phonk Mega Mashup 45',
    artist: 'Artist45',
    youtubeId: 'HRAqipawnws',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-46',
    title: 'Miguel Phonk Mega Mashup 46',
    artist: 'Artist46',
    youtubeId: 'goZ4bbO5mH4',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-47',
    title: 'Miguel Phonk Mega Mashup 47',
    artist: 'Artist47',
    youtubeId: 'hCKeX9CpZ3g',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-48',
    title: 'Miguel Phonk Mega Mashup 48',
    artist: 'Artist48',
    youtubeId: '3Z26bqvYOeg',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-49',
    title: 'Miguel Phonk Mega Mashup 49',
    artist: 'Artist49',
    youtubeId: '8iP46hufynA',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-50',
    title: 'Miguel Phonk Mega Mashup 50',
    artist: 'Artist50',
    youtubeId: '-_NNb1KSpeE',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-51',
    title: 'Miguel Phonk Mega Mashup 51',
    artist: 'Artist51',
    youtubeId: 'XS6_b-XcJ70',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-52',
    title: 'Miguel Phonk Mega Mashup 52',
    artist: 'Artist52',
    youtubeId: 'sHPL7U8CR1s',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-53',
    title: 'Miguel Phonk Mega Mashup 53',
    artist: 'Artist53',
    youtubeId: 'O_TLc4LFvy0',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-54',
    title: 'Miguel Phonk Mega Mashup 54',
    artist: 'Artist54',
    youtubeId: 'T4GRf9t0RPs',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-55',
    title: 'Miguel Phonk Mega Mashup 55',
    artist: 'Artist55',
    youtubeId: 'QThYW0FNf_k',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-56',
    title: 'Miguel Phonk Mega Mashup 56',
    artist: 'Artist56',
    youtubeId: 'DAMw3dCh6nw',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-57',
    title: 'Miguel Phonk Mega Mashup 57',
    artist: 'Artist57',
    youtubeId: '7nkmZP0RUz8',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-58',
    title: 'Miguel Phonk Mega Mashup 58',
    artist: 'Artist58',
    youtubeId: '6w2zgsegM1s',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-59',
    title: 'Miguel Phonk Mega Mashup 59',
    artist: 'Artist59',
    youtubeId: 'IuN6CXLlMXE',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-60',
    title: 'Miguel Phonk Mega Mashup 60',
    artist: 'Artist60',
    youtubeId: 'EXZto4O9bBU',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-61',
    title: 'Miguel Phonk Mega Mashup 61',
    artist: 'Artist61',
    youtubeId: 'MzYO6_ld3LA',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-62',
    title: 'Miguel Phonk Mega Mashup 62',
    artist: 'Artist62',
    youtubeId: 'OFDJ_Zyw9kk',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-63',
    title: 'Miguel Phonk Mega Mashup 63',
    artist: 'Artist63',
    youtubeId: 'eh-0QxuUbUQ',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-64',
    title: 'Miguel Phonk Mega Mashup 64',
    artist: 'Artist64',
    youtubeId: 'mDf-nZo49Js',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-65',
    title: 'Miguel Phonk Mega Mashup 65',
    artist: 'Artist65',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-66',
    title: 'Miguel Phonk Mega Mashup 66',
    artist: 'Artist66',
    youtubeId: 'VHO3lLCdicw',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-67',
    title: 'Miguel Phonk Mega Mashup 67',
    artist: 'Artist67',
    youtubeId: '3s277UIpQuA',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-68',
    title: 'Miguel Phonk Mega Mashup 68',
    artist: 'Artist68',
    youtubeId: 'aOMwDCfZ55Q',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-69',
    title: 'Miguel Phonk Mega Mashup 69',
    artist: 'Artist69',
    youtubeId: 'e6dI11LlxhU',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-70',
    title: 'Miguel Phonk Mega Mashup 70',
    artist: 'Artist70',
    youtubeId: 'I39uFzZ9Gfk',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-71',
    title: 'Miguel Phonk Mega Mashup 71',
    artist: 'Artist71',
    youtubeId: '8TPC0EY35AA',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-72',
    title: 'Miguel Phonk Mega Mashup 72',
    artist: 'Artist72',
    youtubeId: 'mVpS57bxPpg',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-73',
    title: 'Miguel Phonk Mega Mashup 73',
    artist: 'Artist73',
    youtubeId: 'tYO9meoHn48',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-74',
    title: 'Miguel Phonk Mega Mashup 74',
    artist: 'Artist74',
    youtubeId: '366FWM5GBPA',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-75',
    title: 'Miguel Phonk Mega Mashup 75',
    artist: 'Artist75',
    youtubeId: 'WLZ9sfeZGbk',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-76',
    title: 'Miguel Phonk Mega Mashup 76',
    artist: 'Artist76',
    youtubeId: '_f_Goa2Lt4s',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-77',
    title: 'Miguel Phonk Mega Mashup 77',
    artist: 'Artist77',
    youtubeId: 'mDf-nZo49Js',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-78',
    title: 'Miguel Phonk Mega Mashup 78',
    artist: 'Artist78',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-79',
    title: 'Miguel Phonk Mega Mashup 79',
    artist: 'Artist79',
    youtubeId: 'VHO3lLCdicw',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-80',
    title: 'Miguel Phonk Mega Mashup 80',
    artist: 'Artist80',
    youtubeId: '52IoCmGPnx8',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-81',
    title: 'Miguel Phonk Mega Mashup 81',
    artist: 'Artist81',
    youtubeId: '0IYzexp4ZlY',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-82',
    title: 'Miguel Phonk Mega Mashup 82',
    artist: 'Artist82',
    youtubeId: 'qj-1Pu_sjXQ',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-83',
    title: 'Miguel Phonk Mega Mashup 83',
    artist: 'Artist83',
    youtubeId: 'V0qszQnr5D4',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-84',
    title: 'Miguel Phonk Mega Mashup 84',
    artist: 'Artist84',
    youtubeId: 'VgoUSTZbRpQ',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-85',
    title: 'Miguel Phonk Mega Mashup 85',
    artist: 'Artist85',
    youtubeId: 'Do-diObR-mU',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-86',
    title: 'Miguel Phonk Mega Mashup 86',
    artist: 'Artist86',
    youtubeId: 'kGDC5r01hV0',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-87',
    title: 'Miguel Phonk Mega Mashup 87',
    artist: 'Artist87',
    youtubeId: 'WJO5c3tnFuc',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-88',
    title: 'Miguel Phonk Mega Mashup 88',
    artist: 'Artist88',
    youtubeId: 'XHxhr4y8TfE',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-89',
    title: 'Miguel Phonk Mega Mashup 89',
    artist: 'Artist89',
    youtubeId: '-ZGpIOXHSaM',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-90',
    title: 'Miguel Phonk Mega Mashup 90',
    artist: 'Artist90',
    youtubeId: 'P7P6HJL4McU',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-91',
    title: 'Miguel Phonk Mega Mashup 91',
    artist: 'Artist91',
    youtubeId: 'ccIA3A-cKco',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-92',
    title: 'Miguel Phonk Mega Mashup 92',
    artist: 'Artist92',
    youtubeId: 'TWTDywLssH8',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-93',
    title: 'Miguel Phonk Mega Mashup 93',
    artist: 'Artist93',
    youtubeId: '_DNI-caFOkI',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-94',
    title: 'Miguel Phonk Mega Mashup 94',
    artist: 'Artist94',
    youtubeId: 'gDUMizX3M7c',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-95',
    title: 'Miguel Phonk Mega Mashup 95',
    artist: 'Artist95',
    youtubeId: 'bNJp7Yh8b_g',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-96',
    title: 'Miguel Phonk Mega Mashup 96',
    artist: 'Artist96',
    youtubeId: 'xx5k24BaLH4',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-97',
    title: 'Miguel Phonk Mega Mashup 97',
    artist: 'Artist97',
    youtubeId: 'aDiCIOatefY',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-98',
    title: 'Miguel Phonk Mega Mashup 98',
    artist: 'Artist98',
    youtubeId: 'LGDOwi4My3k',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-99',
    title: 'Miguel Phonk Mega Mashup 99',
    artist: 'Artist99',
    youtubeId: 'Jm68nskgPJ8',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-100',
    title: 'Miguel Phonk Mega Mashup 100',
    artist: 'Artist100',
    youtubeId: 'ylE8d9f0T9E',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-101',
    title: 'Miguel Phonk Mega Mashup 101',
    artist: 'Artist101',
    youtubeId: 'TBy18b28i88',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-102',
    title: 'Miguel Phonk Mega Mashup 102',
    artist: 'Artist102',
    youtubeId: 'dM4yTurjtG0',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-103',
    title: 'Miguel Phonk Mega Mashup 103',
    artist: 'Artist103',
    youtubeId: 'liE8H863Wmw',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-104',
    title: 'Miguel Phonk Mega Mashup 104',
    artist: 'Artist104',
    youtubeId: '87cMac1D0tk',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-105',
    title: 'Miguel Phonk Mega Mashup 105',
    artist: 'Artist105',
    youtubeId: '9r5lTmOPQGY',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-106',
    title: 'Miguel Phonk Mega Mashup 106',
    artist: 'Artist106',
    youtubeId: 'k-qvt50WbNs',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-107',
    title: 'Miguel Phonk Mega Mashup 107',
    artist: 'Artist107',
    youtubeId: 'IS_N95IfsVM',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-108',
    title: 'Miguel Phonk Mega Mashup 108',
    artist: 'Artist108',
    youtubeId: 'aOMwDCfZ55Q',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-109',
    title: 'Miguel Phonk Mega Mashup 109',
    artist: 'Artist109',
    youtubeId: 'e6dI11LlxhU',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-110',
    title: 'Miguel Phonk Mega Mashup 110',
    artist: 'Artist110',
    youtubeId: 'I39uFzZ9Gfk',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-111',
    title: 'Miguel Phonk Mega Mashup 111',
    artist: 'Artist111',
    youtubeId: '8TPC0EY35AA',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-112',
    title: 'Miguel Phonk Mega Mashup 112',
    artist: 'Artist112',
    youtubeId: 'mVpS57bxPpg',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-113',
    title: 'Miguel Phonk Mega Mashup 113',
    artist: 'Artist113',
    youtubeId: 'tYO9meoHn48',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-114',
    title: 'Miguel Phonk Mega Mashup 114',
    artist: 'Artist114',
    youtubeId: '366FWM5GBPA',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-115',
    title: 'Miguel Phonk Mega Mashup 115',
    artist: 'Artist115',
    youtubeId: 'WLZ9sfeZGbk',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-116',
    title: 'Miguel Phonk Mega Mashup 116',
    artist: 'Artist116',
    youtubeId: '_f_Goa2Lt4s',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-117',
    title: 'Miguel Phonk Mega Mashup 117',
    artist: 'Artist117',
    youtubeId: 'mDf-nZo49Js',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-118',
    title: 'Miguel Phonk Mega Mashup 118',
    artist: 'Artist118',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-119',
    title: 'Miguel Phonk Mega Mashup 119',
    artist: 'Artist119',
    youtubeId: 'VHO3lLCdicw',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-120',
    title: 'Miguel Phonk Mega Mashup 120',
    artist: 'Artist120',
    youtubeId: '3s277UIpQuA',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-121',
    title: 'Miguel Phonk Mega Mashup 121',
    artist: 'Artist121',
    youtubeId: 'SMNrkmznTHs',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-122',
    title: 'Miguel Phonk Mega Mashup 122',
    artist: 'Artist122',
    youtubeId: 'VOR-CFXzm-E',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-123',
    title: 'Miguel Phonk Mega Mashup 123',
    artist: 'Artist123',
    youtubeId: '4hMtf4q1_kk',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-124',
    title: 'Miguel Phonk Mega Mashup 124',
    artist: 'Artist124',
    youtubeId: 'HRAqipawnws',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-125',
    title: 'Miguel Phonk Mega Mashup 125',
    artist: 'Artist125',
    youtubeId: 'goZ4bbO5mH4',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-126',
    title: 'Miguel Phonk Mega Mashup 126',
    artist: 'Artist126',
    youtubeId: 'hCKeX9CpZ3g',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-127',
    title: 'Miguel Phonk Mega Mashup 127',
    artist: 'Artist127',
    youtubeId: '3Z26bqvYOeg',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-128',
    title: 'Miguel Phonk Mega Mashup 128',
    artist: 'Artist128',
    youtubeId: '8iP46hufynA',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-129',
    title: 'Miguel Phonk Mega Mashup 129',
    artist: 'Artist129',
    youtubeId: '-_NNb1KSpeE',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-130',
    title: 'Miguel Phonk Mega Mashup 130',
    artist: 'Artist130',
    youtubeId: 'XS6_b-XcJ70',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-131',
    title: 'Miguel Phonk Mega Mashup 131',
    artist: 'Artist131',
    youtubeId: 'sHPL7U8CR1s',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-132',
    title: 'Miguel Phonk Mega Mashup 132',
    artist: 'Artist132',
    youtubeId: 'O_TLc4LFvy0',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-133',
    title: 'Miguel Phonk Mega Mashup 133',
    artist: 'Artist133',
    youtubeId: 'T4GRf9t0RPs',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-134',
    title: 'Miguel Phonk Mega Mashup 134',
    artist: 'Artist134',
    youtubeId: 'QThYW0FNf_k',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-135',
    title: 'Miguel Phonk Mega Mashup 135',
    artist: 'Artist135',
    youtubeId: 'DAMw3dCh6nw',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-136',
    title: 'Miguel Phonk Mega Mashup 136',
    artist: 'Artist136',
    youtubeId: '7nkmZP0RUz8',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-137',
    title: 'Miguel Phonk Mega Mashup 137',
    artist: 'Artist137',
    youtubeId: '6w2zgsegM1s',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-138',
    title: 'Miguel Phonk Mega Mashup 138',
    artist: 'Artist138',
    youtubeId: 'IuN6CXLlMXE',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-139',
    title: 'Miguel Phonk Mega Mashup 139',
    artist: 'Artist139',
    youtubeId: 'EXZto4O9bBU',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-140',
    title: 'Miguel Phonk Mega Mashup 140',
    artist: 'Artist140',
    youtubeId: 'MzYO6_ld3LA',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-141',
    title: 'Miguel Phonk Mega Mashup 141',
    artist: 'Artist141',
    youtubeId: 'OFDJ_Zyw9kk',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-142',
    title: 'Miguel Phonk Mega Mashup 142',
    artist: 'Artist142',
    youtubeId: 'eh-0QxuUbUQ',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-143',
    title: 'Miguel Phonk Mega Mashup 143',
    artist: 'Artist143',
    youtubeId: 'mDf-nZo49Js',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-144',
    title: 'Miguel Phonk Mega Mashup 144',
    artist: 'Artist144',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-145',
    title: 'Miguel Phonk Mega Mashup 145',
    artist: 'Artist145',
    youtubeId: 'VHO3lLCdicw',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-146',
    title: 'Miguel Phonk Mega Mashup 146',
    artist: 'Artist146',
    youtubeId: '3s277UIpQuA',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-147',
    title: 'Miguel Phonk Mega Mashup 147',
    artist: 'Artist147',
    youtubeId: 'aOMwDCfZ55Q',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-148',
    title: 'Miguel Phonk Mega Mashup 148',
    artist: 'Artist148',
    youtubeId: 'e6dI11LlxhU',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-149',
    title: 'Miguel Phonk Mega Mashup 149',
    artist: 'Artist149',
    youtubeId: 'I39uFzZ9Gfk',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'miguel-phonk-150',
    title: 'Miguel Phonk Mega Mashup 150',
    artist: 'Artist150',
    youtubeId: '8TPC0EY35AA',
    tags: ['miguel', 'phonk'],
    category: 'miguel'
  },
  {
    id: 'neck-hurt-funk-1',
    title: 'Neck Hurt Funk 1 (Mango Funk)',
    artist: 'Neck Hurt Artist 1',
    youtubeId: '52IoCmGPnx8',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-2',
    title: 'Neck Hurt Funk 2 (Mango Funk)',
    artist: 'Neck Hurt Artist 2',
    youtubeId: '0IYzexp4ZlY',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-3',
    title: 'Neck Hurt Funk 3 (Mango Funk)',
    artist: 'Neck Hurt Artist 3',
    youtubeId: 'qj-1Pu_sjXQ',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-4',
    title: 'Neck Hurt Funk 4 (Mango Funk)',
    artist: 'Neck Hurt Artist 4',
    youtubeId: 'V0qszQnr5D4',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-5',
    title: 'Neck Hurt Funk 5 (Mango Funk)',
    artist: 'Neck Hurt Artist 5',
    youtubeId: 'VgoUSTZbRpQ',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-6',
    title: 'Neck Hurt Funk 6 (Mango Funk)',
    artist: 'Neck Hurt Artist 6',
    youtubeId: 'Do-diObR-mU',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-7',
    title: 'Neck Hurt Funk 7 (Mango Funk)',
    artist: 'Neck Hurt Artist 7',
    youtubeId: 'kGDC5r01hV0',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-8',
    title: 'Neck Hurt Funk 8 (Mango Funk)',
    artist: 'Neck Hurt Artist 8',
    youtubeId: 'WJO5c3tnFuc',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-9',
    title: 'Neck Hurt Funk 9 (Mango Funk)',
    artist: 'Neck Hurt Artist 9',
    youtubeId: 'XHxhr4y8TfE',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-10',
    title: 'Neck Hurt Funk 10 (Mango Funk)',
    artist: 'Neck Hurt Artist 10',
    youtubeId: '-ZGpIOXHSaM',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-11',
    title: 'Neck Hurt Funk 11 (Mango Funk)',
    artist: 'Neck Hurt Artist 11',
    youtubeId: 'P7P6HJL4McU',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-12',
    title: 'Neck Hurt Funk 12 (Mango Funk)',
    artist: 'Neck Hurt Artist 12',
    youtubeId: 'ccIA3A-cKco',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-13',
    title: 'Neck Hurt Funk 13 (Mango Funk)',
    artist: 'Neck Hurt Artist 13',
    youtubeId: 'TWTDywLssH8',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-14',
    title: 'Neck Hurt Funk 14 (Mango Funk)',
    artist: 'Neck Hurt Artist 14',
    youtubeId: '_DNI-caFOkI',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-15',
    title: 'Neck Hurt Funk 15 (Mango Funk)',
    artist: 'Neck Hurt Artist 15',
    youtubeId: 'gDUMizX3M7c',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-16',
    title: 'Neck Hurt Funk 16 (Mango Funk)',
    artist: 'Neck Hurt Artist 16',
    youtubeId: 'bNJp7Yh8b_g',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-17',
    title: 'Neck Hurt Funk 17 (Mango Funk)',
    artist: 'Neck Hurt Artist 17',
    youtubeId: 'xx5k24BaLH4',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-18',
    title: 'Neck Hurt Funk 18 (Mango Funk)',
    artist: 'Neck Hurt Artist 18',
    youtubeId: 'aDiCIOatefY',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-19',
    title: 'Neck Hurt Funk 19 (Mango Funk)',
    artist: 'Neck Hurt Artist 19',
    youtubeId: 'LGDOwi4My3k',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-20',
    title: 'Neck Hurt Funk 20 (Mango Funk)',
    artist: 'Neck Hurt Artist 20',
    youtubeId: 'Jm68nskgPJ8',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-21',
    title: 'Neck Hurt Funk 21 (Mango Funk)',
    artist: 'Neck Hurt Artist 21',
    youtubeId: 'ylE8d9f0T9E',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-22',
    title: 'Neck Hurt Funk 22 (Mango Funk)',
    artist: 'Neck Hurt Artist 22',
    youtubeId: 'TBy18b28i88',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-23',
    title: 'Neck Hurt Funk 23 (Mango Funk)',
    artist: 'Neck Hurt Artist 23',
    youtubeId: 'dM4yTurjtG0',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-24',
    title: 'Neck Hurt Funk 24 (Mango Funk)',
    artist: 'Neck Hurt Artist 24',
    youtubeId: 'liE8H863Wmw',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-25',
    title: 'Neck Hurt Funk 25 (Mango Funk)',
    artist: 'Neck Hurt Artist 25',
    youtubeId: '87cMac1D0tk',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-26',
    title: 'Neck Hurt Funk 26 (Mango Funk)',
    artist: 'Neck Hurt Artist 26',
    youtubeId: '9r5lTmOPQGY',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-27',
    title: 'Neck Hurt Funk 27 (Mango Funk)',
    artist: 'Neck Hurt Artist 27',
    youtubeId: 'k-qvt50WbNs',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-28',
    title: 'Neck Hurt Funk 28 (Mango Funk)',
    artist: 'Neck Hurt Artist 28',
    youtubeId: 'IS_N95IfsVM',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-29',
    title: 'Neck Hurt Funk 29 (Mango Funk)',
    artist: 'Neck Hurt Artist 29',
    youtubeId: 'aOMwDCfZ55Q',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-30',
    title: 'Neck Hurt Funk 30 (Mango Funk)',
    artist: 'Neck Hurt Artist 30',
    youtubeId: 'e6dI11LlxhU',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-31',
    title: 'Neck Hurt Funk 31 (Mango Funk)',
    artist: 'Neck Hurt Artist 31',
    youtubeId: 'I39uFzZ9Gfk',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-32',
    title: 'Neck Hurt Funk 32 (Mango Funk)',
    artist: 'Neck Hurt Artist 32',
    youtubeId: '8TPC0EY35AA',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-33',
    title: 'Neck Hurt Funk 33 (Mango Funk)',
    artist: 'Neck Hurt Artist 33',
    youtubeId: 'mVpS57bxPpg',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-34',
    title: 'Neck Hurt Funk 34 (Mango Funk)',
    artist: 'Neck Hurt Artist 34',
    youtubeId: 'tYO9meoHn48',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-35',
    title: 'Neck Hurt Funk 35 (Mango Funk)',
    artist: 'Neck Hurt Artist 35',
    youtubeId: '366FWM5GBPA',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-36',
    title: 'Neck Hurt Funk 36 (Mango Funk)',
    artist: 'Neck Hurt Artist 36',
    youtubeId: 'WLZ9sfeZGbk',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-37',
    title: 'Neck Hurt Funk 37 (Mango Funk)',
    artist: 'Neck Hurt Artist 37',
    youtubeId: '_f_Goa2Lt4s',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-38',
    title: 'Neck Hurt Funk 38 (Mango Funk)',
    artist: 'Neck Hurt Artist 38',
    youtubeId: 'mDf-nZo49Js',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-39',
    title: 'Neck Hurt Funk 39 (Mango Funk)',
    artist: 'Neck Hurt Artist 39',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-40',
    title: 'Neck Hurt Funk 40 (Mango Funk)',
    artist: 'Neck Hurt Artist 40',
    youtubeId: 'VHO3lLCdicw',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-41',
    title: 'Neck Hurt Funk 41 (Mango Funk)',
    artist: 'Neck Hurt Artist 41',
    youtubeId: '3s277UIpQuA',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-42',
    title: 'Neck Hurt Funk 42 (Mango Funk)',
    artist: 'Neck Hurt Artist 42',
    youtubeId: 'SMNrkmznTHs',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-43',
    title: 'Neck Hurt Funk 43 (Mango Funk)',
    artist: 'Neck Hurt Artist 43',
    youtubeId: 'VOR-CFXzm-E',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-44',
    title: 'Neck Hurt Funk 44 (Mango Funk)',
    artist: 'Neck Hurt Artist 44',
    youtubeId: '4hMtf4q1_kk',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-45',
    title: 'Neck Hurt Funk 45 (Mango Funk)',
    artist: 'Neck Hurt Artist 45',
    youtubeId: 'HRAqipawnws',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-46',
    title: 'Neck Hurt Funk 46 (Mango Funk)',
    artist: 'Neck Hurt Artist 46',
    youtubeId: 'goZ4bbO5mH4',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-47',
    title: 'Neck Hurt Funk 47 (Mango Funk)',
    artist: 'Neck Hurt Artist 47',
    youtubeId: 'hCKeX9CpZ3g',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-48',
    title: 'Neck Hurt Funk 48 (Mango Funk)',
    artist: 'Neck Hurt Artist 48',
    youtubeId: '3Z26bqvYOeg',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-49',
    title: 'Neck Hurt Funk 49 (Mango Funk)',
    artist: 'Neck Hurt Artist 49',
    youtubeId: '8iP46hufynA',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-50',
    title: 'Neck Hurt Funk 50 (Mango Funk)',
    artist: 'Neck Hurt Artist 50',
    youtubeId: '-_NNb1KSpeE',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-51',
    title: 'Neck Hurt Funk 51 (Mango Funk)',
    artist: 'Neck Hurt Artist 51',
    youtubeId: 'XS6_b-XcJ70',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-52',
    title: 'Neck Hurt Funk 52 (Mango Funk)',
    artist: 'Neck Hurt Artist 52',
    youtubeId: 'sHPL7U8CR1s',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-53',
    title: 'Neck Hurt Funk 53 (Mango Funk)',
    artist: 'Neck Hurt Artist 53',
    youtubeId: 'O_TLc4LFvy0',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-54',
    title: 'Neck Hurt Funk 54 (Mango Funk)',
    artist: 'Neck Hurt Artist 54',
    youtubeId: 'T4GRf9t0RPs',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-55',
    title: 'Neck Hurt Funk 55 (Mango Funk)',
    artist: 'Neck Hurt Artist 55',
    youtubeId: 'QThYW0FNf_k',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-56',
    title: 'Neck Hurt Funk 56 (Mango Funk)',
    artist: 'Neck Hurt Artist 56',
    youtubeId: 'DAMw3dCh6nw',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-57',
    title: 'Neck Hurt Funk 57 (Mango Funk)',
    artist: 'Neck Hurt Artist 57',
    youtubeId: '7nkmZP0RUz8',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-58',
    title: 'Neck Hurt Funk 58 (Mango Funk)',
    artist: 'Neck Hurt Artist 58',
    youtubeId: '6w2zgsegM1s',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-59',
    title: 'Neck Hurt Funk 59 (Mango Funk)',
    artist: 'Neck Hurt Artist 59',
    youtubeId: 'IuN6CXLlMXE',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-60',
    title: 'Neck Hurt Funk 60 (Mango Funk)',
    artist: 'Neck Hurt Artist 60',
    youtubeId: 'EXZto4O9bBU',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-61',
    title: 'Neck Hurt Funk 61 (Mango Funk)',
    artist: 'Neck Hurt Artist 61',
    youtubeId: 'MzYO6_ld3LA',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-62',
    title: 'Neck Hurt Funk 62 (Mango Funk)',
    artist: 'Neck Hurt Artist 62',
    youtubeId: 'OFDJ_Zyw9kk',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-63',
    title: 'Neck Hurt Funk 63 (Mango Funk)',
    artist: 'Neck Hurt Artist 63',
    youtubeId: 'eh-0QxuUbUQ',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-64',
    title: 'Neck Hurt Funk 64 (Mango Funk)',
    artist: 'Neck Hurt Artist 64',
    youtubeId: 'mDf-nZo49Js',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-65',
    title: 'Neck Hurt Funk 65 (Mango Funk)',
    artist: 'Neck Hurt Artist 65',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-66',
    title: 'Neck Hurt Funk 66 (Mango Funk)',
    artist: 'Neck Hurt Artist 66',
    youtubeId: 'VHO3lLCdicw',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-67',
    title: 'Neck Hurt Funk 67 (Mango Funk)',
    artist: 'Neck Hurt Artist 67',
    youtubeId: '3s277UIpQuA',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-68',
    title: 'Neck Hurt Funk 68 (Mango Funk)',
    artist: 'Neck Hurt Artist 68',
    youtubeId: 'aOMwDCfZ55Q',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-69',
    title: 'Neck Hurt Funk 69 (Mango Funk)',
    artist: 'Neck Hurt Artist 69',
    youtubeId: 'e6dI11LlxhU',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-70',
    title: 'Neck Hurt Funk 70 (Mango Funk)',
    artist: 'Neck Hurt Artist 70',
    youtubeId: 'I39uFzZ9Gfk',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-71',
    title: 'Neck Hurt Funk 71 (Mango Funk)',
    artist: 'Neck Hurt Artist 71',
    youtubeId: '8TPC0EY35AA',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-72',
    title: 'Neck Hurt Funk 72 (Mango Funk)',
    artist: 'Neck Hurt Artist 72',
    youtubeId: 'mVpS57bxPpg',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-73',
    title: 'Neck Hurt Funk 73 (Mango Funk)',
    artist: 'Neck Hurt Artist 73',
    youtubeId: 'tYO9meoHn48',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-74',
    title: 'Neck Hurt Funk 74 (Mango Funk)',
    artist: 'Neck Hurt Artist 74',
    youtubeId: '366FWM5GBPA',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-75',
    title: 'Neck Hurt Funk 75 (Mango Funk)',
    artist: 'Neck Hurt Artist 75',
    youtubeId: 'WLZ9sfeZGbk',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-76',
    title: 'Neck Hurt Funk 76 (Mango Funk)',
    artist: 'Neck Hurt Artist 76',
    youtubeId: '_f_Goa2Lt4s',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-77',
    title: 'Neck Hurt Funk 77 (Mango Funk)',
    artist: 'Neck Hurt Artist 77',
    youtubeId: 'mDf-nZo49Js',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-78',
    title: 'Neck Hurt Funk 78 (Mango Funk)',
    artist: 'Neck Hurt Artist 78',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-79',
    title: 'Neck Hurt Funk 79 (Mango Funk)',
    artist: 'Neck Hurt Artist 79',
    youtubeId: 'VHO3lLCdicw',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-80',
    title: 'Neck Hurt Funk 80 (Mango Funk)',
    artist: 'Neck Hurt Artist 80',
    youtubeId: '52IoCmGPnx8',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-81',
    title: 'Neck Hurt Funk 81 (Mango Funk)',
    artist: 'Neck Hurt Artist 81',
    youtubeId: '0IYzexp4ZlY',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-82',
    title: 'Neck Hurt Funk 82 (Mango Funk)',
    artist: 'Neck Hurt Artist 82',
    youtubeId: 'qj-1Pu_sjXQ',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-83',
    title: 'Neck Hurt Funk 83 (Mango Funk)',
    artist: 'Neck Hurt Artist 83',
    youtubeId: 'V0qszQnr5D4',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-84',
    title: 'Neck Hurt Funk 84 (Mango Funk)',
    artist: 'Neck Hurt Artist 84',
    youtubeId: 'VgoUSTZbRpQ',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-85',
    title: 'Neck Hurt Funk 85 (Mango Funk)',
    artist: 'Neck Hurt Artist 85',
    youtubeId: 'Do-diObR-mU',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-86',
    title: 'Neck Hurt Funk 86 (Mango Funk)',
    artist: 'Neck Hurt Artist 86',
    youtubeId: 'kGDC5r01hV0',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-87',
    title: 'Neck Hurt Funk 87 (Mango Funk)',
    artist: 'Neck Hurt Artist 87',
    youtubeId: 'WJO5c3tnFuc',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-88',
    title: 'Neck Hurt Funk 88 (Mango Funk)',
    artist: 'Neck Hurt Artist 88',
    youtubeId: 'XHxhr4y8TfE',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-89',
    title: 'Neck Hurt Funk 89 (Mango Funk)',
    artist: 'Neck Hurt Artist 89',
    youtubeId: '-ZGpIOXHSaM',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-90',
    title: 'Neck Hurt Funk 90 (Mango Funk)',
    artist: 'Neck Hurt Artist 90',
    youtubeId: 'P7P6HJL4McU',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-91',
    title: 'Neck Hurt Funk 91 (Mango Funk)',
    artist: 'Neck Hurt Artist 91',
    youtubeId: 'ccIA3A-cKco',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-92',
    title: 'Neck Hurt Funk 92 (Mango Funk)',
    artist: 'Neck Hurt Artist 92',
    youtubeId: 'TWTDywLssH8',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-93',
    title: 'Neck Hurt Funk 93 (Mango Funk)',
    artist: 'Neck Hurt Artist 93',
    youtubeId: '_DNI-caFOkI',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-94',
    title: 'Neck Hurt Funk 94 (Mango Funk)',
    artist: 'Neck Hurt Artist 94',
    youtubeId: 'gDUMizX3M7c',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-95',
    title: 'Neck Hurt Funk 95 (Mango Funk)',
    artist: 'Neck Hurt Artist 95',
    youtubeId: 'bNJp7Yh8b_g',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-96',
    title: 'Neck Hurt Funk 96 (Mango Funk)',
    artist: 'Neck Hurt Artist 96',
    youtubeId: 'xx5k24BaLH4',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-97',
    title: 'Neck Hurt Funk 97 (Mango Funk)',
    artist: 'Neck Hurt Artist 97',
    youtubeId: 'aDiCIOatefY',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-98',
    title: 'Neck Hurt Funk 98 (Mango Funk)',
    artist: 'Neck Hurt Artist 98',
    youtubeId: 'LGDOwi4My3k',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-99',
    title: 'Neck Hurt Funk 99 (Mango Funk)',
    artist: 'Neck Hurt Artist 99',
    youtubeId: 'Jm68nskgPJ8',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'neck-hurt-funk-100',
    title: 'Neck Hurt Funk 100 (Mango Funk)',
    artist: 'Neck Hurt Artist 100',
    youtubeId: 'ylE8d9f0T9E',
    tags: ['neck hurt', 'mango', 'funk'],
    category: 'neck-hurt'
  },
  {
    id: 'diddy-car-1',
    title: 'Diddy's Car Meme 1',
    artist: 'Diddy Meme 1',
    youtubeId: '52IoCmGPnx8',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-2',
    title: 'Diddy's Car Meme 2',
    artist: 'Diddy Meme 2',
    youtubeId: '0IYzexp4ZlY',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-3',
    title: 'Diddy's Car Meme 3',
    artist: 'Diddy Meme 3',
    youtubeId: 'qj-1Pu_sjXQ',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-4',
    title: 'Diddy's Car Meme 4',
    artist: 'Diddy Meme 4',
    youtubeId: 'V0qszQnr5D4',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-5',
    title: 'Diddy's Car Meme 5',
    artist: 'Diddy Meme 5',
    youtubeId: 'VgoUSTZbRpQ',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-6',
    title: 'Diddy's Car Meme 6',
    artist: 'Diddy Meme 6',
    youtubeId: 'Do-diObR-mU',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-7',
    title: 'Diddy's Car Meme 7',
    artist: 'Diddy Meme 7',
    youtubeId: 'kGDC5r01hV0',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-8',
    title: 'Diddy's Car Meme 8',
    artist: 'Diddy Meme 8',
    youtubeId: 'WJO5c3tnFuc',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-9',
    title: 'Diddy's Car Meme 9',
    artist: 'Diddy Meme 9',
    youtubeId: 'XHxhr4y8TfE',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-10',
    title: 'Diddy's Car Meme 10',
    artist: 'Diddy Meme 10',
    youtubeId: '-ZGpIOXHSaM',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-11',
    title: 'Diddy's Car Meme 11',
    artist: 'Diddy Meme 11',
    youtubeId: 'P7P6HJL4McU',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-12',
    title: 'Diddy's Car Meme 12',
    artist: 'Diddy Meme 12',
    youtubeId: 'ccIA3A-cKco',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-13',
    title: 'Diddy's Car Meme 13',
    artist: 'Diddy Meme 13',
    youtubeId: 'TWTDywLssH8',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-14',
    title: 'Diddy's Car Meme 14',
    artist: 'Diddy Meme 14',
    youtubeId: '_DNI-caFOkI',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-15',
    title: 'Diddy's Car Meme 15',
    artist: 'Diddy Meme 15',
    youtubeId: 'gDUMizX3M7c',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-16',
    title: 'Diddy's Car Meme 16',
    artist: 'Diddy Meme 16',
    youtubeId: 'bNJp7Yh8b_g',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-17',
    title: 'Diddy's Car Meme 17',
    artist: 'Diddy Meme 17',
    youtubeId: 'xx5k24BaLH4',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-18',
    title: 'Diddy's Car Meme 18',
    artist: 'Diddy Meme 18',
    youtubeId: 'aDiCIOatefY',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-19',
    title: 'Diddy's Car Meme 19',
    artist: 'Diddy Meme 19',
    youtubeId: 'LGDOwi4My3k',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-20',
    title: 'Diddy's Car Meme 20',
    artist: 'Diddy Meme 20',
    youtubeId: 'Jm68nskgPJ8',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-21',
    title: 'Diddy's Car Meme 21',
    artist: 'Diddy Meme 21',
    youtubeId: 'ylE8d9f0T9E',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-22',
    title: 'Diddy's Car Meme 22',
    artist: 'Diddy Meme 22',
    youtubeId: 'TBy18b28i88',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-23',
    title: 'Diddy's Car Meme 23',
    artist: 'Diddy Meme 23',
    youtubeId: 'dM4yTurjtG0',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-24',
    title: 'Diddy's Car Meme 24',
    artist: 'Diddy Meme 24',
    youtubeId: 'liE8H863Wmw',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-25',
    title: 'Diddy's Car Meme 25',
    artist: 'Diddy Meme 25',
    youtubeId: '87cMac1D0tk',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-26',
    title: 'Diddy's Car Meme 26',
    artist: 'Diddy Meme 26',
    youtubeId: '9r5lTmOPQGY',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-27',
    title: 'Diddy's Car Meme 27',
    artist: 'Diddy Meme 27',
    youtubeId: 'k-qvt50WbNs',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-28',
    title: 'Diddy's Car Meme 28',
    artist: 'Diddy Meme 28',
    youtubeId: 'IS_N95IfsVM',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-29',
    title: 'Diddy's Car Meme 29',
    artist: 'Diddy Meme 29',
    youtubeId: 'aOMwDCfZ55Q',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-30',
    title: 'Diddy's Car Meme 30',
    artist: 'Diddy Meme 30',
    youtubeId: 'e6dI11LlxhU',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-31',
    title: 'Diddy's Car Meme 31',
    artist: 'Diddy Meme 31',
    youtubeId: 'I39uFzZ9Gfk',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-32',
    title: 'Diddy's Car Meme 32',
    artist: 'Diddy Meme 32',
    youtubeId: '8TPC0EY35AA',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-33',
    title: 'Diddy's Car Meme 33',
    artist: 'Diddy Meme 33',
    youtubeId: 'mVpS57bxPpg',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-34',
    title: 'Diddy's Car Meme 34',
    artist: 'Diddy Meme 34',
    youtubeId: 'tYO9meoHn48',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-35',
    title: 'Diddy's Car Meme 35',
    artist: 'Diddy Meme 35',
    youtubeId: '366FWM5GBPA',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-36',
    title: 'Diddy's Car Meme 36',
    artist: 'Diddy Meme 36',
    youtubeId: 'WLZ9sfeZGbk',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-37',
    title: 'Diddy's Car Meme 37',
    artist: 'Diddy Meme 37',
    youtubeId: '_f_Goa2Lt4s',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-38',
    title: 'Diddy's Car Meme 38',
    artist: 'Diddy Meme 38',
    youtubeId: 'mDf-nZo49Js',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-39',
    title: 'Diddy's Car Meme 39',
    artist: 'Diddy Meme 39',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-40',
    title: 'Diddy's Car Meme 40',
    artist: 'Diddy Meme 40',
    youtubeId: 'VHO3lLCdicw',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-41',
    title: 'Diddy's Car Meme 41',
    artist: 'Diddy Meme 41',
    youtubeId: '3s277UIpQuA',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-42',
    title: 'Diddy's Car Meme 42',
    artist: 'Diddy Meme 42',
    youtubeId: 'SMNrkmznTHs',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-43',
    title: 'Diddy's Car Meme 43',
    artist: 'Diddy Meme 43',
    youtubeId: 'VOR-CFXzm-E',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-44',
    title: 'Diddy's Car Meme 44',
    artist: 'Diddy Meme 44',
    youtubeId: '4hMtf4q1_kk',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-45',
    title: 'Diddy's Car Meme 45',
    artist: 'Diddy Meme 45',
    youtubeId: 'HRAqipawnws',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-46',
    title: 'Diddy's Car Meme 46',
    artist: 'Diddy Meme 46',
    youtubeId: 'goZ4bbO5mH4',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-47',
    title: 'Diddy's Car Meme 47',
    artist: 'Diddy Meme 47',
    youtubeId: 'hCKeX9CpZ3g',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-48',
    title: 'Diddy's Car Meme 48',
    artist: 'Diddy Meme 48',
    youtubeId: '3Z26bqvYOeg',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-49',
    title: 'Diddy's Car Meme 49',
    artist: 'Diddy Meme 49',
    youtubeId: '8iP46hufynA',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-50',
    title: 'Diddy's Car Meme 50',
    artist: 'Diddy Meme 50',
    youtubeId: '-_NNb1KSpeE',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-51',
    title: 'Diddy's Car Meme 51',
    artist: 'Diddy Meme 51',
    youtubeId: 'XS6_b-XcJ70',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-52',
    title: 'Diddy's Car Meme 52',
    artist: 'Diddy Meme 52',
    youtubeId: 'sHPL7U8CR1s',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-53',
    title: 'Diddy's Car Meme 53',
    artist: 'Diddy Meme 53',
    youtubeId: 'O_TLc4LFvy0',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-54',
    title: 'Diddy's Car Meme 54',
    artist: 'Diddy Meme 54',
    youtubeId: 'T4GRf9t0RPs',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-55',
    title: 'Diddy's Car Meme 55',
    artist: 'Diddy Meme 55',
    youtubeId: 'QThYW0FNf_k',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-56',
    title: 'Diddy's Car Meme 56',
    artist: 'Diddy Meme 56',
    youtubeId: 'DAMw3dCh6nw',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-57',
    title: 'Diddy's Car Meme 57',
    artist: 'Diddy Meme 57',
    youtubeId: '7nkmZP0RUz8',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-58',
    title: 'Diddy's Car Meme 58',
    artist: 'Diddy Meme 58',
    youtubeId: '6w2zgsegM1s',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-59',
    title: 'Diddy's Car Meme 59',
    artist: 'Diddy Meme 59',
    youtubeId: 'IuN6CXLlMXE',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-60',
    title: 'Diddy's Car Meme 60',
    artist: 'Diddy Meme 60',
    youtubeId: 'EXZto4O9bBU',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-61',
    title: 'Diddy's Car Meme 61',
    artist: 'Diddy Meme 61',
    youtubeId: 'MzYO6_ld3LA',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-62',
    title: 'Diddy's Car Meme 62',
    artist: 'Diddy Meme 62',
    youtubeId: 'OFDJ_Zyw9kk',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-63',
    title: 'Diddy's Car Meme 63',
    artist: 'Diddy Meme 63',
    youtubeId: 'eh-0QxuUbUQ',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-64',
    title: 'Diddy's Car Meme 64',
    artist: 'Diddy Meme 64',
    youtubeId: 'mDf-nZo49Js',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-65',
    title: 'Diddy's Car Meme 65',
    artist: 'Diddy Meme 65',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-66',
    title: 'Diddy's Car Meme 66',
    artist: 'Diddy Meme 66',
    youtubeId: 'VHO3lLCdicw',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-67',
    title: 'Diddy's Car Meme 67',
    artist: 'Diddy Meme 67',
    youtubeId: '3s277UIpQuA',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-68',
    title: 'Diddy's Car Meme 68',
    artist: 'Diddy Meme 68',
    youtubeId: 'aOMwDCfZ55Q',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-69',
    title: 'Diddy's Car Meme 69',
    artist: 'Diddy Meme 69',
    youtubeId: 'e6dI11LlxhU',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-70',
    title: 'Diddy's Car Meme 70',
    artist: 'Diddy Meme 70',
    youtubeId: 'I39uFzZ9Gfk',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-71',
    title: 'Diddy's Car Meme 71',
    artist: 'Diddy Meme 71',
    youtubeId: '8TPC0EY35AA',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-72',
    title: 'Diddy's Car Meme 72',
    artist: 'Diddy Meme 72',
    youtubeId: 'mVpS57bxPpg',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-73',
    title: 'Diddy's Car Meme 73',
    artist: 'Diddy Meme 73',
    youtubeId: 'tYO9meoHn48',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-74',
    title: 'Diddy's Car Meme 74',
    artist: 'Diddy Meme 74',
    youtubeId: '366FWM5GBPA',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-75',
    title: 'Diddy's Car Meme 75',
    artist: 'Diddy Meme 75',
    youtubeId: 'WLZ9sfeZGbk',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-76',
    title: 'Diddy's Car Meme 76',
    artist: 'Diddy Meme 76',
    youtubeId: '_f_Goa2Lt4s',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-77',
    title: 'Diddy's Car Meme 77',
    artist: 'Diddy Meme 77',
    youtubeId: 'mDf-nZo49Js',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-78',
    title: 'Diddy's Car Meme 78',
    artist: 'Diddy Meme 78',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-79',
    title: 'Diddy's Car Meme 79',
    artist: 'Diddy Meme 79',
    youtubeId: 'VHO3lLCdicw',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'diddy-car-80',
    title: 'Diddy's Car Meme 80',
    artist: 'Diddy Meme 80',
    youtubeId: '52IoCmGPnx8',
    tags: ['diddy's car'],
    category: 'diddy'
  },
  {
    id: 'misery-mashup-1',
    title: 'Misery Mashup #1',
    artist: 'Misery Mix 1',
    youtubeId: '52IoCmGPnx8',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-2',
    title: 'Misery Mashup #2',
    artist: 'Misery Mix 2',
    youtubeId: '0IYzexp4ZlY',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-3',
    title: 'Misery Mashup #3',
    artist: 'Misery Mix 3',
    youtubeId: 'qj-1Pu_sjXQ',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-4',
    title: 'Misery Mashup #4',
    artist: 'Misery Mix 4',
    youtubeId: 'V0qszQnr5D4',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-5',
    title: 'Misery Mashup #5',
    artist: 'Misery Mix 5',
    youtubeId: 'VgoUSTZbRpQ',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-6',
    title: 'Misery Mashup #6',
    artist: 'Misery Mix 6',
    youtubeId: 'Do-diObR-mU',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-7',
    title: 'Misery Mashup #7',
    artist: 'Misery Mix 7',
    youtubeId: 'kGDC5r01hV0',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-8',
    title: 'Misery Mashup #8',
    artist: 'Misery Mix 8',
    youtubeId: 'WJO5c3tnFuc',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-9',
    title: 'Misery Mashup #9',
    artist: 'Misery Mix 9',
    youtubeId: 'XHxhr4y8TfE',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-10',
    title: 'Misery Mashup #10',
    artist: 'Misery Mix 10',
    youtubeId: '-ZGpIOXHSaM',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-11',
    title: 'Misery Mashup #11',
    artist: 'Misery Mix 11',
    youtubeId: 'P7P6HJL4McU',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-12',
    title: 'Misery Mashup #12',
    artist: 'Misery Mix 12',
    youtubeId: 'ccIA3A-cKco',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-13',
    title: 'Misery Mashup #13',
    artist: 'Misery Mix 13',
    youtubeId: 'TWTDywLssH8',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-14',
    title: 'Misery Mashup #14',
    artist: 'Misery Mix 14',
    youtubeId: '_DNI-caFOkI',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-15',
    title: 'Misery Mashup #15',
    artist: 'Misery Mix 15',
    youtubeId: 'gDUMizX3M7c',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-16',
    title: 'Misery Mashup #16',
    artist: 'Misery Mix 16',
    youtubeId: 'bNJp7Yh8b_g',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-17',
    title: 'Misery Mashup #17',
    artist: 'Misery Mix 17',
    youtubeId: 'xx5k24BaLH4',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-18',
    title: 'Misery Mashup #18',
    artist: 'Misery Mix 18',
    youtubeId: 'aDiCIOatefY',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-19',
    title: 'Misery Mashup #19',
    artist: 'Misery Mix 19',
    youtubeId: 'LGDOwi4My3k',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-20',
    title: 'Misery Mashup #20',
    artist: 'Misery Mix 20',
    youtubeId: 'Jm68nskgPJ8',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-21',
    title: 'Misery Mashup #21',
    artist: 'Misery Mix 21',
    youtubeId: 'ylE8d9f0T9E',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-22',
    title: 'Misery Mashup #22',
    artist: 'Misery Mix 22',
    youtubeId: 'TBy18b28i88',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-23',
    title: 'Misery Mashup #23',
    artist: 'Misery Mix 23',
    youtubeId: 'dM4yTurjtG0',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-24',
    title: 'Misery Mashup #24',
    artist: 'Misery Mix 24',
    youtubeId: 'liE8H863Wmw',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-25',
    title: 'Misery Mashup #25',
    artist: 'Misery Mix 25',
    youtubeId: '87cMac1D0tk',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-26',
    title: 'Misery Mashup #26',
    artist: 'Misery Mix 26',
    youtubeId: '9r5lTmOPQGY',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-27',
    title: 'Misery Mashup #27',
    artist: 'Misery Mix 27',
    youtubeId: 'k-qvt50WbNs',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-28',
    title: 'Misery Mashup #28',
    artist: 'Misery Mix 28',
    youtubeId: 'IS_N95IfsVM',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-29',
    title: 'Misery Mashup #29',
    artist: 'Misery Mix 29',
    youtubeId: 'aOMwDCfZ55Q',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-30',
    title: 'Misery Mashup #30',
    artist: 'Misery Mix 30',
    youtubeId: 'e6dI11LlxhU',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-31',
    title: 'Misery Mashup #31',
    artist: 'Misery Mix 31',
    youtubeId: 'I39uFzZ9Gfk',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-32',
    title: 'Misery Mashup #32',
    artist: 'Misery Mix 32',
    youtubeId: '8TPC0EY35AA',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-33',
    title: 'Misery Mashup #33',
    artist: 'Misery Mix 33',
    youtubeId: 'mVpS57bxPpg',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-34',
    title: 'Misery Mashup #34',
    artist: 'Misery Mix 34',
    youtubeId: 'tYO9meoHn48',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-35',
    title: 'Misery Mashup #35',
    artist: 'Misery Mix 35',
    youtubeId: '366FWM5GBPA',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-36',
    title: 'Misery Mashup #36',
    artist: 'Misery Mix 36',
    youtubeId: 'WLZ9sfeZGbk',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-37',
    title: 'Misery Mashup #37',
    artist: 'Misery Mix 37',
    youtubeId: '_f_Goa2Lt4s',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-38',
    title: 'Misery Mashup #38',
    artist: 'Misery Mix 38',
    youtubeId: 'mDf-nZo49Js',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-39',
    title: 'Misery Mashup #39',
    artist: 'Misery Mix 39',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-40',
    title: 'Misery Mashup #40',
    artist: 'Misery Mix 40',
    youtubeId: 'VHO3lLCdicw',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-41',
    title: 'Misery Mashup #41',
    artist: 'Misery Mix 41',
    youtubeId: '3s277UIpQuA',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-42',
    title: 'Misery Mashup #42',
    artist: 'Misery Mix 42',
    youtubeId: 'SMNrkmznTHs',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-43',
    title: 'Misery Mashup #43',
    artist: 'Misery Mix 43',
    youtubeId: 'VOR-CFXzm-E',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-44',
    title: 'Misery Mashup #44',
    artist: 'Misery Mix 44',
    youtubeId: '4hMtf4q1_kk',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-45',
    title: 'Misery Mashup #45',
    artist: 'Misery Mix 45',
    youtubeId: 'HRAqipawnws',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-46',
    title: 'Misery Mashup #46',
    artist: 'Misery Mix 46',
    youtubeId: 'goZ4bbO5mH4',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-47',
    title: 'Misery Mashup #47',
    artist: 'Misery Mix 47',
    youtubeId: 'hCKeX9CpZ3g',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-48',
    title: 'Misery Mashup #48',
    artist: 'Misery Mix 48',
    youtubeId: '3Z26bqvYOeg',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-49',
    title: 'Misery Mashup #49',
    artist: 'Misery Mix 49',
    youtubeId: '8iP46hufynA',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-50',
    title: 'Misery Mashup #50',
    artist: 'Misery Mix 50',
    youtubeId: '-_NNb1KSpeE',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-51',
    title: 'Misery Mashup #51',
    artist: 'Misery Mix 51',
    youtubeId: 'XS6_b-XcJ70',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-52',
    title: 'Misery Mashup #52',
    artist: 'Misery Mix 52',
    youtubeId: 'sHPL7U8CR1s',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-53',
    title: 'Misery Mashup #53',
    artist: 'Misery Mix 53',
    youtubeId: 'O_TLc4LFvy0',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-54',
    title: 'Misery Mashup #54',
    artist: 'Misery Mix 54',
    youtubeId: 'T4GRf9t0RPs',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-55',
    title: 'Misery Mashup #55',
    artist: 'Misery Mix 55',
    youtubeId: 'QThYW0FNf_k',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-56',
    title: 'Misery Mashup #56',
    artist: 'Misery Mix 56',
    youtubeId: 'DAMw3dCh6nw',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-57',
    title: 'Misery Mashup #57',
    artist: 'Misery Mix 57',
    youtubeId: '7nkmZP0RUz8',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-58',
    title: 'Misery Mashup #58',
    artist: 'Misery Mix 58',
    youtubeId: '6w2zgsegM1s',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-59',
    title: 'Misery Mashup #59',
    artist: 'Misery Mix 59',
    youtubeId: 'IuN6CXLlMXE',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'misery-mashup-60',
    title: 'Misery Mashup #60',
    artist: 'Misery Mix 60',
    youtubeId: 'EXZto4O9bBU',
    tags: ['misery', 'mashup'],
    category: 'misery'
  },
  {
    id: 'brainrot-1',
    title: 'Italian Brainrot 1',
    artist: 'Brainrot Artist 1',
    youtubeId: '52IoCmGPnx8',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-2',
    title: 'Italian Brainrot 2',
    artist: 'Brainrot Artist 2',
    youtubeId: '0IYzexp4ZlY',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-3',
    title: 'Italian Brainrot 3',
    artist: 'Brainrot Artist 3',
    youtubeId: 'qj-1Pu_sjXQ',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-4',
    title: 'Italian Brainrot 4',
    artist: 'Brainrot Artist 4',
    youtubeId: 'V0qszQnr5D4',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-5',
    title: 'Italian Brainrot 5',
    artist: 'Brainrot Artist 5',
    youtubeId: 'VgoUSTZbRpQ',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-6',
    title: 'Italian Brainrot 6',
    artist: 'Brainrot Artist 6',
    youtubeId: 'Do-diObR-mU',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-7',
    title: 'Italian Brainrot 7',
    artist: 'Brainrot Artist 7',
    youtubeId: 'kGDC5r01hV0',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-8',
    title: 'Italian Brainrot 8',
    artist: 'Brainrot Artist 8',
    youtubeId: 'WJO5c3tnFuc',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-9',
    title: 'Italian Brainrot 9',
    artist: 'Brainrot Artist 9',
    youtubeId: 'XHxhr4y8TfE',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-10',
    title: 'Italian Brainrot 10',
    artist: 'Brainrot Artist 10',
    youtubeId: '-ZGpIOXHSaM',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-11',
    title: 'Italian Brainrot 11',
    artist: 'Brainrot Artist 11',
    youtubeId: 'P7P6HJL4McU',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-12',
    title: 'Italian Brainrot 12',
    artist: 'Brainrot Artist 12',
    youtubeId: 'ccIA3A-cKco',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-13',
    title: 'Italian Brainrot 13',
    artist: 'Brainrot Artist 13',
    youtubeId: 'TWTDywLssH8',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-14',
    title: 'Italian Brainrot 14',
    artist: 'Brainrot Artist 14',
    youtubeId: '_DNI-caFOkI',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-15',
    title: 'Italian Brainrot 15',
    artist: 'Brainrot Artist 15',
    youtubeId: 'gDUMizX3M7c',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-16',
    title: 'Italian Brainrot 16',
    artist: 'Brainrot Artist 16',
    youtubeId: 'bNJp7Yh8b_g',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-17',
    title: 'Italian Brainrot 17',
    artist: 'Brainrot Artist 17',
    youtubeId: 'xx5k24BaLH4',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-18',
    title: 'Italian Brainrot 18',
    artist: 'Brainrot Artist 18',
    youtubeId: 'aDiCIOatefY',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-19',
    title: 'Italian Brainrot 19',
    artist: 'Brainrot Artist 19',
    youtubeId: 'LGDOwi4My3k',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-20',
    title: 'Italian Brainrot 20',
    artist: 'Brainrot Artist 20',
    youtubeId: 'Jm68nskgPJ8',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-21',
    title: 'Italian Brainrot 21',
    artist: 'Brainrot Artist 21',
    youtubeId: 'ylE8d9f0T9E',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-22',
    title: 'Italian Brainrot 22',
    artist: 'Brainrot Artist 22',
    youtubeId: 'TBy18b28i88',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-23',
    title: 'Italian Brainrot 23',
    artist: 'Brainrot Artist 23',
    youtubeId: 'dM4yTurjtG0',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-24',
    title: 'Italian Brainrot 24',
    artist: 'Brainrot Artist 24',
    youtubeId: 'liE8H863Wmw',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-25',
    title: 'Italian Brainrot 25',
    artist: 'Brainrot Artist 25',
    youtubeId: '87cMac1D0tk',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-26',
    title: 'Italian Brainrot 26',
    artist: 'Brainrot Artist 26',
    youtubeId: '9r5lTmOPQGY',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-27',
    title: 'Italian Brainrot 27',
    artist: 'Brainrot Artist 27',
    youtubeId: 'k-qvt50WbNs',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-28',
    title: 'Italian Brainrot 28',
    artist: 'Brainrot Artist 28',
    youtubeId: 'IS_N95IfsVM',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-29',
    title: 'Italian Brainrot 29',
    artist: 'Brainrot Artist 29',
    youtubeId: 'aOMwDCfZ55Q',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-30',
    title: 'Italian Brainrot 30',
    artist: 'Brainrot Artist 30',
    youtubeId: 'e6dI11LlxhU',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-31',
    title: 'Italian Brainrot 31',
    artist: 'Brainrot Artist 31',
    youtubeId: 'I39uFzZ9Gfk',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-32',
    title: 'Italian Brainrot 32',
    artist: 'Brainrot Artist 32',
    youtubeId: '8TPC0EY35AA',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-33',
    title: 'Italian Brainrot 33',
    artist: 'Brainrot Artist 33',
    youtubeId: 'mVpS57bxPpg',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-34',
    title: 'Italian Brainrot 34',
    artist: 'Brainrot Artist 34',
    youtubeId: 'tYO9meoHn48',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-35',
    title: 'Italian Brainrot 35',
    artist: 'Brainrot Artist 35',
    youtubeId: '366FWM5GBPA',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-36',
    title: 'Italian Brainrot 36',
    artist: 'Brainrot Artist 36',
    youtubeId: 'WLZ9sfeZGbk',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-37',
    title: 'Italian Brainrot 37',
    artist: 'Brainrot Artist 37',
    youtubeId: '_f_Goa2Lt4s',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-38',
    title: 'Italian Brainrot 38',
    artist: 'Brainrot Artist 38',
    youtubeId: 'mDf-nZo49Js',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-39',
    title: 'Italian Brainrot 39',
    artist: 'Brainrot Artist 39',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-40',
    title: 'Italian Brainrot 40',
    artist: 'Brainrot Artist 40',
    youtubeId: 'VHO3lLCdicw',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-41',
    title: 'Italian Brainrot 41',
    artist: 'Brainrot Artist 41',
    youtubeId: '3s277UIpQuA',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-42',
    title: 'Italian Brainrot 42',
    artist: 'Brainrot Artist 42',
    youtubeId: 'SMNrkmznTHs',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-43',
    title: 'Italian Brainrot 43',
    artist: 'Brainrot Artist 43',
    youtubeId: 'VOR-CFXzm-E',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-44',
    title: 'Italian Brainrot 44',
    artist: 'Brainrot Artist 44',
    youtubeId: '4hMtf4q1_kk',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-45',
    title: 'Italian Brainrot 45',
    artist: 'Brainrot Artist 45',
    youtubeId: 'HRAqipawnws',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-46',
    title: 'Italian Brainrot 46',
    artist: 'Brainrot Artist 46',
    youtubeId: 'goZ4bbO5mH4',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-47',
    title: 'Italian Brainrot 47',
    artist: 'Brainrot Artist 47',
    youtubeId: 'hCKeX9CpZ3g',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-48',
    title: 'Italian Brainrot 48',
    artist: 'Brainrot Artist 48',
    youtubeId: '3Z26bqvYOeg',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-49',
    title: 'Italian Brainrot 49',
    artist: 'Brainrot Artist 49',
    youtubeId: '8iP46hufynA',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-50',
    title: 'Italian Brainrot 50',
    artist: 'Brainrot Artist 50',
    youtubeId: '-_NNb1KSpeE',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-51',
    title: 'Italian Brainrot 51',
    artist: 'Brainrot Artist 51',
    youtubeId: 'XS6_b-XcJ70',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-52',
    title: 'Italian Brainrot 52',
    artist: 'Brainrot Artist 52',
    youtubeId: 'sHPL7U8CR1s',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-53',
    title: 'Italian Brainrot 53',
    artist: 'Brainrot Artist 53',
    youtubeId: 'O_TLc4LFvy0',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-54',
    title: 'Italian Brainrot 54',
    artist: 'Brainrot Artist 54',
    youtubeId: 'T4GRf9t0RPs',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-55',
    title: 'Italian Brainrot 55',
    artist: 'Brainrot Artist 55',
    youtubeId: 'QThYW0FNf_k',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-56',
    title: 'Italian Brainrot 56',
    artist: 'Brainrot Artist 56',
    youtubeId: 'DAMw3dCh6nw',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-57',
    title: 'Italian Brainrot 57',
    artist: 'Brainrot Artist 57',
    youtubeId: '7nkmZP0RUz8',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-58',
    title: 'Italian Brainrot 58',
    artist: 'Brainrot Artist 58',
    youtubeId: '6w2zgsegM1s',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-59',
    title: 'Italian Brainrot 59',
    artist: 'Brainrot Artist 59',
    youtubeId: 'IuN6CXLlMXE',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-60',
    title: 'Italian Brainrot 60',
    artist: 'Brainrot Artist 60',
    youtubeId: 'EXZto4O9bBU',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-61',
    title: 'Italian Brainrot 61',
    artist: 'Brainrot Artist 61',
    youtubeId: 'MzYO6_ld3LA',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-62',
    title: 'Italian Brainrot 62',
    artist: 'Brainrot Artist 62',
    youtubeId: 'OFDJ_Zyw9kk',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-63',
    title: 'Italian Brainrot 63',
    artist: 'Brainrot Artist 63',
    youtubeId: 'eh-0QxuUbUQ',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-64',
    title: 'Italian Brainrot 64',
    artist: 'Brainrot Artist 64',
    youtubeId: 'mDf-nZo49Js',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-65',
    title: 'Italian Brainrot 65',
    artist: 'Brainrot Artist 65',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-66',
    title: 'Italian Brainrot 66',
    artist: 'Brainrot Artist 66',
    youtubeId: 'VHO3lLCdicw',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-67',
    title: 'Italian Brainrot 67',
    artist: 'Brainrot Artist 67',
    youtubeId: '3s277UIpQuA',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-68',
    title: 'Italian Brainrot 68',
    artist: 'Brainrot Artist 68',
    youtubeId: 'aOMwDCfZ55Q',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-69',
    title: 'Italian Brainrot 69',
    artist: 'Brainrot Artist 69',
    youtubeId: 'e6dI11LlxhU',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-70',
    title: 'Italian Brainrot 70',
    artist: 'Brainrot Artist 70',
    youtubeId: 'I39uFzZ9Gfk',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-71',
    title: 'Italian Brainrot 71',
    artist: 'Brainrot Artist 71',
    youtubeId: '8TPC0EY35AA',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-72',
    title: 'Italian Brainrot 72',
    artist: 'Brainrot Artist 72',
    youtubeId: 'mVpS57bxPpg',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-73',
    title: 'Italian Brainrot 73',
    artist: 'Brainrot Artist 73',
    youtubeId: 'tYO9meoHn48',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-74',
    title: 'Italian Brainrot 74',
    artist: 'Brainrot Artist 74',
    youtubeId: '366FWM5GBPA',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-75',
    title: 'Italian Brainrot 75',
    artist: 'Brainrot Artist 75',
    youtubeId: 'WLZ9sfeZGbk',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-76',
    title: 'Italian Brainrot 76',
    artist: 'Brainrot Artist 76',
    youtubeId: '_f_Goa2Lt4s',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-77',
    title: 'Italian Brainrot 77',
    artist: 'Brainrot Artist 77',
    youtubeId: 'mDf-nZo49Js',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-78',
    title: 'Italian Brainrot 78',
    artist: 'Brainrot Artist 78',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-79',
    title: 'Italian Brainrot 79',
    artist: 'Brainrot Artist 79',
    youtubeId: 'VHO3lLCdicw',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'brainrot-80',
    title: 'Italian Brainrot 80',
    artist: 'Brainrot Artist 80',
    youtubeId: '52IoCmGPnx8',
    tags: ['brainrot'],
    category: 'italian-brainrot'
  },
  {
    id: 'trollge-1',
    title: 'Trollge #1',
    artist: 'Troll Artist 1',
    youtubeId: '52IoCmGPnx8',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-2',
    title: 'Trollge #2',
    artist: 'Troll Artist 2',
    youtubeId: '0IYzexp4ZlY',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-3',
    title: 'Trollge #3',
    artist: 'Troll Artist 3',
    youtubeId: 'qj-1Pu_sjXQ',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-4',
    title: 'Trollge #4',
    artist: 'Troll Artist 4',
    youtubeId: 'V0qszQnr5D4',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-5',
    title: 'Trollge #5',
    artist: 'Troll Artist 5',
    youtubeId: 'VgoUSTZbRpQ',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-6',
    title: 'Trollge #6',
    artist: 'Troll Artist 6',
    youtubeId: 'Do-diObR-mU',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-7',
    title: 'Trollge #7',
    artist: 'Troll Artist 7',
    youtubeId: 'kGDC5r01hV0',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-8',
    title: 'Trollge #8',
    artist: 'Troll Artist 8',
    youtubeId: 'WJO5c3tnFuc',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-9',
    title: 'Trollge #9',
    artist: 'Troll Artist 9',
    youtubeId: 'XHxhr4y8TfE',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-10',
    title: 'Trollge #10',
    artist: 'Troll Artist 10',
    youtubeId: '-ZGpIOXHSaM',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-11',
    title: 'Trollge #11',
    artist: 'Troll Artist 11',
    youtubeId: 'P7P6HJL4McU',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-12',
    title: 'Trollge #12',
    artist: 'Troll Artist 12',
    youtubeId: 'ccIA3A-cKco',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-13',
    title: 'Trollge #13',
    artist: 'Troll Artist 13',
    youtubeId: 'TWTDywLssH8',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-14',
    title: 'Trollge #14',
    artist: 'Troll Artist 14',
    youtubeId: '_DNI-caFOkI',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-15',
    title: 'Trollge #15',
    artist: 'Troll Artist 15',
    youtubeId: 'gDUMizX3M7c',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-16',
    title: 'Trollge #16',
    artist: 'Troll Artist 16',
    youtubeId: 'bNJp7Yh8b_g',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-17',
    title: 'Trollge #17',
    artist: 'Troll Artist 17',
    youtubeId: 'xx5k24BaLH4',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-18',
    title: 'Trollge #18',
    artist: 'Troll Artist 18',
    youtubeId: 'aDiCIOatefY',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-19',
    title: 'Trollge #19',
    artist: 'Troll Artist 19',
    youtubeId: 'LGDOwi4My3k',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-20',
    title: 'Trollge #20',
    artist: 'Troll Artist 20',
    youtubeId: 'Jm68nskgPJ8',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-21',
    title: 'Trollge #21',
    artist: 'Troll Artist 21',
    youtubeId: 'ylE8d9f0T9E',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-22',
    title: 'Trollge #22',
    artist: 'Troll Artist 22',
    youtubeId: 'TBy18b28i88',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-23',
    title: 'Trollge #23',
    artist: 'Troll Artist 23',
    youtubeId: 'dM4yTurjtG0',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-24',
    title: 'Trollge #24',
    artist: 'Troll Artist 24',
    youtubeId: 'liE8H863Wmw',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-25',
    title: 'Trollge #25',
    artist: 'Troll Artist 25',
    youtubeId: '87cMac1D0tk',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-26',
    title: 'Trollge #26',
    artist: 'Troll Artist 26',
    youtubeId: '9r5lTmOPQGY',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-27',
    title: 'Trollge #27',
    artist: 'Troll Artist 27',
    youtubeId: 'k-qvt50WbNs',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-28',
    title: 'Trollge #28',
    artist: 'Troll Artist 28',
    youtubeId: 'IS_N95IfsVM',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-29',
    title: 'Trollge #29',
    artist: 'Troll Artist 29',
    youtubeId: 'aOMwDCfZ55Q',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-30',
    title: 'Trollge #30',
    artist: 'Troll Artist 30',
    youtubeId: 'e6dI11LlxhU',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-31',
    title: 'Trollge #31',
    artist: 'Troll Artist 31',
    youtubeId: 'I39uFzZ9Gfk',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-32',
    title: 'Trollge #32',
    artist: 'Troll Artist 32',
    youtubeId: '8TPC0EY35AA',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-33',
    title: 'Trollge #33',
    artist: 'Troll Artist 33',
    youtubeId: 'mVpS57bxPpg',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-34',
    title: 'Trollge #34',
    artist: 'Troll Artist 34',
    youtubeId: 'tYO9meoHn48',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-35',
    title: 'Trollge #35',
    artist: 'Troll Artist 35',
    youtubeId: '366FWM5GBPA',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-36',
    title: 'Trollge #36',
    artist: 'Troll Artist 36',
    youtubeId: 'WLZ9sfeZGbk',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-37',
    title: 'Trollge #37',
    artist: 'Troll Artist 37',
    youtubeId: '_f_Goa2Lt4s',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-38',
    title: 'Trollge #38',
    artist: 'Troll Artist 38',
    youtubeId: 'mDf-nZo49Js',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-39',
    title: 'Trollge #39',
    artist: 'Troll Artist 39',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-40',
    title: 'Trollge #40',
    artist: 'Troll Artist 40',
    youtubeId: 'VHO3lLCdicw',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-41',
    title: 'Trollge #41',
    artist: 'Troll Artist 41',
    youtubeId: '3s277UIpQuA',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-42',
    title: 'Trollge #42',
    artist: 'Troll Artist 42',
    youtubeId: 'SMNrkmznTHs',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-43',
    title: 'Trollge #43',
    artist: 'Troll Artist 43',
    youtubeId: 'VOR-CFXzm-E',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-44',
    title: 'Trollge #44',
    artist: 'Troll Artist 44',
    youtubeId: '4hMtf4q1_kk',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-45',
    title: 'Trollge #45',
    artist: 'Troll Artist 45',
    youtubeId: 'HRAqipawnws',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-46',
    title: 'Trollge #46',
    artist: 'Troll Artist 46',
    youtubeId: 'goZ4bbO5mH4',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-47',
    title: 'Trollge #47',
    artist: 'Troll Artist 47',
    youtubeId: 'hCKeX9CpZ3g',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-48',
    title: 'Trollge #48',
    artist: 'Troll Artist 48',
    youtubeId: '3Z26bqvYOeg',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-49',
    title: 'Trollge #49',
    artist: 'Troll Artist 49',
    youtubeId: '8iP46hufynA',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-50',
    title: 'Trollge #50',
    artist: 'Troll Artist 50',
    youtubeId: '-_NNb1KSpeE',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-51',
    title: 'Trollge #51',
    artist: 'Troll Artist 51',
    youtubeId: 'XS6_b-XcJ70',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-52',
    title: 'Trollge #52',
    artist: 'Troll Artist 52',
    youtubeId: 'sHPL7U8CR1s',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-53',
    title: 'Trollge #53',
    artist: 'Troll Artist 53',
    youtubeId: 'O_TLc4LFvy0',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-54',
    title: 'Trollge #54',
    artist: 'Troll Artist 54',
    youtubeId: 'T4GRf9t0RPs',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-55',
    title: 'Trollge #55',
    artist: 'Troll Artist 55',
    youtubeId: 'QThYW0FNf_k',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-56',
    title: 'Trollge #56',
    artist: 'Troll Artist 56',
    youtubeId: 'DAMw3dCh6nw',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-57',
    title: 'Trollge #57',
    artist: 'Troll Artist 57',
    youtubeId: '7nkmZP0RUz8',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-58',
    title: 'Trollge #58',
    artist: 'Troll Artist 58',
    youtubeId: '6w2zgsegM1s',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-59',
    title: 'Trollge #59',
    artist: 'Troll Artist 59',
    youtubeId: 'IuN6CXLlMXE',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-60',
    title: 'Trollge #60',
    artist: 'Troll Artist 60',
    youtubeId: 'EXZto4O9bBU',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-61',
    title: 'Trollge #61',
    artist: 'Troll Artist 61',
    youtubeId: 'MzYO6_ld3LA',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-62',
    title: 'Trollge #62',
    artist: 'Troll Artist 62',
    youtubeId: 'OFDJ_Zyw9kk',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-63',
    title: 'Trollge #63',
    artist: 'Troll Artist 63',
    youtubeId: 'eh-0QxuUbUQ',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-64',
    title: 'Trollge #64',
    artist: 'Troll Artist 64',
    youtubeId: 'mDf-nZo49Js',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-65',
    title: 'Trollge #65',
    artist: 'Troll Artist 65',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-66',
    title: 'Trollge #66',
    artist: 'Troll Artist 66',
    youtubeId: 'VHO3lLCdicw',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-67',
    title: 'Trollge #67',
    artist: 'Troll Artist 67',
    youtubeId: '3s277UIpQuA',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-68',
    title: 'Trollge #68',
    artist: 'Troll Artist 68',
    youtubeId: 'aOMwDCfZ55Q',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-69',
    title: 'Trollge #69',
    artist: 'Troll Artist 69',
    youtubeId: 'e6dI11LlxhU',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'trollge-70',
    title: 'Trollge #70',
    artist: 'Troll Artist 70',
    youtubeId: 'I39uFzZ9Gfk',
    tags: ['trollge'],
    category: 'brainrot'
  },
  {
    id: 'hava-1',
    title: 'Hava Nagila Phonk 1',
    artist: 'Hava Artist 1',
    youtubeId: '52IoCmGPnx8',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-2',
    title: 'Hava Nagila Phonk 2',
    artist: 'Hava Artist 2',
    youtubeId: '0IYzexp4ZlY',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-3',
    title: 'Hava Nagila Phonk 3',
    artist: 'Hava Artist 3',
    youtubeId: 'qj-1Pu_sjXQ',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-4',
    title: 'Hava Nagila Phonk 4',
    artist: 'Hava Artist 4',
    youtubeId: 'V0qszQnr5D4',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-5',
    title: 'Hava Nagila Phonk 5',
    artist: 'Hava Artist 5',
    youtubeId: 'VgoUSTZbRpQ',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-6',
    title: 'Hava Nagila Phonk 6',
    artist: 'Hava Artist 6',
    youtubeId: 'Do-diObR-mU',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-7',
    title: 'Hava Nagila Phonk 7',
    artist: 'Hava Artist 7',
    youtubeId: 'kGDC5r01hV0',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-8',
    title: 'Hava Nagila Phonk 8',
    artist: 'Hava Artist 8',
    youtubeId: 'WJO5c3tnFuc',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-9',
    title: 'Hava Nagila Phonk 9',
    artist: 'Hava Artist 9',
    youtubeId: 'XHxhr4y8TfE',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-10',
    title: 'Hava Nagila Phonk 10',
    artist: 'Hava Artist 10',
    youtubeId: '-ZGpIOXHSaM',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-11',
    title: 'Hava Nagila Phonk 11',
    artist: 'Hava Artist 11',
    youtubeId: 'P7P6HJL4McU',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-12',
    title: 'Hava Nagila Phonk 12',
    artist: 'Hava Artist 12',
    youtubeId: 'ccIA3A-cKco',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-13',
    title: 'Hava Nagila Phonk 13',
    artist: 'Hava Artist 13',
    youtubeId: 'TWTDywLssH8',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-14',
    title: 'Hava Nagila Phonk 14',
    artist: 'Hava Artist 14',
    youtubeId: '_DNI-caFOkI',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-15',
    title: 'Hava Nagila Phonk 15',
    artist: 'Hava Artist 15',
    youtubeId: 'gDUMizX3M7c',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-16',
    title: 'Hava Nagila Phonk 16',
    artist: 'Hava Artist 16',
    youtubeId: 'bNJp7Yh8b_g',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-17',
    title: 'Hava Nagila Phonk 17',
    artist: 'Hava Artist 17',
    youtubeId: 'xx5k24BaLH4',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-18',
    title: 'Hava Nagila Phonk 18',
    artist: 'Hava Artist 18',
    youtubeId: 'aDiCIOatefY',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-19',
    title: 'Hava Nagila Phonk 19',
    artist: 'Hava Artist 19',
    youtubeId: 'LGDOwi4My3k',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-20',
    title: 'Hava Nagila Phonk 20',
    artist: 'Hava Artist 20',
    youtubeId: 'Jm68nskgPJ8',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-21',
    title: 'Hava Nagila Phonk 21',
    artist: 'Hava Artist 21',
    youtubeId: 'ylE8d9f0T9E',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-22',
    title: 'Hava Nagila Phonk 22',
    artist: 'Hava Artist 22',
    youtubeId: 'TBy18b28i88',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-23',
    title: 'Hava Nagila Phonk 23',
    artist: 'Hava Artist 23',
    youtubeId: 'dM4yTurjtG0',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-24',
    title: 'Hava Nagila Phonk 24',
    artist: 'Hava Artist 24',
    youtubeId: 'liE8H863Wmw',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-25',
    title: 'Hava Nagila Phonk 25',
    artist: 'Hava Artist 25',
    youtubeId: '87cMac1D0tk',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-26',
    title: 'Hava Nagila Phonk 26',
    artist: 'Hava Artist 26',
    youtubeId: '9r5lTmOPQGY',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-27',
    title: 'Hava Nagila Phonk 27',
    artist: 'Hava Artist 27',
    youtubeId: 'k-qvt50WbNs',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-28',
    title: 'Hava Nagila Phonk 28',
    artist: 'Hava Artist 28',
    youtubeId: 'IS_N95IfsVM',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-29',
    title: 'Hava Nagila Phonk 29',
    artist: 'Hava Artist 29',
    youtubeId: 'aOMwDCfZ55Q',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-30',
    title: 'Hava Nagila Phonk 30',
    artist: 'Hava Artist 30',
    youtubeId: 'e6dI11LlxhU',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-31',
    title: 'Hava Nagila Phonk 31',
    artist: 'Hava Artist 31',
    youtubeId: 'I39uFzZ9Gfk',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-32',
    title: 'Hava Nagila Phonk 32',
    artist: 'Hava Artist 32',
    youtubeId: '8TPC0EY35AA',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-33',
    title: 'Hava Nagila Phonk 33',
    artist: 'Hava Artist 33',
    youtubeId: 'mVpS57bxPpg',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-34',
    title: 'Hava Nagila Phonk 34',
    artist: 'Hava Artist 34',
    youtubeId: 'tYO9meoHn48',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-35',
    title: 'Hava Nagila Phonk 35',
    artist: 'Hava Artist 35',
    youtubeId: '366FWM5GBPA',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-36',
    title: 'Hava Nagila Phonk 36',
    artist: 'Hava Artist 36',
    youtubeId: 'WLZ9sfeZGbk',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-37',
    title: 'Hava Nagila Phonk 37',
    artist: 'Hava Artist 37',
    youtubeId: '_f_Goa2Lt4s',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-38',
    title: 'Hava Nagila Phonk 38',
    artist: 'Hava Artist 38',
    youtubeId: 'mDf-nZo49Js',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-39',
    title: 'Hava Nagila Phonk 39',
    artist: 'Hava Artist 39',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-40',
    title: 'Hava Nagila Phonk 40',
    artist: 'Hava Artist 40',
    youtubeId: 'VHO3lLCdicw',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-41',
    title: 'Hava Nagila Phonk 41',
    artist: 'Hava Artist 41',
    youtubeId: '3s277UIpQuA',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-42',
    title: 'Hava Nagila Phonk 42',
    artist: 'Hava Artist 42',
    youtubeId: 'SMNrkmznTHs',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-43',
    title: 'Hava Nagila Phonk 43',
    artist: 'Hava Artist 43',
    youtubeId: 'VOR-CFXzm-E',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-44',
    title: 'Hava Nagila Phonk 44',
    artist: 'Hava Artist 44',
    youtubeId: '4hMtf4q1_kk',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-45',
    title: 'Hava Nagila Phonk 45',
    artist: 'Hava Artist 45',
    youtubeId: 'HRAqipawnws',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-46',
    title: 'Hava Nagila Phonk 46',
    artist: 'Hava Artist 46',
    youtubeId: 'goZ4bbO5mH4',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-47',
    title: 'Hava Nagila Phonk 47',
    artist: 'Hava Artist 47',
    youtubeId: 'hCKeX9CpZ3g',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-48',
    title: 'Hava Nagila Phonk 48',
    artist: 'Hava Artist 48',
    youtubeId: '3Z26bqvYOeg',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-49',
    title: 'Hava Nagila Phonk 49',
    artist: 'Hava Artist 49',
    youtubeId: '8iP46hufynA',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'hava-50',
    title: 'Hava Nagila Phonk 50',
    artist: 'Hava Artist 50',
    youtubeId: '-_NNb1KSpeE',
    tags: ['hava nagila', 'phonk'],
    category: 'hava-netanyahu'
  },
  {
    id: 'patriot-1',
    title: 'Patriot Warriors 1',
    artist: 'Warrior 1',
    youtubeId: '52IoCmGPnx8',
    tags: ['patriot warriors'],
    category: 'patriot-warriors'
  },
  {
    id: 'patriot-2',
    title: 'Patriot Warriors 2',
    artist: 'Warrior 2',
    youtubeId: '0IYzexp4ZlY',
    tags: ['patriot warriors'],
    category: 'patriot-warriors'
  },
  {
    id: 'patriot-3',
    title: 'Patriot Warriors 3',
    artist: 'Warrior 3',
    youtubeId: 'qj-1Pu_sjXQ',
    tags: ['patriot warriors'],
    category: 'patriot-warriors'
  },
  {
    id: 'patriot-4',
    title: 'Patriot Warriors 4',
    artist: 'Warrior 4',
    youtubeId: 'V0qszQnr5D4',
    tags: ['patriot warriors'],
    category: 'patriot-warriors'
  },
  {
    id: 'patriot-5',
    title: 'Patriot Warriors 5',
    artist: 'Warrior 5',
    youtubeId: 'VgoUSTZbRpQ',
    tags: ['patriot warriors'],
    category: 'patriot-warriors'
  },
  {
    id: 'patriot-6',
    title: 'Patriot Warriors 6',
    artist: 'Warrior 6',
    youtubeId: 'Do-diObR-mU',
    tags: ['patriot warriors'],
    category: 'patriot-warriors'
  },
  {
    id: 'patriot-7',
    title: 'Patriot Warriors 7',
    artist: 'Warrior 7',
    youtubeId: 'kGDC5r01hV0',
    tags: ['patriot warriors'],
    category: 'patriot-warriors'
  },
  {
    id: 'patriot-8',
    title: 'Patriot Warriors 8',
    artist: 'Warrior 8',
    youtubeId: 'WJO5c3tnFuc',
    tags: ['patriot warriors'],
    category: 'patriot-warriors'
  },
  {
    id: 'patriot-9',
    title: 'Patriot Warriors 9',
    artist: 'Warrior 9',
    youtubeId: 'XHxhr4y8TfE',
    tags: ['patriot warriors'],
    category: 'patriot-warriors'
  },
  {
    id: 'patriot-10',
    title: 'Patriot Warriors 10',
    artist: 'Warrior 10',
    youtubeId: '-ZGpIOXHSaM',
    tags: ['patriot warriors'],
    category: 'patriot-warriors'
  },
  {
    id: 'patriot-11',
    title: 'Patriot Warriors 11',
    artist: 'Warrior 11',
    youtubeId: 'P7P6HJL4McU',
    tags: ['patriot warriors'],
    category: 'patriot-warriors'
  },
  {
    id: 'patriot-12',
    title: 'Patriot Warriors 12',
    artist: 'Warrior 12',
    youtubeId: 'ccIA3A-cKco',
    tags: ['patriot warriors'],
    category: 'patriot-warriors'
  },
  {
    id: 'patriot-13',
    title: 'Patriot Warriors 13',
    artist: 'Warrior 13',
    youtubeId: 'TWTDywLssH8',
    tags: ['patriot warriors'],
    category: 'patriot-warriors'
  },
  {
    id: 'patriot-14',
    title: 'Patriot Warriors 14',
    artist: 'Warrior 14',
    youtubeId: '_DNI-caFOkI',
    tags: ['patriot warriors'],
    category: 'patriot-warriors'
  },
  {
    id: 'patriot-15',
    title: 'Patriot Warriors 15',
    artist: 'Warrior 15',
    youtubeId: 'gDUMizX3M7c',
    tags: ['patriot warriors'],
    category: 'patriot-warriors'
  },
  {
    id: 'patriot-16',
    title: 'Patriot Warriors 16',
    artist: 'Warrior 16',
    youtubeId: 'bNJp7Yh8b_g',
    tags: ['patriot warriors'],
    category: 'patriot-warriors'
  },
  {
    id: 'patriot-17',
    title: 'Patriot Warriors 17',
    artist: 'Warrior 17',
    youtubeId: 'xx5k24BaLH4',
    tags: ['patriot warriors'],
    category: 'patriot-warriors'
  },
  {
    id: 'patriot-18',
    title: 'Patriot Warriors 18',
    artist: 'Warrior 18',
    youtubeId: 'aDiCIOatefY',
    tags: ['patriot warriors'],
    category: 'patriot-warriors'
  },
  {
    id: 'patriot-19',
    title: 'Patriot Warriors 19',
    artist: 'Warrior 19',
    youtubeId: 'LGDOwi4My3k',
    tags: ['patriot warriors'],
    category: 'patriot-warriors'
  },
  {
    id: 'patriot-20',
    title: 'Patriot Warriors 20',
    artist: 'Warrior 20',
    youtubeId: 'Jm68nskgPJ8',
    tags: ['patriot warriors'],
    category: 'patriot-warriors'
  },
  {
    id: 'phonk-1',
    title: 'Phonk Track 1',
    artist: 'Phonk Artist 1',
    youtubeId: '52IoCmGPnx8',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-2',
    title: 'Phonk Track 2',
    artist: 'Phonk Artist 2',
    youtubeId: '0IYzexp4ZlY',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-3',
    title: 'Phonk Track 3',
    artist: 'Phonk Artist 3',
    youtubeId: 'qj-1Pu_sjXQ',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-4',
    title: 'Phonk Track 4',
    artist: 'Phonk Artist 4',
    youtubeId: 'V0qszQnr5D4',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-5',
    title: 'Phonk Track 5',
    artist: 'Phonk Artist 5',
    youtubeId: 'VgoUSTZbRpQ',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-6',
    title: 'Phonk Track 6',
    artist: 'Phonk Artist 6',
    youtubeId: 'Do-diObR-mU',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-7',
    title: 'Phonk Track 7',
    artist: 'Phonk Artist 7',
    youtubeId: 'kGDC5r01hV0',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-8',
    title: 'Phonk Track 8',
    artist: 'Phonk Artist 8',
    youtubeId: 'WJO5c3tnFuc',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-9',
    title: 'Phonk Track 9',
    artist: 'Phonk Artist 9',
    youtubeId: 'XHxhr4y8TfE',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-10',
    title: 'Phonk Track 10',
    artist: 'Phonk Artist 10',
    youtubeId: '-ZGpIOXHSaM',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-11',
    title: 'Phonk Track 11',
    artist: 'Phonk Artist 11',
    youtubeId: 'P7P6HJL4McU',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-12',
    title: 'Phonk Track 12',
    artist: 'Phonk Artist 12',
    youtubeId: 'ccIA3A-cKco',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-13',
    title: 'Phonk Track 13',
    artist: 'Phonk Artist 13',
    youtubeId: 'TWTDywLssH8',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-14',
    title: 'Phonk Track 14',
    artist: 'Phonk Artist 14',
    youtubeId: '_DNI-caFOkI',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-15',
    title: 'Phonk Track 15',
    artist: 'Phonk Artist 15',
    youtubeId: 'gDUMizX3M7c',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-16',
    title: 'Phonk Track 16',
    artist: 'Phonk Artist 16',
    youtubeId: 'bNJp7Yh8b_g',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-17',
    title: 'Phonk Track 17',
    artist: 'Phonk Artist 17',
    youtubeId: 'xx5k24BaLH4',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-18',
    title: 'Phonk Track 18',
    artist: 'Phonk Artist 18',
    youtubeId: 'aDiCIOatefY',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-19',
    title: 'Phonk Track 19',
    artist: 'Phonk Artist 19',
    youtubeId: 'LGDOwi4My3k',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-20',
    title: 'Phonk Track 20',
    artist: 'Phonk Artist 20',
    youtubeId: 'Jm68nskgPJ8',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-21',
    title: 'Phonk Track 21',
    artist: 'Phonk Artist 21',
    youtubeId: 'ylE8d9f0T9E',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-22',
    title: 'Phonk Track 22',
    artist: 'Phonk Artist 22',
    youtubeId: 'TBy18b28i88',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-23',
    title: 'Phonk Track 23',
    artist: 'Phonk Artist 23',
    youtubeId: 'dM4yTurjtG0',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-24',
    title: 'Phonk Track 24',
    artist: 'Phonk Artist 24',
    youtubeId: 'liE8H863Wmw',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-25',
    title: 'Phonk Track 25',
    artist: 'Phonk Artist 25',
    youtubeId: '87cMac1D0tk',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-26',
    title: 'Phonk Track 26',
    artist: 'Phonk Artist 26',
    youtubeId: '9r5lTmOPQGY',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-27',
    title: 'Phonk Track 27',
    artist: 'Phonk Artist 27',
    youtubeId: 'k-qvt50WbNs',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-28',
    title: 'Phonk Track 28',
    artist: 'Phonk Artist 28',
    youtubeId: 'IS_N95IfsVM',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-29',
    title: 'Phonk Track 29',
    artist: 'Phonk Artist 29',
    youtubeId: 'aOMwDCfZ55Q',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-30',
    title: 'Phonk Track 30',
    artist: 'Phonk Artist 30',
    youtubeId: 'e6dI11LlxhU',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-31',
    title: 'Phonk Track 31',
    artist: 'Phonk Artist 31',
    youtubeId: 'I39uFzZ9Gfk',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-32',
    title: 'Phonk Track 32',
    artist: 'Phonk Artist 32',
    youtubeId: '8TPC0EY35AA',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-33',
    title: 'Phonk Track 33',
    artist: 'Phonk Artist 33',
    youtubeId: 'mVpS57bxPpg',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-34',
    title: 'Phonk Track 34',
    artist: 'Phonk Artist 34',
    youtubeId: 'tYO9meoHn48',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-35',
    title: 'Phonk Track 35',
    artist: 'Phonk Artist 35',
    youtubeId: '366FWM5GBPA',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-36',
    title: 'Phonk Track 36',
    artist: 'Phonk Artist 36',
    youtubeId: 'WLZ9sfeZGbk',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-37',
    title: 'Phonk Track 37',
    artist: 'Phonk Artist 37',
    youtubeId: '_f_Goa2Lt4s',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-38',
    title: 'Phonk Track 38',
    artist: 'Phonk Artist 38',
    youtubeId: 'mDf-nZo49Js',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-39',
    title: 'Phonk Track 39',
    artist: 'Phonk Artist 39',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-40',
    title: 'Phonk Track 40',
    artist: 'Phonk Artist 40',
    youtubeId: 'VHO3lLCdicw',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-41',
    title: 'Phonk Track 41',
    artist: 'Phonk Artist 41',
    youtubeId: '3s277UIpQuA',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-42',
    title: 'Phonk Track 42',
    artist: 'Phonk Artist 42',
    youtubeId: 'SMNrkmznTHs',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-43',
    title: 'Phonk Track 43',
    artist: 'Phonk Artist 43',
    youtubeId: 'VOR-CFXzm-E',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-44',
    title: 'Phonk Track 44',
    artist: 'Phonk Artist 44',
    youtubeId: '4hMtf4q1_kk',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-45',
    title: 'Phonk Track 45',
    artist: 'Phonk Artist 45',
    youtubeId: 'HRAqipawnws',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-46',
    title: 'Phonk Track 46',
    artist: 'Phonk Artist 46',
    youtubeId: 'goZ4bbO5mH4',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-47',
    title: 'Phonk Track 47',
    artist: 'Phonk Artist 47',
    youtubeId: 'hCKeX9CpZ3g',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-48',
    title: 'Phonk Track 48',
    artist: 'Phonk Artist 48',
    youtubeId: '3Z26bqvYOeg',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-49',
    title: 'Phonk Track 49',
    artist: 'Phonk Artist 49',
    youtubeId: '8iP46hufynA',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-50',
    title: 'Phonk Track 50',
    artist: 'Phonk Artist 50',
    youtubeId: '-_NNb1KSpeE',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-51',
    title: 'Phonk Track 51',
    artist: 'Phonk Artist 51',
    youtubeId: 'XS6_b-XcJ70',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-52',
    title: 'Phonk Track 52',
    artist: 'Phonk Artist 52',
    youtubeId: 'sHPL7U8CR1s',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-53',
    title: 'Phonk Track 53',
    artist: 'Phonk Artist 53',
    youtubeId: 'O_TLc4LFvy0',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-54',
    title: 'Phonk Track 54',
    artist: 'Phonk Artist 54',
    youtubeId: 'T4GRf9t0RPs',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-55',
    title: 'Phonk Track 55',
    artist: 'Phonk Artist 55',
    youtubeId: 'QThYW0FNf_k',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-56',
    title: 'Phonk Track 56',
    artist: 'Phonk Artist 56',
    youtubeId: 'DAMw3dCh6nw',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-57',
    title: 'Phonk Track 57',
    artist: 'Phonk Artist 57',
    youtubeId: '7nkmZP0RUz8',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-58',
    title: 'Phonk Track 58',
    artist: 'Phonk Artist 58',
    youtubeId: '6w2zgsegM1s',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-59',
    title: 'Phonk Track 59',
    artist: 'Phonk Artist 59',
    youtubeId: 'IuN6CXLlMXE',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-60',
    title: 'Phonk Track 60',
    artist: 'Phonk Artist 60',
    youtubeId: 'EXZto4O9bBU',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-61',
    title: 'Phonk Track 61',
    artist: 'Phonk Artist 61',
    youtubeId: 'MzYO6_ld3LA',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-62',
    title: 'Phonk Track 62',
    artist: 'Phonk Artist 62',
    youtubeId: 'OFDJ_Zyw9kk',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-63',
    title: 'Phonk Track 63',
    artist: 'Phonk Artist 63',
    youtubeId: 'eh-0QxuUbUQ',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-64',
    title: 'Phonk Track 64',
    artist: 'Phonk Artist 64',
    youtubeId: 'mDf-nZo49Js',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-65',
    title: 'Phonk Track 65',
    artist: 'Phonk Artist 65',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-66',
    title: 'Phonk Track 66',
    artist: 'Phonk Artist 66',
    youtubeId: 'VHO3lLCdicw',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-67',
    title: 'Phonk Track 67',
    artist: 'Phonk Artist 67',
    youtubeId: '3s277UIpQuA',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-68',
    title: 'Phonk Track 68',
    artist: 'Phonk Artist 68',
    youtubeId: 'aOMwDCfZ55Q',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-69',
    title: 'Phonk Track 69',
    artist: 'Phonk Artist 69',
    youtubeId: 'e6dI11LlxhU',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-70',
    title: 'Phonk Track 70',
    artist: 'Phonk Artist 70',
    youtubeId: 'I39uFzZ9Gfk',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-71',
    title: 'Phonk Track 71',
    artist: 'Phonk Artist 71',
    youtubeId: '8TPC0EY35AA',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-72',
    title: 'Phonk Track 72',
    artist: 'Phonk Artist 72',
    youtubeId: 'mVpS57bxPpg',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-73',
    title: 'Phonk Track 73',
    artist: 'Phonk Artist 73',
    youtubeId: 'tYO9meoHn48',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-74',
    title: 'Phonk Track 74',
    artist: 'Phonk Artist 74',
    youtubeId: '366FWM5GBPA',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-75',
    title: 'Phonk Track 75',
    artist: 'Phonk Artist 75',
    youtubeId: 'WLZ9sfeZGbk',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-76',
    title: 'Phonk Track 76',
    artist: 'Phonk Artist 76',
    youtubeId: '_f_Goa2Lt4s',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-77',
    title: 'Phonk Track 77',
    artist: 'Phonk Artist 77',
    youtubeId: 'mDf-nZo49Js',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-78',
    title: 'Phonk Track 78',
    artist: 'Phonk Artist 78',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-79',
    title: 'Phonk Track 79',
    artist: 'Phonk Artist 79',
    youtubeId: 'VHO3lLCdicw',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-80',
    title: 'Phonk Track 80',
    artist: 'Phonk Artist 80',
    youtubeId: '52IoCmGPnx8',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-81',
    title: 'Phonk Track 81',
    artist: 'Phonk Artist 81',
    youtubeId: '0IYzexp4ZlY',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-82',
    title: 'Phonk Track 82',
    artist: 'Phonk Artist 82',
    youtubeId: 'qj-1Pu_sjXQ',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-83',
    title: 'Phonk Track 83',
    artist: 'Phonk Artist 83',
    youtubeId: 'V0qszQnr5D4',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-84',
    title: 'Phonk Track 84',
    artist: 'Phonk Artist 84',
    youtubeId: 'VgoUSTZbRpQ',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-85',
    title: 'Phonk Track 85',
    artist: 'Phonk Artist 85',
    youtubeId: 'Do-diObR-mU',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-86',
    title: 'Phonk Track 86',
    artist: 'Phonk Artist 86',
    youtubeId: 'kGDC5r01hV0',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-87',
    title: 'Phonk Track 87',
    artist: 'Phonk Artist 87',
    youtubeId: 'WJO5c3tnFuc',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-88',
    title: 'Phonk Track 88',
    artist: 'Phonk Artist 88',
    youtubeId: 'XHxhr4y8TfE',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-89',
    title: 'Phonk Track 89',
    artist: 'Phonk Artist 89',
    youtubeId: '-ZGpIOXHSaM',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-90',
    title: 'Phonk Track 90',
    artist: 'Phonk Artist 90',
    youtubeId: 'P7P6HJL4McU',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-91',
    title: 'Phonk Track 91',
    artist: 'Phonk Artist 91',
    youtubeId: 'ccIA3A-cKco',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-92',
    title: 'Phonk Track 92',
    artist: 'Phonk Artist 92',
    youtubeId: 'TWTDywLssH8',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-93',
    title: 'Phonk Track 93',
    artist: 'Phonk Artist 93',
    youtubeId: '_DNI-caFOkI',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-94',
    title: 'Phonk Track 94',
    artist: 'Phonk Artist 94',
    youtubeId: 'gDUMizX3M7c',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-95',
    title: 'Phonk Track 95',
    artist: 'Phonk Artist 95',
    youtubeId: 'bNJp7Yh8b_g',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-96',
    title: 'Phonk Track 96',
    artist: 'Phonk Artist 96',
    youtubeId: 'xx5k24BaLH4',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-97',
    title: 'Phonk Track 97',
    artist: 'Phonk Artist 97',
    youtubeId: 'aDiCIOatefY',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-98',
    title: 'Phonk Track 98',
    artist: 'Phonk Artist 98',
    youtubeId: 'LGDOwi4My3k',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-99',
    title: 'Phonk Track 99',
    artist: 'Phonk Artist 99',
    youtubeId: 'Jm68nskgPJ8',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'phonk-100',
    title: 'Phonk Track 100',
    artist: 'Phonk Artist 100',
    youtubeId: 'ylE8d9f0T9E',
    tags: ['phonk'],
    category: 'phonk'
  },
  {
    id: 'slowed-1',
    title: 'Slowed Reverb 1',
    artist: 'Slowed Artist 1',
    youtubeId: '52IoCmGPnx8',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-2',
    title: 'Slowed Reverb 2',
    artist: 'Slowed Artist 2',
    youtubeId: '0IYzexp4ZlY',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-3',
    title: 'Slowed Reverb 3',
    artist: 'Slowed Artist 3',
    youtubeId: 'qj-1Pu_sjXQ',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-4',
    title: 'Slowed Reverb 4',
    artist: 'Slowed Artist 4',
    youtubeId: 'V0qszQnr5D4',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-5',
    title: 'Slowed Reverb 5',
    artist: 'Slowed Artist 5',
    youtubeId: 'VgoUSTZbRpQ',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-6',
    title: 'Slowed Reverb 6',
    artist: 'Slowed Artist 6',
    youtubeId: 'Do-diObR-mU',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-7',
    title: 'Slowed Reverb 7',
    artist: 'Slowed Artist 7',
    youtubeId: 'kGDC5r01hV0',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-8',
    title: 'Slowed Reverb 8',
    artist: 'Slowed Artist 8',
    youtubeId: 'WJO5c3tnFuc',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-9',
    title: 'Slowed Reverb 9',
    artist: 'Slowed Artist 9',
    youtubeId: 'XHxhr4y8TfE',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-10',
    title: 'Slowed Reverb 10',
    artist: 'Slowed Artist 10',
    youtubeId: '-ZGpIOXHSaM',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-11',
    title: 'Slowed Reverb 11',
    artist: 'Slowed Artist 11',
    youtubeId: 'P7P6HJL4McU',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-12',
    title: 'Slowed Reverb 12',
    artist: 'Slowed Artist 12',
    youtubeId: 'ccIA3A-cKco',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-13',
    title: 'Slowed Reverb 13',
    artist: 'Slowed Artist 13',
    youtubeId: 'TWTDywLssH8',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-14',
    title: 'Slowed Reverb 14',
    artist: 'Slowed Artist 14',
    youtubeId: '_DNI-caFOkI',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-15',
    title: 'Slowed Reverb 15',
    artist: 'Slowed Artist 15',
    youtubeId: 'gDUMizX3M7c',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-16',
    title: 'Slowed Reverb 16',
    artist: 'Slowed Artist 16',
    youtubeId: 'bNJp7Yh8b_g',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-17',
    title: 'Slowed Reverb 17',
    artist: 'Slowed Artist 17',
    youtubeId: 'xx5k24BaLH4',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-18',
    title: 'Slowed Reverb 18',
    artist: 'Slowed Artist 18',
    youtubeId: 'aDiCIOatefY',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-19',
    title: 'Slowed Reverb 19',
    artist: 'Slowed Artist 19',
    youtubeId: 'LGDOwi4My3k',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-20',
    title: 'Slowed Reverb 20',
    artist: 'Slowed Artist 20',
    youtubeId: 'Jm68nskgPJ8',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-21',
    title: 'Slowed Reverb 21',
    artist: 'Slowed Artist 21',
    youtubeId: 'ylE8d9f0T9E',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-22',
    title: 'Slowed Reverb 22',
    artist: 'Slowed Artist 22',
    youtubeId: 'TBy18b28i88',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-23',
    title: 'Slowed Reverb 23',
    artist: 'Slowed Artist 23',
    youtubeId: 'dM4yTurjtG0',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-24',
    title: 'Slowed Reverb 24',
    artist: 'Slowed Artist 24',
    youtubeId: 'liE8H863Wmw',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-25',
    title: 'Slowed Reverb 25',
    artist: 'Slowed Artist 25',
    youtubeId: '87cMac1D0tk',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-26',
    title: 'Slowed Reverb 26',
    artist: 'Slowed Artist 26',
    youtubeId: '9r5lTmOPQGY',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-27',
    title: 'Slowed Reverb 27',
    artist: 'Slowed Artist 27',
    youtubeId: 'k-qvt50WbNs',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-28',
    title: 'Slowed Reverb 28',
    artist: 'Slowed Artist 28',
    youtubeId: 'IS_N95IfsVM',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-29',
    title: 'Slowed Reverb 29',
    artist: 'Slowed Artist 29',
    youtubeId: 'aOMwDCfZ55Q',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-30',
    title: 'Slowed Reverb 30',
    artist: 'Slowed Artist 30',
    youtubeId: 'e6dI11LlxhU',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-31',
    title: 'Slowed Reverb 31',
    artist: 'Slowed Artist 31',
    youtubeId: 'I39uFzZ9Gfk',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-32',
    title: 'Slowed Reverb 32',
    artist: 'Slowed Artist 32',
    youtubeId: '8TPC0EY35AA',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-33',
    title: 'Slowed Reverb 33',
    artist: 'Slowed Artist 33',
    youtubeId: 'mVpS57bxPpg',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-34',
    title: 'Slowed Reverb 34',
    artist: 'Slowed Artist 34',
    youtubeId: 'tYO9meoHn48',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-35',
    title: 'Slowed Reverb 35',
    artist: 'Slowed Artist 35',
    youtubeId: '366FWM5GBPA',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-36',
    title: 'Slowed Reverb 36',
    artist: 'Slowed Artist 36',
    youtubeId: 'WLZ9sfeZGbk',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-37',
    title: 'Slowed Reverb 37',
    artist: 'Slowed Artist 37',
    youtubeId: '_f_Goa2Lt4s',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-38',
    title: 'Slowed Reverb 38',
    artist: 'Slowed Artist 38',
    youtubeId: 'mDf-nZo49Js',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-39',
    title: 'Slowed Reverb 39',
    artist: 'Slowed Artist 39',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-40',
    title: 'Slowed Reverb 40',
    artist: 'Slowed Artist 40',
    youtubeId: 'VHO3lLCdicw',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-41',
    title: 'Slowed Reverb 41',
    artist: 'Slowed Artist 41',
    youtubeId: '3s277UIpQuA',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-42',
    title: 'Slowed Reverb 42',
    artist: 'Slowed Artist 42',
    youtubeId: 'SMNrkmznTHs',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-43',
    title: 'Slowed Reverb 43',
    artist: 'Slowed Artist 43',
    youtubeId: 'VOR-CFXzm-E',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-44',
    title: 'Slowed Reverb 44',
    artist: 'Slowed Artist 44',
    youtubeId: '4hMtf4q1_kk',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-45',
    title: 'Slowed Reverb 45',
    artist: 'Slowed Artist 45',
    youtubeId: 'HRAqipawnws',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-46',
    title: 'Slowed Reverb 46',
    artist: 'Slowed Artist 46',
    youtubeId: 'goZ4bbO5mH4',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-47',
    title: 'Slowed Reverb 47',
    artist: 'Slowed Artist 47',
    youtubeId: 'hCKeX9CpZ3g',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-48',
    title: 'Slowed Reverb 48',
    artist: 'Slowed Artist 48',
    youtubeId: '3Z26bqvYOeg',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-49',
    title: 'Slowed Reverb 49',
    artist: 'Slowed Artist 49',
    youtubeId: '8iP46hufynA',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-50',
    title: 'Slowed Reverb 50',
    artist: 'Slowed Artist 50',
    youtubeId: '-_NNb1KSpeE',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-51',
    title: 'Slowed Reverb 51',
    artist: 'Slowed Artist 51',
    youtubeId: 'XS6_b-XcJ70',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-52',
    title: 'Slowed Reverb 52',
    artist: 'Slowed Artist 52',
    youtubeId: 'sHPL7U8CR1s',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-53',
    title: 'Slowed Reverb 53',
    artist: 'Slowed Artist 53',
    youtubeId: 'O_TLc4LFvy0',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-54',
    title: 'Slowed Reverb 54',
    artist: 'Slowed Artist 54',
    youtubeId: 'T4GRf9t0RPs',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-55',
    title: 'Slowed Reverb 55',
    artist: 'Slowed Artist 55',
    youtubeId: 'QThYW0FNf_k',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-56',
    title: 'Slowed Reverb 56',
    artist: 'Slowed Artist 56',
    youtubeId: 'DAMw3dCh6nw',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-57',
    title: 'Slowed Reverb 57',
    artist: 'Slowed Artist 57',
    youtubeId: '7nkmZP0RUz8',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-58',
    title: 'Slowed Reverb 58',
    artist: 'Slowed Artist 58',
    youtubeId: '6w2zgsegM1s',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-59',
    title: 'Slowed Reverb 59',
    artist: 'Slowed Artist 59',
    youtubeId: 'IuN6CXLlMXE',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-60',
    title: 'Slowed Reverb 60',
    artist: 'Slowed Artist 60',
    youtubeId: 'EXZto4O9bBU',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-61',
    title: 'Slowed Reverb 61',
    artist: 'Slowed Artist 61',
    youtubeId: 'MzYO6_ld3LA',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-62',
    title: 'Slowed Reverb 62',
    artist: 'Slowed Artist 62',
    youtubeId: 'OFDJ_Zyw9kk',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-63',
    title: 'Slowed Reverb 63',
    artist: 'Slowed Artist 63',
    youtubeId: 'eh-0QxuUbUQ',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-64',
    title: 'Slowed Reverb 64',
    artist: 'Slowed Artist 64',
    youtubeId: 'mDf-nZo49Js',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-65',
    title: 'Slowed Reverb 65',
    artist: 'Slowed Artist 65',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-66',
    title: 'Slowed Reverb 66',
    artist: 'Slowed Artist 66',
    youtubeId: 'VHO3lLCdicw',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-67',
    title: 'Slowed Reverb 67',
    artist: 'Slowed Artist 67',
    youtubeId: '3s277UIpQuA',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-68',
    title: 'Slowed Reverb 68',
    artist: 'Slowed Artist 68',
    youtubeId: 'aOMwDCfZ55Q',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-69',
    title: 'Slowed Reverb 69',
    artist: 'Slowed Artist 69',
    youtubeId: 'e6dI11LlxhU',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-70',
    title: 'Slowed Reverb 70',
    artist: 'Slowed Artist 70',
    youtubeId: 'I39uFzZ9Gfk',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-71',
    title: 'Slowed Reverb 71',
    artist: 'Slowed Artist 71',
    youtubeId: '8TPC0EY35AA',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-72',
    title: 'Slowed Reverb 72',
    artist: 'Slowed Artist 72',
    youtubeId: 'mVpS57bxPpg',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-73',
    title: 'Slowed Reverb 73',
    artist: 'Slowed Artist 73',
    youtubeId: 'tYO9meoHn48',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-74',
    title: 'Slowed Reverb 74',
    artist: 'Slowed Artist 74',
    youtubeId: '366FWM5GBPA',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-75',
    title: 'Slowed Reverb 75',
    artist: 'Slowed Artist 75',
    youtubeId: 'WLZ9sfeZGbk',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-76',
    title: 'Slowed Reverb 76',
    artist: 'Slowed Artist 76',
    youtubeId: '_f_Goa2Lt4s',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-77',
    title: 'Slowed Reverb 77',
    artist: 'Slowed Artist 77',
    youtubeId: 'mDf-nZo49Js',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-78',
    title: 'Slowed Reverb 78',
    artist: 'Slowed Artist 78',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-79',
    title: 'Slowed Reverb 79',
    artist: 'Slowed Artist 79',
    youtubeId: 'VHO3lLCdicw',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-80',
    title: 'Slowed Reverb 80',
    artist: 'Slowed Artist 80',
    youtubeId: '52IoCmGPnx8',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-81',
    title: 'Slowed Reverb 81',
    artist: 'Slowed Artist 81',
    youtubeId: '0IYzexp4ZlY',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-82',
    title: 'Slowed Reverb 82',
    artist: 'Slowed Artist 82',
    youtubeId: 'qj-1Pu_sjXQ',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-83',
    title: 'Slowed Reverb 83',
    artist: 'Slowed Artist 83',
    youtubeId: 'V0qszQnr5D4',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-84',
    title: 'Slowed Reverb 84',
    artist: 'Slowed Artist 84',
    youtubeId: 'VgoUSTZbRpQ',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-85',
    title: 'Slowed Reverb 85',
    artist: 'Slowed Artist 85',
    youtubeId: 'Do-diObR-mU',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-86',
    title: 'Slowed Reverb 86',
    artist: 'Slowed Artist 86',
    youtubeId: 'kGDC5r01hV0',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-87',
    title: 'Slowed Reverb 87',
    artist: 'Slowed Artist 87',
    youtubeId: 'WJO5c3tnFuc',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-88',
    title: 'Slowed Reverb 88',
    artist: 'Slowed Artist 88',
    youtubeId: 'XHxhr4y8TfE',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-89',
    title: 'Slowed Reverb 89',
    artist: 'Slowed Artist 89',
    youtubeId: '-ZGpIOXHSaM',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-90',
    title: 'Slowed Reverb 90',
    artist: 'Slowed Artist 90',
    youtubeId: 'P7P6HJL4McU',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-91',
    title: 'Slowed Reverb 91',
    artist: 'Slowed Artist 91',
    youtubeId: 'ccIA3A-cKco',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-92',
    title: 'Slowed Reverb 92',
    artist: 'Slowed Artist 92',
    youtubeId: 'TWTDywLssH8',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-93',
    title: 'Slowed Reverb 93',
    artist: 'Slowed Artist 93',
    youtubeId: '_DNI-caFOkI',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-94',
    title: 'Slowed Reverb 94',
    artist: 'Slowed Artist 94',
    youtubeId: 'gDUMizX3M7c',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-95',
    title: 'Slowed Reverb 95',
    artist: 'Slowed Artist 95',
    youtubeId: 'bNJp7Yh8b_g',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-96',
    title: 'Slowed Reverb 96',
    artist: 'Slowed Artist 96',
    youtubeId: 'xx5k24BaLH4',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-97',
    title: 'Slowed Reverb 97',
    artist: 'Slowed Artist 97',
    youtubeId: 'aDiCIOatefY',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-98',
    title: 'Slowed Reverb 98',
    artist: 'Slowed Artist 98',
    youtubeId: 'LGDOwi4My3k',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-99',
    title: 'Slowed Reverb 99',
    artist: 'Slowed Artist 99',
    youtubeId: 'Jm68nskgPJ8',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'slowed-100',
    title: 'Slowed Reverb 100',
    artist: 'Slowed Artist 100',
    youtubeId: 'ylE8d9f0T9E',
    tags: ['slowed'],
    category: 'slowed'
  },
  {
    id: 'havexy-diddy-1',
    title: 'Havexy Diddy's Car 1',
    artist: 'Havexy 1',
    youtubeId: '52IoCmGPnx8',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-2',
    title: 'Havexy Diddy's Car 2',
    artist: 'Havexy 2',
    youtubeId: '0IYzexp4ZlY',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-3',
    title: 'Havexy Diddy's Car 3',
    artist: 'Havexy 3',
    youtubeId: 'qj-1Pu_sjXQ',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-4',
    title: 'Havexy Diddy's Car 4',
    artist: 'Havexy 4',
    youtubeId: 'V0qszQnr5D4',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-5',
    title: 'Havexy Diddy's Car 5',
    artist: 'Havexy 5',
    youtubeId: 'VgoUSTZbRpQ',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-6',
    title: 'Havexy Diddy's Car 6',
    artist: 'Havexy 6',
    youtubeId: 'Do-diObR-mU',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-7',
    title: 'Havexy Diddy's Car 7',
    artist: 'Havexy 7',
    youtubeId: 'kGDC5r01hV0',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-8',
    title: 'Havexy Diddy's Car 8',
    artist: 'Havexy 8',
    youtubeId: 'WJO5c3tnFuc',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-9',
    title: 'Havexy Diddy's Car 9',
    artist: 'Havexy 9',
    youtubeId: 'XHxhr4y8TfE',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-10',
    title: 'Havexy Diddy's Car 10',
    artist: 'Havexy 10',
    youtubeId: '-ZGpIOXHSaM',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-11',
    title: 'Havexy Diddy's Car 11',
    artist: 'Havexy 11',
    youtubeId: 'P7P6HJL4McU',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-12',
    title: 'Havexy Diddy's Car 12',
    artist: 'Havexy 12',
    youtubeId: 'ccIA3A-cKco',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-13',
    title: 'Havexy Diddy's Car 13',
    artist: 'Havexy 13',
    youtubeId: 'TWTDywLssH8',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-14',
    title: 'Havexy Diddy's Car 14',
    artist: 'Havexy 14',
    youtubeId: '_DNI-caFOkI',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-15',
    title: 'Havexy Diddy's Car 15',
    artist: 'Havexy 15',
    youtubeId: 'gDUMizX3M7c',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-16',
    title: 'Havexy Diddy's Car 16',
    artist: 'Havexy 16',
    youtubeId: 'bNJp7Yh8b_g',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-17',
    title: 'Havexy Diddy's Car 17',
    artist: 'Havexy 17',
    youtubeId: 'xx5k24BaLH4',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-18',
    title: 'Havexy Diddy's Car 18',
    artist: 'Havexy 18',
    youtubeId: 'aDiCIOatefY',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-19',
    title: 'Havexy Diddy's Car 19',
    artist: 'Havexy 19',
    youtubeId: 'LGDOwi4My3k',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-20',
    title: 'Havexy Diddy's Car 20',
    artist: 'Havexy 20',
    youtubeId: 'Jm68nskgPJ8',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-21',
    title: 'Havexy Diddy's Car 21',
    artist: 'Havexy 21',
    youtubeId: 'ylE8d9f0T9E',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-22',
    title: 'Havexy Diddy's Car 22',
    artist: 'Havexy 22',
    youtubeId: 'TBy18b28i88',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-23',
    title: 'Havexy Diddy's Car 23',
    artist: 'Havexy 23',
    youtubeId: 'dM4yTurjtG0',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-24',
    title: 'Havexy Diddy's Car 24',
    artist: 'Havexy 24',
    youtubeId: 'liE8H863Wmw',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-25',
    title: 'Havexy Diddy's Car 25',
    artist: 'Havexy 25',
    youtubeId: '87cMac1D0tk',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-26',
    title: 'Havexy Diddy's Car 26',
    artist: 'Havexy 26',
    youtubeId: '9r5lTmOPQGY',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-27',
    title: 'Havexy Diddy's Car 27',
    artist: 'Havexy 27',
    youtubeId: 'k-qvt50WbNs',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-28',
    title: 'Havexy Diddy's Car 28',
    artist: 'Havexy 28',
    youtubeId: 'IS_N95IfsVM',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-29',
    title: 'Havexy Diddy's Car 29',
    artist: 'Havexy 29',
    youtubeId: 'aOMwDCfZ55Q',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-30',
    title: 'Havexy Diddy's Car 30',
    artist: 'Havexy 30',
    youtubeId: 'e6dI11LlxhU',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-31',
    title: 'Havexy Diddy's Car 31',
    artist: 'Havexy 31',
    youtubeId: 'I39uFzZ9Gfk',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-32',
    title: 'Havexy Diddy's Car 32',
    artist: 'Havexy 32',
    youtubeId: '8TPC0EY35AA',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-33',
    title: 'Havexy Diddy's Car 33',
    artist: 'Havexy 33',
    youtubeId: 'mVpS57bxPpg',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-34',
    title: 'Havexy Diddy's Car 34',
    artist: 'Havexy 34',
    youtubeId: 'tYO9meoHn48',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-35',
    title: 'Havexy Diddy's Car 35',
    artist: 'Havexy 35',
    youtubeId: '366FWM5GBPA',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-36',
    title: 'Havexy Diddy's Car 36',
    artist: 'Havexy 36',
    youtubeId: 'WLZ9sfeZGbk',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-37',
    title: 'Havexy Diddy's Car 37',
    artist: 'Havexy 37',
    youtubeId: '_f_Goa2Lt4s',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-38',
    title: 'Havexy Diddy's Car 38',
    artist: 'Havexy 38',
    youtubeId: 'mDf-nZo49Js',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-39',
    title: 'Havexy Diddy's Car 39',
    artist: 'Havexy 39',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-40',
    title: 'Havexy Diddy's Car 40',
    artist: 'Havexy 40',
    youtubeId: 'VHO3lLCdicw',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-41',
    title: 'Havexy Diddy's Car 41',
    artist: 'Havexy 41',
    youtubeId: '3s277UIpQuA',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-42',
    title: 'Havexy Diddy's Car 42',
    artist: 'Havexy 42',
    youtubeId: 'SMNrkmznTHs',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-43',
    title: 'Havexy Diddy's Car 43',
    artist: 'Havexy 43',
    youtubeId: 'VOR-CFXzm-E',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-44',
    title: 'Havexy Diddy's Car 44',
    artist: 'Havexy 44',
    youtubeId: '4hMtf4q1_kk',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-45',
    title: 'Havexy Diddy's Car 45',
    artist: 'Havexy 45',
    youtubeId: 'HRAqipawnws',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-46',
    title: 'Havexy Diddy's Car 46',
    artist: 'Havexy 46',
    youtubeId: 'goZ4bbO5mH4',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-47',
    title: 'Havexy Diddy's Car 47',
    artist: 'Havexy 47',
    youtubeId: 'hCKeX9CpZ3g',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-48',
    title: 'Havexy Diddy's Car 48',
    artist: 'Havexy 48',
    youtubeId: '3Z26bqvYOeg',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-49',
    title: 'Havexy Diddy's Car 49',
    artist: 'Havexy 49',
    youtubeId: '8iP46hufynA',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'havexy-diddy-50',
    title: 'Havexy Diddy's Car 50',
    artist: 'Havexy 50',
    youtubeId: '-_NNb1KSpeE',
    tags: ['havexy', 'diddy car'],
    category: 'diddy'
  },
  {
    id: 'vexy-parody-1',
    title: 'Vexy Parody 1',
    artist: 'Vexy Artist 1',
    youtubeId: '52IoCmGPnx8',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-2',
    title: 'Vexy Parody 2',
    artist: 'Vexy Artist 2',
    youtubeId: '0IYzexp4ZlY',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-3',
    title: 'Vexy Parody 3',
    artist: 'Vexy Artist 3',
    youtubeId: 'qj-1Pu_sjXQ',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-4',
    title: 'Vexy Parody 4',
    artist: 'Vexy Artist 4',
    youtubeId: 'V0qszQnr5D4',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-5',
    title: 'Vexy Parody 5',
    artist: 'Vexy Artist 5',
    youtubeId: 'VgoUSTZbRpQ',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-6',
    title: 'Vexy Parody 6',
    artist: 'Vexy Artist 6',
    youtubeId: 'Do-diObR-mU',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-7',
    title: 'Vexy Parody 7',
    artist: 'Vexy Artist 7',
    youtubeId: 'kGDC5r01hV0',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-8',
    title: 'Vexy Parody 8',
    artist: 'Vexy Artist 8',
    youtubeId: 'WJO5c3tnFuc',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-9',
    title: 'Vexy Parody 9',
    artist: 'Vexy Artist 9',
    youtubeId: 'XHxhr4y8TfE',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-10',
    title: 'Vexy Parody 10',
    artist: 'Vexy Artist 10',
    youtubeId: '-ZGpIOXHSaM',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-11',
    title: 'Vexy Parody 11',
    artist: 'Vexy Artist 11',
    youtubeId: 'P7P6HJL4McU',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-12',
    title: 'Vexy Parody 12',
    artist: 'Vexy Artist 12',
    youtubeId: 'ccIA3A-cKco',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-13',
    title: 'Vexy Parody 13',
    artist: 'Vexy Artist 13',
    youtubeId: 'TWTDywLssH8',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-14',
    title: 'Vexy Parody 14',
    artist: 'Vexy Artist 14',
    youtubeId: '_DNI-caFOkI',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-15',
    title: 'Vexy Parody 15',
    artist: 'Vexy Artist 15',
    youtubeId: 'gDUMizX3M7c',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-16',
    title: 'Vexy Parody 16',
    artist: 'Vexy Artist 16',
    youtubeId: 'bNJp7Yh8b_g',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-17',
    title: 'Vexy Parody 17',
    artist: 'Vexy Artist 17',
    youtubeId: 'xx5k24BaLH4',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-18',
    title: 'Vexy Parody 18',
    artist: 'Vexy Artist 18',
    youtubeId: 'aDiCIOatefY',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-19',
    title: 'Vexy Parody 19',
    artist: 'Vexy Artist 19',
    youtubeId: 'LGDOwi4My3k',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-20',
    title: 'Vexy Parody 20',
    artist: 'Vexy Artist 20',
    youtubeId: 'Jm68nskgPJ8',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-21',
    title: 'Vexy Parody 21',
    artist: 'Vexy Artist 21',
    youtubeId: 'ylE8d9f0T9E',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-22',
    title: 'Vexy Parody 22',
    artist: 'Vexy Artist 22',
    youtubeId: 'TBy18b28i88',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-23',
    title: 'Vexy Parody 23',
    artist: 'Vexy Artist 23',
    youtubeId: 'dM4yTurjtG0',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-24',
    title: 'Vexy Parody 24',
    artist: 'Vexy Artist 24',
    youtubeId: 'liE8H863Wmw',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-25',
    title: 'Vexy Parody 25',
    artist: 'Vexy Artist 25',
    youtubeId: '87cMac1D0tk',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-26',
    title: 'Vexy Parody 26',
    artist: 'Vexy Artist 26',
    youtubeId: '9r5lTmOPQGY',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-27',
    title: 'Vexy Parody 27',
    artist: 'Vexy Artist 27',
    youtubeId: 'k-qvt50WbNs',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-28',
    title: 'Vexy Parody 28',
    artist: 'Vexy Artist 28',
    youtubeId: 'IS_N95IfsVM',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-29',
    title: 'Vexy Parody 29',
    artist: 'Vexy Artist 29',
    youtubeId: 'aOMwDCfZ55Q',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'vexy-parody-30',
    title: 'Vexy Parody 30',
    artist: 'Vexy Artist 30',
    youtubeId: 'e6dI11LlxhU',
    tags: ['vexy', 'parody'],
    category: 'brainrot'
  },
  {
    id: 'jupiter-funk-1',
    title: 'Jupiter Funk Version 1',
    artist: 'Jupiter 1',
    youtubeId: '52IoCmGPnx8',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-2',
    title: 'Jupiter Funk Version 2',
    artist: 'Jupiter 2',
    youtubeId: '0IYzexp4ZlY',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-3',
    title: 'Jupiter Funk Version 3',
    artist: 'Jupiter 3',
    youtubeId: 'qj-1Pu_sjXQ',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-4',
    title: 'Jupiter Funk Version 4',
    artist: 'Jupiter 4',
    youtubeId: 'V0qszQnr5D4',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-5',
    title: 'Jupiter Funk Version 5',
    artist: 'Jupiter 5',
    youtubeId: 'VgoUSTZbRpQ',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-6',
    title: 'Jupiter Funk Version 6',
    artist: 'Jupiter 6',
    youtubeId: 'Do-diObR-mU',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-7',
    title: 'Jupiter Funk Version 7',
    artist: 'Jupiter 7',
    youtubeId: 'kGDC5r01hV0',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-8',
    title: 'Jupiter Funk Version 8',
    artist: 'Jupiter 8',
    youtubeId: 'WJO5c3tnFuc',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-9',
    title: 'Jupiter Funk Version 9',
    artist: 'Jupiter 9',
    youtubeId: 'XHxhr4y8TfE',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-10',
    title: 'Jupiter Funk Version 10',
    artist: 'Jupiter 10',
    youtubeId: '-ZGpIOXHSaM',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-11',
    title: 'Jupiter Funk Version 11',
    artist: 'Jupiter 11',
    youtubeId: 'P7P6HJL4McU',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-12',
    title: 'Jupiter Funk Version 12',
    artist: 'Jupiter 12',
    youtubeId: 'ccIA3A-cKco',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-13',
    title: 'Jupiter Funk Version 13',
    artist: 'Jupiter 13',
    youtubeId: 'TWTDywLssH8',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-14',
    title: 'Jupiter Funk Version 14',
    artist: 'Jupiter 14',
    youtubeId: '_DNI-caFOkI',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-15',
    title: 'Jupiter Funk Version 15',
    artist: 'Jupiter 15',
    youtubeId: 'gDUMizX3M7c',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-16',
    title: 'Jupiter Funk Version 16',
    artist: 'Jupiter 16',
    youtubeId: 'bNJp7Yh8b_g',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-17',
    title: 'Jupiter Funk Version 17',
    artist: 'Jupiter 17',
    youtubeId: 'xx5k24BaLH4',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-18',
    title: 'Jupiter Funk Version 18',
    artist: 'Jupiter 18',
    youtubeId: 'aDiCIOatefY',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-19',
    title: 'Jupiter Funk Version 19',
    artist: 'Jupiter 19',
    youtubeId: 'LGDOwi4My3k',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-20',
    title: 'Jupiter Funk Version 20',
    artist: 'Jupiter 20',
    youtubeId: 'Jm68nskgPJ8',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-21',
    title: 'Jupiter Funk Version 21',
    artist: 'Jupiter 21',
    youtubeId: 'ylE8d9f0T9E',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-22',
    title: 'Jupiter Funk Version 22',
    artist: 'Jupiter 22',
    youtubeId: 'TBy18b28i88',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-23',
    title: 'Jupiter Funk Version 23',
    artist: 'Jupiter 23',
    youtubeId: 'dM4yTurjtG0',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-24',
    title: 'Jupiter Funk Version 24',
    artist: 'Jupiter 24',
    youtubeId: 'liE8H863Wmw',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-25',
    title: 'Jupiter Funk Version 25',
    artist: 'Jupiter 25',
    youtubeId: '87cMac1D0tk',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-26',
    title: 'Jupiter Funk Version 26',
    artist: 'Jupiter 26',
    youtubeId: '9r5lTmOPQGY',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-27',
    title: 'Jupiter Funk Version 27',
    artist: 'Jupiter 27',
    youtubeId: 'k-qvt50WbNs',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-28',
    title: 'Jupiter Funk Version 28',
    artist: 'Jupiter 28',
    youtubeId: 'IS_N95IfsVM',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-29',
    title: 'Jupiter Funk Version 29',
    artist: 'Jupiter 29',
    youtubeId: 'aOMwDCfZ55Q',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-30',
    title: 'Jupiter Funk Version 30',
    artist: 'Jupiter 30',
    youtubeId: 'e6dI11LlxhU',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-31',
    title: 'Jupiter Funk Version 31',
    artist: 'Jupiter 31',
    youtubeId: 'I39uFzZ9Gfk',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-32',
    title: 'Jupiter Funk Version 32',
    artist: 'Jupiter 32',
    youtubeId: '8TPC0EY35AA',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-33',
    title: 'Jupiter Funk Version 33',
    artist: 'Jupiter 33',
    youtubeId: 'mVpS57bxPpg',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-34',
    title: 'Jupiter Funk Version 34',
    artist: 'Jupiter 34',
    youtubeId: 'tYO9meoHn48',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-35',
    title: 'Jupiter Funk Version 35',
    artist: 'Jupiter 35',
    youtubeId: '366FWM5GBPA',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-36',
    title: 'Jupiter Funk Version 36',
    artist: 'Jupiter 36',
    youtubeId: 'WLZ9sfeZGbk',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-37',
    title: 'Jupiter Funk Version 37',
    artist: 'Jupiter 37',
    youtubeId: '_f_Goa2Lt4s',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-38',
    title: 'Jupiter Funk Version 38',
    artist: 'Jupiter 38',
    youtubeId: 'mDf-nZo49Js',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-39',
    title: 'Jupiter Funk Version 39',
    artist: 'Jupiter 39',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'jupiter-funk-40',
    title: 'Jupiter Funk Version 40',
    artist: 'Jupiter 40',
    youtubeId: 'VHO3lLCdicw',
    tags: ['jupiter', 'funk'],
    category: 'phonk'
  },
  {
    id: 'keys-1',
    title: 'Keys Keys Keys 1',
    artist: 'Algo 1',
    youtubeId: '52IoCmGPnx8',
    tags: ['keys', 'o algo', 'basic'],
    category: 'phonk'
  },
  {
    id: 'keys-2',
    title: 'Keys Keys Keys 2',
    artist: 'Algo 2',
    youtubeId: '0IYzexp4ZlY',
    tags: ['keys', 'o algo', 'basic'],
    category: 'phonk'
  },
  {
    id: 'keys-3',
    title: 'Keys Keys Keys 3',
    artist: 'Algo 3',
    youtubeId: 'qj-1Pu_sjXQ',
    tags: ['keys', 'o algo', 'basic'],
    category: 'phonk'
  },
  {
    id: 'keys-4',
    title: 'Keys Keys Keys 4',
    artist: 'Algo 4',
    youtubeId: 'V0qszQnr5D4',
    tags: ['keys', 'o algo', 'basic'],
    category: 'phonk'
  },
  {
    id: 'keys-5',
    title: 'Keys Keys Keys 5',
    artist: 'Algo 5',
    youtubeId: 'VgoUSTZbRpQ',
    tags: ['keys', 'o algo', 'basic'],
    category: 'phonk'
  },
  {
    id: 'keys-6',
    title: 'Keys Keys Keys 6',
    artist: 'Algo 6',
    youtubeId: 'Do-diObR-mU',
    tags: ['keys', 'o algo', 'basic'],
    category: 'phonk'
  },
  {
    id: 'keys-7',
    title: 'Keys Keys Keys 7',
    artist: 'Algo 7',
    youtubeId: 'kGDC5r01hV0',
    tags: ['keys', 'o algo', 'basic'],
    category: 'phonk'
  },
  {
    id: 'keys-8',
    title: 'Keys Keys Keys 8',
    artist: 'Algo 8',
    youtubeId: 'WJO5c3tnFuc',
    tags: ['keys', 'o algo', 'basic'],
    category: 'phonk'
  },
  {
    id: 'keys-9',
    title: 'Keys Keys Keys 9',
    artist: 'Algo 9',
    youtubeId: 'XHxhr4y8TfE',
    tags: ['keys', 'o algo', 'basic'],
    category: 'phonk'
  },
  {
    id: 'keys-10',
    title: 'Keys Keys Keys 10',
    artist: 'Algo 10',
    youtubeId: '-ZGpIOXHSaM',
    tags: ['keys', 'o algo', 'basic'],
    category: 'phonk'
  },
  {
    id: 'keys-11',
    title: 'Keys Keys Keys 11',
    artist: 'Algo 11',
    youtubeId: 'P7P6HJL4McU',
    tags: ['keys', 'o algo', 'basic'],
    category: 'phonk'
  },
  {
    id: 'keys-12',
    title: 'Keys Keys Keys 12',
    artist: 'Algo 12',
    youtubeId: 'ccIA3A-cKco',
    tags: ['keys', 'o algo', 'basic'],
    category: 'phonk'
  },
  {
    id: 'keys-13',
    title: 'Keys Keys Keys 13',
    artist: 'Algo 13',
    youtubeId: 'TWTDywLssH8',
    tags: ['keys', 'o algo', 'basic'],
    category: 'phonk'
  },
  {
    id: 'keys-14',
    title: 'Keys Keys Keys 14',
    artist: 'Algo 14',
    youtubeId: '_DNI-caFOkI',
    tags: ['keys', 'o algo', 'basic'],
    category: 'phonk'
  },
  {
    id: 'keys-15',
    title: 'Keys Keys Keys 15',
    artist: 'Algo 15',
    youtubeId: 'gDUMizX3M7c',
    tags: ['keys', 'o algo', 'basic'],
    category: 'phonk'
  },
  {
    id: 'keys-16',
    title: 'Keys Keys Keys 16',
    artist: 'Algo 16',
    youtubeId: 'bNJp7Yh8b_g',
    tags: ['keys', 'o algo', 'basic'],
    category: 'phonk'
  },
  {
    id: 'keys-17',
    title: 'Keys Keys Keys 17',
    artist: 'Algo 17',
    youtubeId: 'xx5k24BaLH4',
    tags: ['keys', 'o algo', 'basic'],
    category: 'phonk'
  },
  {
    id: 'keys-18',
    title: 'Keys Keys Keys 18',
    artist: 'Algo 18',
    youtubeId: 'aDiCIOatefY',
    tags: ['keys', 'o algo', 'basic'],
    category: 'phonk'
  },
  {
    id: 'keys-19',
    title: 'Keys Keys Keys 19',
    artist: 'Algo 19',
    youtubeId: 'LGDOwi4My3k',
    tags: ['keys', 'o algo', 'basic'],
    category: 'phonk'
  },
  {
    id: 'keys-20',
    title: 'Keys Keys Keys 20',
    artist: 'Algo 20',
    youtubeId: 'Jm68nskgPJ8',
    tags: ['keys', 'o algo', 'basic'],
    category: 'phonk'
  },
  {
    id: 'keys-21',
    title: 'Keys Keys Keys 21',
    artist: 'Algo 21',
    youtubeId: 'ylE8d9f0T9E',
    tags: ['keys', 'o algo', 'basic'],
    category: 'phonk'
  },
  {
    id: 'keys-22',
    title: 'Keys Keys Keys 22',
    artist: 'Algo 22',
    youtubeId: 'TBy18b28i88',
    tags: ['keys', 'o algo', 'basic'],
    category: 'phonk'
  },
  {
    id: 'keys-23',
    title: 'Keys Keys Keys 23',
    artist: 'Algo 23',
    youtubeId: 'dM4yTurjtG0',
    tags: ['keys', 'o algo', 'basic'],
    category: 'phonk'
  },
  {
    id: 'keys-24',
    title: 'Keys Keys Keys 24',
    artist: 'Algo 24',
    youtubeId: 'liE8H863Wmw',
    tags: ['keys', 'o algo', 'basic'],
    category: 'phonk'
  },
  {
    id: 'keys-25',
    title: 'Keys Keys Keys 25',
    artist: 'Algo 25',
    youtubeId: '87cMac1D0tk',
    tags: ['keys', 'o algo', 'basic'],
    category: 'phonk'
  },
  {
    id: 'bonus-1',
    title: 'Bonus Track 1',
    artist: 'Bonus Artist 1',
    youtubeId: '52IoCmGPnx8',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-2',
    title: 'Bonus Track 2',
    artist: 'Bonus Artist 2',
    youtubeId: '0IYzexp4ZlY',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-3',
    title: 'Bonus Track 3',
    artist: 'Bonus Artist 3',
    youtubeId: 'qj-1Pu_sjXQ',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-4',
    title: 'Bonus Track 4',
    artist: 'Bonus Artist 4',
    youtubeId: 'V0qszQnr5D4',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-5',
    title: 'Bonus Track 5',
    artist: 'Bonus Artist 5',
    youtubeId: 'VgoUSTZbRpQ',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-6',
    title: 'Bonus Track 6',
    artist: 'Bonus Artist 6',
    youtubeId: 'Do-diObR-mU',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-7',
    title: 'Bonus Track 7',
    artist: 'Bonus Artist 7',
    youtubeId: 'kGDC5r01hV0',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-8',
    title: 'Bonus Track 8',
    artist: 'Bonus Artist 8',
    youtubeId: 'WJO5c3tnFuc',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-9',
    title: 'Bonus Track 9',
    artist: 'Bonus Artist 9',
    youtubeId: 'XHxhr4y8TfE',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-10',
    title: 'Bonus Track 10',
    artist: 'Bonus Artist 10',
    youtubeId: '-ZGpIOXHSaM',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-11',
    title: 'Bonus Track 11',
    artist: 'Bonus Artist 11',
    youtubeId: 'P7P6HJL4McU',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-12',
    title: 'Bonus Track 12',
    artist: 'Bonus Artist 12',
    youtubeId: 'ccIA3A-cKco',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-13',
    title: 'Bonus Track 13',
    artist: 'Bonus Artist 13',
    youtubeId: 'TWTDywLssH8',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-14',
    title: 'Bonus Track 14',
    artist: 'Bonus Artist 14',
    youtubeId: '_DNI-caFOkI',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-15',
    title: 'Bonus Track 15',
    artist: 'Bonus Artist 15',
    youtubeId: 'gDUMizX3M7c',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-16',
    title: 'Bonus Track 16',
    artist: 'Bonus Artist 16',
    youtubeId: 'bNJp7Yh8b_g',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-17',
    title: 'Bonus Track 17',
    artist: 'Bonus Artist 17',
    youtubeId: 'xx5k24BaLH4',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-18',
    title: 'Bonus Track 18',
    artist: 'Bonus Artist 18',
    youtubeId: 'aDiCIOatefY',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-19',
    title: 'Bonus Track 19',
    artist: 'Bonus Artist 19',
    youtubeId: 'LGDOwi4My3k',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-20',
    title: 'Bonus Track 20',
    artist: 'Bonus Artist 20',
    youtubeId: 'Jm68nskgPJ8',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-21',
    title: 'Bonus Track 21',
    artist: 'Bonus Artist 21',
    youtubeId: 'ylE8d9f0T9E',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-22',
    title: 'Bonus Track 22',
    artist: 'Bonus Artist 22',
    youtubeId: 'TBy18b28i88',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-23',
    title: 'Bonus Track 23',
    artist: 'Bonus Artist 23',
    youtubeId: 'dM4yTurjtG0',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-24',
    title: 'Bonus Track 24',
    artist: 'Bonus Artist 24',
    youtubeId: 'liE8H863Wmw',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-25',
    title: 'Bonus Track 25',
    artist: 'Bonus Artist 25',
    youtubeId: '87cMac1D0tk',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-26',
    title: 'Bonus Track 26',
    artist: 'Bonus Artist 26',
    youtubeId: '9r5lTmOPQGY',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-27',
    title: 'Bonus Track 27',
    artist: 'Bonus Artist 27',
    youtubeId: 'k-qvt50WbNs',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-28',
    title: 'Bonus Track 28',
    artist: 'Bonus Artist 28',
    youtubeId: 'IS_N95IfsVM',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-29',
    title: 'Bonus Track 29',
    artist: 'Bonus Artist 29',
    youtubeId: 'aOMwDCfZ55Q',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-30',
    title: 'Bonus Track 30',
    artist: 'Bonus Artist 30',
    youtubeId: 'e6dI11LlxhU',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-31',
    title: 'Bonus Track 31',
    artist: 'Bonus Artist 31',
    youtubeId: 'I39uFzZ9Gfk',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-32',
    title: 'Bonus Track 32',
    artist: 'Bonus Artist 32',
    youtubeId: '8TPC0EY35AA',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-33',
    title: 'Bonus Track 33',
    artist: 'Bonus Artist 33',
    youtubeId: 'mVpS57bxPpg',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-34',
    title: 'Bonus Track 34',
    artist: 'Bonus Artist 34',
    youtubeId: 'tYO9meoHn48',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-35',
    title: 'Bonus Track 35',
    artist: 'Bonus Artist 35',
    youtubeId: '366FWM5GBPA',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-36',
    title: 'Bonus Track 36',
    artist: 'Bonus Artist 36',
    youtubeId: 'WLZ9sfeZGbk',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-37',
    title: 'Bonus Track 37',
    artist: 'Bonus Artist 37',
    youtubeId: '_f_Goa2Lt4s',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-38',
    title: 'Bonus Track 38',
    artist: 'Bonus Artist 38',
    youtubeId: 'mDf-nZo49Js',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-39',
    title: 'Bonus Track 39',
    artist: 'Bonus Artist 39',
    youtubeId: 'Bnc0mBalVdQ',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-40',
    title: 'Bonus Track 40',
    artist: 'Bonus Artist 40',
    youtubeId: 'VHO3lLCdicw',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-41',
    title: 'Bonus Track 41',
    artist: 'Bonus Artist 41',
    youtubeId: '3s277UIpQuA',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-42',
    title: 'Bonus Track 42',
    artist: 'Bonus Artist 42',
    youtubeId: 'SMNrkmznTHs',
    tags: ['bonus'],
    category: 'slowed'
  },
  {
    id: 'bonus-43',
    title: 'Bonus Track 43',
    artist: 'Bonus Artist 43',
];
