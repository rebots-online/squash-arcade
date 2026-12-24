#!/usr/bin/env bash
# Verify the ARM64 release and native debug file identify the same linked build.
set -euo pipefail
cd "$(dirname "$0")/.."
v=v$(cat version.txt)
prefix="dist/$v/squash-arcade-$v-android"
tools=$(find "$ANDROID_HOME/build-tools" -mindepth 1 -maxdepth 1 -type d | sort -V | tail -1)
readelf=$(find "$NDK_HOME/toolchains/llvm/prebuilt" -name llvm-readelf -print -quit)
package=$prefix
if [[ ${ANDROID_UNSIGNED:-0} == 1 ]]; then package=$prefix-unsigned; fi
"$tools/zipalign" -c -P 16 4 "$package.apk"
if [[ $package == "$prefix" ]]; then
  "$tools/apksigner" verify "$package.apk"
  "$JAVA_HOME/bin/jarsigner" -J-Duser.language=en -verify "$package.aab" | grep 'jar verified.'
else
  echo 'Unsigned Android packages: signature checks skipped.'
fi
"$tools/aapt" dump badging "$package.apk" | awk -v expected="${1:-}" '
  /^package:/ {
    print
    app = /mba[.]robin[.]squashportrait/
    version = (!expected || index($0, "versionName=\047" expected "\047"))
  }
  /android.permission.CAMERA/ { camera = 1 }
  END { exit !(app && camera && version) }'
lib=arm64-v8a/libsquash_arcade_lib.so
check_lib() {
  set -e
  local archive=$1 path=$2 want_debug=$3 id
  id=$(unzip -p "$archive" "$path" | "$readelf" -n - | awk '/Build ID:/ {print $3}')
  [[ $id =~ ^[0-9a-f]{40}$ ]]
  unzip -p "$archive" "$path" | "$readelf" -lW - | awk '
    $1 == "LOAD" { loads++; if ($NF != "0x4000") exit 1 }
    END { if (!loads) exit 1 }'
  unzip -p "$archive" "$path" | "$readelf" -SW - | awk -v want="$want_debug" '
    /[.]debug_info / { info=1 } /[.]debug_line / { line=1 }
    END { exit (want ? !(info && line) : (info || line)) }'
  echo "$id"
}
symbols=$(check_lib "$prefix-native-debug-symbols.zip" "$lib" 1)
apk=$(check_lib "$package.apk" "lib/$lib" 0)
aab=$(check_lib "$package.aab" "base/lib/$lib" 0)
[[ $symbols == "$apk" && $apk == "$aab" ]]
echo "ARM64 16 KiB load alignment and matching build ID verified: $apk"
