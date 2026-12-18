# Squash Arcade for Linux x86_64

The AppImage exceeds GitHub’s 100 MiB file limit. Save both part files, the SHA-256 file and the join script in one directory. From that directory, run

```sh
bash squash-arcade-v1.12.02725-linux.AppImage.join.sh
./squash-arcade-v1.12.02725-linux.AppImage
```

The script joins the two parts, verifies the hash and makes the file executable. With FUSE unavailable, add `--appimage-extract-and-run` to the launch command.

The assembled AppImage rendered both athletes, the court and a live rally under Debian 13 using Xvfb and the extraction option. Native camera and audio were untested. WebKit reported that the optional speech synthesis pitch plugin was missing.
