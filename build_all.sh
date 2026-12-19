#!/usr/bin/env bash
# Copyright (C)2026 Robin L. M. Cheung, MBA. All rights reserved.
set -euo pipefail
cd "$(dirname "$0")"
export npm_config_cache="${npm_config_cache:-/tmp/npm}"
target=${1:-all}
case "$target" in
  all|web|linux|windows|android) ;;
  *) echo 'Usage: ./build_all.sh [web|linux|windows|android|all] [--check|--resume [--check]]' >&2; exit 2 ;;
esac
if [[ ${2:-} == --resume ]]; then
  case "$target" in windows|android) ;; *) echo 'Resume requires windows or android.' >&2; exit 2 ;; esac
  if (( $# > 3 )) || [[ $# == 3 && $3 != --check ]]; then echo 'Expected --resume [--check]' >&2; exit 2; fi
  exec scripts/native.sh "$@"
fi
if (( $# > 2 )) || [[ $# == 2 && $2 != --check ]]; then
  echo 'Use --check for preflight or --resume for an existing Windows or Android build.' >&2
  exit 2
fi
for tool in node npm git zip; do
  command -v "$tool" >/dev/null || { echo "Install $tool for web packaging" >&2; exit 1; }
done
# Check toolchains without changing the version, building or downloading packages.
if [[ ${2:-} == --check ]]; then
  echo 'Web packaging tools available'
  if [[ $target != web ]]; then scripts/native.sh "$target" --check; fi
  exit 0
fi
npm run build
v=v$(cat version.txt)
out="dist/$v"
name="squash-arcade-$v"
web="$out/$name-web"
test -s "$web/index.html" && test -s "$web/sw.js" || exit 1
printf '# Squash Arcade %s\n\nLocal camera and photo portraits, articulated athletes and offline installation.\n\n' "$v" > "$out/$name-CHANGELOG.md"
git log -10 --format='- %h %s' >> "$out/$name-CHANGELOG.md"
(cd "$web" && zip -qr "../$name-web.zip" .)
for artifact in "$name-web" "$name-web.zip" "$name-CHANGELOG.md"; do
  ln -sfn "$v/$artifact" "dist/$artifact"
  test -e "dist/$artifact"
done
echo "Web build available at dist/$name-web"
# Publish and confirm this stamp before starting longer native builds.
if [[ ${SQUASH_OFFLINE:-0} == 1 ]]; then
  echo 'Offline build requested. Skipping web publication.'
else
  npm run deploy
fi
if [[ ${1:-all} != web ]]; then
  scripts/native.sh "${1:-all}"
fi
