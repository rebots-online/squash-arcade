---
doc_id: "SQUASH-ARCADE-CHARACTER-PLAN-001"
project: "rebots-online/squash-arcade"
scope: "isolated Three.js character prototype"
version: "0.1.0"
date: "2026-12-16"
baseline_commit: "c4fe0756e0a3d1e649fd44069085eb5c2b4b9d93"
branch: "prototype/anatomical-character"
prd: "DOCS/CHARACTER-PROTOTYPE-PRD.md"
architecture: "DOCS/ARCHITECTURE.md §6"
checklist: "CHECKLIST.md CHAR-01…CHAR-06"
kstore_namespace: "mba.robin.squasharcade.character"
kstore_schema_version: "1.3"
target_executor: "GLM-5.3+ non-reasoning deterministic executor"
workflow: "architect -> checklist -> coder -> observed verification -> integrator"
status: "architecture frozen for prototype scope"
---

# Project plan — connected anatomy, likeness, capture and replay

## Repository inspection (before implementation)
Baseline master c4fe0756e0a3d1e649fd44069085eb5c2b4b9d93; package Three.js 0.160.0.
- `src/game_engine.js` _createActorState: root Group, model, parts, racketPivot, racketMesh, pos/vel/targetPos, stridePhase, role, swingTimer/duration/type, maxSpeed. Model binding attaches separate Mii parts, scales model 1.06; axes local +Z chest and world front −Z.
- `src/mii_body_animation.js` setupArticulatedMiiRig: independent hip at y=.56, neck world y=1.18, foot pivots x=±.105, hands repositioned independently, spring lean/hop/twist, no connected anatomical elbow or knee chain. `src/mii_avatars.js` is SVG portrait profiles, not photo-based rig. `src/mii_model_overhaul.js` is material/shadow enhancement, not skeletal topology.
- Engine order: BallPhysics.stepBallPhysics -> StrokeMotion.prepare/update/commit -> PlayerMovement targets/locomotion -> racket kinematics -> base animation -> StrokeMotion.applyPose -> syncRacketGrip -> facial/shadow presentation. Keep that division.
- StrokeMotion phases idle/prepare/swing/recover; receiving within 3.2m ramps anticipation; .34 normalized contact progress, bounded floor-time-adjusted request, 0.24 follow-through + 0.16 recovery; snapshots lead/support world anchors; step target advances 0.28m, cancels stale tokens; contact positioning adjusts racket pivot, not game bodies.
- PlayerMovement provides T target role offsets, timed staged approach and winding, backswing step override, acceleration/inertia/clamping, 0.62m clearance, auto-T yield and volley planner.
- RacketGrip explicitly maps handedness to handLPivot/handRPivot, holds one-handed backhand, preserves balancing hand; do not infer hand from stroke side.
- BallPhysics handles four substeps per tick, temperature, drag and Magnus, walls, tin floor, spin coupling, nick and back-glass sit-up. ShotController computes real shot vectors, trajectory/volley modules feed positioning. Existing PointPresentation records render poses rather than resimulating; prototype replay extends this principle to manually accessible bounded buffer with non-destructive playback.

## Work packages and dependency graph
```mermaid
flowchart LR
 A[CHAR-01 baseline & boundary] --> B[CHAR-02 anatomical rig]
 A --> C[CHAR-03 fixed-step practice runner]
 B --> D[CHAR-04 replaceable likeness]
 B --> E[CHAR-05 capture/replay]
 C --> E
 D --> F[CHAR-06 verify & package]
 E --> F
```
| Package | Input / output | Definition of done |
|---|---|---|
| 01 | original contracts → immutable baseline manifest and independent entry | No writes to existing source; repository branch only; module imports use baseline original bodies. |
| 02 | root/pivots → human-scale visible segments and IK endpoints | Feet and dominant grip anchored to legacy world targets; articulated segments and independent hip/chest turn; head tracks ball; leg and arm lengths anatomical. |
| 03 | existing physics/shot/movement → practice rally | Fixed ticks; rules reject invalid contact; prepare before request; actual collision and hit updates; alternating player/receiver where practical, recover to T; controls exercise sides/hands. |
| 04 | local profile/image → head provider | Each role independent; upload, crop, clear, color/profile editing; prepare interfaces for textured GLTF head. |
| 05 | current frames → capture/record and playback | Real PNG; Canvas captureStream + MediaRecorder codec detection; bounded snapshots, scrub, playback speed, restore; no replay physics. |
| 06 | integrated lab → runnable delivery and evidence | Build independently, inspect browser, record limitations with actual results, package source and docs, commit to isolated branch. |

## Integration contract
Prototype root `prototypes/anatomical-character/`; live source imports from `../../src/` (or deeper relative path). Root package stays untouched. A standalone release may include exact upstream modules alongside the prototype using same relative structure. Three is pinned. No changes to game_engine, main index, distribution/deployment or Unreal. New files and additive canonical documentation only. No deletion, no temp-directory builds. Build output when bundling goes under versioned distribution path, never overwrite game distribution.

## Quality and verification
Observed browser review: wide & narrow layout, both players, forehand/backhand/left hand, early high carry, pelvis/chest separation, planted lead and support rotation, no grip discontinuity, auto-T and clearance, photo for each player, real PNG, start/stop downloadable codec, scrub/replay speed/return. Use original stroke tests as unchanged baseline where executable; no new production automated-test gate (existing operator override). Deterministic source/physics comparison and focused prototype smoke checks optional. Record visual defects, environment capability and pending real-device evidence rather than assuming completion.

## Risks / mitigations
| Risk | Treatment |
|---|---|
| Correction pushes grip beyond anatomical reach | Treat desired endpoint as a legacy target; solve elbow and shoulder conservatively, report extreme stretch; never move ball/root for reach. Production calibration required. |
| Procedural model looks synthetic | Human proportions, continuous shapes and textured face projection now; replace asset layer with licensed skinned mesh later. |
| Root movement conflicts with stance | World foot anchors from StrokeMotion; leg solve after applyPose; preserve explicit locomotion ownership. |
| Face mesh changes replay node indices | Keep stable nodes/material swap or invalidate old buffer with explicit notice. |
| Video capture unsupported or expensive | Capability probe, actual supported mime, clip size bounded/stop, explicit feedback; no silent fake output. |
| Legacy engine has extensive behaviors | Keep existing modules untouched; establish integration parity matrix before swapping production actors. |
| Replay affects live timing | Freeze simulation and snapshot exact visual state; restore before resuming; bound history. |

## Production migration sequence (not prototype acceptance)
1. Replace procedural renderer through its joint/face interface with a commercial-use skinned GLB, retarget hand/foot targets and facial blendshapes.
2. Bind adapter at actor creation, replacing only presentation; run same input/shot/rule/collision sequence through both renderers and compare ball state/score. Preserve existing face effects through adapter or separately mapped expressions.
3. Verify original match modes, serve and let rules, scoring, controls, opponent AI, VFX/audio, shadow/replay and camera; add media entry points to game HUD without obstructing play.
4. Optimize on desktop, mobile portrait/landscape, Android packaging only after evidence; release through existing multiplatform convention.
