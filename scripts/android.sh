#!/usr/bin/env bash
# Copyright (C)2026 Robin L. M. Cheung, MBA. All rights reserved.
# Build the existing stamped release for ARM64 Android. Preview key stays outside the repo.
set -euo pipefail
cd "$(dirname "$0")/.."
v=v$(cat version.txt)
name="squash-arcade-$v"
out="$PWD/dist/$v"
test -s "$out/$name-web/index.html"
app=src-tauri/gen/android/app
config=src-tauri/release.json
export npm_config_cache="${npm_config_cache:-/tmp/npm}"
tauri_cli() { npm exec -y --package=@tauri-apps/cli@2.13.1 -- tauri "$@"; }
if [[ ! -f $app/build.gradle.kts ]]; then
  tauri_cli android init --skip-targets-install --ci --config "$config"
  tauri_cli icon public/icon-512.png
fi
node --input-type=module <<'JS'
import fs from 'node:fs';
const path = 'src-tauri/gen/android/app/src/main/AndroidManifest.xml';
let xml = fs.readFileSync(path, 'utf8');
for (const tag of [
  '<uses-permission android:name="android.permission.CAMERA" />',
  '<uses-feature android:name="android.hardware.camera.any" android:required="false" />',
  '<uses-feature android:name="android.hardware.camera" android:required="false" />',
  '<uses-feature android:name="android.hardware.camera.autofocus" android:required="false" />'
]) {
  if (!xml.includes(tag.split(' android:required')[0])) xml = xml.replace('<application', tag+'\n    <application');
}
fs.writeFileSync(path, xml);
JS
rustup target add aarch64-linux-android
tauri_cli android build --target aarch64 --apk --aab --ci --config "$config"

# Sign only the installable preview. The unsigned AAB needs the publisher's upload key.
tools=$(find "$ANDROID_HOME/build-tools" -mindepth 1 -maxdepth 1 -type d | sort -V | tail -1)
key="${ANDROID_USER_HOME:-$HOME/.android}/squash-preview.keystore"
if [[ ! -e $key ]]; then
  mkdir -p "$(dirname "$key")"
  (umask 077; keytool -genkeypair -keystore "$key" -alias preview -keyalg RSA -keysize 2048 \
    -validity 3650 -storepass android -keypass android -dname "CN=Squash Arcade Preview")
fi
apk="$out/$name-android.apk"
aab="$out/$name-android.aab"
symbols="$out/$name-android-native-debug-symbols.zip"
shopt -s nullglob
apks=("$app"/build/outputs/apk/universal/release/*release-unsigned.apk)
bundles=("$app"/build/outputs/bundle/universalRelease/*release.aab)
[[ ${#apks[@]} == 1 && ${#bundles[@]} == 1 ]]
"$tools/apksigner" sign --ks "$key" --ks-key-alias preview --ks-pass pass:android \
  --v4-signing-enabled false --out "$apk" "${apks[0]}"
"$tools/apksigner" verify "$apk"
cp "${bundles[0]}" "$aab"
unzip -tq "$aab"
(cd "$app/src/main/jniLibs" && zip -q "$symbols" arm64-v8a/libsquash_arcade_lib.so)
unzip -tq "$symbols"
for file in "$apk" "$aab" "$symbols"; do
  ln -sfn "$v/${file##*/}" "dist/${file##*/}"
  test -s "dist/${file##*/}"
done
