#!/usr/bin/env bash
# Debian 13 x86_64 with WebKitGTK installed into a writable local sysroot.
set -euo pipefail
cd "$(dirname "$0")/.."
: "${SYSROOT:?Set SYSROOT to the local Linux SDK root}"
# Resolve GTK schemas and modules against the host when bundling, while
# keeping the alternate development files and libraries available.
unset PKG_CONFIG_SYSROOT_DIR
export NO_STRIP=1
umask 022
bundle="$PWD/src-tauri/target/release/bundle/appimage"
mkdir -p "$bundle"
export bundle
node --input-type=module <<'JS'
import fs from 'node:fs';
const config = JSON.parse(fs.readFileSync('src-tauri/release.json', 'utf8'));
const webkit = '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1';
config.bundle.linux = {appimage: {
  bundleMediaFramework: false,
  files: {[webkit]: process.env.SYSROOT + webkit}
}};
fs.writeFileSync(process.env.bundle + '/sysroot.json', JSON.stringify(config));
JS
npm exec -y --package=@tauri-apps/cli@2.13.1 -- tauri bundle --ci \
  --config "$bundle/sysroot.json" --bundles appimage
app="$bundle/Squash Arcade.AppDir"
lib="$app/usr/lib"
multiarch=usr/lib/x86_64-linux-gnu
test -x "$lib/x86_64-linux-gnu/webkit2gtk-4.1/WebKitWebProcess"
cp -L "$SYSROOT/$multiarch/libGLESv2.so.2" "$lib/"
mkdir -p "$lib/gstreamer-1.0"
for plugin in app autodetect audioconvert audioresample pulseaudio video4linux2 videoconvertscale videotestsrc coreelements typefindfunctions playback audiotestsrc volume audiofx debugutilsbad subenc; do
  cp "/$multiarch/gstreamer-1.0/libgst$plugin.so" "$lib/gstreamer-1.0/"
done
cp "/$multiarch/gstreamer1.0/gstreamer-1.0/gst-plugin-scanner" "$app/usr/bin/"
sed -i '/^exec /i export GST_PLUGIN_SCANNER="$this_dir/usr/bin/gst-plugin-scanner"' "$app/AppRun"
for pkg in libgles2 gstreamer1.0-plugins-good gstreamer1.0-plugins-base gstreamer1.0-plugins-bad libgstreamer1.0-0 libwebkit2gtk-4.1-0 libjavascriptcoregtk-4.1-0; do
  doc="usr/share/doc/$pkg"
  mkdir -p "$app/$doc"
  source="/$doc/copyright"
  if [[ ! -e "$source" ]]; then source="$SYSROOT/$doc/copyright"; fi
  cp -L "$source" "$app/$doc/"
done
chmod -R a+rX "$app"
export LDAI_OUTPUT="$bundle/squash-arcade-v$(cat version.txt)-linux.AppImage"
"$bundle/tools/linuxdeploy-plugin-appimage.AppImage" --appimage-extract-and-run --appdir "$app"
test -x "$LDAI_OUTPUT"
