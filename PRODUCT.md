# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React + TypeScript + Vitest, targeting static deployment on Vercel, with optional Firebase Auth + Realtime Database for accounts and Play Together rooms. A separate portable Rust desktop wrapper lives in `rust-app/`.

## Users

Edit creators (TikTok, Instagram Reels, YouTube Shorts) and heavy-bass listeners (car audio, gym sessions, gaming, meme-phonk crate digging) looking for instant playable Montagem, Neck Hurt Funk, Mega Miguel Phonk, and Brainrot edit variations.

## Product Purpose

Provide one fast, mobile-friendly vault of 1,473 real YouTube meme tracks plus 100,000 clearly-labelled fictional synthetic meme tracks. Visitors search, filter by folder or format, sort, favorite, and play tracks in a persistent single-player dock. Signed-in users can customize their profile (display name, username, bio, avatar color) and use Play Together rooms.

## Positioning

A single playable vault that mixes a curated real YouTube catalog (with view counts) and a large synthetic meme catalog. A source toggle separates real videos from synthetic entries, and the default sort shows the most viewed real videos first. Mobile-first: lazy virtual catalog, one player at a time, large touch targets, and safe-area padding.

## Capabilities and Constraints

- Catalog: 1,473 real tracks + 100,000 synthetic meme tracks generated on demand from compact descriptors (no eager object build).
- Folders and collections are curated overlays; counts always match the grid.
- Search, folder, sub-format, source, view mode and sort state live in the URL (`?folder=...&q=...&sort=...`).
- Persistent player dock: one YouTube embed (or procedural synthetic preview) at a time, with prev/next, up-next, expand, and keyboard shortcuts (`/` search, `Space` play/pause, `Alt+←/→` prev/next).
- Account customization: display name, unique username/handle, bio and avatar hue, validated client-side and stored in Firebase Realtime Database (`users/$uid/profile`, `usernames/$username`).
- Favorites stored in `CrateStorage` locally and mirrored per-item to Firebase when signed in.
- Play Together rooms use Firebase Auth + Realtime Database.
- Content boundary: captures chaotic Miguel Phonk, Neck Hurt Funk, and Brainrot meme energy cleanly without racial slurs or hate speech.
- Mobile Web Compliance: >=16px inputs, touch-action manipulation, hover media gating, oversized tap targets, bottom-sheet panels, and safe-area insets.

## Brand Commitments

- Name: **Miguel Hub**
- Deploy target: Vercel static SPA (`vercel.json`).

## Evidence on Hand

- Confirmed user brief, domain glossary (`GLOSSARY.md`), and architectural decision records (`docs/adr/`).
- Real catalog entries reference public YouTube videos; synthetic entries have no external video and use a deterministic in-browser preview.

## Product Principles

- Instant playability: one click from landing to sound.
- Real content is never buried: most-viewed real videos come first by default, and a source toggle filters synthetic entries.
- The synthetic catalog must stay cheap on phones: generate only what is rendered.
- Accessibility: focus-trapped dialogs, skip link, live "now playing" announcements, keyboard shortcuts, reduced-motion respect.
