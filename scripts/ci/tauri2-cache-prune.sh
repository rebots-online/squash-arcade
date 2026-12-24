#!/usr/bin/env bash
# Copyright (C)2026 Robin L. M. Cheung, MBA. All rights reserved.
# Keep the shared Tauri 2 caches under TAURI2_CACHE_LIMIT_GB.
# Usage: tauri2-cache-prune.sh [repository just built]
set -euo pipefail
cache=${TAURI2_CACHE:?Load /opt/tauri2/env.sh first}
limit=$(( ${TAURI2_CACHE_LIMIT_GB:-14} * 1024 * 1024 ))
current=${1:-}
used() { du -sk "$cache" | cut -f1; }
gb() { awk -v k="$1" 'BEGIN { printf "%.1f GB", k / 1048576 }'; }

if [[ -n $current && -d $cache/target/$current ]]; then
  touch "$cache/target/$current"
  # Finished packages are copied out. Keep only the reusable AppImage tools.
  find "$cache/target/$current" -type d -path '*/release/bundle/*' -prune \
    \( -name deb -o -name rpm -o -name nsis -o -name msi \) -exec rm -rf {} +
fi
before=$(used)
# Least recently built repository first, the one just built last.
while IFS= read -r name; do
  (( $(used) > limit )) || break
  [[ $name == "$current" ]] && continue
  echo "Removing build cache of $name"
  rm -rf -- "${cache:?}/target/$name"
done < <(find "$cache/target" -mindepth 1 -maxdepth 1 -type d -printf '%T@ %f\n' | sort -n | cut -d' ' -f2-)
for spare in gradle/caches/build-cache-1 bun npm/_npx "${current:+target/$current}"; do
  (( $(used) > limit )) || break
  [[ -n $spare && -e $cache/$spare ]] || continue
  echo "Removing $spare"
  rm -rf -- "${cache:?}/$spare"
done
echo "Shared caches: $(gb "$before") before, $(gb "$(used)") after, limit $(gb "$limit")"
