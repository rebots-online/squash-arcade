#!/usr/bin/env bash
# Copyright (C)2026 Robin L. M. Cheung, MBA. All rights reserved.
# Install one shared Tauri 2 build environment on an Ubuntu 24.04 x86_64 runner.
# Builds for Linux, Windows (cross-compiled exe and NSIS) and ARM64 Android.
# Safe to run again: anything already present at the pinned version is skipped.
#
#   sudo ANDROID_LICENSES=/path/to/Sdk/licenses scripts/ci/tauri2-runner-setup.sh
#
# ANDROID_LICENSES is the "licenses" folder of an Android SDK whose terms you
# have already accepted. Without it, the script asks you to accept them.
#
# Measured: 3.7 GB of tools, about 7 GB of build output for one app. With system
# packages and the 14 GB cache limit, allow 30 GB; 60 GB or more is comfortable.
set -euo pipefail

ROOT=${TAURI2_ROOT:-/opt/tauri2}
RUNNER_USER=${RUNNER_USER:-runner}
# Keep the limit chosen earlier unless a new one is given.
CACHE_LIMIT_GB=${TAURI2_CACHE_LIMIT_GB:-$(sed -n 's/^TAURI2_CACHE_LIMIT_GB=//p' "$ROOT/env.sh" 2>/dev/null || true)}
CACHE_LIMIT_GB=${CACHE_LIMIT_GB:-14}
MIN_DISK_GB=${TAURI2_MIN_DISK_GB:-$((CACHE_LIMIT_GB + 16))}
MIN_MEMORY_GB=${TAURI2_MIN_MEMORY_GB:-6}

RUST=1.94.1
RUSTUP=1.29.0
RUSTUP_SHA256=4acc9acc76d5079515b46346a485974457b5a79893cfb01112423c89aeb5aa10
RUST_TARGETS=(x86_64-pc-windows-gnu aarch64-linux-android)
NODE=24.24.0
NODE_SHA256=e18f625c59096773a08eabc889e41a9b44a265478ca3ad36441b66f8216dde17
BUN=1.4.5
BUN_SHA256=94559b3b528995a49452f9f2404cec74f2efd7d06e0a000a8cd214b02c3666eb
CMDLINE_TOOLS=13114758
CMDLINE_TOOLS_SHA1=5fdcc763663eefb86a5b8879697aa6088b041e70
NDK=27.0.12077973
# Tauri's own Android library compiles against 36, this app against 37.
SDK_PACKAGES=(platform-tools 'platforms;android-36' 'platforms;android-37.0' 'build-tools;36.0.0' 'build-tools;36.1.0' "ndk;$NDK")
APT_PACKAGES=(
  build-essential pkg-config git curl ca-certificates zip unzip xz-utils file patchelf 7zip
  libssl-dev libgtk-3-dev libwebkit2gtk-4.1-dev libsoup-3.0-dev librsvg2-dev
  libayatana-appindicator3-dev libgles2 libgcrypt20 libgpg-error0
  gstreamer1.0-plugins-base gstreamer1.0-plugins-good gstreamer1.0-plugins-bad
  xdg-utils desktop-file-utils rpm
  gcc-mingw-w64-x86-64 g++-mingw-w64-x86-64 nsis
  openjdk-21-jdk-headless
)

[[ $EUID == 0 ]] || { echo 'Run as root.' >&2; exit 1; }
[[ $(uname -m) == x86_64 ]] || { echo 'Only x86_64 is supported.' >&2; exit 1; }
id "$RUNNER_USER" >/dev/null || { echo "Create the $RUNNER_USER user first." >&2; exit 1; }

# Check before changing anything. Space this environment already uses counts.
parent=$ROOT
while [[ ! -d $parent ]]; do parent=$(dirname "$parent"); done
used_gb=0
if [[ -d $ROOT ]]; then used_gb=$(($(du -sk "$ROOT" | cut -f1) / 1048576)); fi
free_gb=$(($(df -Pk "$parent" | awk 'NR == 2 { print $4 }') / 1048576))
memory_gb=$(($(awk '$1 == "MemAvailable:" { print $2 }' /proc/meminfo) / 1048576))
if ((free_gb + used_gb < MIN_DISK_GB)); then
  echo "Not enough disk: $free_gb GB free at $parent, $((MIN_DISK_GB - used_gb)) GB needed. Nothing was installed." >&2
  exit 1
fi
if ((memory_gb < MIN_MEMORY_GB)); then
  echo "Not enough memory: $memory_gb GB available, $MIN_MEMORY_GB GB needed. Nothing was installed." >&2
  exit 1
fi

tools=$ROOT/toolchain
cache=$ROOT/cache
downloads=$(mktemp -d)
trap 'rm -rf "$downloads"' EXIT
umask 022
mkdir -p "$tools" "$cache"
say() { printf '[tauri2] %s\n' "$*"; }
fetch() { # url, algorithm (sha256 or sha1), checksum, file
  curl -fsSL --retry 3 -o "$downloads/$4" "$1"
  echo "$3  $downloads/$4" | "${2}sum" --check --quiet -
}

missing=()
for package in "${APT_PACKAGES[@]}"; do
  [[ $(dpkg-query -W -f '${db:Status-Status}' "$package" 2>/dev/null) == installed ]] || missing+=("$package")
done
if ((${#missing[@]})); then
  say "Installing ${#missing[@]} system packages"
  export DEBIAN_FRONTEND=noninteractive
  apt-get update -qq
  apt-get install -y -qq --no-install-recommends "${missing[@]}" >/dev/null
  apt-get clean
else
  say 'System packages present'
fi

if [[ $("$tools/node/bin/node" --version 2>/dev/null) == "v$NODE" ]]; then say "Node $NODE present"; else
  say "Installing Node $NODE"
  fetch "https://nodejs.org/dist/v$NODE/node-v$NODE-linux-x64.tar.xz" sha256 "$NODE_SHA256" node.tar.xz
  rm -rf "$tools/node" && mkdir "$tools/node"
  tar -xJf "$downloads/node.tar.xz" -C "$tools/node" --strip-components=1 --no-same-owner
fi

if [[ $("$tools/bun/bun" --version 2>/dev/null) == "$BUN" ]]; then say "Bun $BUN present"; else
  say "Installing Bun $BUN"
  fetch "https://github.com/oven-sh/bun/releases/download/bun-v$BUN/bun-linux-x64.zip" sha256 "$BUN_SHA256" bun.zip
  rm -rf "$tools/bun" && mkdir "$tools/bun"
  unzip -qj "$downloads/bun.zip" '*/bun' -d "$tools/bun"
fi

export RUSTUP_HOME=$tools/rustup
# rustup's own files live here. Jobs get a separate, writable CARGO_HOME.
rust() { CARGO_HOME=$tools/cargo "$tools/cargo/bin/$1" "${@:2}"; }
if [[ ! -x $tools/cargo/bin/rustup ]]; then
  say "Installing rustup $RUSTUP"
  fetch "https://static.rust-lang.org/rustup/archive/$RUSTUP/x86_64-unknown-linux-gnu/rustup-init" sha256 "$RUSTUP_SHA256" rustup-init
  chmod +x "$downloads/rustup-init"
  CARGO_HOME=$tools/cargo "$downloads/rustup-init" -y -q --no-modify-path --profile minimal --default-toolchain none
fi
if rust rustup toolchain list | grep -q "^$RUST-"; then say "Rust $RUST present"; else
  say "Installing Rust $RUST"
  rust rustup -q toolchain install "$RUST" --profile minimal --no-self-update
fi
rust rustup -q default "$RUST" 2>/dev/null
for target in "${RUST_TARGETS[@]}"; do
  rust rustup target list --installed | grep -qx "$target" || rust rustup -q target add "$target"
done

export JAVA_HOME=/usr/lib/jvm/java-21-openjdk-amd64
sdk=$tools/android-sdk
manager=$sdk/cmdline-tools/latest/bin/sdkmanager
if [[ ! -x $manager ]]; then
  say 'Installing Android command-line tools'
  fetch "https://dl.google.com/android/repository/commandlinetools-linux-${CMDLINE_TOOLS}_latest.zip" sha1 "$CMDLINE_TOOLS_SHA1" cmdline.zip
  mkdir -p "$sdk/cmdline-tools"
  unzip -q "$downloads/cmdline.zip" -d "$downloads"
  rm -rf "$sdk/cmdline-tools/latest"
  mv "$downloads/cmdline-tools" "$sdk/cmdline-tools/latest"
fi
wanted=()
for package in "${SDK_PACKAGES[@]}"; do
  [[ -s $sdk/${package//;//}/source.properties ]] || wanted+=("$package")
done
if ((${#wanted[@]})); then
  if [[ -n ${ANDROID_LICENSES:-} ]]; then
    install -d "$sdk/licenses"
    install -m 644 "$ANDROID_LICENSES"/* "$sdk/licenses/"
  elif [[ -t 0 ]]; then
    "$manager" --sdk_root="$sdk" --licenses
  else
    echo 'Set ANDROID_LICENSES to a folder of accepted licences, or run this in a terminal.' >&2
    exit 1
  fi
  say "Installing Android packages: ${wanted[*]}"
  "$manager" --sdk_root="$sdk" --install "${wanted[@]}" </dev/null >"$downloads/sdk.log" 2>&1 ||
    { tail -20 "$downloads/sdk.log" >&2; exit 1; }
else
  say 'Android packages present'
fi
for package in "${SDK_PACKAGES[@]}"; do
  [[ -s $sdk/${package//;//}/source.properties ]] || { echo "Missing Android package $package" >&2; exit 1; }
done
chmod -R a+rX "$tools"

# Any app's workflow starts and ends its job with these.
here=$(dirname "$(readlink -f "$0")")
install -d "$ROOT/bin"
install -m 755 "$here/tauri2-job.sh" "$ROOT/bin/tauri2-job"
install -m 755 "$here/tauri2-cache-prune.sh" "$ROOT/bin/tauri2-cache-prune"

install -d -o "$RUNNER_USER" -g "$RUNNER_USER" -m 755 "$cache" \
  "$cache"/{cargo,target,npm,bun,gradle,xdg,android,android/.android,state}
# A lingering daemon would hold memory between jobs on a small machine.
cat > "$cache/gradle/gradle.properties" <<'GRADLE'
org.gradle.daemon=false
org.gradle.caching=true
kotlin.compiler.execution.strategy=in-process
GRADLE
chown "$RUNNER_USER:$RUNNER_USER" "$cache/gradle/gradle.properties"

# Android's tools stop when two of these variables name different folders, so set
# them all: a machine may already export its own SDK.
# KEY=value lines: usable with "set -a; . env.sh" and appendable to GITHUB_ENV.
cat > "$ROOT/env.sh.new" <<ENV
TAURI2_ROOT=$ROOT
TAURI2_CACHE=$cache
TAURI2_CACHE_LIMIT_GB=$CACHE_LIMIT_GB
TAURI2_PATH=$tools/node/bin:$tools/bun:$tools/cargo/bin:$JAVA_HOME/bin:$sdk/platform-tools
RUSTUP_HOME=$tools/rustup
RUSTUP_TOOLCHAIN=$RUST
RUSTUP_AUTO_INSTALL=0
CARGO_HOME=$cache/cargo
JAVA_HOME=$JAVA_HOME
ANDROID_HOME=$sdk
ANDROID_SDK_ROOT=$sdk
ANDROID_USER_HOME=$cache/android/.android
ANDROID_PREFS_ROOT=$cache/android
ANDROID_SDK_HOME=$cache/android
NDK_HOME=$sdk/ndk/$NDK
ANDROID_NDK=$sdk/ndk/$NDK
ANDROID_NDK_HOME=$sdk/ndk/$NDK
ANDROID_NDK_ROOT=$sdk/ndk/$NDK
ANDROID_NDK_LATEST_HOME=$sdk/ndk/$NDK
GRADLE_USER_HOME=$cache/gradle
npm_config_cache=$cache/npm
BUN_INSTALL_CACHE_DIR=$cache/bun
XDG_CACHE_HOME=$cache/xdg
APPIMAGE_EXTRACT_AND_RUN=1
ENV
chmod 644 "$ROOT/env.sh.new"
mv "$ROOT/env.sh.new" "$ROOT/env.sh"
say "Ready: $(du -sh "$tools" | cut -f1) of tools, $(du -sh "$cache" | cut -f1) of caches in $ROOT"
