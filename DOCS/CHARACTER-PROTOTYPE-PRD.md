---
doc_id: "SQUASH-ARCADE-CHARACTER-PRD-001"
project: "rebots-online/squash-arcade"
product: "Squash Arcade — Likeness Studio"
version: "0.1.0"
date: "2026-12-16"
status: "approved scope from operator request; prototype acceptance pending"
baseline_commit: "c4fe0756e0a3d1e649fd44069085eb5c2b4b9d93"
architecture: "DOCS/ARCHITECTURE.md §6"
plan: "DOCS/CHARACTER-PROTOTYPE-PLAN.md"
checklist: "CHECKLIST.md / CHAR-01…CHAR-06"
kstore_namespace: "mba.robin.squasharcade.character"
kstore_schema_version: "1.3"
target_executor: "GLM-5.3 or higher non-reasoning deterministic executor"
owner: "Robin"
---

# Product requirements: Squash Arcade Likeness Studio

## 1. Outcome
Replace the visual abstraction of the existing Mii-style actor with human-proportioned, connected, anatomically plausible squash players while retaining the original game’s painstakingly developed physics, positioning, shot contracts and tactics. Turn players’ own likenesses into visible, editable in-game characters; let them capture and review actual play without staging fake highlights. Deliver this as an isolated Three.js sandbox in the existing **squash-arcade** repository. No Unreal Engine work, no production deployment, no change to the current default build.

**Prototype meaning:** human-proportioned procedural geometry and jointed limbs, with a usable front-photo projection and configurable appearance. A photoreal textured skinned human, multi-view facial reconstruction and expression blendshapes are subsequent production asset work; the replacement interfaces must accommodate them. Do not claim biometric identity reconstruction or calibrated medical anatomy.

## 2. Users and jobs
- Player: selects either athlete, uploads a front-facing image, adjusts framing and appearance, recognizes the character from a replay.
- Squash enthusiast/coach: changes handedness, observes a racket-up approach, tracks loading/plant/contact/recovery, compares backhand to forehand and reviews the last play in slow motion.
- Developer: mounts an athlete under a legacy actor root without changing gameplay position or timing; swaps the mesh/face provider; tests the same shot with and without visual presentation.
- Spectator: watches two players share the court; selects a useful camera, downloads a screenshot or records a clip.

## 3. Scope and priority
| ID | Priority | Requirement | Observable acceptance |
|---|---|---|---|
| C-01 | P0 | Isolated playable rally/character lab | Start independently from the game root; main game and Unreal project untouched. Two visible athletes, ball, court, keyboard/touch controls, live stage indicators. |
| C-02 | P0 | Human proportions & articulated motion | Full head/neck, pelvis, torso, shoulders, elbows, forearms, hands, thighs, knees, calves, ankles/feet. Distinct upper and lower limb segments connect; no detached floating mitts. |
| C-03 | P0 | Reuse actual game logic | Import StrokeMotion, PlayerMovement, BallPhysics, RacketKinematicsController, RacketGrip and shot/volley dependencies from the existing tree. No numerical physics fork, no visual-body collision feedback. |
| C-04 | P0 | Early preparation, loaded hips, plant, follow-through | Receiver raises racket before requested strike; side-on preparation; hips and thorax visibly separate; lead foot plants at contact, support pivots, racket stays in dominant hand; reverse motion for one-handed backhand and mirror hand selection. |
| C-05 | P0 | Shared court T recovery | Original target and acceleration rules; after contact run/recover toward role offset T, give receiver clearance; auto-T control and manual control if practical. |
| C-06 | P0 | Likeness interface | Choose either role; upload JPG/PNG/WebP via device picker; local-only texture from selected image on face surface, adjustable offset/scale; reset and editable skin/hair/jersey/height as supported. Default visible athlete without upload. |
| C-07 | P0 | Capture | Download current rendered frame as PNG, including actual likeness; record/start/stop rendered game canvas to supported video format; explicit availability/status and meaningful failure message, never a dummy download. |
| C-08 | P0 | Instant replay | Store bounded recorded visual transforms and ball state; replay recent interval at normal or slow rate while simulation is paused, scrub and return to exact live state. Capture works in replay. No recomputing ball history or score logic. |
| C-09 | P1 | Camera and observation | Court view, closer stroke/face view and stable user controls; responsive mobile layout with readable court. |
| C-10 | P1 | Asset replacement | Versioned face provider receives profile and returns/updates head material or compatible mesh. Document units, orientation, pivots, lifecycle and a future GLB adapter seam. |
| C-11 | P1 | Regression evidence | Baseline file hashes, stage observations, grip/plant continuity, both hands, screenshot/replay/clip evidence where available. Distinguish observed vs pending. |

## 4. Player flows
1. Open lab, review court and selectable player A/B. Change kit, appearance and hand; upload a frontal portrait. Preview/inspect head close up; adjust crop and reset.
2. Start automatic practice; choose forehand/backhand (plus available overhead/shot families), switch camera or take manual control. The physics step decides contact; animation shows anticipation, loaded stroke, follow-through and exit.
3. Screenshot at any moment. Start recording, play or replay, stop and download the actual supported video. If capture is unsupported, show that state, do not offer a false completion.
4. Open instant replay, pause/scrub/slow play. Resume restores live ball, actor, pose and camera without re-awarding a point or accepting a phantom stroke.

## 5. Preserved behavior contract
Legacy files remain unmodified. Retain 120 Hz ball integration, drag/Magnus, spin, heat, front/tin/out, wall/floor and nick behavior including back-glass sit-up; shot family/trajectory solving and volley opportunity; staged entry instead of waiting at intercept; back-wall reach; one committed hand; court clamping and mutual clearance; hand-neutral reset; replay independent from live adjudication. Full production integration must also retain scoring, let/no-let/stroke rulings, serve repertoire, gesture classification, input/companion/relay, AI difficulty/learning, HUD, audio/coaching and current point presentation. They remain in the original game and must not be regressed; isolated lab does not imply feature parity for all production surfaces.

## 6. Nonfunctional requirements
- Three.js version matches repository (0.160.0). ES modules, deterministic fixed game steps, interpolation or frame-rate-independent visual calculations, bounded replay memory; dispose photos and recorder resources.
- No changing ball or game body vectors from the presentation layer. Avoid per-joint geometry creation in frame loop; preallocate reusable geometry, render at device-appropriate pixel ratio. Profile on target mobile before commercial claims.
- All uploaded likenesses remain local; no auth/payment/upload service needed for this lab. A single photo is an appearance projection, not a full 3D identity.
- Accessible controls, clear state and format support, no customer-facing placeholder buttons; preserve stable topology during replay.
- No time-span development estimates. No external hosted asset dependency for default rig. Commercial-use provenance required for future third-party meshes.

## 7. Out of scope / promotion gates
No Unreal rewrite, live network play, monetization, Play Store packaging, production game scene replacement, full face reconstruction, expression capture, or game-wide UI migration in this isolated increment. Existing gameplay source is the authority. Before replacing default actors, run the original verification rubric and recorded regressions for serves, rulings, scoring, camera, three input paths, all shot families, opponents and replay shadows; compare against the current default build.

## 8. Acceptance / decision register
**Decided:** isolated branch, original contracts, procedural asset as first rig, photo projection locally, both roles editable, capture from rendered canvas, recorded-state replay. **Gate before production:** choose commercial-quality human asset pipeline and define full photo-to-head mapping; cross-device codec and quality matrix; calibrate motion with a squash player and measured segment proportions; consider consent/export UI in commercial sharing flow. **Not claimed:** exact human biomechanics, photorealism, full match parity, or real-device support until independently observed.
