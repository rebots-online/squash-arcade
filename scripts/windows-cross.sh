#!/usr/bin/env bash
# Cross-build the stamped web game for 64-bit Windows with MinGW-w64 and NSIS.
set -euo pipefail
cd "$(dirname "$0")/.."
target=x86_64-pc-windows-gnu
export CARGO_TARGET_DIR="${CARGO_TARGET_DIR:-$PWD/src-tauri/target}"
export CARGO_BUILD_JOBS="${CARGO_BUILD_JOBS:-2}"
export CARGO_TARGET_X86_64_PC_WINDOWS_GNU_LINKER=x86_64-w64-mingw32-gcc
release="$CARGO_TARGET_DIR/$target/release"
archive_tool=7z
if [[ -n ${WROOT:-} && -x $WROOT/lib/7zip/7z ]]; then archive_tool="$WROOT/lib/7zip/7z"; fi
command -v "$archive_tool" >/dev/null || { echo "Install 7zip to verify NSIS contents" >&2; exit 1; }
v=v$(cat version.txt)
base="squash-arcade-$v-windows"
out="$PWD/dist/$v"
config=src-tauri/release.json
test -s "$out/squash-arcade-$v-web/index.html"
semver=$(node -p "require('./$config').version")
npm exec -y --package=@tauri-apps/cli@2.13.1 -- tauri build --ci --config "$config" --target "$target" --bundles nsis
test -s "$release/WebView2Loader.dll"
test -s "$release/squash-arcade.exe"
# GNU WebView2 uses a companion DLL. The portable single file extracts both
# into NSIS's private temporary folder and waits for the game to exit.
makensis -V2 "-DRELEASE=$release" "-DDEST=$out/$base.exe" "-DVERSION=$semver" "-DDISPLAY_VERSION=$v" \
  "-DICON=$PWD/src-tauri/icons/icon.ico" scripts/windows-portable.nsi
installer=$(find "$release/bundle/nsis" -name "*${semver}*setup.exe" -type f -print -quit)
test -s "$installer"
cp "$installer" "$out/$base-setup.exe"
for file in "$base.exe" "$base-setup.exe"; do
  test -s "$out/$file"
  for payload in squash-arcade.exe WebView2Loader.dll; do
    "$archive_tool" x -so -r "$out/$file" "$payload" | node scripts/windows-verify.mjs "$release/$payload" "$file"
  done
  echo "$file verified against the game executable and WebView2 loader"
  ln -sfn "$v/$file" "dist/$file"
  test -s "dist/$file"
done
