# Portrait edition verification

The web ZIP under dist was tested against a local static server in Chromium. The owner preview serves the extracted build and returned the same SHA-256 for index.html. The checks used a public MediaPipe portrait fixture and a simulated camera. Neither input is bundled.

- npm run lint completed without defects. The Node suite passed 62 tests, including grip and limb continuity.
- The production game showed both articulated players in the automatic rally. Opening Menu and applying a JPEG updated the HUD. The live player head reported landmark fitting, which remained active after starting the match. The separate face test returned 478 landmarks.
- The simulated camera track reported ended after capture. A narrow 375 × 670 isolated UI check also exercised edit, apply and removal. Physical cameras and on-device WebViews remain unverified.
- Face fitting completed with external HTTPS blocked. The test observed same-origin model and WASM requests and no photo POST. The editor holds the cropped canvas in memory. Other gameplay features, including optional external audio, can still make network requests. External soundtrack playback failed in the restricted test.
- Default faces, hair and hidden parts of the head are modeled approximations. There is no continuous expression tracking.

## Components

MediaPipe Tasks Vision 1.4.0 uses the [Apache license](THIRD-PARTY/MediaPipe-Apache-2.0.txt). See the [Face Landmarker documentation](https://ai.google.dev/edge/mediapipe/solutions/vision/face_landmarker). The local face_landmarker.task SHA-256 is 64184e229b263107bc2b804c6625db1341ff2bb731874b0bcc2fe6544e0bc9ff. Three.js uses the [MIT license](THIRD-PARTY/Three-MIT.txt).
