#!/usr/bin/env bash
# Keep Git blobs below 100 MiB. Rebuild and verify by running the generated script.
set -euo pipefail
cd "$(dirname "$0")/.."
v=v$(cat version.txt)
cd "dist/$v"
file="squash-arcade-$v-linux.AppImage"
test -x "$file"
split -d -b 70M "$file" "$file.part-"
sha256sum "$file" > "$file.sha256"
cat > "$file.join.sh" <<'SH'
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
file=$(basename "$0" .join.sh)
cat "$file".part-* > "$file.reassembled"
expected=$(cut -d' ' -f1 "$file.sha256")
printf '%s  %s\n' "$expected" "$file.reassembled" | sha256sum --check -
chmod +x "$file.reassembled"
mv -n "$file.reassembled" "$file"
sha256sum --check "$file.sha256"
echo "Run ./$file to play Squash Arcade"
SH
chmod +x "$file.join.sh"
ln -sfn "$v/$file" "../$file"
test -x "../$file"
