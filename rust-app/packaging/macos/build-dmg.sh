#!/usr/bin/env bash
# Builds a macOS .app bundle and .dmg. Must run on macOS.
# Usage: rust-app/packaging/macos/build-dmg.sh
set -euo pipefail

if [[ "$(uname -s)" != "Darwin" ]]; then
  echo "macOS packages must be built on a Mac (or the GitHub Actions macOS runner)." >&2
  exit 1
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$SCRIPT_DIR/../../.." && pwd)"
RUST_DIR="$ROOT/rust-app"
OUT_DIR="$ROOT/release"

VERSION="$(sed -n 's/^version = "\(.*\)"$/\1/p' "$RUST_DIR/Cargo.toml" | head -n 1)"
ARCH="$(uname -m)"
export PATH="$HOME/.cargo/bin:$PATH"

(cd "$RUST_DIR" && cargo build --release)
BIN="$RUST_DIR/target/release/miguelhub-desktop"

APP_DIR="$OUT_DIR/Miguel Hub.app"
CONTENTS="$APP_DIR/Contents"
rm -rf "$APP_DIR"
mkdir -p "$CONTENTS/MacOS" "$CONTENTS/Resources"

install -m 0755 "$BIN" "$CONTENTS/MacOS/miguelhub-desktop"
sed "s/__VERSION__/$VERSION/g" "$SCRIPT_DIR/Info.plist.template" > "$CONTENTS/Info.plist"
printf 'APPL????' > "$CONTENTS/PkgInfo"

ICONSET="$OUT_DIR/AppIcon.iconset"
rm -rf "$ICONSET"
mkdir -p "$ICONSET"
for size in 16 32 128 256 512; do
  src="$RUST_DIR/icons/icon-$size.png"
  [[ -f "$src" ]] || continue
  cp "$src" "$ICONSET/icon_${size}x${size}.png"
  double=$((size * 2))
  if [[ -f "$RUST_DIR/icons/icon-$double.png" ]]; then
    cp "$RUST_DIR/icons/icon-$double.png" "$ICONSET/icon_${size}x${size}@2x.png"
  else
    sips -z "$double" "$double" "$src" --out "$ICONSET/icon_${size}x${size}@2x.png" >/dev/null
  fi
done
iconutil -c icns "$ICONSET" -o "$CONTENTS/Resources/icon.icns"
rm -rf "$ICONSET"

codesign --force --deep --sign - "$APP_DIR" >/dev/null 2>&1 || true

DMG="$OUT_DIR/MiguelHub-${VERSION}-macos-${ARCH}.dmg"
rm -f "$DMG"
hdiutil create -volname "Miguel Hub" -srcfolder "$APP_DIR" -ov -format UDZO "$DMG" >/dev/null
echo "Built $DMG"
