# Miguel Hub

Meme, brainrot and funk vault — web app plus an installable Rust desktop app.

## Web app

```sh
npm ci
npm run dev       # local dev server
npm run build     # static bundle in dist/
npm test
```

## Desktop app (Rust)

The desktop app embeds the built `dist/` bundle and runs it in a native
WebKitGTK/WebView2/WKWebView window. See
[rust-app/README.md](rust-app/README.md) for build and packaging details.

Installers are built by
`.github/workflows/desktop-release.yml` and attached to GitHub Releases when a
`desktop-v*` tag is pushed. To build locally from the repo root:

```sh
npm ci && npm run build
rust-app/packaging/linux/build-deb.sh            # Linux .deb -> release/
rust-app/packaging/windows/build-installer.sh    # Windows setup .exe -> release/
rust-app/packaging/macos/build-dmg.sh            # macOS .dmg (run on macOS)
```

The repo is small (~9 MB), so installers are published as release assets
rather than stored in git or git-lfs.

## Catalog

The web vault ships 23,000+ real YouTube videos across 14 folders, with a dedicated **Misery × Neck Hurt** crate (starting with z7's
`MISERY + (SLOWED) NECK HURT REMIX`). The crate is an overlay:
tracks stay in their original genre folder and also surface in `src/data/curated-folders.ts`, so no
video is listed twice.

```bash
npm run catalog:check           # stale overlay check + strict meme gate for the crate
npm run catalog:build:mn        # regenerate the overlay from tracks.ts
npm run catalog:validate        # report off-vibe entries across the whole catalog
```

Growth plan and the meme-only gate: [docs/ADDING-10K-TRACKS.md](docs/ADDING-10K-TRACKS.md).

## Sharing & Spotify export

Favorites can be shared with a link (`?favorites=...`) from the toolbar. Any
track card, your favorites list, or a shared favorites list can be exported to a
new Spotify playlist. Spotify login uses PKCE and needs a public Spotify
Developer client ID in `VITE_SPOTIFY_CLIENT_ID` (or a runtime
`spotify-config.json`); see [docs/SPOTIFY-EXPORT.md](docs/SPOTIFY-EXPORT.md).
