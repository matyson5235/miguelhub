#!/usr/bin/env bash
# Builds the Windows NSIS installer. Works on Linux (cross-compiling with
# mingw-w64 + NSIS) and on Windows (Git Bash + Rust + NSIS).
# Usage: rust-app/packaging/windows/build-installer.sh [path-to-exe]
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$SCRIPT_DIR/../../.." && pwd)"
RUST_DIR="$ROOT/rust-app"
OUT_DIR="$ROOT/release"

VERSION="$(sed -n 's/^version = "\(.*\)"$/\1/p' "$RUST_DIR/Cargo.toml" | head -n 1)"
if [[ -z "$VERSION" ]]; then
  echo "Could not read version from $RUST_DIR/Cargo.toml" >&2
  exit 1
fi

EXE="${1:-}"
if [[ -z "$EXE" ]]; then
  export PATH="$HOME/.cargo/bin:$PATH"
  case "$(uname -s)" in
    Linux)
      rustup target list --installed | grep -qx 'x86_64-pc-windows-gnu' || \
        rustup target add x86_64-pc-windows-gnu
      command -v x86_64-w64-mingw32-gcc >/dev/null || {
        echo "mingw-w64 is required to cross-compile the Windows build" >&2
        exit 1
      }
      (cd "$RUST_DIR" && cargo build --release --target x86_64-pc-windows-gnu)
      EXE="$RUST_DIR/target/x86_64-pc-windows-gnu/release/miguelhub-desktop.exe"
      ;;
    MINGW*|MSYS*|CYGWIN*|Windows_NT)
      (cd "$RUST_DIR" && cargo build --release)
      EXE="$RUST_DIR/target/release/miguelhub-desktop.exe"
      ;;
    *)
      echo "Unsupported host for Windows builds: $(uname -s)" >&2
      exit 1
      ;;
  esac
fi

if [[ ! -f "$EXE" ]]; then
  echo "Windows executable not found at $EXE" >&2
  exit 1
fi

EXE_DIR="$(cd "$(dirname "$EXE")" && pwd)"
EXE="$EXE_DIR/$(basename "$EXE")"

MAKENSIS="${MAKENSIS:-}"
if [[ -z "$MAKENSIS" ]]; then
  if command -v makensis >/dev/null 2>&1; then
    MAKENSIS="$(command -v makensis)"
  elif [[ -x "/c/Program Files (x86)/NSIS/makensis.exe" ]]; then
    MAKENSIS="/c/Program Files (x86)/NSIS/makensis.exe"
  elif [[ -x "/c/Program Files/NSIS/makensis.exe" ]]; then
    MAKENSIS="/c/Program Files/NSIS/makensis.exe"
  else
    echo "makensis (NSIS) is required; install NSIS or set MAKENSIS" >&2
    exit 1
  fi
fi

SOURCE_EXE="$EXE"
WEBVIEW2_LOADER="$RUST_DIR/WebView2Loader.dll"
ICON_FILE="$RUST_DIR/icons/icon.ico"
OUT_FILE="$OUT_DIR/MiguelHub-${VERSION}-windows-x64-setup.exe"

# Bundle Microsoft's small Evergreen WebView2 bootstrapper so the installer
# can install the runtime automatically when it is missing.
WEBVIEW2_BOOTSTRAPPER="${WEBVIEW2_BOOTSTRAPPER:-}"
if [[ -z "$WEBVIEW2_BOOTSTRAPPER" ]]; then
  BOOTSTRAPPER_DIR="$(mktemp -d)"
  trap 'rm -rf "$BOOTSTRAPPER_DIR"' EXIT
  WEBVIEW2_BOOTSTRAPPER="$BOOTSTRAPPER_DIR/MicrosoftEdgeWebview2Setup.exe"
  if ! curl -fsSL --retry 3 -o "$WEBVIEW2_BOOTSTRAPPER" 'https://go.microsoft.com/fwlink/p/?LinkId=2124703'; then
    echo "Could not download the Microsoft Edge WebView2 bootstrapper" >&2
    exit 1
  fi
fi
if [[ ! -f "$WEBVIEW2_BOOTSTRAPPER" ]]; then
  echo "WebView2 bootstrapper not found at $WEBVIEW2_BOOTSTRAPPER" >&2
  exit 1
fi

if command -v cygpath >/dev/null 2>&1; then
  SOURCE_EXE="$(cygpath -w -a "$SOURCE_EXE")"
  WEBVIEW2_LOADER="$(cygpath -w -a "$WEBVIEW2_LOADER")"
  WEBVIEW2_BOOTSTRAPPER="$(cygpath -w -a "$WEBVIEW2_BOOTSTRAPPER")"
  ICON_FILE="$(cygpath -w -a "$ICON_FILE")"
  OUT_FILE="$(cygpath -w -a "$OUT_FILE")"
fi

mkdir -p "$OUT_DIR"
"$MAKENSIS" -V2 \
  -DVERSION="$VERSION" \
  -DSOURCE_EXE="$SOURCE_EXE" \
  -DWEBVIEW2_LOADER="$WEBVIEW2_LOADER" \
  -DWEBVIEW2_BOOTSTRAPPER="$WEBVIEW2_BOOTSTRAPPER" \
  -DICON_FILE="$ICON_FILE" \
  -DOUTFILE="$OUT_FILE" \
  "$SCRIPT_DIR/installer.nsi"

echo "Built $OUT_FILE"
