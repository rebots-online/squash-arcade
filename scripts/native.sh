#!/usr/bin/env bash
# Build native packages from the exact web release already stamped by build_all.sh.
set -euo pipefail
cd "$(dirname "$0")/.."
# SQUASH_TOOLS can point to a trusted SDK directory on another host.
# Only auto-discover the managed workspace, never arbitrary sibling binaries.
tools=${SQUASH_TOOLS:-}
if [[ -z $tools && $PWD == /workspace/work/game ]]; then tools=/workspace/work; fi
if [[ -n $tools ]]; then
  tools=$(cd "$tools" && pwd) || { echo "Invalid SQUASH_TOOLS path" >&2; exit 1; }
fi
fail() { echo "$*" >&2; exit 1; }
require() { command -v "$1" >/dev/null || fail "Missing $1. $2"; }
if [[ -n $tools && -x $tools/cargo/bin/cargo ]] && ! command -v cargo >/dev/null; then
  export CARGO_HOME="${CARGO_HOME:-$tools/cargo}" RUSTUP_HOME="${RUSTUP_HOME:-$tools/rustup}"
fi
if [[ -n ${CARGO_HOME:-} ]]; then export PATH="$PATH:$CARGO_HOME/bin"; fi
for tool in node npm cargo rustc; do
  require "$tool" 'Install Node.js and stable Rust or set SQUASH_TOOLS.'
done
check_only=${2:-}
case "${1:-all}" in linux|windows|android|all) ;; *) fail 'Expected linux, windows, android or all' ;; esac
case "$check_only" in ''|--check) ;; *) fail 'Unknown option. Use --check for preflight.' ;; esac
if [[ $check_only != --check ]]; then
  v=v$(cat version.txt)
  name="squash-arcade-$v"
  out="dist/$v"
  [[ -s "$out/$name-web/index.html" ]] || fail "Run ./build_all.sh web first for $v"
  export npm_config_cache="${npm_config_cache:-/tmp/npm}"
  tauri_cli() { npm exec -y --package=@tauri-apps/cli@2.13.1 -- tauri "$@"; }
  tauri_cli icon public/icon-512.png
  node --input-type=module <<'JS'
import fs from 'node:fs';
const version = fs.readFileSync('version.txt','utf8').trim();
const [major,minor,stamp] = version.split('.').map(Number);
const semver = [major,minor,stamp].join('.');
const cargo = 'src-tauri/Cargo.toml';
const manifest = fs.readFileSync(cargo, 'utf8').replace(/^version = ".*"\n/m, '');
fs.writeFileSync(cargo, manifest.replace('[package]', '[package]\nversion = "'+semver+'"'));
fs.writeFileSync('src-tauri/release.json', JSON.stringify({
  version: semver,
  build: {frontendDist: '../dist/v'+version+'/squash-arcade-v'+version+'-web'},
  bundle: {android:{versionCode:major*100000+minor}}
}));
JS
  config=src-tauri/release.json
fi
publish_artifact() {
  local dest="$name-$2"
  test -s "$1"
  cp "$1" "$out/$dest"
  ln -sfn "$v/$dest" "dist/$dest"
  test -s "dist/$dest"
}
linux_build() {
  # appimagetool rejects private umasks inside the packaged filesystem.
  umask 022
  require pkg-config 'Install pkg-config and WebKitGTK 4.1 development files.'
  if [[ -n $tools && -d $tools/linuxroot ]] && ! pkg-config --exists webkit2gtk-4.1; then
    export SYSROOT="${SYSROOT:-$tools/linuxroot}"
  fi
  if [[ -n ${SYSROOT:-} ]]; then
    local lib="$SYSROOT/usr/lib/x86_64-linux-gnu"
    export PATH="$PATH:$SYSROOT/usr/bin"
    export PKG_CONFIG_PATH="${PKG_CONFIG_PATH:+$PKG_CONFIG_PATH:}$lib/pkgconfig:$SYSROOT/usr/share/pkgconfig"
    export PKG_CONFIG_SYSROOT_DIR="${PKG_CONFIG_SYSROOT_DIR:-$SYSROOT}"
    export LIBRARY_PATH="${LIBRARY_PATH:+$LIBRARY_PATH:}$lib"
    export LD_LIBRARY_PATH="${LD_LIBRARY_PATH:+$LD_LIBRARY_PATH:}$lib"
    export CARGO_PROFILE_RELEASE_OPT_LEVEL="${CARGO_PROFILE_RELEASE_OPT_LEVEL:-1}"
    export CARGO_PROFILE_RELEASE_DEBUG="${CARGO_PROFILE_RELEASE_DEBUG:-0}"
    if [[ -n $tools ]]; then
      export XDG_CACHE_HOME="${XDG_CACHE_HOME:-$tools/cache}" XDG_DATA_HOME="${XDG_DATA_HOME:-$tools/data}"
    fi
  fi
  pkg-config --exists webkit2gtk-4.1 || fail 'Install libwebkit2gtk-4.1-dev or point SYSROOT to its development tree.'
  if [[ $check_only == --check ]]; then echo 'Linux WebKitGTK available'; return; fi
  tauri_cli build --ci --config "$config" --no-bundle
  local ext format candidate failed=0
  for ext in deb rpm AppImage; do
    format=$(printf '%s' "$ext" | tr '[:upper:]' '[:lower:]')
    local -a bundle=(tauri_cli bundle --ci --config "$config" --bundles "$format")
    if [[ $ext == AppImage && -n ${SYSROOT:-} && -f scripts/linux-appimage.sh ]]; then
      bundle=(bash scripts/linux-appimage.sh)
    fi
    if "${bundle[@]}"; then
      candidate=$(find "${CARGO_TARGET_DIR:-src-tauri/target}/release/bundle" -name "*.$ext" -type f -printf '%T@ %p\n' | sort -nr | sed -n '1s/^[^ ]* //p')
      publish_artifact "$candidate" "linux.$ext"
      if [[ $ext == AppImage ]]; then scripts/appimage-parts.sh; fi
    else
      echo "Failed Linux $format packaging" >&2
      failed=1
    fi
  done
  return "$failed"
}
windows_build() {
  local target=x86_64-pc-windows-msvc
  local release="${CARGO_TARGET_DIR:-src-tauri/target}/$target/release"
  case "$(uname -s)" in
    MINGW*|MSYS*|CYGWIN*)
      if [[ $check_only == --check ]]; then require cl 'Run from a Visual Studio developer shell.'; return; fi
      tauri_cli build --ci --config "$config" --target "$target" --bundles nsis,msi
      publish_artifact "$(find "$release/bundle/msi" -name '*.msi' |head -1)" windows.msi
      ;;
    *)
      if [[ -n $tools && -d $tools/win-tools/usr ]]; then
        export WROOT="${WROOT:-$tools/win-tools/usr}"
        export CARGO_TARGET_DIR="${CARGO_TARGET_DIR:-$tools/win-target}" XDG_CACHE_HOME="${XDG_CACHE_HOME:-$tools/win-cache}"
      fi
      if [[ -n ${WROOT:-} ]]; then
        export PATH="$PATH:$WROOT/bin" NSISDIR="${NSISDIR:-$WROOT/share/nsis}"
      fi
      for tool in x86_64-w64-mingw32-gcc x86_64-w64-mingw32-windres makensis; do
        require "$tool" 'Install MinGW-w64 and NSIS or set WROOT.'
      done
      [[ -d $(rustc --print target-libdir --target x86_64-pc-windows-gnu) ]] || fail 'Run rustup target add x86_64-pc-windows-gnu.'
      [[ -f scripts/windows-cross.sh ]] || fail 'Missing scripts/windows-cross.sh. Restore the Windows packaging script.'
      if [[ $check_only == --check ]]; then echo 'Windows cross tools available'; return; fi
      bash scripts/windows-cross.sh
      return
      ;;
  esac
  publish_artifact "$release/squash-arcade.exe" windows.exe
  publish_artifact "$(find "$release/bundle/nsis" -name '*setup.exe' |head -1)" windows-setup.exe
  case "$(uname -s)" in
    MINGW*|MSYS*|CYGWIN*)
      node scripts/store-package.mjs "$release/squash-arcade.exe" "$out/$name-windows.msix"
      test -s "$out/$name-windows.msix"
      ln -sfn "$v/$name-windows.msix" "dist/$name-windows.msix"
      ;;
  esac
}
android_build() {
  export ANDROID_HOME="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-}}"
  export NDK_HOME="${NDK_HOME:-${ANDROID_NDK_HOME:-}}"
  if [[ -n $tools && -d $tools/android/sdk ]]; then
    local a="$tools/android"
    export JAVA_HOME="${JAVA_HOME:-$a/usr/lib/jvm/java-21-openjdk-amd64}"
    export ANDROID_HOME="${ANDROID_HOME:-$a/sdk}"
    export NDK_HOME="${NDK_HOME:-$a/android-ndk-r27c}"
    export ANDROID_USER_HOME="${ANDROID_USER_HOME:-$a/.android}" GRADLE_USER_HOME="${GRADLE_USER_HOME:-$a/.gradle}"
    export PATH="$PATH:$a/cmdline-tools/bin:$ANDROID_HOME/platform-tools"
    export CARGO_BUILD_JOBS="${CARGO_BUILD_JOBS:-2}"
  fi
  if [[ -n ${JAVA_HOME:-} ]]; then export PATH="$JAVA_HOME/bin:$PATH"; fi
  require javac 'Set JAVA_HOME to a JDK 17 or later installation.'
  [[ -d ${ANDROID_HOME:-} ]] || fail 'Set ANDROID_HOME to the Android SDK directory.'
  [[ -f ${NDK_HOME:-}/source.properties ]] || fail 'Set NDK_HOME to the installed Android NDK directory.'
  [[ -d $(rustc --print target-libdir --target aarch64-linux-android) ]] || fail 'Run rustup target add aarch64-linux-android.'
  [[ -f scripts/android.sh ]] || fail 'Missing scripts/android.sh. Restore the Android packaging script.'
  if [[ $check_only == --check ]]; then echo 'Android SDK and NDK available'; return; fi
  bash scripts/android.sh
}
case "${1:-all}" in
  linux) linux_build ;;
  windows) windows_build ;;
  android) android_build ;;
  all)
    case "$(uname -s)" in
      MINGW*|MSYS*|CYGWIN*) windows_build ;;
      *)
        failures=()
        for target in linux windows android; do
          set +e
          (set -e; "${target}_build")
          status=$?
          set -e
          if ((status)); then failures+=("$target"); fi
        done
        if ((${#failures[@]})); then echo "Failed targets: ${failures[*]}" >&2; exit 1; fi
        ;;
    esac ;;
  *) echo 'Expected linux, windows, android or all' >&2; exit 2 ;;
esac
