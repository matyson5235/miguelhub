# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React + TypeScript + Vitest, targeting static deployment on Vercel.

## Users

Edit creators (TikTok, Instagram Reels, YouTube Shorts) and heavy-bass listeners (car audio, gym sessions, gaming, meme-phonk crate digging) looking for instant playable Montagem, Neck Hurt Funk, Mega Miguel Phonk, and Brainrot audio drops and edit variations.

## Product Purpose

Provide a single playable vault of 360 Montagem and Neck Hurt-inspired track variants plus a real-time DJ FX deck and `.wav` renderer so visitors can audition, remix, filter, and export heavy-bass edits immediately in the browser.

## Positioning

Unlike static soundboards with dead third-party embeds or one-off YouTube reuploads, Miguelhub synthesizes 360 distinct track variants directly in-browser with live Speed/Pitch, Sub-Bass Drive, Cathedral Reverb, Krush Distortion, and 8D Pan controls, offline `.wav` export, and a Local Audio Drop-In deck using the same FX chain.

## Operating Context

Fast auditioning across phone and desktop screens: listeners scrub BPM and edit presets, trigger rapid one-tap drops on the opening stage, toggle between grouped song families and the flat 360-track crate, dial in live DJ FX sliders, and export `.wav` loops for video edits.

## Capabilities and Constraints

- Minimum 300 playable versions (30 TrackFamilies x 12 EditPresets = 360 TrackVariants).
- Meme-only vault: 100,000+ fictional Neck Hurt, Miguel Funk, and Misery tracks plus a curated Misery × Neck Hurt overlay folder.
- Hybrid audio model: real-time Web Audio synthesis engine + CustomAudioSlot for local MP3/WAV/OGG files.
- Live DJ FX Rack (speed/pitch, sub-bass boost, cathedral reverb, krush distortion, 8D auto-pan) and offline `.wav` rendering.
- Content boundary: captures chaotic Miguel Phonk, Neck Hurt Funk, and Brainrot meme energy cleanly without racial slurs or hate speech.
- Mobile Web Compliance: >=16px inputs, touch-action manipulation, hover media gating, overscroll containment on drawers/modals, and scroll-snap horizontal tracks.

## Brand Commitments

- Name: **Miguelhub**
- Deploy target: Vercel static SPA (`vercel.json`).

## Evidence on Hand

- Confirmed user brief, domain glossary (`GLOSSARY.md`), and two architectural decision records (`docs/adr/`).
- Audio synthesis runs procedurally in browser; no pre-recorded third-party MP3 assets are bundled.

## Product Principles

- Instant playability: one click from landing to live sound and live spectrum response.
- Every variant sounds meaningfully distinct, never a cosmetic label duplicate.
- Live preview and offline `.wav` export share one deterministic DSP path.
- Fast crate navigation across 360 items on both desktop and mobile without scroll lag.

## Accessibility & Inclusion

Keyboard transport controls (`Space`, `Arrow` navigation), clear focus states, reduced-motion respect on visualizers/transitions, and mobile-safe touch ergonomics.
