---
doc_id: "SQUASH-ARCADE-CHARACTER-VERIFY-001"
version: "0.1.0"
observed_at: "2026-12-16"
baseline: "c4fe0756e0a3d1e649fd44069085eb5c2b4b9d93"
branch: "prototype/anatomical-character"
status: "implemented with observed checks; production anatomical and real-device acceptance pending"
architecture: "DOCS/ARCHITECTURE.md §6"
checklist: "CHECKLIST.md CHAR-01…CHAR-06"
---

# Verification record

## Source and build
- Upstream import-only modules from the pinned base commit; compare original
  Git blobs and SHA-256 values in prototypes/anatomical-character/baseline-manifest.json.
- Independent Vite 7.3.5 build succeeded with Three.js 0.160.0. Versioned
  output: prototypes/anatomical-character/dist/0.1.0. Renderer bundle ~608KB
  minified / 167KB gzip; Vite reported a size advisory, no build failure.
- Syntax checks of rig, runner, media, main passed. Browser launch via local
  chromium with software WebGL. No full production root build performed.

## Observed contract and motion results
Each case used 16 simulated seconds at fixed 120 Hz; practice contacts
count actual committed shots (practice feeds not counted).

| Selected stroke | Hand | Actual contacts | Ended rallies |
|---|---|---:|---:|
| auto | right | 16 | 0 |
| forehand | right | 12 | 2 |
| backhand | right | 13 | 2 |
| overhead | right | 16 | 0 |
| forehand | left | 13 | 2 |
| backhand | left | 12 | 2 |

All cases observed idle, prepare, swing and recover states. Manual keyboard
right input with both automatic switches off moved player 2.173m. Final
grip/world-anchor comparison across 1,920 fixed ticks in auto case:
maximum distance 1.84×10^-15 m (numerical precision). Standalone rig smoke:
visible bounds 0.002–1.738m, finite transforms over 300 pose ticks,
preserved actor pos/vel and nominal two-link lengths in range. Visual
lunge/torso compensation does not move game root or ball.

**Important remaining flaw:** on extreme legacy stance/contact positions
the anchor targets can exceed the procedural adult's nominal reach. The
rig extends visual segments to maintain connection instead of silently
moving bodies or detaching the grip. Worst observed arm excess ~0.405m,
leg ~0.580m. This is not anatomically validated motion. Calibrate
strike/plant reach and recovery with fixed bone lengths before production
character replacement. This is an explicit promotion blocker, not a
blocker to using the isolated lab.

Original unmodified tests/stroke-motion.test.mjs: 11/13 pass. Two original
baseline hand-to-grip assertions fail ("contact alignment moves only
reachable racket pose, keeps hand attached and preserves game bodies";
"the first committed low-ball frame aligns the production racket path
despite fixed-step overshoot"). These tests import original modules
only, not the prototype. Original source blobs preserved; new final grip
sync measured separately as above. Do not claim original suite is green.

## Browser observations
- Chromium 158 software-rendered WebGL: actual rally hit counter increased,
  court and two visible connected athletes rendered, early racket-up
  stage and recovery appeared. Desktop layout at 1440x1050.
- Synthetic portrait uploaded through file picker and displayed on actual
  curved face; Face camera follows selected head. Screenshot download PNG
  verified as RGBA 1016x688, 170252 bytes. This was a synthetic test image,
  not Robin's actual likeness. Portrait upload for second athlete has the
  same code path but was not separately observed.
- Instant replay entered, scrubbed, and returned live. During replay
  physics time and authoritative ball position stayed unchanged. A
  transform-buffer Node check restored the exact live transform. Replay
  is a captured transform review, not simulation re-execution.
- First VP9 codec test did not deliver a file under software Chromium;
  selected VP8 first and lowered bitrate to improve device compatibility.
  Retry actually downloaded a 0.22MB WebM; ffprobe verified VP8, 552×439.
  Browser showed zero page errors on this recording run. No audio track.
- At 400x850 screenshot, controls usable vertically and no horizontal
  document overflow. Actual Android, Safari, real GPU, long recording
  resource usage, accessibility audit, all case-by-case camera angles
  and commercial character art remain unverified.
- Screenshots, captured PNG and screencast examples in downloadable package
  evidence folder. No personal photo or external asset was used.

## User-facing limitation
The lab is not full production squash match parity; the current engine
remains intact. The initial human-proportioned rig is procedural, not
photorealistic and not a 3D face reconstruction. Photo provider is
replaceable. Full match, referee, gesture, network, audio and device
integration gates in PRD remain open. Existing Unreal rewrite untouched.
