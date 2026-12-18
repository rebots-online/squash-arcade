#!/usr/bin/env bash
# Build native packages from the exact web release already stamped by build_all.sh.
set -euo pipefail
cd "$(dirname "$0")/.."
v=v$(cat version.txt)
name="squash-arcade-$v"
out="dist/$v"
test -s "$out/$name-web/index.html"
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
  tauri_cli build --ci --config "$config" --no-bundle
  local ext format candidate failed=0
  for ext in deb rpm AppImage; do
    format=$(printf '%s' "$ext" | tr '[:upper:]' '[:lower:]')
    if tauri_cli bundle --ci --config "$config" --bundles "$format"; then
      candidate=$(find src-tauri/target/release/bundle -name "*.$ext" -type f -printf '%T@ %p\n' | sort -nr | sed -n '1s/^[^ ]* //p')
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
  local release=src-tauri/target/$target/release
  case "$(uname -s)" in
    MINGW*|MSYS*|CYGWIN*)
      tauri_cli build --ci --config "$config" --target "$target" --bundles nsis,msi
      publish_artifact "$(find "$release/bundle/msi" -name '*.msi' |head -1)" windows.msi
      ;;
    *)
      tauri_cli build --ci --config "$config" --target "$target" --runner cargo-xwin --bundles nsis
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
  local app=src-tauri/gen/android/app
  if [[ ! -f $app/build.gradle.kts ]]; then
    tauri_cli android init --ci
    tauri_cli icon public/icon-512.png
  fi
  node --input-type=module <<'JS'
import fs from 'node:fs';
const manifest='src-tauri/gen/android/app/src/main/AndroidManifest.xml';
const xml=fs.readFileSync(manifest,'utf8');
if (!xml.includes('android.permission.CAMERA')) {
  fs.writeFileSync(manifest,xml.replace('<application',`<uses-permission android:name="android.permission.CAMERA" />
    <uses-feature android:name="android.hardware.camera.any" android:required="false" />
    <application`));
}
JS
  tauri_cli android build --ci --apk --aab --config "$config"
  for ext in apk aab; do
    publish_artifact "$(find "$app/build/outputs" -iname "*release*.$ext" |head -1)" "android.$ext"
  done
  local archive="$PWD/$out/$name-android-native-debug-symbols.zip"
  (cd "$app/src/main/jniLibs" && zip -q "$archive" */libsquash_arcade_lib.so)
  test -s "$archive"
  ln -sfn "$v/${archive##*/}" "dist/${archive##*/}"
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
