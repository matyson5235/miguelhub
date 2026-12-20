# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React + TypeScript + Vitest, targeting static deployment on Vercel, with optional Firebase Auth + Realtime Database for accounts and Play Together rooms. A separate portable Rust desktop wrapper lives in `rust-app/`.

## Users

Edit creators (TikTok, Instagram Reels, YouTube Shorts) and heavy-bass listeners (car audio, gym sessions, gaming, meme-phonk crate digging) looking for instant playable Montagem, Neck Hurt Funk, Mega Miguel Phonk, and Brainrot edit variations.

## Product Purpose

Provide one fast, mobile-friendly vault of 23,000+ real YouTube meme, brainrot, funk and mashup videos across 14 folders. Visitors search, filter by folder or format, sort, favorite, and play tracks in a persistent single-player dock. Signed-in users can customize their profile (display name, username, bio, avatar color) and use Play Together rooms.

## Positioning

A single playable vault of real YouTube videos with view counts, organized into 14 folders under 5 collections. The default sort shows the most viewed videos first. Mobile-first: one player at a time, large touch targets, and safe-area padding.

## Capabilities and Constraints

- Catalog: 23,000+ real YouTube videos stored in `src/data/tracks.ts`. No synthetic entries.
- Folders and collections are curated overlays; counts always match the grid.
- Search, folder, sub-format, source, view mode and sort state live in the URL (`?folder=...&q=...&sort=...`).
- Persistent player dock: one YouTube embed at a time, with prev/next, up-next, expand, and keyboard shortcuts (`/` search, `Space` play/pause, `Alt+←/→` prev/next).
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
- All catalog entries reference public YouTube videos.

## Product Principles

- Instant playability: one click from landing to sound.
- Most-viewed real videos come first by default.
- Accessibility: focus-trapped dialogs, skip link, live "now playing" announcements, keyboard shortcuts, reduced-motion respect.
