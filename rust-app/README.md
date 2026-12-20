# Miguel Hub Desktop (Rust)

Native desktop app for Miguel Hub. The compiled web app is embedded in the
executable and served on a loopback-only port to a Tao/Wry window, so the
installed app runs offline without a separate web server or `window.html`
file next to the binary.

## Features

- Native window (Wry + Tao) with a bundled copy of the web app.
- Works from the Start Menu, app launcher, or `miguelhub-desktop` command.
- External links open in the default browser; downloads from WAV export are
  saved to `~/Downloads` (override with `MIGUELHUB_DOWNLOAD_DIR`).
- `--smoke-test` verifies the embedded asset server and JS bundle without
  opening a window.
- `--help` and `--version` print CLI information.

## Requirements

- **Web app:** build `dist/` from the repository root before building Rust:
  ```sh
  npm ci
  npm run build
  ```
- **Rust:** stable toolchain (`cargo`, `rustc`).
- **Linux:** `libwebkit2gtk-4.1-dev`, `libgtk-3-dev`, `libsoup-3.0-dev`,
  `dpkg-deb`, `fakeroot`. The `.deb` depends on GStreamer media plugins
  (`gstreamer1.0-plugins-base`, `-good`, `-bad`, `gstreamer1.0-libav`) so
  YouTube video plays inside WebKitGTK.
- **Windows:** MSVC or GNU Rust toolchain, NSIS (`makensis`) for the installer.
  WebView2 Runtime is required at runtime (included with Windows 11 and recent
  Windows 10; the installer bundles Microsoft's WebView2 bootstrapper and
  installs it automatically when missing).
- **macOS:** Xcode command line tools for `iconutil` and `hdiutil`.

## Build and test

```sh
cd rust-app
cargo test
cargo clippy --all-targets -- -D warnings
cargo build --release
./target/release/miguelhub-desktop --smoke-test
```

## Package installers

| Platform | Command (from repo root) | Output |
| --- | --- | --- |
| Linux | `rust-app/packaging/linux/build-deb.sh` | `release/MiguelHub-1.0.0-linux-x64.deb` |
| Windows | `rust-app/packaging/windows/build-installer.sh` | `release/MiguelHub-1.0.0-windows-x64-setup.exe` |
| macOS | `rust-app/packaging/macos/build-dmg.sh` | `release/MiguelHub-1.0.0-macos-<arch>.dmg` |

On Linux the Windows installer script cross-compiles with
`x86_64-pc-windows-gnu` + `mingw-w64` + `nsis`. On Windows run it from Git
Bash after `cargo build --release` (or let the script build).

Install on Linux:

```sh
sudo apt install ./release/MiguelHub-1.0.0-linux-x64.deb
miguelhub-desktop
```

On Windows, run the `-setup.exe` installer (installs per-user, creates Start
Menu and desktop shortcuts, and appears in Installed Apps). On macOS, open the
`.dmg` and drag Miguel Hub to Applications.

## GitHub release

`.github/workflows/desktop-release.yml` builds the Linux `.deb`, Windows
`.exe` installer, and macOS `.dmg` on GitHub runners and attaches them to a
GitHub Release when a `desktop-v*` tag is pushed (or when run manually with the
**Desktop release** workflow). Binaries live in GitHub Releases rather than
git history, so the repository stays small and git-lfs is not needed. Repo size
before packaging is around 9 MB, well under GitHub's 100 MB file limit.

```sh
git tag desktop-v1.0.0
git push origin desktop-v1.0.0
```
