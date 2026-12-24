#!/usr/bin/env bash
# Copyright (C)2026 Robin L. M. Cheung, MBA. All rights reserved.
# Build the existing stamped release for ARM64 Android. Signing keys stay outside the repo.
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
if (xml !== fs.readFileSync(path, 'utf8')) fs.writeFileSync(path, xml);
// AGP needs the same NDK as Rust to strip the packaged library. The template's
// global keepDebugSymbols patterns can leak into release builds under AGP 9.
const gradle = 'src-tauri/gen/android/app/build.gradle.kts';
const original = fs.readFileSync(gradle, 'utf8');
// Tauri regenerates tauri.properties with numeric semver. Keep versionCode
// under Tauri's control, and use the complete web stamp for both APK and AAB.
const stamp = fs.readFileSync('version.txt', 'utf8').trim();
if (!/^\d+\.\d+\.\d{5}$/.test(stamp)) throw new Error('Invalid release stamp');
let script = original.replace(/^ +jniLibs\.keepDebugSymbols\.add\(.*\)\n/gm, '');
const versionField = /^( +)versionName\s*=.*$/gm;
if (script.match(versionField)?.length !== 1) throw new Error('Expected one Gradle versionName');
script = script.replace(versionField, (_, indent) => indent + 'versionName = "v' + stamp + '"');
if (!script.includes('ndkPath =')) {
  script = script.replace('android {', 'android {\n    ndkPath = System.getenv("NDK_HOME")');
}
const revision = fs.readFileSync(process.env.NDK_HOME+'/source.properties', 'utf8')
  .match(/^Pkg\.Revision\s*=\s*([0-9.]+)/m)?.[1];
if (!revision) throw new Error('NDK revision unavailable');
script = script.replace(/^    ndkVersion = ".*"\n/m, '')
  .replace('android {', 'android {\n    ndkVersion = "'+revision+'"');
if (script !== original) fs.writeFileSync(gradle, script);
JS
rustup target add aarch64-linux-android
tauri_cli android build --target aarch64 --apk --aab --ci --config "$config"

tools=$(find "$ANDROID_HOME/build-tools" -mindepth 1 -maxdepth 1 -type d | sort -V | tail -1)
# ANDROID_UNSIGNED=1 packages without the production key and says so in the name.
suffix=android
if [[ ${ANDROID_UNSIGNED:-0} == 1 ]]; then suffix=android-unsigned; fi
signing="${ANDROID_SIGNING_DIR:-${ADMIN_MANUAL_HOME:-$HOME/Admin-Manual}/CREDENTIALS/PlayStore}"
if [[ -z ${ANDROID_SIGNING_DIR:-} && -z ${ADMIN_MANUAL_HOME:-} && ! -d $signing && -d /workspace/Admin-Manual/CREDENTIALS/PlayStore ]]; then
  signing=/workspace/Admin-Manual/CREDENTIALS/PlayStore
fi
apk="$out/$name-$suffix.apk"
aab="$out/$name-$suffix.aab"
symbols="$out/$name-android-native-debug-symbols.zip"
shopt -s nullglob
apks=("$app"/build/outputs/apk/universal/release/*release-unsigned.apk)
bundles=("$app"/build/outputs/bundle/universalRelease/*release.aab)
[[ ${#apks[@]} == 1 && ${#bundles[@]} == 1 ]]
if [[ $suffix == android ]]; then
  node scripts/android-sign.mjs "$signing" "$tools" "${apks[0]}" "${bundles[0]}" "$apk" "$aab"
else
  cp "${apks[0]}" "$apk"
  cp "${bundles[0]}" "$aab"
fi
unzip -tq "$aab"
(cd "$app/src/main/jniLibs" && zip -q "$symbols" arm64-v8a/libsquash_arcade_lib.so)
unzip -tq "$symbols"
for file in "$apk" "$aab" "$symbols"; do
  ln -sfn "$v/${file##*/}" "dist/${file##*/}"
  test -s "dist/${file##*/}"
done
scripts/android-verify.sh "$v"
