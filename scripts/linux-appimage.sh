#!/usr/bin/env bash
# Debian 13 x86_64 with WebKitGTK installed into a writable local sysroot.
set -euo pipefail
cd "$(dirname "$0")/.."
v=v$(cat version.txt)
release="$(realpath "${CARGO_TARGET_DIR:-src-tauri/target}")/release"
bundle="$release/bundle/appimage"
app="$bundle/Squash Arcade.AppDir"
lib="$app/usr/lib"
multiarch=usr/lib/x86_64-linux-gnu
test -x "$release/squash-arcade"
test -s "dist/$v/squash-arcade-$v-web/index.html"
# Only cache linuxdeploy's runtime. The product itself is always replaced.
if [[ ! -x "$app/AppRun.wrapped" || ! -x "$bundle/tools/linuxdeploy-plugin-appimage.AppImage" ||
      ! -s "$lib/libwebkit2gtk-4.1.so.0" || ! -x "$lib/x86_64-linux-gnu/webkit2gtk-4.1/WebKitWebProcess" ]]; then
# Resolve GTK schemas and modules against the host when bundling, while
# keeping the alternate development files and libraries available.
unset PKG_CONFIG_SYSROOT_DIR
export NO_STRIP=1
umask 022

mkdir -p "$bundle"
export bundle
node --input-type=module <<'JS'
import fs from 'node:fs';
const config = JSON.parse(fs.readFileSync('src-tauri/release.json', 'utf8'));
const webkit = '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1';
config.bundle.linux = {appimage: {
  bundleMediaFramework: false,
  files: {[webkit]: (process.env.SYSROOT || '') + webkit}
}};
fs.writeFileSync(process.env.bundle + '/sysroot.json', JSON.stringify(config));
JS
npm exec -y --package=@tauri-apps/cli@2.13.1 -- tauri bundle --ci \
  --config "$bundle/sysroot.json" --bundles appimage
fi
umask 022
test -x "$lib/x86_64-linux-gnu/webkit2gtk-4.1/WebKitWebProcess"
install -m 755 "$release/squash-arcade" "$app/usr/bin/squash-arcade"
cmp "$release/squash-arcade" "$app/usr/bin/squash-arcade"
for size in 32x32 128x128 256x256@2; do
  icon=${size/256x256@2/128x128@2x}
  install -Dm644 "src-tauri/icons/$icon.png" "$app/usr/share/icons/hicolor/$size/apps/squash-arcade.png"
done
install -m644 src-tauri/icons/128x128@2x.png "$app/Squash Arcade.png"
desktop="$app/usr/share/applications/Squash Arcade.desktop"
sed -i '/^X-AppImage-Version=/d' "$desktop"
printf 'X-AppImage-Version=%s\n' "$v" >> "$desktop"
# Keep the Debian provider and consumer together, even when the host exports
# an older GPG_ERROR_1.0 implementation under the same soname.
for soname in libgcrypt.so.20 libgpg-error.so.0; do
  install -m644 "/$multiarch/$soname" "$lib/$soname"
done
cp -L "${SYSROOT:-}/$multiarch/libGLESv2.so.2" "$lib/"
mkdir -p "$lib/gstreamer-1.0"
for plugin in app autodetect audioconvert audioresample pulseaudio video4linux2 videoconvertscale videotestsrc coreelements typefindfunctions playback audiotestsrc volume audiofx debugutilsbad subenc; do
  cp "/$multiarch/gstreamer-1.0/libgst$plugin.so" "$lib/gstreamer-1.0/"
done
cp "/$multiarch/gstreamer1.0/gstreamer-1.0/gst-plugin-scanner" "$app/usr/bin/"
cat > "$app/AppRun" <<'LAUNCH'
#!/usr/bin/env bash
set -e
this_dir="$(readlink -f "$(dirname "$0")")"
export APPDIR="$this_dir"
export LD_LIBRARY_PATH="$this_dir/usr/lib${LD_LIBRARY_PATH:+:$LD_LIBRARY_PATH}"
export GST_PLUGIN_SCANNER="$this_dir/usr/bin/gst-plugin-scanner"
source "$this_dir/apprun-hooks/linuxdeploy-plugin-gtk.sh"
exec "$this_dir/AppRun.wrapped" "$@"
LAUNCH
chmod 755 "$app/AppRun"
resolution=$(LD_LIBRARY_PATH="$lib${LD_LIBRARY_PATH:+:$LD_LIBRARY_PATH}" ldd -r "$app/usr/bin/squash-arcade" 2>&1)
for soname in libgcrypt.so.20 libgpg-error.so.0; do
  [[ $resolution == *"$soname => $lib/$soname "* ]] || { echo "$resolution" >&2; exit 1; }
done
if [[ $resolution == *'not found'* || $resolution == *'undefined symbol'* ]]; then
  echo "$resolution" >&2
  exit 1
fi
for pkg in libgcrypt20 libgpg-error0 libgles2 gstreamer1.0-plugins-good gstreamer1.0-plugins-base gstreamer1.0-plugins-bad libgstreamer1.0-0 libwebkit2gtk-4.1-0 libjavascriptcoregtk-4.1-0; do
  doc="usr/share/doc/$pkg"
  mkdir -p "$app/$doc"
  source="/$doc/copyright"
  if [[ ! -e "$source" ]]; then source="${SYSROOT:-}/$doc/copyright"; fi
  cp -L "$source" "$app/$doc/"
done
chmod -R a+rX "$app"
export LDAI_OUTPUT="$PWD/dist/$v/squash-arcade-$v-linux.AppImage"
[[ ! -e "$LDAI_OUTPUT" ]] || { echo "Release already exists: $LDAI_OUTPUT" >&2; exit 1; }
"$bundle/tools/linuxdeploy-plugin-appimage.AppImage" --appimage-extract-and-run --appdir "$app"
test -x "$LDAI_OUTPUT"
