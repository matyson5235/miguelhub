# Miguelhub

**360-Variant Montagem, Neck Hurt Funk, Mega Miguel Phonk & Brainrot Audio Vault + Live DJ FX Rig**

Miguelhub synthesizes **30 TrackFamilies × 12 EditPresets = 360 playable TrackVariants** directly in the browser via the Web Audio API, paired with a live DJ FX Rack, local audio drop-in, and offline `.wav` export.

## Key Capabilities

- **360 Playable TrackVariants**: 30 curated compositions spanning *Neck Hurt & Mango Funk*, *Mega Miguel Phonk*, *Brainrot & Resurrected Memes*, *Krushfunk & Glitch*, and *Cathedral & Underground Baile*, each instantly playable across 12 DJ edit presets (*Original Mix*, *Slowed*, *Super Slowed*, *Ultra Slowed*, *Sped Up*, *Nightcore Hyper*, *Bass Boosted (+12dB)*, *Overdrive Clip*, *Cathedral Reverb*, *Phonk Cowbell Mix*, *Chopped & Screwed*, *8D Spatial Orbit*).
- **Shared Real-Time & Offline DSP Graph**: Lookahead Web Audio synthesis (TR-808 cowbell leads, distorted 808 sub-bass + kick sidechain ducking, tamborzão percussion, dual-formant vocal chops, meme SFX) and an `OfflineAudioContext` RIFF PCM `.wav` renderer sharing one DSP path.
- **Live DJ FX Rack & Local Drop-In**: Real-time Speed/Pitch (`0.50x`–`1.50x`), Sub-Bass Drive (`+14 dB`), Cathedral Reverb, Krush Distortion, 8D Spatial Orbit, Chopped Stutter Gate, Cowbell Presence, saved custom FX presets, and local `MP3`/`WAV`/`OGG` drop-in.
- **Crate Management**: Grouped `Family Matrix (30 × 12)` and `Flat 360 Crate` browsing, BPM/subgenre/preset filters, Favorites, Recently Played, and custom named Crates persisted in `localStorage`.

## Scripts

```bash
npm install
npm run dev
npm test
npm run typecheck
npm run build
```

## Architecture & Docs

- [GLOSSARY.md](./GLOSSARY.md) — Domain terminology
- [PRODUCT.md](./PRODUCT.md) — Product scope and constraints
- [DESIGN.md](./DESIGN.md) — Design system tokens and guidelines
- [docs/adr/](./docs/adr/) — Architectural Decision Records
