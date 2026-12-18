# Squash Arcade for Linux x86_64

The AppImage exceeds GitHub’s 100 MiB file limit. Save both part files, the SHA-256 file and the join script in one directory. From that directory, run

```sh
bash squash-arcade-v1.13.02728-linux.AppImage.join.sh
./squash-arcade-v1.13.02728-linux.AppImage
```

The script joins the two parts, verifies the hash and makes the file executable. With FUSE unavailable, add `--appimage-extract-and-run` to the launch command.

Use the files in this versioned directory. GitHub serves the shortcut one directory up as a 52-byte link. The joined image is 134,625,784 bytes.

This build bundles libgcrypt and libgpg-error together. On Debian 13 x86_64 with Xvfb, v1.12.02725 failed with the reported symbol lookup error when the host library search path included either Debian 12 libgpg-error 1.46 or Ubuntu 24.04 libgpg-error 1.47. With each of those same libraries available, v1.13.02728 rendered both players and the court using extraction mode. No preload was used.

Testing did not cover a complete Ubuntu installation, FUSE mounts, camera capture or audio. A separate mixed graphics stack using Ubuntu GBM on Debian failed to initialize EGL. Keep the host graphics stack together. The test host also reported an unavailable speech synthesis pitch plugin.
