# Miguel Hub Desktop (portable)

Extract the zip anywhere. Run `miguelhub-desktop.exe`.

Files:
- `miguelhub-desktop.exe`
- `WebView2Loader.dll`
- `window.html`

The app loads `window.html` from the same folder as the exe.

## Build the portable zip

Run from the repo root:
```
powershell -NoProfile -ExecutionPolicy Bypass -Command "& { $p = 'wix\zip.ps1'; & $p 'rust-target\release' 'dist\MiguelHub-portable.zip' }"
```

Output: `dist\MiguelHub-portable.zip`

## Installable app

This repo no longer builds the WiX MSI. The MSI path is on hold. The current deliverable is the portable zip in `dist/MiguelHub-portable.zip`.

## Catalog

The vault ships 100,000+ fictional meme tracks (Neck Hurt, Miguel Funk, Misery and close
variants) plus a dedicated **Misery × Neck Hurt** crate (starting with z7's
`MISERY + (SLOWED) NECK HURT REMIX`). The crate is an overlay:
tracks stay in their original genre folder and also surface in `src/data/curated-folders.ts`, so no
video is listed twice.

```bash
npm run catalog:check           # stale overlay check + strict meme gate for the crate
npm run catalog:build:mn        # regenerate the overlay from tracks.ts
npm run catalog:validate        # report off-vibe entries across the whole catalog
```

Growth plan and the meme-only gate: [docs/ADDING-10K-TRACKS.md](docs/ADDING-10K-TRACKS.md).
