#!/bin/sh
set -eu
cd "$(dirname "$0")/dist/0.1.0"
exec python3 -m http.server 5178 --bind 127.0.0.1
