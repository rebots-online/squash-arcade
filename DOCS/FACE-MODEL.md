# Local facial fitting

The browser loads Google MediaPipe Tasks Vision (Apache 2.0) and WebAssembly from the Vite build on demand. The unmodified [Google Face Landmarker bundle, float16 revision 1](https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task) is served from public/assets/face. Verify its SHA-256 digest against `64184e229b263107bc2b804c6625db1341ff2bb731874b0bcc2fe6544e0bc9ff`. See [model documentation](https://ai.google.dev/edge/mediapipe/solutions/vision/face_landmarker).

This uses a single photograph, with estimated depth at visible features. Side and rear geometry, hair and hidden surfaces are approximations. If the face is obscured, too small, or inference is unavailable, a centered portrait is projected on the standard head shape. Use a front-facing, evenly lit image. Keep eyes level and frame the chin and brow within the guide.
