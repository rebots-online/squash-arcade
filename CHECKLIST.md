---
doc_id: "ARGON-SQUASH-CHECKLIST-001"
architecture: "DOCS/ARCHITECTURE.md v2.9.0"
change_id: "SQUASH-LIFELIKE-001"
status: "lifelike match in review; web release pending"
updated_at: "2026-12-22"
source_baseline: "4b5f639"
architecture_commit: "c3b833f"
target_execution_model: "GLM-5.3 or highest available non-reasoning deterministic executor"
kstore_namespace: "mba.robin.squasharcade"
acceptance_ref: "DOCS/TEST_RUBRIC.md#lifelike-match"
---

# Squash Arcade — approved independent implementation checklist

> **Recording reminder — complete (2026-12-21).** Asked Robin once whether a squash video or audio clip has been found for racquet hits and court sounds.
Architecture: DOCS/ARCHITECTURE.md v2.9.0 (prior tasks retain their original contracts). User approved initial implementation on 2026-10-21; later requests are identified per item. Initial baseline: GitHub 7b1df9b. Historical tasks and operator gates remain in DOCS/HISTORY/CHECKLIST-before-smart-volleys.md; no older pending roadmap is silently included.

Four states: `[ ]` unstarted -> `[/]` undertaking -> `[X]` implemented with verification -> `✅` independently semantically validated. AP1–4 adopted; AP5 remains draft. No test-only sibling task and no external live service in coder Accept.

Current operator override: no automated tests for follow-up work. TASK-40–45 test commands below are historical completed-release instructions, not current gates. TASK-46–48 are independent on release 178584f; each includes its own implementation and focused browser observation. No task requires another follow-up task.


## TASK-71 — Players circle around each other; ready position further back

- **Status**: [X] (2026-12-23, six matches not used for tuning, seeds 11, 222, 3333, 44444, 555, 6060: no pass under 0.35 m, closest 0.38 m, before 135 and 0.04 m; 5.2 shots per rally, before 5.7; red 49%; "Stroke" 20 and double bounce 45 in 269 points, before 21 and 25 in 265; back in 0.78 s. Ready position unchanged, see architecture.)
- **Dependencies**: architecture e9da627. Independent of TASK-70.
- **Requirements**: SQUASH-FOOTWORK-001, "Circling" and "Ready position". Movement physics change directed by the operator.
- **Files**: src/squash/PlayerMovement.js; src/squash/TuningConfig.js and src/squash/TuningPanel.js (values and sliders). Read-only: everything else.
- **Do**: As the two architecture paragraphs say.
- **Accept**: Six seeded matches (`gap` and `rallies` of `scripts/observe-lifelike.mjs`): centres closer than 0.35 m in at most 5 passes (124 before), never under 0.25 m; shots per rally at least 5.0; points won by the red player 45 to 60%; "Stroke" calls no more than 25 and points lost to a double bounce no more than 45 in about 250 points; back near the ready position after a wide hit in at most 0.85 s. No stalls, jitter or wall-hugging. Lint clean. No unit test added.

## TASK-70 — One coached step sequence for approach, stroke and recovery

- **Status**: [X] with one line not met (2026-12-24, `steps` and `stats`): same foot twice 2.2%, before 10.9% counted the same way; long approaches 3 steps median, 4 at the 90th percentile; opposite foot last 140 of 140; off the floor outside its own step at most 0.10 s, before up to 1.68 s; position trace unchanged. Not met: recoveries over 2.6 m take 4 and 5 steps, limit 3 and 4, closing step included. Floor sliding rose about 20%, mostly the back toe in the step into contact.
- **Dependencies**: architecture e9da627.
- **Requirements**: SQUASH-FOOTWORK-001, "One step sequence".
- **Files**: src/athletes.js (`footwork` and what it needs); src/squash/StrokeMotion.js (`strideThrough`, the hand-over of the feet, and a stroke-start time if needed). Read-only: PlayerMovement, BallPhysics, ShotController, RacketGrip, lifelike_body.
- **Do**: As the architecture table and the paragraph under it say. The stroke layer keeps the lead step into contact and the planted shoes; it no longer adds steps of its own after contact.
- **Accept**: `node scripts/observe-lifelike.mjs steps`: same foot twice running in at most 3% of steps; approaches of 2.6 m or more take at most 3 steps at the median and 4 at the 90th percentile; recoveries of 1.6 m or more likewise, closing step included; opposite foot is the last to step before contact in at least 90% of ground strokes; steps under 0.3 m at most 10%, closing steps aside. `stats` keeps the position trace of the commit it starts from, and its swing, wall and stretch lines are no worse. No sliding or hovering shoes in `strokes`. Existing Node tests pass. Lint clean. No unit test added.

## TASK-69 — Lifelike body by default, switch, replay fix, native path

- **Status**: [X] (observed in the running game 2026-12-23: first frame, both switches mid-match, reload, parameter over saved setting, model blocked, and a body switched on during a replay with every recorded transform equal to an undelayed run; lint clean. Native packages are built from the combined branch.)
- **Dependencies**: architecture 1f1675f. TASK-64 to 68 are reserved by pull request 3.
- **Requirements**: SQUASH-BODY-DEFAULT-001; review comments on pull request 2.
- **Files**: src/lifelike_body.js; src/athletes.js (the attach call and import only); src/game_engine.js (`loadAssetsAndStart` only); src/squash/PointPresentation.js (`nodesOf` only); src/squash/CourtHUD.js (the checkbox); public/court-hud.css (only if the checkbox needs it). Read-only: everything else. The court is out of scope.
- **Do**: Implement the architecture section. Keep the classic athlete code. `setBody` restores exactly the visibility and jersey-mark positions the classic athlete had. Loading failure logs one console error.
- **Accept**: In the running game: no parameter shows the lifelike body on the first rendered frame; `?body=classic` shows the classic one; the checkbox switches both ways mid-match and survives a reload; the parameter overrides the saved setting without changing it. With the model held back until a point replay is running, racket and swing arc follow the recording exactly as in an undelayed run, and the body group's own transform stays identity. With the model blocked, the game starts with the classic athlete. The production build contains the model and loads it from a subfolder. Lint clean. No unit test added.

<!-- BEGIN SC8 v1.0 -->
## Portfolio requirements — SC8 v1.0

Template v1.0, Admin-Manual 509da69f. Project: Squash Arcade. Owner: Robin. Added 22 December 2026 against architecture v2.9.0. Surfaces: web app, Linux desktop, Windows desktop, Android. No row is implemented or waived. The new menus are the next step of the lifelike plan; screens, files and rubric IDs are assigned there, before that step's architecture. HOME rows have no screen or owner module yet.

- [ ] **HOME-01 · Entry and history (SC9)** — Accept when every first-use and returning Home exposes What's New, an eligible in-feed card and reachable history, including direct entry to an active workspace. No interruption, focus theft or fabricated content.
- [ ] **HOME-02 · Publication and targeting (SC9)** — Accept when one authorized publisher can schedule, localize, target, withdraw and expire announcements across selected apps without a binary update. Release facts match the release manifest. Ineligible content stays hidden.
- [ ] **HOME-03 · State and offline use (SC9)** — Accept when unread, read and dismissed states survive restart, revisions deduplicate, cached content respects expiry and core work continues offline. Push and login are optional.
- [ ] **HOME-04 · Measurement (SC9)** — Accept when permitted impressions, opens, actions, dismissals and attributed outcomes use stable IDs, avoid duplicate counts and respect telemetry choices. With collection disabled, the full feature remains usable and sends no analytics.
- [ ] **UI-01 · Design authority (SC10)** — Accept when each screen maps to accessible versioned design source, the product brand rules, semantic tokens and a named component implementation. Open: the Broadcast Night and Studio Dark screens are on a design canvas and are not yet frozen under `LIBS/UI/` (TC12).
- [ ] **UI-02 · Interaction and accessibility (SC10)** — Accept when navigation, controls, focus, feedback, content states and supported input modes meet the product profile on each declared surface.
- [ ] **UI-03 · Visual regression (SC10)** — Accept when the rubric identifies the approved baseline, comparison states, device or viewport matrix, evidence location and disposition of visual differences for each affected surface.
<!-- END SC8 v1.0 -->

## TASK-68 — Smooth recovery to the T from the moment of contact

- **Status**: [X] implemented in 3a19ded; awaiting independent validation
- **Dependencies**: architecture 78057e1; TASK-67 in place.
- **Requirements**: SQUASH-LIFELIKE-001, "Smooth recovery to the T". Movement physics change directed by the operator.
- **Files**: src/squash/PlayerMovement.js (`stepActorLocomotion` only); src/athletes.js (`footwork` closing step only); src/squash/TuningConfig.js (`movementAndAI.recoveryPushOff: 1.6` with a comment); src/squash/TuningPanel.js (one slider). Read-only: everything else.
- **Do**: Exactly the first four bullets of the architecture paragraph (push-off, braking, closing step). `strokeMotion.contactEmitted` with phase `swing` marks contact to end of follow-through.
- **Accept**: Back at the T both shoes are flat and the body does not pass the T by more than 0.05 m. `node scripts/observe-lifelike.mjs rallies`: at 0.3 s after a hit the median extra distance to the T is at most 0.20 m; median time back within 0.9 m is at most 0.80 s; points won by the red player 45 to 60%; mean shots per rally at least 5.2. `stats`: swing, facing and wall lines no worse than at TASK-67. Shoes do not slide in `strokes`. Lint clean. No unit test added.

## TASK-67 — Keep the drawn player inside the side walls; clean crowd hair

- **Status**: [X] implemented in 492436f; evidence DOCS/VERIFICATION/lifelike-match-20261222.md; independent validation pending
- **Dependencies**: architecture bf78d31; TASK-65 and TASK-66 in place.
- **Requirements**: SQUASH-LIFELIKE-001, "Inside the court" and "Seated crowd hair".
- **Files**: src/squash/RacketGrip.js; src/athletes.js (`finishPose` only); src/game_engine.js (`_updateAthlete` call and import only); src/squash/SeatedCrowd.js (`person` hair only). Read-only: src/lifelike_body.js, StrokeMotion, PlayerMovement, BallPhysics, racket_kinematics.
- **Do**: As the two architecture paragraphs say. Wall planes come from `COURT_SPECS`. The correction must grow smoothly from zero as the head nears the limit, so nothing snaps. Hair is one partial sphere, same centre as the head, about 1.08 times its size, tilted back so the face stays clear.
- **Accept**: `node scripts/observe-lifelike.mjs stats` reports: position trace -1081932899 and score 4-3; head, both hands and racket through a side wall in 0 frames; largest arm stretch no more than 1.21x in a swing and 1.05x otherwise; the swing and facing lines no worse than before. Wide swings look natural in `strokes`. Crowd hair has a clean edge at the close desktop camera. Lint clean. No unit test added.

## TASK-66 — Traditional side-on swing that carries into the recovery

- **Status**: [X] implemented in 6445f47; evidence DOCS/VERIFICATION/lifelike-match-20261222.md; independent validation pending
- **Dependencies**: architecture 1b503ff; shares `footwork` with TASK-65, so one coder does both.
- **Requirements**: SQUASH-LIFELIKE-001, "Traditional swing" table.
- **Files**: src/squash/StrokeMotion.js (`update` yaw targets only, plus two constants); src/athletes.js (`footwork` facing only); tests/stroke-motion.test.mjs (only assertions that state the replaced 55 degree angle). Read-only: PlayerMovement, BallPhysics, ShotController, racket_kinematics, RacketGrip.
- **Do**: (1) Replace the literal 55 degree contact target with `CONTACT_YAW` (78 degrees) and both follow-through targets of 0.16 rad with `THROUGH_YAW` (25 degrees) past the front wall. (2) In `footwork`, let the wind-up reach full weight for a near ball while travelling: combine the existing remaining-distance factor with `1 - smoothstep(ball distance, 1.2, 2.2)` by maximum. (3) After a stroke, while travel still points to the hitting side, face `ready` rather than the travel direction, so the turn never reverses. Overhead strokes, step timing, shoe planting, contact timing and positions stay as they are.
- **Accept**: `node scripts/observe-lifelike.mjs stats` reports: position trace -1081932899 and score 4-3, unchanged; median contact angle 75 to 80; at least 85% of ground strokes start 60 degrees or more side-on; opposite shoe in front in every stroke; median turning back within 0.6 s is 0 and the 90th percentile at most 10 degrees. No unit test added. Lint clean.

## TASK-65 — Match camera by device, facing the front wall, readable Studio Dark

- **Status**: [X] implemented in 6445f47; evidence DOCS/VERIFICATION/lifelike-match-20261222.md; independent validation pending
- **Dependencies**: TASK-64 source 7d02641; architecture c3b833f.
- **Requirements**: SQUASH-LIFELIKE-001; §4.7 match camera table; "Facing" and "Studio Dark visibility".
- **Files**: src/squash/CourtCamera.js; src/squash/TuningConfig.js; src/game_engine.js (`_closeCamera` and its import only); src/athletes.js (`footwork` only); src/squash/CourtLook.js (`LOOKS.studio_dark` only). Read-only: StrokeMotion, PlayerMovement, BallPhysics, RulesEngine, CourtGeometry.
- **Do**: (1) Export `usesCloseCamera(setting, aspect, coarsePointer)` from CourtCamera: `'close'` true, `'court'` false, otherwise `!coarsePointer && aspect >= 1.2`. Set the `matchCamera` default to `'auto'` with a comment naming the three values. `_closeCamera(mode)` stays limited to RALLY_CAM and calls the function with `this.camera.aspect` and one MediaQueryList for `(pointer: coarse)` held by the engine. (2) In `footwork`, limit the travelling facing to `MAX_TURN` (90 degrees) either side of PI. Side when travel has a backward component comes from `gait.side`, fixed at run start or cut; forward travel uses its natural side. Leave ready, wall, wind-up, gait distance, step count, shoe targets and swing yaw untouched. (3) Lighten the Studio Dark side walls and extend the two rear rim lights so that a dark-haired head in either front corner separates from the wall. Broadcast Night, court markings and exposure stay as they are.
- **Accept**: Desktop 1280x720 rally uses the close view; phone 390x844 and 844x390 and a 700x900 desktop window show all four floor corners; resizing across 1.2 switches without reload. Travelling players never exceed 90 degrees from the front wall in rally play. `node scripts/observe-lifelike.mjs stats` keeps position trace -1081932899 and score 4-3, as at 7d02641. Head and front wall readable in Studio Dark in both front corners. Lint clean. No unit tests. Evidence: DOCS/VERIFICATION/lifelike-match-20261222.md.

## TASK-64 — Lifelike match: court themes, body, footwork and reach

- **Status**: [X] (source pushed at 7d02641; Android, real-GPU and left-handed observation pending). This entry was written after the code, which departs from the architecture-then-checklist order.
- **Dependencies**: [] (master 4b5f639, body trial).
- **Requirements**: SQUASH-LIFELIKE-001; court theme is the player's choice, Broadcast Night first; steps and orientation come from the physics.
- **Files**: src/squash/CourtLook.js (new); src/squash/SeatedCrowd.js (new); src/lifelike_body.js; src/athletes.js; src/squash/StrokeMotion.js; src/squash/RacketGrip.js; src/squash/CourtCamera.js; src/squash/TuningConfig.js; src/game_engine.js; src/hud_ui.js; index.html. Read-only: BallPhysics, RulesEngine, PlayerMovement, ShotController.
- **Do**: Add Broadcast Night and Studio Dark as data over one shared court. Turn the continuous body on by default with `?body=classic` as the way back. Keep planted shoes planted, both down at contact with the lead shoe in front. Turn the racket about its string centre so the arm does not stretch.
- **Accept**: Four themes selectable in the menu and switchable in play. Ball and player positions equal the previous code in a seeded trace. Match, replay and phone portrait run without page errors. Evidence: DOCS/VERIFICATION/lifelike-match-20261222.md.
- **Still unobserved**: frame rate on Android and on a real GPU; left-handed play with the lifelike body.

## TASK-63 — Red owns shot chips; stadium uses Robin's supplied Roche logo

- **Status**: [X] (source, lint, browser shot ownership and local web build verified; public deployment and exact reported rally reproduction pending). Evidence: DOCS/VERIFICATION/shot-ownership-branding-20261221.md.
- **Architecture**: SQUASH-NUDGE-LOGO-001, architecture commit 11bb3d5; baseline 6f3011f.
- **Files**: src/game_engine.js; src/squash/StadiumBranding.js (new); src/assets/rochefavico.webp (exact supplied asset). Read-only: BallPhysics, RulesEngine, ShotController, PointPresentation, existing deployment script.
- **Do**: Remove spectatorShotNudge consumption from the opponent AI callback, retaining red callback consumption and all existing expiry, reset and feedback paths. Do not change shot physics or scoring. Replace pharmaceutical-style canvas logo with original supplied WebP on both flanks of the stadium banner; load/decode it once, use shared banner factory for both flips, maintain same wordmark and materials; gracefully retain plain wordmark if decode fails, without false logo.
- **Accept**: Key 5 during red's outgoing shot shows red selection; blue's next return retains its AI choice, and next eligible red shot consumes the nudge. Observe legal second floor contact yielding exactly one point in PAR scoring; distinguish intervening return/let/replay. Both stands use exact supplied logo, no hexagon; no change to arena, portrait, racquet or ball physics. Browser runtime observations and lint (no unit tests); source commit/push; build/release only under standing version/artifact conventions and preserve pending racquet build.

## TASK-62 — Correct release attestation before racquet build

- **Status**: [X] (corrected stamper, local BUILD attestation verified; remote release pending)
- **Dependencies**: TASK-61 source commit 00aca4e; architecture 9a86a6c (release attestation paragraph).
- **Files**: scripts/stamp-build.mjs only.
- **Do**: Replace the epoch-seconds expression with the exact CC2 epoch-minute modulo expression in the architecture. Keep current first changed-revision allocation, sourceCommit and builtAt stamping intact. Do not edit version.txt by hand. No other build or product logic change.
- **Accept**: Run the root build script once for this changed product source; verify generated BUILD matches its recorded builtAt epoch minute modulo 100000, version paths and symlinks. Reuse the output on delivery retry; preserve prior releases.

## TASK-61 — Authentic squash racquets for portrait athletes

- **Status**: [X] (source implemented/pushed; release and full rubric verification pending)
- **Dependencies**: [] (master 001b889; architecture commit 52dc768).
- **Requirements**: SQUASH-RACQUET-001; exact materials, coordinates, metadata, ownership and non-regression boundary in architecture v2.8.0.
- **Files**: src/squash/SquashRacquet.js (new); src/game_engine.js; src/squash/RacketGrip.js; src/racket_kinematics.js; src/swing_vfx.js. Read-only: athletes.js, StrokeMotion.js, ShotController.js, PointPresentation.js, player_gallery.js, BallPhysics.js, build_all.sh.
- **Do**: Implement the shared metre-scale teardrop model with clipped strings, grip, shaft, frame and actor accent. Install it on all four athletes with no tennis asset load; preserve stored tennis asset, pivot, roles and model initialization. Use the group's numeric anchors in grip, primary rim sampling and VFX mesh fallback; preserve existing legacy fallback paths. Do not change simulation, stroke algorithm, character/portrait or replay modules.
- **Accept**: Inspect actual desktop and phone-width play, both racquets, forehand/backhand and changed handedness, live contact/score, replay completion or skip, and Players portrait editor. Compare visible evidence to the frozen rubric; no unit tests. Run static lint and the existing root web build, preserve old release paths, commit/push source then stamped output, deploy the exact verified web directory and compare served version and bytes. Record limitations rather than mark unobserved verification complete. Prior queued tactics remain independent.
- **Observed delivery**: Source 00aca4e, stamper ffb3911. v1.24.63832 built locally, desktop and 390×844 court observed, keyboard Cut Drop and Players gallery observed; no tennis GLB request. Native all-platform check lacked cargo; full replay/handedness/portrait-apply acceptance not observed. Remote archive upload blocked by connector 16 MiB request limit and Git CLI authentication; full release preserved locally. See DOCS/VERIFICATION/racquet-correction-20261221.md.


## TASK-59 — Clear the court and surface three play methods

- **Status**: [X]
- **Dependencies**: [] (78aec6d; independent of native packaging, billing and queued tactics).
- **Requirements**: HUD-1, HUD-2 (§4.20).
- **Files**: src/squash/CourtHUD.js; public/court-hud.css; index.html; src/game_engine.js. Read-only: existing HudUI IDs/callbacks, MotionController RELAY_ENABLED/enableWebcam and shot selectors.
- **Do**: Reparent the existing bottom settings/music controls into the collapsed hamburger setup at every width. Put the existing red shot choice and descriptive continuum in the upper HUD, keep six usable shot/Let chips along the lower edge. Preserve IDs/listeners and camera/gameplay. Add three prominent start methods. Keyboard uses existing match callback; phone/camera show their instructions, with self-contained textual fallback if ArcadeBriefing is absent. Phone pairing is capability-gated; camera starts only after explicit permission succeeds. Keep recovery and menu access.
- **Accept**: Follow scenes A, C–G in DOCS/TEST_RUBRIC.md with this entity's controls. All settings remain reachable, no lower settings obstruction, no implicit timing mapping or static API polling. Desktop/portrait/landscape and keyboard focus remain usable. No sibling-task dependency; implement simple instruction fallback within this item.
- **Observed delivery**: v1.11.82396 published to Surge. Menu/three methods, responsive layout, keyboard match entry, unavailable-camera recovery and zero static relay requests observed. Physical phone/camera play and the exhaustive camera sweep remain unobserved; see DOCS/VERIFICATION/arcade-briefing/OBSERVED-RUN.md. This marker records implementation with scoped runtime evidence, not independent semantic acceptance.

## TASK-60 — Animated arcade briefings with protected narration

- **Status**: [X]
- **Dependencies**: [] (78aec6d; engine and original menu are sufficient).
- **Requirements**: BRIEF-1–3 (§4.21).
- **Files**: src/squash/ArcadeBriefing.js; src/squash/ArcadeSchematic.js; public/arcade-briefing.css; src/audio_engine.js; src/game_engine.js; index.html. Read-only: existing menu/start callbacks, MotionController and IntroDirector.
- **Do**: Implement the full three-chapter lifecycle/content, narrated priority channel, local animated isometric diagrams and responsive accessible overlay specified in §4.21. Wire existing narrator invite and controls-guide entry even without TASK-59. Background scoring/replays stay live but cannot replace speech or foreground content. Include cleanup, reduced motion, silent reading time, focus/input isolation and mode start/recovery.
- **Accept**: Follow scenes A–G in DOCS/TEST_RUBRIC.md, observing actual chapter animations, scoring beneath narration, automatic and requested flows, exits, browser visibility and capability recovery. Capture integrated evidence after both items; no intermediary test/reviewer gate. Source/build/publication markers do not certify physical phone or camera play.
- **Observed delivery**: Public automatic placement/phone/camera sequence, moving diagrams and scoring behind the foreground, requested guide, reduced motion, focus/Escape, mute/unmute and human help pause/resume observed. Browser speech ended immediately on this host, so audible delivery is unverified. Screen captures contain no audio and do not certify every rubric scene continuously; see DOCS/VERIFICATION/arcade-briefing/OBSERVED-RUN.md.

## TASK-58 — Keep one racket hand and remove backhand grip jumps

- **Status**: [X]
- **Dependencies**: [] (baseline 60176e6; independent of billing and queued tactics).
- **Files**: src/racket_kinematics.js; src/squash/RacketGrip.js (new); src/squash/StrokeMotion.js; src/game_engine.js. Read-only: mii_body_animation.js and existing rig/recorded pose structure.
- **Do**: Implement §4.19: dominant-hand ownership through the stroke, complete left-handed mirroring, shared preparation side, actual-pose swing start, neutral recovery, and final selected-hand grip synchronization with a separate balancing hand. Preserve live physics/contact, torso turn/foot planting and replay poses.
- **Verify / Accept**: Observe the reported overlapping hands in the deployed backhand; inspect corrected forehand/backhand grip attachment, free-hand separation, continuity through swing start/recovery, explicit left-handed selection and replay. No automated tests. Build, commit/push each sensible change, deploy and verify public release bytes. Record focused runtime evidence and limits.

## TASK-57 — Stop unconditional polling of unavailable relay APIs

- **Status**: [X]
- **Dependencies**: [] (baseline 97a1192; independent of queued tasks).
- **Files**: src/motion_controls.js; src/game_engine.js; src/hud_ui.js. Read-only: vite.config.ts relay responses and existing room/input callbacks.
- **Do**: Implement architecture §4.18 completely: static-build capability off by default, explicit backend opt-in, demand-driven session start/stop, single cancellable timeout chain, request timeout, response validation, bounded error backoff and terminal failure stop. Gate automatic feedback and snapshot writes; preserve local controls/vibration and phone event decoding. Reconfigure safely on room changes and stop on disposal.
- **Verify / Accept**: Inspect live static-build network requests during spectator and solo play and after requesting pairing; no automatic relay calls. Inspect enabled local relay pairing and stop behavior with one request in flight at most. Build, record observed evidence and limits, commit/push and deploy; verify public release bytes. No automated tests.

## TASK-56 — Keep replay shadows with the recorded players and ball

- **Status**: [X]
- **Dependencies**: [] (baseline ac7032f; independent of queued tasks).
- **Files**: src/game_engine.js. Read-only: PointPresentation.apply and updateCharacterContactShadow in src/mii_model_overhaul.js.
- **Do**: Update both actor contact shadows in the replay animation bypass, deriving hop height from the displayed root and recorded actor position. Preserve the bypass of live body/racket/face animation. Track the ball core caster and disable its hard cast shadow only during POINT_REPLAY; keep the soft ball contact shadow and restore the caster in normal play. Preserve physics, recorded transforms, scoring, tin and camera.
- **Verify / Accept**: Observe the reported stale shadow positions and isolate the apparent second floor ball in a held live replay. Observe corrected early/mid/late replay shadows following both recorded actors and the single rendered ball without the displaced hard shadow. Observe normal replay completion and skip restoring the ball caster and live shadows. Record focused browser evidence and limits in DOCS/VERIFICATION/gameplay-followup.md. No automated tests. Build, commit/push, deploy and verify served release bytes; preserve prior dist for rollback.

## TASK-55 — Announce the actual let ruling

- **Status**: [X]
- **Dependencies**: [] (baseline 43f2ba8; independent of queued tasks).
- **Files**: src/squash/RulesEngine.js; src/game_engine.js. Read-only: AudioEngine announceScore/playVoiceCallout and existing appeal resolver.
- **Do**: Pass authoritative appeal metadata into the shared referee callout formatter. Map NO_LET, YES_LET and STROKE explicitly before interpreting prose; distinguish text-only denied lets before any granted-let fallback. Use the same result for the banner and speech. Preserve ruling/scoring, score/handout/game/match wording, actual let replay and sound settings.
- **Verify / Accept**: Observe an invalid appeal in the running browser, confirm the point is awarded against the caller and both banner and speech request begin "No let!". Inspect granted-let/stroke handling and ordinary score path. Record browser observation versus actual listening scope in DOCS/VERIFICATION/gameplay-followup.md. No automated tests. Build once, commit/push and deploy; verify the public build and preserve the previous release for rollback.

## TASK-53 — Roll up mobile setup and make player identity readable

- **Status**: [X]
- **Dependencies**: [] (baseline eb63836; independent of TASK-54 and queued tasks).
- **Files**: index.html; public/styles.css; src/game_engine.js. Read-only: HudUI show/hide and existing control callbacks.
- **Do**: Start setup collapsed before initial game load on widths up to 900px and coarse-pointer widths up to 1200px. Provide one Menu handle to open/roll up configuration without resetting the rally or control mode. Reserve the compact top bar for both avatars, score, legible YOU/red label outside the clipped portrait and Menu. Retain secondary functions through the expanded panel/secondary controls; include camera, replay and tuning access. Make expanded setup scrollable and the sound-unlock prompt compact. Preserve arcade styling, desktop setup, red shot-choice feedback and whole-court camera.
- **Verify / Accept**: Observe fresh mobile-width load, menu expansion/collapse, score and avatar separation, readable YOU and reachable secondary actions. Inspect portrait phone, fold/tablet width and landscape plus desktop; confirm opening configuration does not restart play. Record actual browser viewport scope in DOCS/VERIFICATION/gameplay-followup.md; no automated tests or physical-device claim. Build, commit/push and deploy the complete item.

## TASK-54 — Keep a translucent red tin boundary in replay

- **Status**: [X]
- **Dependencies**: [] (baseline eb63836; independent of TASK-53 and queued tasks).
- **Files**: src/squash/CourtGeometry.js; src/game_engine.js. Read-only: PointPresentation camera path and physical tin height/collision rules.
- **Do**: Replace replay-only tin hiding with visible darker translucent tin panel and translucent red top strip for front-wall viewpoints. Slightly darken the normal panel; retain scene depth testing and physical boundary position. Restore normal material treatment on viewpoint exit and skip. Keep ball/players readable through the overlay and preserve camera orbit, framing and scoring.
- **Verify / Accept**: Observe a front-facing replay opening and orbit, then skip/finish to normal play; inspect the tin boundary on light and dark court themes and a compact viewport. Confirm visible objects/material restoration and unchanged height. Record scope in DOCS/VERIFICATION/gameplay-followup.md. No automated tests. Build, commit/push and deploy the complete item.

## TASK-52 — Prevent replay rotation from reversing later gameplay

- **Status**: [X]
- **Dependencies**: [] (baseline 63adb65; independent of queued TASK-50/51).
- **Files**: src/game_engine.js; src/squash/StrokeMotion.js; src/squash/PlayerMovement.js. Read-only: PointPresentation quaternion pose playback and character hierarchy.
- **Do**: Replace partial root yaw writes with complete yaw-only `(0, yaw, 0)` rotations wherever gameplay owns actor facing, including setup, serve/showcase, locomotion, preparation, stroke and recovery. Recorded replay quaternions can yield equivalent Euler X/Z components of PI; clear those components on gameplay ownership instead of carrying them into the next rally. Preserve the replay's recorded poses, local hip/head/limb motion, stroke side, contact, physics and camera.
- **Verify / Accept**: Capture the defect in the deployed game, inspect the complete root orientation, and confirm the same frozen pose faces correctly when residual X/Z rotation is cleared. Observe actual rallies after natural replay completion and early skip on the corrected build, including both players and forehand/backhand strokes. Record scope in DOCS/VERIFICATION/gameplay-followup.md. No automated tests. Build, commit/push and deploy the corrected version; verify public version and bundle bytes. This correction does not implement queued serve/volley tactics.
- **Evidence**: Deployed 1.5.77385 from source 99aa48e; observed natural replay exits, manual opening skip and both actors' forehand/backhand contact poses. Public version, HTML, metadata and bundle bytes verified. See DOCS/VERIFICATION/gameplay-followup.md and facing-replay-fix-live.png. Human feel evaluation remains separate from these focused observations.

## TASK-50 — Choose volley placement around the opponent (queued)

- **Status**: [ ]
- **Dependencies**: [] (complete implementation can start from release 63adb65).
- **Files**: src/squash/VolleyPlanner.js; src/squash/OpponentAI.js; src/squash/ShotController.js; src/game_engine.js as needed for choice feedback. Read-only: existing physics, contact timing and chip-display interfaces.
- **Do**: Evaluate opponent coverage of the intended landing and interception lane. When the opponent waits in front, prefer a high-enough deep straight or crosscourt volley into the rear corner away from them; do not default to a volley drop, including an easily covered opposite-front-corner drop. Retain opportunistic drops against an opponent unable to cover the front. Preserve physical reach, smart length, back-wall sit-up timing and explicit human shot-family choice. Apply to both AI roles and keep red's displayed choice accurate. This tactical correction precedes the experimental serve work in the queue but has no task dependency.
- **Verify / Accept**: Observe front-court and deep opponents, both actors and court sides, and reachable front/mid/back-court volleys in the running game. Record actual shot choices and trajectories: front coverage discourages drops; good deep placement clears interception; an exposed front still permits a volley drop. Include all tuning and feedback changes in this task. No automated tests. Record the observation scope and remaining feel questions in DOCS/VERIFICATION/gameplay-followup.md; build and publish when this task is implemented.

## TASK-51 — Explore and enable shot chips for serves (queued)

- **Status**: [ ]
- **Dependencies**: [] (complete implementation can start from release 63adb65).
- **Files**: src/game_engine.js; src/motion_controls.js; src/squash/ShotController.js; src/squash/TuningConfig.js; src/squash/TuningPanel.js; index.html; public/styles.css as needed. Read-only: current serve state machine, readiness, rules and physics.
- **Do**: Experiment with useful legal serve ranges and connect chips/keys 1–5 to red's serve in human and spectator-influence modes. Candidate meanings: Drive = typical hard serve; Lob = lob serve; Boast = corkscrew-style experiment; Drop = unresolved; Kill = potentially an extra-hard serve. Do not treat tentative mappings or numerical ranges as settled. Resolve and describe useful behaviour before exposing a family, recording any unsuccessful corkscrew/Drop experiments. Own selection timing through toss/contact, trajectory construction, tuning, labels and red-choice blink/hold feedback within this item. Preserve existing readiness, legal validation and rally behaviour.
- **Verify / Accept**: Observe every offered serve from both service boxes, with human chip/keyboard input and spectator influence on red. Document useful trajectory ranges, faults, practical distinctions and unresolved choices; no guaranteed winners or hidden fallback contradicting the displayed family. No automated tests. Record evidence in DOCS/VERIFICATION/gameplay-followup.md; build and publish when this task is implemented. This is queued exploration, not a change to the current evaluation build.

## TASK-46 — Correct backward-facing backhand rotation

- **Status**: [X]
- **Dependencies**: [] (baseline 178584f).
- **Files**: src/squash/StrokeMotion.js; src/squash/PlayerMovement.js; src/game_engine.js; src/racket_kinematics.js. Read-only: character rig geometry.
- **Do**: Honour explicit actor-relative forehand/backhand choice and unify stroke, locomotion and ready-pose yaw with the model's front-wall-facing PI yaw. Preserve handed stance, opposite-foot step and live contact. Remove the tracking-angle discontinuity at the centre line.
- **Verify / Accept**: Inspect rendered forehand/backhand poses, including front and back court; backhand closes toward its ball side and opens toward the front wall without a backward turn. Reach, timing and shot family remain unchanged. Record actual observation in DOCS/VERIFICATION/gameplay-followup.md. No automated tests.

## TASK-47 — Keep bounced-ball reception current

- **Status**: [X]
- **Dependencies**: [] (baseline 178584f).
- **Files**: src/squash/PlayerMovement.js; src/squash/OpponentAI.js; src/game_engine.js. Read-only: current ball/prediction, VolleyPlanner and live contact rules.
- **Do**: Use remaining prediction time, discard expired bounced-ball samples and commit the approach when contact is due. Release the cancelled swing's cooldown after a failed contact while the incoming ball remains playable, allowing a fresh real attempt. Keep successful recovery, existing volley priority and valid back-wall sit-up behaviour.
- **Verify / Accept**: Observe receiver movement and actual return around the service box in the running game; confirm a deep ball still receives the established back-wall treatment. No artificial contact/reach, no automated tests. Record evidence in DOCS/VERIFICATION/gameplay-followup.md.

## TASK-48 — Rearward-facing opening for every point replay

- **Status**: [X]
- **Dependencies**: [] (baseline 178584f).
- **Files**: src/squash/PointPresentation.js; src/game_engine.js; index.html; public/styles.css. Read-only: CourtGeometry front-wall transparency and existing camera restoration.
- **Do**: Open every recorded point replay from the front side looking rearward, cut into the opening, then orbit and zoom. Apply front-wall transparency while needed; restore on exit. Replace the central replay banner with a small bordered corner toast and brief pulse. Preserve recorded action, scoring, settling and input skip.
- **Verify / Accept**: Observe front- and rear-court replay openings and return to the normal whole-court camera. No automated tests. Record evidence in DOCS/VERIFICATION/gameplay-followup.md.

## TASK-49 — Red-player identity and visible shot decisions

- **Status**: [X]
- **Dependencies**: [] (baseline 178584f).
- **Files**: src/game_engine.js; src/motion_controls.js; src/squash/OpponentAI.js; index.html; public/styles.css. Read-only: existing character torso, HudUI, shot execution and spectator nudge flow.
- **Do**: Mark both sides of red's jersey YOU. Label red ownership in scoreboard and shot controls for solo/spectator play. Display red's planned and committed shot family on the five chips, blinking once per new choice/change and holding the highlight; blue cannot overwrite it. Show volley context without changing input selection or AI tactics. Respect reduced motion.
- **Verify / Accept**: Observe red jersey and mode guidance, a red shot choice/change and its persistent chip through blue's turn; inspect spectator influence and solo controls. No automated tests. Record observations in DOCS/VERIFICATION/gameplay-followup.md.

## TASK-40 — AI attacking execution accuracy

- **Status**: ✅
- **Dependencies**: [] (each task can be implemented and verified on 7b1df9b). Integrate serially because existing files overlap.
- **Files**: src/squash/OpponentAI.js; src/squash/ShotController.js; src/squash/TuningConfig.js; src/squash/TuningPanel.js; tests/ai-accuracy.test.mjs. Read-only baseline interfaces: BallPhysics, RulesEngine, CourtGeometry, StrokeMotion, tuningStore and existing tests.
- **Architecture**: §4.2; complete behavior contract is reproduced in Do and Accept here.
- **Do**: Change winner-margin chance to configurable 0.20. Add configurable yaw/elevation/pace bounds and sample once at committed AI low-attack execution. Apply after the physical solver, skip intentional errors, preserve humans/drives/lobs. Expose tuning sliders. Add focused behavioral regressions first and observe failure. Implement and re-read affected contact/state paths. Record evidence in DOCS/VERIFICATION/smart-volleys/RESULTS.md.
- **Verify**: focused named test file in Files, then `node --test tests/*.test.mjs` and `npm --ignore-scripts run lint` on native Windows.
- **Accept**: Seeded actual-physics distribution reduces nick successes; mirrored finite results, bounded perturbation, deterministic random use, intentional errors and human trajectories unchanged. Named commands exit 0, no skipped tests/placeholders and no relaxed existing assertions. [X] only records implementation.
- **Independent validation**: reviewer evaluates this entity against architecture and tests; actual rendered protocol is recorded separately per TEST_RUBRIC.

## TASK-41 — Reachable volleys and volley drops across the court

- **Status**: ✅
- **Dependencies**: [] (each task can be implemented and verified on 7b1df9b). Integrate serially because existing files overlap.
- **Files**: src/squash/VolleyPlanner.js (new); src/squash/OpponentAI.js; src/squash/ShotController.js; src/squash/PlayerMovement.js; src/game_engine.js; tests/volley-planner.test.mjs; tests/engine-fixture.mjs (baseline-compatible fixture). Read-only baseline interfaces: BallPhysics, RulesEngine, CourtGeometry, StrokeMotion, tuningStore and existing tests.
- **Architecture**: §4.3; complete behavior contract is reproduced in Do and Accept here.
- **Do**: Implement the pure contact planner with sample age, movement/reaction/preparation/reach and interference. AI chooses it before all back-wall patience gates. Integrate human queued chip/key input and automatic movement within 0.52 s. Keep the live scheduled contact and bounced-ball fallback. Set isVolley from actual bounce count at any depth and preserve requested family/disguise. Add safe cross-corner drop assistance while honoring explicit aim. Add focused behavioral regressions first and observe failure. Implement and re-read affected contact/state paths. Record evidence in DOCS/VERIFICATION/smart-volleys/RESULTS.md.
- **Verify**: focused named test file in Files, then `node --test tests/*.test.mjs` and `npm --ignore-scripts run lint` on native Windows.
- **Accept**: Mirrored front/mid/rear volleys and drops; deny unreachable/too-high/blocked/expired contacts; good deep length stays unvolleyable for a poorly placed actor; existing post-bounce solves pass; human early drop and family labels pass. Named commands exit 0, no skipped tests/placeholders and no relaxed existing assertions. [X] only records implementation.
- **Independent validation**: reviewer evaluates this entity against architecture and tests; actual rendered protocol is recorded separately per TEST_RUBRIC.

## TASK-42 — Visible aftermath and actual cinematic point replay

- **Status**: ✅
- **Dependencies**: [] (each task can be implemented and verified on 7b1df9b). Integrate serially because existing files overlap.
- **Files**: src/squash/PointPresentation.js (new); src/game_engine.js; index.html; tests/point-presentation.test.mjs; tests/engine-fixture.mjs (self-contained fixture with optional presentation injection). Read-only baseline interfaces: BallPhysics, RulesEngine, CourtGeometry, StrokeMotion, tuningStore and existing tests.
- **Architecture**: §4.4; complete behavior contract is reproduced in Do and Accept here.
- **Do**: Implement bounded recorded snapshots and collision focus; cloned live-physics settle without rules; recorded four-second replay with orbit/zoom; scoring once and deferred next-serve/game/match transitions. Record/render actual actor/racket transforms. Capture any fresh key/pointer gesture and swallow repeat/up/click chain; cancel on restart and respect pause. Keep onboarding demo separate. Add focused behavioral regressions first and observe failure. Implement and re-read affected contact/state paths. Record evidence in DOCS/VERIFICATION/smart-volleys/RESULTS.md.
- **Verify**: focused named test file in Files, then `node --test tests/*.test.mjs` and `npm --ignore-scripts run lint` on native Windows.
- **Accept**: Actual recorded frames reproduce without random/rule calls; settle bounds, rolling nick/out/tin motion, one score, match/game deferral, skip input swallowing and reset/cancel pass. Named commands exit 0, no skipped tests/placeholders and no relaxed existing assertions. [X] only records implementation.
- **Independent validation**: reviewer evaluates this entity against architecture and tests; actual rendered protocol is recorded separately per TEST_RUBRIC.

## TASK-43 — Serve positioning and stable readiness

- **Status**: ✅
- **Dependencies**: [] (each task can be implemented and verified on 7b1df9b). Integrate serially because existing files overlap.
- **Files**: src/squash/ServeSetup.js (new); src/game_engine.js; tests/serve-setup.test.mjs; tests/engine-fixture.mjs (baseline-compatible fixture; no sibling module imports). Read-only baseline interfaces: BallPhysics, RulesEngine, CourtGeometry, StrokeMotion, tuningStore and existing tests.
- **Architecture**: §4.5; complete behavior contract is reproduced in Do and Accept here.
- **Do**: Implement authoritative-side setup readiness and correction targets. Gate toss and contact; wait for arrival and 0.2 s stability. Announce/correct wrong-box crowding with no point penalty, retain true contact foot faults. Invalidate delayed setup operations with point tokens. Add focused behavioral regressions first and observe failure. Implement and re-read affected contact/state paths. Record evidence in DOCS/VERIFICATION/smart-volleys/RESULTS.md.
- **Verify**: focused named test file in Files, then `node --test tests/*.test.mjs` and `npm --ignore-scripts run lint` on native Windows.
- **Accept**: Both service sides/server roles, moving/non-arrived server, same-box receiver and overlap rejected; clear receiver anywhere outside protected box accepted; correction no scoring; stable legal setup serves; stale callback cannot move/score later point. Named commands exit 0, no skipped tests/placeholders and no relaxed existing assertions. [X] only records implementation.
- **Independent validation**: reviewer evaluates this entity against architecture and tests; actual rendered protocol is recorded separately per TEST_RUBRIC.




## TASK-44 — Human attack precision rewards actual contact quality

- **Status**: ✅
- **Dependencies**: [] (standalone on 7b1df9b; recognize explicit AI execution ownership within this task if absent).
- **Files**: src/squash/ShotController.js; src/squash/OpponentAI.js; src/game_engine.js; tests/human-contact-quality.test.mjs; tests/diagnostic-randomness.test.mjs (explicit AI ownership, unchanged assertions). Read-only: BallPhysics, CourtGeometry, existing motion and solver tests.
- **Architecture**: §4.6, added from operator clarification that easy killer shots teach poor real-world tactics.
- **Do**: Evaluate actual contact pocket/balance once at human committed low attack. Preserve exact precision only in compact balanced contact pocket; deterministic margin opens on stretch, mistiming and rushed movement. No random human misses. Explicit shot family/aim remain, no contact teleport. Expose useful contact-quality feedback. AI ownership is explicit, independent of actor role; manual spectator nudges are human execution.
- **Verify**: node --test tests/human-contact-quality.test.mjs; full Node suite and lint.
- **Accept**: Perfect-pocked and poor-pocket attacks have distinct real-physics nick rates; repeated same human input produces same result without random calls; drive/lob unchanged; real missing contact still misses; all existing motion and solver invariants pass. [X] is implementation only.
- **Independent validation**: inspect contact quality behavior and UI feedback, preserve operator feel assessment separately.




## TASK-45 — Keep the whole court in the gameplay viewport

- **Status**: ✅
- **Dependencies**: [] (standalone on 7b1df9b).
- **Files**: src/squash/CourtCamera.js; src/game_engine.js; tests/court-camera.test.mjs. Read-only: CourtGeometry, Three perspective projection.
- **Architecture**: §4.7; operator meant normal camera, not numbered View 8.
- **Do**: Fit all court floor corners and legal wall envelope within the actual perspective frustum plus HUD margin. Keep existing direction, FOV and bounded lateral tracking. Apply to normal rally/auto and serve views; resize must fit immediately. On cinematic exit restore gameplay framing. Inspect real desktop and mobile-width rendering. Historical source camera constants match; observed regression cause is not attributed to an unverified commit.
- **Verify**: node --test tests/court-camera.test.mjs; full tests and lint; actual browser screenshots for landscape/portrait.
- **Accept**: All named court boundary projections fit inside specified screen margins at desktop, landscape and portrait aspects and extreme actor/ball lateral positions; camera transitions/resize do not crop live play. Independent visual gate separate.


Independent source/deterministic review accepted all six entities at d8ad00d after follow-up repairs. Review evidence and the separate browser/deployment gates: DOCS/VERIFICATION/smart-volleys/RESULTS.md.

## Local portrait athletes
- [x] New articulated athletes and crowd integrated into engine.
- [x] Local camera, file, framing and HUD.
- [x] Local fitted face geometry and fallback.
- [x] Versioned web, PWA and native build automation.
- [x] Browser match and privacy checks.

Package validation is separate from build automation. See [portrait verification](DOCS/PORTRAIT-VERIFICATION.md).

## Linux AppImage compatibility
- [x] Reproduce the GPG_ERROR_1.0 lookup failure with a prior libgpg-error.
- [x] Package matching libraries and verify the new image with the old host environment.
- [x] Verify full download and publish version-specific launch instructions.

## Walk-up web release
- [x] Publish the avatar edition to squash.robin.mba before native packaging, verify the live web files and exercise touch and keyboard influence.

## Athlete presentation
- [x] Verify starter faces, upload, simulated camera, human proportions and planted steps in the existing game. See [web frames](DOCS/VERIFICATION/athletes-v1.20.06178/README.md).
- [ ] Match the live-action player reference through extreme reaches and close-up movement. Current procedurally assembled joints remain visible.

## Camera crop and lob placement
- [x] Drag the crop with a pointer and confirm the selected player's live texture survives reopening Players.
- [x] Compare legal straight and cross-court first bounces and test both service boxes using live toss positions.

## Approach, recovery and racquet sound
- [x] Check movement from the T to either rear corner and either side wall. In a 65-second Chromium demo simulation, 0 of 273 fast rear approach frames faced against travel. Full rear approaches showed alternating strides into a side-on plant. Redirects vary in step count and extreme reaches can still slide.
- [x] Replace pitched hit effects with speed- and stroke-dependent rubber and string synthesis. Verify output, decay and mute routing. No personal recordings included.
