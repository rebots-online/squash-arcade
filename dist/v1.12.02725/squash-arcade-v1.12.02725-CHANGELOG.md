# Squash Arcade v1.12.02725

Local camera and photo portraits, articulated athletes and offline installation.

- 8ae238a Verify live rig proportions, bilateral grip and limb continuity
- 4362a52 Fit local photos onto a sculpted athlete head using measured depth
- 4720b32 Add Tauri 2 desktop and mobile build targets from stamped court bundle
- 0bd1cea Place the dominant hand on the corrected racket pose even outside a full frame
- f0866a1 Replace model downloads with articulated athletes and instanced spectators
- 8e9f0e6 Load studio styles only when the HUD mounts in a browser
- 3ffcaf0 Give diagnostic athletes real Three.js rotation transforms
- 70e3651 Support private camera capture and file framing for both court avatars and HUD
- 5da51d6 Default to offline controls in the Node engine harness
- 991665f Stamp splash and installable court web bundle with offline cache and changelog

## Completing the native packages

- Added shared toolchain discovery and build_all.sh resume checks.
- Added a portable Windows launcher and NSIS setup with WebView2 loader validation.
- Signed the ARM64 APK and AAB, aligned Android libraries to 16 KiB and verified the separate native symbols.
