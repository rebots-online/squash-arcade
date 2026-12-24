#!/usr/bin/env bash
# Copyright (C)2026 Robin L. M. Cheung, MBA. All rights reserved.
# Start a GitHub Actions job in the shared Tauri 2 environment. Works for any app.
# Usage: tauri2-job.sh APP, before the first build step.
set -euo pipefail
app=${1:?App name}
[[ $app =~ ^[A-Za-z0-9_][A-Za-z0-9._-]*$ ]] || { echo "Bad app name: $app" >&2; exit 1; }
file=${TAURI2_ENV:-/opt/tauri2/env.sh}
. "$file"
grep -v '^TAURI2_PATH=' "$file" >> "$GITHUB_ENV"
tr ':' '\n' <<< "$TAURI2_PATH" >> "$GITHUB_PATH"

# One compiler job per 2 GB of memory, up to the number of cores.
jobs=$(($(awk '$1 == "MemTotal:" { print $2 }' /proc/meminfo) / 2000000))
((jobs <= $(nproc))) || jobs=$(nproc)
((jobs >= 1)) || jobs=1
{
  echo "CARGO_TARGET_DIR=$TAURI2_CACHE/target/$app"
  echo "CARGO_BUILD_JOBS=$jobs"
} >> "$GITHUB_ENV"

# Hold the app's lock until the job ends, so another job cannot prune its cache,
# and record memory in use every 2 seconds. The runner stops this with the job.
exec 9> "$TAURI2_CACHE/state/$app.lock"
flock -s 9
nohup bash -c 'while sleep 2; do awk "/^MemTotal:/ { t = \$2 } /^MemAvailable:/ { print t - \$2 }" /proc/meminfo; done' > "$RUNNER_TEMP/memory" 2>/dev/null &
