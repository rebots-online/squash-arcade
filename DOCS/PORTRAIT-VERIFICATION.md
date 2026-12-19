# Portrait edition verification

The web ZIP under dist was tested against a local static server in Chromium. The owner preview serves the extracted build and returned the same SHA-256 for index.html. The checks used a public MediaPipe portrait fixture and a simulated camera. Neither input is bundled.

- npm run lint completed without defects. The Node suite passed 62 tests, including grip and limb continuity.
- The production game showed both articulated players in the automatic rally. Opening Menu and applying a JPEG updated the HUD. The live player head reported landmark fitting, which remained active after starting the match. The separate face test returned 478 landmarks.
- The simulated camera track reported ended after capture. A narrow 375 × 670 isolated UI check also exercised edit, apply and removal. Physical cameras and on-device WebViews remain unverified.
- Face fitting completed with external HTTPS blocked. The test observed same-origin model and WASM requests and no photo POST. The editor holds the cropped canvas in memory. Other gameplay features, including optional external audio, can still make network requests. External soundtrack playback failed in the restricted test.
- Default faces, hair and hidden parts of the head are modeled approximations. There is no continuous expression tracking.

## Components

MediaPipe Tasks Vision 1.4.0 uses the [Apache license](THIRD-PARTY/MediaPipe-Apache-2.0.txt). See the [Face Landmarker documentation](https://ai.google.dev/edge/mediapipe/solutions/vision/face_landmarker). The local face_landmarker.task SHA-256 is 64184e229b263107bc2b804c6625db1341ff2bb731874b0bcc2fe6544e0bc9ff. Three.js uses the [MIT license](THIRD-PARTY/Three-MIT.txt).

## Release checks

The static PWA installed a versioned cache in Chromium. With networking disabled, a reload displayed the correct version and reconstructed the player head with the default face. The private preview entry point matched the archived build.

Linux x86_64 DEB and RPM files were generated and inspected. The Debian package declares WebKitGTK 4.1 and GTK 3. The assembled AppImage rendered a live rally under Xvfb using the extraction option. See [assembly and smoke test](../dist/v1.12.02725/AppImage.md). Native camera and audio were not tested. Tauri warned that it could not stamp the updater bundle marker. This build has no updater.

The initial Windows attempt lacked the MSVC Rust target. The recovered Linux cross-build uses MinGW-w64 and NSIS via `./build_all.sh windows --resume`. The portable EXE extracts its x64 game and loader into a private temporary folder for the session. The setup EXE installs them. Both require the Microsoft Edge WebView2 Runtime for play. Both payloads were extracted and verified against the compiled game and loader, including the Tauri bundle marker. The Windows packages are unsigned and have not been launched on a Windows host.

The ARM64 APK and AAB completed through `./build_all.sh android --resume` with the organization upload signature. The app ID is `mba.robin.squashportrait`. The Android version code is 100012. Native package metadata normalizes the zero-padded build number, while the embedded web UI retains the full display stamp. Checks included APK v2 and v3 signature verification, JAR verification, Google bundletool 1.18.3 validation, camera permission, ZIP alignment and 16 KiB ELF load alignment. Native code in both packages is stripped. Both match the native symbols archive by GNU build ID `8e545d45f8dd32e7e1cb8f71127359c46f30bf99`. No device or emulator launch was performed.

### Linux compatibility regression

On x86_64, v1.12.02725 extracted with the Debian 12 libgpg-error 1.46 directory first in LD_LIBRARY_PATH and LD_BIND_NOW=1 failed before the window opened. Its bundled libgcrypt.so.20 required gpgrt_add_post_log_func@GPG_ERROR_1.0 and the host library lacked that symbol. The regression test must open the game with that same older library directory in the environment and no preload or system updates.

[v1.13.02728 Linux test results and download instructions](../dist/v1.13.02728/AppImage.md) include the host libraries used for the before/after comparison. A Chromium download from the local download page yielded 134,625,784 bytes and matched the release SHA-256. The Linux build resumed at AppImage packaging after a generated icon filename correction in aae41aa.

### Web release v1.19.03936

The previous squash.robin.mba release was v1.18.86681 at Surge revision 1793202071852. The build used that live stamp as its migration floor. The new revision 1797673947193 served all 27 web files byte-for-byte over HTTPS using curl with certificate verification. No DNS edits were needed.

Chromium loaded the public root at 390 × 780 and 1280 × 760. Both sessions entered RALLY automatically. A touch on Lob during live play set the queued lob and the HUD read RED: Lob. The queue cleared before expiry as the rally progressed. Keyboard 3 selected Boast. Spectator and automatic play stayed active. The browser harness bypassed the cloud proxy certificate error for these interaction checks. Lint passed and all 62 Node tests passed. This release was web-only.
