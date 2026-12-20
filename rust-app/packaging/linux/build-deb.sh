#!/usr/bin/env bash
# Builds a Debian package for Miguel Hub Desktop from the release binary.
# Usage: rust-app/packaging/linux/build-deb.sh [path-to-binary]
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$SCRIPT_DIR/../../.." && pwd)"
RUST_DIR="$ROOT/rust-app"
OUT_DIR="$ROOT/release"
BINARY="${1:-$RUST_DIR/target/release/miguelhub-desktop}"

VERSION="$(sed -n 's/^version = "\(.*\)"$/\1/p' "$RUST_DIR/Cargo.toml" | head -n 1)"
if [[ -z "$VERSION" ]]; then
  echo "Could not read version from $RUST_DIR/Cargo.toml" >&2
  exit 1
fi

if [[ ! -x "$BINARY" ]]; then
  echo "Release binary not found at $BINARY" >&2
  echo "Build it first with: (cd rust-app && cargo build --release)" >&2
  exit 1
fi

command -v dpkg-deb >/dev/null || { echo "dpkg-deb is required" >&2; exit 1; }

STAGE="$(mktemp -d)"
trap 'rm -rf "$STAGE"' EXIT

install -d "$STAGE/DEBIAN" \
  "$STAGE/usr/bin" \
  "$STAGE/usr/share/applications" \
  "$STAGE/usr/share/doc/miguelhub-desktop"

install -m 0755 "$BINARY" "$STAGE/usr/bin/miguelhub-desktop"
install -m 0644 "$SCRIPT_DIR/miguelhub-desktop.desktop" "$STAGE/usr/share/applications/miguelhub-desktop.desktop"
install -m 0644 "$RUST_DIR/README.md" "$STAGE/usr/share/doc/miguelhub-desktop/README.md"

for size in 16 32 48 64 128 256 512; do
  icon="$RUST_DIR/icons/icon-$size.png"
  if [[ -f "$icon" ]]; then
    install -d "$STAGE/usr/share/icons/hicolor/${size}x${size}/apps"
    install -m 0644 "$icon" "$STAGE/usr/share/icons/hicolor/${size}x${size}/apps/miguelhub-desktop.png"
  fi
done

cat > "$STAGE/usr/share/doc/miguelhub-desktop/copyright" <<'EOF'
Format: https://www.debian.org/doc/packaging-manuals/copyright-format/1.0/
Upstream-Name: Miguel Hub Desktop
Source: https://github.com/matyson5235/miguelhub

Files: *
Copyright: 2026 matyson5235
License: MIT
 Permission is hereby granted, free of charge, to any person obtaining a copy
 of this software and associated documentation files (the "Software"), to deal
 in the Software without restriction, including without limitation the rights
 to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:
 .
 The above copyright notice and this permission notice shall be included in all
 copies or substantial portions of the Software.
 .
 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 SOFTWARE.
EOF

INSTALLED_SIZE="$(du -sk "$STAGE/usr" | cut -f1)"

cat > "$STAGE/DEBIAN/control" <<EOF
Package: miguelhub-desktop
Version: $VERSION
Section: sound
Priority: optional
Architecture: amd64
Maintainer: matyson5235 <matyson5235@gmail.com>
Installed-Size: $INSTALLED_SIZE
Depends: libwebkit2gtk-4.1-0, libgtk-3-0t64 | libgtk-3-0, libsoup-3.0-0 | libsoup-3.0-0t64, libjavascriptcoregtk-4.1-0, gstreamer1.0-plugins-base, gstreamer1.0-plugins-good, gstreamer1.0-plugins-bad, gstreamer1.0-libav
Homepage: https://github.com/matyson5235/miguelhub
Description: Miguel Hub desktop app
 Native desktop app for the Miguel Hub meme, brainrot and funk vault.
 The web app is bundled inside the executable and loads from a local
 loopback server in a native WebKitGTK window.
EOF

mkdir -p "$OUT_DIR"
OUT_FILE="$OUT_DIR/MiguelHub-${VERSION}-linux-x64.deb"
dpkg-deb --root-owner-group --build "$STAGE" "$OUT_FILE" >/dev/null
echo "Built $OUT_FILE"
