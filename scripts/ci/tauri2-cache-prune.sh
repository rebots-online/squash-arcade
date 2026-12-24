#!/usr/bin/env bash
# Copyright (C)2026 Robin L. M. Cheung, MBA. All rights reserved.
# Keep the shared Tauri 2 caches under TAURI2_CACHE_LIMIT_GB.
# Usage: tauri2-cache-prune.sh [app just built]
# TAURI2_PRUNE_DRY_RUN=1 only says what it would remove.
set -euo pipefail
cache=${TAURI2_CACHE:?Load /opt/tauri2/env.sh first}
limit=$(( ${TAURI2_CACHE_LIMIT_GB:-14} * 1024 * 1024 ))
current=${1:-}
used() { du -sk "$cache" | cut -f1; }
remove() {
  if [[ ${TAURI2_PRUNE_DRY_RUN:-0} == 1 ]]; then echo "Would remove $1"; return; fi
  echo "Removing $1"
  rm -rf -- "${cache:?}/$1"
}
# A job holds a shared lock while it builds (tauri2-job.sh).
building() { [[ -e $cache/state/$1.lock ]] && ! flock -n -x "$cache/state/$1.lock" true; }
gb() { awk -v k="$1" 'BEGIN { printf "%.1f GB", k / 1048576 }'; }

if [[ ${TAURI2_PRUNE_DRY_RUN:-0} != 1 && -n $current && -d $cache/target/$current ]]; then
  touch "$cache/target/$current"
  # Finished packages are copied out. Keep only the reusable AppImage tools.
  find "$cache/target/$current" -type d -path '*/release/bundle/*' -prune \
    \( -name deb -o -name rpm -o -name nsis -o -name msi \) -exec rm -rf {} +
fi
before=$(used)
others=0
# Least recently built repository first, the one just built last.
while IFS= read -r name; do
  (( $(used) > limit )) || break
  [[ $name == "$current" ]] && continue
  if building "$name"; then echo "Keeping $name: it is building"; others=1; continue; fi
  remove "target/$name"
done < <(find "$cache/target" -mindepth 1 -maxdepth 1 -type d -printf '%T@ %f\n' | sort -n | cut -d' ' -f2-)
# Another build may be reading the shared caches, so leave them alone then.
((others)) || for spare in gradle/caches/build-cache-1 bun npm/_npx "${current:+target/$current}"; do
  (( $(used) > limit )) || break
  [[ -n $spare && -e $cache/$spare ]] || continue
  remove "$spare"
done
echo "Shared caches: $(gb "$before") before, $(gb "$(used)") after, limit $(gb "$limit")"
