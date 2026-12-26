#!/bin/sh
# KeyBox macOS Universal Installer (KeyBox.app + kb CLI + AI Agent MCP wiring)
# Usage:
#   curl -fsSL https://www.talljack.me/keybox/install.sh | sh
#   curl -fsSL https://www.talljack.me/keybox/install.sh | sh -s -- --no-setup --no-launch

set -eu

VERSION="0.6.0"
EXPECTED_SHA256="19b148443ab7d3769e2d86ac345430c7178a3006d74fb6e9c20093d8c38a46e3"
DMG_NAME="KeyBox-${VERSION}-macOS.dmg"
PRIMARY_URL="https://www.talljack.me/downloads/keybox/${DMG_NAME}"
MIRROR_URL="https://github.com/Talljack/keybox-mcp/releases/download/v${VERSION}/${DMG_NAME}"

RUN_SETUP=1
LAUNCH_APP=1
for arg in "$@"; do
  case "$arg" in
    --no-setup) RUN_SETUP=0 ;;
    --no-launch) LAUNCH_APP=0 ;;
  esac
done

if [ "$(uname -s)" != "Darwin" ]; then
  echo "Error: KeyBox native installer supports macOS 14+ only." >&2
  exit 1
fi

MACOS_MAJOR="$(sw_vers -productVersion | cut -d. -f1)"
if [ "${MACOS_MAJOR:-0}" -lt 14 ]; then
  echo "Error: KeyBox requires macOS 14 (Sonoma) or newer (detected $(sw_vers -productVersion))." >&2
  exit 1
fi

TMP_DIR="$(mktemp -d)"
MOUNT_DIR="${TMP_DIR}/mnt"
DMG_FILE="${TMP_DIR}/${DMG_NAME}"

cleanup() {
  if [ -d "$MOUNT_DIR" ]; then
    hdiutil detach "$MOUNT_DIR" -quiet 2>/dev/null || hdiutil detach "$MOUNT_DIR" -force -quiet 2>/dev/null || true
  fi
  rm -rf "$TMP_DIR"
}
trap cleanup EXIT INT TERM

echo "==> Downloading KeyBox v${VERSION} (Apple-notarized Universal DMG)..."
if ! curl -fL --connect-timeout 10 --retry 2 -o "$DMG_FILE" "$PRIMARY_URL" 2>/dev/null; then
  echo "    Primary mirror unreachable, falling back to GitHub Releases..."
  curl -fL --connect-timeout 15 --retry 2 -o "$DMG_FILE" "$MIRROR_URL"
fi

ACTUAL_SHA256="$(shasum -a 256 "$DMG_FILE" | awk '{print $1}')"
if [ "$ACTUAL_SHA256" != "$EXPECTED_SHA256" ]; then
  echo "Error: SHA-256 verification failed!" >&2
  echo "  Expected: ${EXPECTED_SHA256}" >&2
  echo "  Actual:   ${ACTUAL_SHA256}" >&2
  exit 1
fi
echo "  ✓ Verified SHA-256 (${ACTUAL_SHA256})"

mkdir -p "$MOUNT_DIR"
hdiutil attach "$DMG_FILE" -nobrowse -readonly -mountpoint "$MOUNT_DIR" -quiet

INSTALL_DIR="/Applications"
if [ ! -w "$INSTALL_DIR" ]; then
  INSTALL_DIR="${HOME}/Applications"
  mkdir -p "$INSTALL_DIR"
fi
APP_DEST="${INSTALL_DIR}/KeyBox.app"

if pgrep -x "KeyBox" >/dev/null 2>&1; then
  pkill -x "KeyBox" || true
  sleep 0.4
fi

rm -rf "$APP_DEST"
cp -R "${MOUNT_DIR}/KeyBox.app" "$APP_DEST"
xattr -dr com.apple.quarantine "$APP_DEST" 2>/dev/null || true
echo "  ✓ Installed ${APP_DEST}"

BIN_DIR="${HOME}/.local/bin"
mkdir -p "$BIN_DIR"
ln -sf "${APP_DEST}/Contents/MacOS/kb" "${BIN_DIR}/kb"
echo "  ✓ Linked kb CLI -> ${BIN_DIR}/kb"

if [ "$LAUNCH_APP" -eq 1 ]; then
  open -a "$APP_DEST" || true
fi

if [ "$RUN_SETUP" -eq 1 ]; then
  echo ""
  "${APP_DEST}/Contents/MacOS/kb" setup || true
fi

echo ""
echo "KeyBox v${VERSION} is ready! (Press Option+K anywhere to open)"
case ":${PATH}:" in
  *":${BIN_DIR}:"*) ;;
  *)
    echo "Note: Add ~/.local/bin to your PATH if needed:"
    echo "  export PATH=\"\$HOME/.local/bin:\$PATH\""
    ;;
esac
echo "Install the universal AI Agent Skill:"
echo "  npx skills add Talljack/keybox-mcp"
