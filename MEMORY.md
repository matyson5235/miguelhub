# Miguel Hub work memory

_Last updated: 2026-12-20_

## Rollback (2026-12-20, latest)

- App code rolled back to pre-desktop-1.0.1 (commit 9271161), keeping the newer
  video catalog additions. Version is 1.0.0 again; 1.0.1 and 1.0.2 release work
  is reverted.
- Guest / anonymous sign-in is removed from the app, docs and tests. Firebase
  Authentication has Anonymous provider disabled and all 16 anonymous accounts
  were deleted (2 Google accounts remain).
- Desktop window opens top-right on the rightmost monitor (24px margin). On
  Linux under Wayland the app uses XWayland so window placement works.
- Database rules reverted to `database.rules.json` at commit 9271161 and
  redeployed.

## Project context

- Repo: `https://github.com/matyson5235/miguelhub` (public), branch `main`.
- Official site: `https://miguel-hub.online` (Vercel). Firebase project: `miguelhub-app`.
- Web app: Vite + React + TypeScript (`src/`). Desktop app: Rust (`rust-app/`) using Tao + Wry (WebKitGTK on Linux, WebView2 on Windows, WKWebView on macOS).
- Desktop web bundle is embedded into the binary via `rust-embed` and served from a loopback HTTP server (`rust-app/src/server.rs`) on preferred port `47821`, falling back to an ephemeral port if occupied.
- Always commit and push completed work to `main`; bump the desktop version for every published update; never commit `uploads/` or secrets.
- Public Firebase web config is runtime-fetched from `https://miguel-hub.online/firebase-config.json`; no credentials are committed.
- Useful authenticated CLIs: `gh` (as `matyson5235`), `vercel`, `supabase`, `firebase`, `npm`/`node`. Avoid storing tokens in env; never print them.

## Released work (desktop 1.0.1)

Commit `436be59` — "Add desktop Google sign-in bridge and 1.0.1 release fixes" (tagged `desktop-v1.0.1`, pushed to `main`):

- Added desktop Google sign-in via system browser bridge:
  - Bridge page route `/desktop-auth` (`src/desktop/DesktopAuth.tsx`, routed in `src/main.tsx`).
  - Web app opens `https://miguel-hub.online/desktop-auth?port=<port>&nonce=<nonce>` in the system browser.
  - After Google auth, bridge sends tokens to loopback `/__desktop_auth?payload=...`; webview polls `/__desktop_auth_result` and completes `signInWithCredential`.
  - Nonce validation, pending state, retry/reopen support, timeout.
- Desktop asset server now prefers stable port `47821` to keep localStorage/IndexedDB/Firebase session on the same origin.
- Window title / WebKitGTK blank-window fix, YouTube embed allowlist in navigation handler, compact Play Together dock, YouTube embed origin fix.
- Added desktop 1.0.1 build artifacts and packaged Linux `.deb` + Windows NSIS installer.
- Build/checks passed at release: `npm run typecheck`, `npm test` (47 tests), `npm run build`, `cargo fmt --check`, `cargo clippy --all-targets -- -D warnings`, `cargo test` (9 tests), Rust release smoke test, Windows cross-build, `.deb`, NSIS installer.
- Installed `MiguelHub-1.0.1-linux-x64.deb` locally as `miguelhub-desktop 1.0.1` and launched it.
- Verified live website rendered in headless Firefox without errors; guest sign-in worked; `/desktop-auth` returned HTTP 200 after deploy.
- Verified desktop lobby shows "Sign in with Google" and "Continue as guest".

Later commits on `main`:

- `74ba9bb` Add 221 more Czech Paygorn meme songs.
- `9271161` Add Czech Paygorn category with 59 Czech meme songs.
- Share favorites via link: `src/lib/favoritesShare.ts` encodes valid favorite track IDs in `?favorites=...`; toolbar shows “Share favorites (N)” to copy the link; opening a link shows a “Shared favorites” section with playable cards, “Add all to my favorites” (`useFavorites.addFavorites`), and Dismiss (removes the query param). Tested in `src/lib/favoritesShare.test.ts` and `src/App.test.tsx`; typecheck, tests, and build passed.
- Export to Spotify: `src/lib/spotifyConfig.ts` (env `VITE_SPOTIFY_CLIENT_ID` or runtime `https://miguel-hub.online/spotify-config.json`, emitted by `vite.config.ts` when the env var is set), `src/lib/spotifyAuth.ts` (OAuth PKCE, token refresh, PKCE state in sessionStorage, token in localStorage), `src/lib/spotifyExport.ts` (search/match scoring >= 0.5, create playlist via `POST /me/playlists`, add items with `/items` then `/tracks` fallback), `src/hooks/useSpotify.ts`, `src/components/SpotifyExportDialog.tsx`. Entry points: Spotify button on every `TrackCard`, expanded `PlayerDock` button, toolbar “Export favorites to Spotify” for favorites, and “Export to Spotify” on the shared favorites section. Dialog shows client-ID/redirect-URI setup instructions when unconfigured; asks to connect with Spotify via OAuth when configured; playlist name + private/public option; unmatched tracks are skipped and listed. Docs: `docs/SPOTIFY-EXPORT.md`. Tests: `src/lib/spotifyExport.test.ts`, `src/lib/spotifyAuth.test.ts`, `src/App.test.tsx`.
- Spotify export dialog and docs include a disclaimer that automatic title/artist matches may not be accurate and the playlist should be reviewed.
- Spotify config: public client ID `f2f87cf5a8d644e0aea771352382e62c` is in Vercel env (`VITE_SPOTIFY_CLIENT_ID` for production/preview/development) and local `.env.local` (gitignored); redirect URI `https://miguel-hub.online/` accepted by Spotify authorize endpoint. Client secret was pasted in chat by the user and intentionally NOT stored; user advised to reset it (PKCE does not need it). Production redeployed after adding env so `/spotify-config.json` is served.
- Spotify 2026 API fix: `POST /users/{user_id}/playlists` is removed (returns 403 Forbidden); use `POST /me/playlists`. `/playlists/{id}/tracks` was renamed to `/items`; code tries `/items` and falls back to `/tracks` only on 404/405/410. Development Mode rules: Premium owner, owner + up to 5 allowlisted users; 403 message now explains this when Spotify only says "Forbidden".
- Note: `vercel link` and `vercel env pull` created gitignored `.env.local` (with VERCEL_OIDC_TOKEN) and `.vercel/`; local env `VERCEL_TOKEN` is invalid, so use `env -u VERCEL_TOKEN vercel ...` to use saved login. Web-only changes; not yet bundled in a desktop release.

## Current work / root-cause findings (fixed in desktop 1.0.2)

All three items below were fixed for desktop 1.0.2: desktop auth now starts at
launch and saves persistence to IndexedDB/localStorage, the webview uses an
explicit persistent data folder, a second launch exits instead of moving to a
new port, the app auto-joins room `JBKGH` when it exists, else the newest room (rules
allow the `rooms` query and index `createdAt`), and the media iframes stay rendered off-screen so audio
plays while the video panel is collapsed. Firebase auth pages stay inside the
webview instead of opening a blank page in the system browser. Rules were
deployed and 1.0.2 Linux/Windows packages were built.

Original notes kept for reference. User’s requests were:

1. "make it so i am always logged in, not after every restart it logs me out"
2. "also make it auto join the latest room"
3. "the audio in the app doesnt work"

### 1. Persistent login — causes identified, fix not yet implemented

- `src/auth/useAuth.ts` defers Firebase Auth startup until the first `pointerdown` / `touchstart` / `keydown` event (unless a redirect flag is present). On desktop this makes the app look signed out after every restart until you interact; on the website this was intentional for performance, but desktop must initialize immediately.
- WebKit storage already persists under `~/.local/share/miguelhub-desktop`; IndexedDB for origin `http://127.0.0.1:47821` contains `firebase:authUser:<apiKey>:[DEFAULT]`, and localStorage contains `miguelhub.roomCode` and cached Firebase config. So saved state exists.
- `rust-app/src/main.rs` currently uses `WebViewBuilder::new()` without an explicit Wry `WebContext` data directory. WebView2 on Windows defaults its user data folder next to the executable, which may be non-persistent/not writable under Program Files; should configure an explicit persistent data directory per platform.
- If another instance is already running, the new process falls back to an ephemeral port → different origin → empty localStorage/IndexedDB, so it looks logged out. This is a second likely cause (e.g. user reopens the app while installed instance is still running). Need single-instance handling or avoid origin changes.
- Planned fix:
  - In `useAuth.ts`, call Firebase auth initialization immediately when `isDesktopApp()` (and ideally configure explicit persistence, e.g. `setPersistence(auth, indexedDBLocalPersistence)` with fallback) before returning; keep lazy init behavior on the website if desired.
  - In `rust-app/src/main.rs`, create an explicit persistent data directory via Wry `WebContext::new(Some(dir))` / `WebViewBuilder::new_with_web_context` (Linux: `~/.local/share/miguelhub-desktop`, Windows: `%LOCALAPPDATA%\MiguelHub`, macOS: `~/Library/Application Support/MiguelHub`).
  - Add single-instance detection or reuse preferred port so a second launch doesn’t get an ephemeral origin.

### 2. Auto-join latest room — not yet implemented

- `src/rooms/useRoom.ts` currently only restores `localStorage` key `miguelhub.roomCode` on user login (`joinRoom(saved, user)`).
- `database.rules.json` currently only allows read/write on `rooms/$room` for authenticated users; it denies reading `/rooms` root and has no index for `createdAt`, so a newest-room query is not possible yet.
- Planned fix:
  - Update `database.rules.json` to allow authenticated root read on `rooms` and add `.indexOn: ["createdAt"]` (e.g. under `rooms`/`$room` as appropriate for `orderByChild('createdAt')`).
  - In `useRoom.ts`, query `query(ref(db, 'rooms'), orderByChild('createdAt'), limitToLast(1))`, pick newest existing room, then join it (fallback to saved room if query fails). Ensure it joins after login and doesn’t immediately rejoin after user leaves in the same session. Consider auto-opening `RoomPanel` on autojoin.
  - Update `src/rooms/useRoom.test.ts` fake to support `query`, `orderByChild`, `limitToLast` and add a test for newest-room autojoin.
  - Update `docs/PLAY-TOGETHER.md`.
  - Rules may need deploying via Firebase CLI (`firebase deploy --only database`) and then verify.
- Note: the user says “auto join the latest room”; interpretation used here is most recently created room, not just last locally saved room code.

### 3. Audio in desktop app — root cause not confirmed, one suspect

- The desktop app uses YouTube embeds for playback:
  - `src/components/PlayerDock.tsx` single-player iframe (`youtube-nocookie.com/embed/...`).
  - `src/components/SyncedPlayer.tsx` shared-room YouTube IFrame API.
- Suspect found in CSS: `.player-dock-video-wrap` in `src/styles/global.css` has `display: none` until `[data-expanded="true"]`. The YouTube iframe is mounted inside a hidden (`display: none`) container until the user expands the player. WebKit can refuse/suspend media playback inside `display: none` containers, which would make audio silent or not start in the desktop app. Suggested fix: keep the iframe rendered in a visually hidden-but-layout-preserving way (e.g. 1px/offscreen/clip instead of `display:none`), or only instantiate visible/offscreen media properly; test in WebKitGTK.
- Earlier environment check: Linux has GStreamer packages `gstreamer1.0-plugins-base/good/bad`, `gstreamer1.0-libav`, `gstreamer1.0-alsa`, `gstreamer1.0-pipewire`, `gstreamer1.0-gl`, `gstreamer1.0-gtk3`; `autoaudiosink`, `pulsesink`, `alsasink` exist; PipeWire socket exists; `gst-launch-1.0 audiotestsrc ! autoaudiosink` exited 0. So missing GStreamer packages are less likely, though `gstreamer1.0-plugins-ugly` is not installed.
- Also verify whether YouTube playback actually starts in the desktop webview (autoplay/user-gesture policy, YouTube embed restrictions, or iframe hidden issue) and check `SyncedPlayer` only renders when room panel is expanded.
- Attempted headless reproduction with `xvfb-run` + `xdotool` failed/interrupted before producing results (`/tmp/opencode/audio-check.sh` attempt returned "All fibers interrupted without error"). No conclusion from that test yet.

## Important files

- `src/auth/useAuth.ts` — lazy auth startup, desktop Google bridge polling, pending state.
- `src/lib/firebase.ts` — runtime Firebase config, `getFirebaseAuth`; add explicit persistence if needed.
- `src/rooms/useRoom.ts` — room create/join, local saved-room restore; needs latest-room autojoin.
- `src/rooms/useRoom.test.ts` — Firebase fake; update for query APIs.
- `database.rules.json` — RTDB rules; needs root read/index for latest room lookup.
- `rust-app/src/main.rs` — WebKit/WebView builder, nav allowlist; configure persistent data directory.
- `rust-app/src/server.rs` — stable loopback port `47821`, desktop auth endpoints.
- `src/desktop/DesktopAuth.tsx` — website OAuth bridge page.
- `src/components/PlayerDock.tsx` — single-player YouTube iframe.
- `src/components/SyncedPlayer.tsx` — shared-room YouTube IFrame API player.
- `src/components/RoomPanel.tsx` — room lobby/dock UI and auth buttons.
- `src/App.tsx` — header auth button and room panel open state.
- `src/styles/global.css` — player dock styles (hidden iframe suspect).
- `rust-app/packaging/linux/build-deb.sh` — Linux `.deb` deps/output.
- `rust-app/README.md`, `docs/PLAY-TOGETHER.md` — docs.
- `package.json`, `rust-app/Cargo.toml`, `rust-app/Cargo.lock` — version was 1.0.1 at last release; next desktop version should be 1.0.2.
- `main.rs` `is_media_embed_url` allows YouTube/ytimg/googlevideo in webview.

## Current environment / loose ends

- Working tree before this memory file: clean except untracked `uploads/` (do not commit).
- Latest released commit: `436be59` (tag `desktop-v1.0.1`); later commits `9271161`, `74ba9bb` on `main` are content additions.
- Local build artifacts in `release/` may be stale; rebuild after fixes.
- `miguelhub-desktop` 1.0.1 was installed and running on this PC (PID seen earlier as 243426; check `ps -ef | grep miguelhub`).
- A stray `vite preview` process had been observed earlier; kill if still present.
- GitHub release workflow for `desktop-v1.0.1` was queued at last check; release assets may need verification.
- Do not operate the user's Windows PC or real Google account; verify on Linux and via builds/checks.
- Next release version: likely `1.0.2`; update `package.json`, `package-lock.json`, `rust-app/Cargo.toml`, `rust-app/Cargo.lock`, build web (`npm run build`), Rust Linux release + smoke test, `.deb`, Windows cross-build + NSIS installer, run checks, commit/push `main`, tag `desktop-v1.0.2`, and install locally if appropriate.

## What does not work right now

- Nothing known from the 1.0.2 fixes. Desktop audio and real Google sign-in
  were not listened to in a live WebKit session; they were verified with
  builds, unit tests, CSS/DOM checks, and the deployed database rules query.
