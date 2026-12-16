# Squash Arcade — Likeness Studio (0.1.0)

Isolated Three.js practice prototype. It uses the actual original game
modules in `../../src/` from squash-arcade master baseline
`c4fe0756e0a3d1e649fd44069085eb5c2b4b9d93`; nothing imports the Unreal
rewrite. Original production game files are not edited.

## Run built distribution
From this folder, run `./run.sh` (Linux/macOS) or `run.cmd` (Windows with
Python 3), then open **http://127.0.0.1:5178/**. Or serve
`dist/0.1.0/` with any local static server. A normal file:// double-click
is not supported by browsers' ES module policy. No app-specific backend,
model download, account, or payment is required.

## Rebuild from source
Node.js 20.19+ or 22.12+ (Vite 7; Node 24 also works).
In this folder:
```sh
npm ci
npm run dev
# or
npm run build
npm run preview
```
Source build uses same Three.js r160 as game; versioned distribution
stays under this isolated folder. No original build scripts are invoked.

## Use
- Auto rally runs actual practice-ball feeds, bounces, authentic shot
  execution and player movement. Choose any stroke side, shot, hand
  and selected player. Pause the simulation for detailed inspection.
- With Auto rally off, selected actor waits for a valid requested strike
  (space or Request stroke); the other player remains a practice partner.
  WASD/arrows or direction controls move the selected player. Auto T
  controls original movement recovery behavior.
- Choose either athlete, upload a tightly framed frontal JPEG/PNG/WebP,
  move sliders and customize colors. Face view places the camera near
  the selected athlete's head. Image bytes remain local and are not a
  reconstructed 3D likeness.
- Screenshot captures the current rendered court canvas, not surrounding
  web controls. Record clip uses native Canvas captureStream/MediaRecorder
  where supported; stopping downloads a WebM or MP4 produced by the
  browser. No audio track is currently captured.
- Instant replay freezes live game stepping and plays a bounded rolling
  history of actual transforms at ¼, ½, or full speed. Scrub the slider,
  capture the replay, then Return live. Photo/color changes reset the
  rolling history because visual appearance is not captured per frame.
- Practice runner is not a replacement for entire match mode: score,
  serve adjudication, let rules, phone relay, network play and production
  HUD remain in the existing game. See PRD and architecture for migration.

## Code seams
`rig.js` exports createAthlete, prepareBasePose, solveAnatomy,
setAppearance, setFacePhoto, setFaceCrop, clearFacePhoto and
replaceFaceProvider. New provider attaches at the +Z-facing head anchor;
implement setPhoto, setCrop, clear and preferably dispose. Keep node
topology stable, or invalidate replay when swapping. `runner.js`
owns authoritative fixed steps and imports unchanged game contracts.
`media.js` owns snapshot playback and capture. `main.js` is the
independent scene/UI composition. Geometry is human-proportioned
procedural visualization, not a photoreal skinned asset; calibration
of extreme legacy reach and actual squash biomechanics remains a
production promotion gate.
