#!/usr/bin/env bash
# Copyright (C)2026 Robin L. M. Cheung, MBA. All rights reserved.
set -euo pipefail
cd "$(dirname "$0")"
export npm_config_cache="${npm_config_cache:-/tmp/npm}"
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
if [[ ${1:-all} != web ]]; then
  scripts/native.sh "${1:-all}"
fi
