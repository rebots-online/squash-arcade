---
doc_id: "ARGON-SQUASH-ARCH-001"
title: "Argon Squash — Physical Chess, Wonder First: Modular Architecture & Digital Twin"
version: "2.9.0"
status: "TARGET — lifelike court themes, body, footwork, facing and match camera; earlier queued work unchanged"
change_id: "SQUASH-LIFELIKE-001"
source_baseline: "4b5f639"
operator_authority: "2026-12-22 — lifelike presentation, player-chosen court theme, footwork from the physics; camera choice of 2026-12-22"
acceptance_ref: "DOCS/TEST_RUBRIC.md#lifelike-match"
updated_at: "2026-12-22"
target_execution_model: "GLM-5.3 / Non-Reasoning Deterministic Executor"
kstore_namespace: "mba.robin.squasharcade"
kstore_schema_version: "1.3"
governing_principle: "Build -> Play -> Observe -> Adjust -> Compare -> Keep or Revert"
depends_on: []
owns_modules:
  - "src/squash/TuningConfig.js"
  - "src/squash/CourtGeometry.js"
  - "src/squash/NickCollisionModel.js"
  - "src/squash/BallPhysics.js"
  - "src/squash/RulesEngine.js"
  - "src/squash/ShotController.js"
  - "src/squash/BiomechStrokeClassifier.js"
  - "src/squash/PlayerMovement.js"
  - "src/squash/OpponentAI.js"
  - "src/squash/IntroDirector.js"
  - "src/squash/TuningPanel.js"
  - "src/squash/TestHarness.js"
  - "src/game_engine.js"
  - "index.html"
  - "public/styles.css"
  - "src/audio_engine.js"
  - "src/hud_ui.js"
  - "src/motion_controls.js"
  - "src/mii_avatars.js"
  - "src/mii_body_animation.js"
  - "src/mii_facial_fx.js"
  - "src/mii_model_overhaul.js"
  - "src/squash/SquashRacquet.js"
  - "src/squash/RacketGrip.js"
  - "src/athletes.js"
  - "src/racket_kinematics.js"
  - "src/swing_vfx.js"
  - "public/companion.html"
  - "vite.config.ts"
  - "scripts/download-assets.mjs"
---

# ARGON SQUASH — AUTHORITATIVE ARCHITECTURE (`DOCS/ARCHITECTURE.md`)

## 1. Governing Philosophy & Scope

Argon Squash transforms the 3D arcade racket engine into a modular, tunable 3D Squash simulation and arcade experience guided by **"Physical Chess, Wonder First"**.

1. **Immediate Playability (< 30s)**: Newcomers can rally within 30 seconds of page load, experiencing authentic 4-wall rebounds without memorizing complex button combinations.
2. **Skills Demonstration Onboarding** *(implemented via §5.5)*: An enumerated eight-skill walkthrough—Serve, Straight Drive, Cross-Court Drive, Drop/Cut Drop, Boast, Lob, Volley, and Nick finish—each labeled `SKILL n/8 — <NAME>` and resolved through the exact same live physics engine, showing that placement, geometry, disguise, and touch are as lethal as raw power.
3. **Hypothesis-Driven Tunability**: All non-fixed physical, biomechanical, and AI parameters live in a hot-reloadable configuration store (`TuningConfig`) exposed via a developer-facing **Live Tuning Lab (`TuningPanel`)** with preset management, deterministic Nick Laboratory cannon testing, JSON import/export, and A/B trajectory comparison.

---

## 2. Canonical World Coordinate System & Fixed WSF Dimensions

All modules (`CourtGeometry`, `BallPhysics`, `NickCollisionModel`, `PlayerMovement`, `OpponentAI`, `RulesEngine`, `ShotController`, `IntroDirector`) MUST obey this single right-handed world coordinate convention:

```
                      FRONT WALL (Z = -4.875m)
         (-3.20m, -4.875m)                (+3.20m, -4.875m)
               ┌────────────────────────────────────┐
               │  Tin: Y <= 0.48m                   │
               │  Service Line: Y = 1.78m           │
               │  Front Out Line: Y = 4.57m         │
               │                                    │
    LEFT WALL  │               FRONT                │  RIGHT WALL
   X = -3.20m  │               COURT                │  X = +3.20m
               │                                    │
               ├─────────────────┬──────────────────┤  SHORT LINE (Z = +0.565m)
               │  LEFT BOX       │      RIGHT BOX   │  T-INTERSECTION: (0, 0, +0.565m)
               ├──────┐   ★ T-RECOVERY POS   ┌──────┤  CANONICAL T-POS: (0, 0, +0.92m)
               │1.6×1.6│    (0, 0, +0.92m)   │1.6×1.6│
               ├──────┘          │           └──────┤  Z = +2.165m
               │                 │                  │
               │   BACK LEFT     │    BACK RIGHT    │
               │    QUARTER      │     QUARTER      │
               │                 │                  │
               └─────────────────┴──────────────────┘
         (-3.20m, +4.875m)                (+3.20m, +4.875m)
                      BACK GLASS WALL (Z = +4.875m)
                      Back Out Line: Y = 2.13m
                      Camera Default: Z ≈ +11.8m looking -Z
```

### 2.1 Fixed Physical Constants (`COURT_SPECS`)
| Constant | Value (Meters) | Description |
| :--- | :--- | :--- |
| `LENGTH` | `9.75` | Total internal length (`Z` from `-4.875` to `+4.875`) |
| `HALF_LENGTH` | `4.875` | `FRONT_WALL_Z = -4.875`, `BACK_WALL_Z = +4.875` |
| `WIDTH` | `6.40` | Total internal width (`X` from `-3.20` to `+3.20`) |
| `HALF_WIDTH` | `3.20` | `LEFT_WALL_X = -3.20`, `RIGHT_WALL_X = +3.20` |
| `FRONT_WALL_OUT_Y` | `4.57` | Front wall out line height |
| `BACK_WALL_OUT_Y` | `2.13` | Back glass wall out line height |
| `SERVICE_LINE_Y` | `1.78` | Front wall service cut line height |
| `TIN_HEIGHT_Y` | `0.48` | Front wall metallic tin height (0.48m club / 0.43m PSA tunable) |
| `SHORT_LINE_Z` | `0.565` | `4.875 - 4.31 = +0.565m` (5.44m from Front Wall, 4.31m from Back Wall) |
| `T_POS` | `(0, 0, +0.92)` | Ideal tactical T-recovery standing position (`0.35m` behind Short Line) |
| `SERVICE_BOX_SIZE` | `1.60` | `X ∈ [±1.60, ±3.20]`, `Z ∈ [+0.565, +2.165]` |
| `BALL_RADIUS` | `0.020` | Physical squash ball radius (`20mm`, visually scaled for readability) |

---

## 3. Modular Subsystem Interfaces

### 3.1 `CourtGeometry` (`src/squash/CourtGeometry.js`)
- **Responsibility**: Builds and updates the 3D four-wall squash court mesh hierarchy, markings, tin, glass reflections, T-zone tactical floor indicator, and visual themes (`psa_glass`, `studio_dark`, `hardwood_club`, `neon_studio`).
- **Interface**:
  - `COURT_SPECS`: Frozen object of canonical court coordinates.
  - `class CourtGeometry`:
    - `constructor(scene, renderer, options)`
    - `build()` -> `THREE.Group`
    - `applyTheme(themeId)` -> Updates materials in-place (`psa_glass`, `hardwood_club`, `neon_studio`). UI-facing theme ids (`glass_showcourt`, `classic_hardwood`, `neon_cyber`) are normalized by `normalizeCourtThemeId()` in `game_engine.js`.
    - `updateTZoneGuide(playerPos, { visible, autoTEnabled, tTarget })` -> Updates the floor T-recovery vector and coverage ring.
    - `spawnSurfaceImpact(surface, pos, { isNick, isFault })` -> Impact indicator on wall/floor hits.
    - `setTinHeight(meters)` -> Repositions the tin mesh + border strip (0.48m club / 0.43m PSA).
    - `setFrontWallTransparency(transparent)` -> Toggles front-wall occlusion for rear viewpoints.
    - `update(dt)` -> Animates impact indicators.
  - `getSideWallOutHeightAtZ(z)` (module-level export) -> Linearly interpolates side wall out-line height between `Z = -4.875 (4.57m)` and `Z = +4.875 (2.13m)`.
  - Shared `materials.outLine` (red `0xef4444`) currently drives the front, back, and both side out lines — see §5.2 for the planned dedicated back-wall material.

### 3.2 `NickCollisionModel` (`src/squash/NickCollisionModel.js`)
- **Responsibility**: Evaluates experimental wall-floor nick junctions, front-wall/side-wall vertical corner glancing interactions, and deterministic Nick Laboratory ball launches.
- **Interface** (all methods `static`):
  - `evaluateWallFloorNick(ball, params)` -> `{ triggered: boolean, quality: 'ROLLOUT_NICK' | 'CLING_NICK' | 'NONE', normalImpulse, lateralRollVel }`
  - `evaluateFrontCornerJunction(ball, params)` -> Handles tight sequential front-wall/side-wall bevel interactions.
  - `getNickLabScenario(scenarioId)` -> Returns deterministic initial state `{ pos, vel, spin, description }` for:
    - `'demo_a_kill'` (High volley aggressive kill into front-left nick)
    - `'demo_b_soft_drop'` (Floating open-face cut drop into front-left nick)
    - `'tight_rail'` (Clinging straight drive along left wall)
    - `'two_wall_boast'` (Side-wall to front-wall nick boast)
    - `'back_wall_boast'` (Rear glass recovery boast)

### 3.3 `BallPhysics` (`src/squash/BallPhysics.js`)
- **Responsibility**: Fixed-timestep (`120Hz` with 4x CCD sub-stepping) 3D ball integration, aerodynamic drag, Magnus spin coupling, squash-ball temperature/bounciness scaling, wall/floor restitution, and collision event emission.
- **Interface** (all methods `static`):
  - `stepBallPhysics(ball, dt, params, tuningStoreRef, callbacks)` -> Returns collision events `[{ surface: 'front_wall' | 'side_wall_left' | 'side_wall_right' | 'back_wall' | 'floor' | 'tin', pos, speed, isNick, isOut }]`; each is also delivered via `callbacks.onCollision`.
  - `simulateTrajectory(initialBall, params, tuningStoreRef, { maxTimeSec = 2.8, dt = 1/120 })` -> Deterministic predictor returning `{ samples, events, firstFloorBouncePos, secondFloorBouncePos, backWallImpactPos, willHitBackWallBeforeSecondBounce, optimalBackWallStrikePos, nickTriggered, nickInfo }` for `OpponentAI` interception and A/B Tuning Lab comparison.

### 3.4 `RulesEngine` (`src/squash/RulesEngine.js`)
- **Responsibility**: Enforces squash rally rules, service box legality, front-wall requirement before second floor bounce, Tin faults (`Y <= tinHeight`), Out lines (front, side sloped, back wall), double-bounce winners, and scoring systems (`PAR_11`, `ARCADE_5`, `HIHO_9`), plus optional Let/Stroke interference checks.
- **Interface**:
  - `class RulesEngine`:
    - `constructor(options)`, `resetMatch({ gamesToWin, scoringMode })`, `getTargetPointsToWinGame()`
    - `onStrokeHit(ball, hitterRole, { isServe, shotType, isDisguised })` -> Resets per-shot tracking flags on the ball.
    - `evaluateCollision(evt, ball)` -> Surface-collision outcome `{ rallyEnded, winner, reason, ... }` (tin/out/not-up/double-bounce).
    - `evaluateBallPlayerBodyCollision(ball, playerActor, opponentActor)` -> WSF Rule-9 ball-hits-player decisions with escalating safety warnings (`STROKE_WITH_SAFETY_WARNING`, `LET_WITH_SAFETY_WARNING`, `REBOUND_HIT_RECEIVER`).
    - `evaluateInterference(receiverActor, hitterActor, ball)` / `resolveLetAppeal({ callerRole, activeInterference, ball, receiverActor, hitterActor })` -> Let/stroke appeal outcomes.
    - `awardPoint(winnerRole)` -> Updates points, games, hand-in/hand-out server state, and service box side (`left` / `right`).
    - `formatScoreHUD()` -> Display score string; `formatRefereeCallout(outcome, reason)` -> WSF-style spoken callout ("Down! Handout, five-four."); `getHighStakesLabel()` -> `'Game Ball' | 'Match Ball' | null`.

### 3.5 `ShotController` (`src/squash/ShotController.js`)
- **Responsibility**: Decouples **Preparation (Windup & Hold)** from **Execution (Racket-Face Cut Angle, Forearm Pronation, Swing Speed, and Directional Aim)**.
- **Key Invariant**: Preparation duration does NOT force high power or prevent soft drops. A player can hold a full backswing preparation (`prepCharge = 1.0`) and execute either a `185 km/h` flat drive OR a `44 km/h` `+36°` open-face disguised drop.
- **Interface**:
  - `SQUASH_SHOT_TYPES`: Frozen enum (`STRAIGHT_DRIVE`, `CROSS_DRIVE`, `OFF_BACK_WALL_DRIVE`, `DROP`, `BOAST`, `LOB`, `VOLLEY_KILL`, `SERVE`, ...).
  - `class ShotController`:
    - `beginPreparation(role, nowSec, options)` -> Enters coiled backswing hold state for a role (`'player'`/`'opponent'`).
    - `updatePreparation(role, dt, params)` -> Updates visual windup hold & disguise posture.
    - `clearPreparation(role)`, `getPrepState(role)` -> Prep-state lifecycle.
    - `computeServeExecution({ actor, serviceSide, inputEvent, params })` -> Serve trajectory targeting the opposite rear quarter court.
    - `computeShotExecution({ actor, ball, opponent, inputEvent, prepState, params })` -> Returns `{ shotId, label, vel, spin, cutAngleDeg, forearmPronationDegPerSec, isDisguised, targetLanding, timingGrade }`.

### 3.6 `PlayerMovement` (`src/squash/PlayerMovement.js`)
- **Responsibility**: Handles shared-court locomotion for both actors with acceleration, inertia, court boundary clamping, subtle body-clearing around the opponent, manual movement (`WASD` / Arrows / Pose Lunges), and the prominent **AUTO-T-RETURN: ON / OFF** toggle.
- **Interface** (all methods `static`):
  - `getTRecoveryPosition(params, offsetRole)` -> Returns tactical recovery point near `COURT_SPECS.T_POS` (`(0, 0, +0.92m)`) with a small per-role stagger.
  - `updatePlayerRallyTarget({ player, opponent, ball, keysDown, poseLungeOffset, params, interceptPoint, predictedTrajectory })` -> Sets `targetPos` for receiver interception or T-recovery each rally tick.
  - `stepActorLocomotion(actor, otherActor, dt, params, isRecoveringToT)` -> Integrates velocity toward `targetPos` with court bounds and opponent body-clearing.

### 3.7 `OpponentAI` (`src/squash/OpponentAI.js`)
- **Responsibility**: Implements the "Physical Chess" opponent AI with pattern-memory tracking (detecting repeated straight drives vs drops), preparation reading (reacting to player's windup disguise with configurable `reactionDelayMs` and `anticipationStrength`), T-recovery discipline, and tactical shot selection.
- **Interface**:
  - `class OpponentAI`:
    - `resetMemory()` -> Clears the pattern-memory window.
    - `recordPlayerShot(shotResult, ballState, params)` -> Updates pattern memory window.
    - `observePlayerPreparation(opponentActor, playerActor, prepState, params)` -> May bias AI deeper when player shows full drive windup.
    - `updateAI({ opponent, player, ball, dt, params, ... })` -> Per-tick tactical update (destructured object args).
    - `chooseTacticalShot({ opponent, player, ball, params, distXZ })` -> Selects the next shot type/aim.

### 3.8 `IntroDirector` (`src/squash/IntroDirector.js`)
- **Responsibility**: Orchestrates the playable, skippable eight-part **Skills Demonstration** onboarding (Serve, Straight Drive, Cross-Court Drive, Drop/Cut Drop, Boast, Lob, Volley, Nick finish — labeled `SKILL n/8`), skill-name banners and tips, and interactive slow-motion corner nick replay inspection on the capstone shot.
- **Roadmap note**: Implemented — the former "wonder demo" mystery framing is replaced by enumerated skill naming. See §5.5.
- **Interface**:
  - `class IntroDirector`:
    - `constructor(engine)` -> Bound to the root `ArgonSquashEngine`.
    - `startIntro(startAt = 'SKILL_1_FEED')` -> Begins the eight-part skills demonstration sequence.
    - `skipToPlayableMatch()` -> Skips straight to live play.
    - `triggerSlowMoReplay()` -> Interactive slow-motion corner nick inspection.
    - `update(dt)` -> Advances the current step state machine.

### 3.9 `TuningPanel` & `TestHarness` (`src/squash/TuningPanel.js`, `src/squash/TestHarness.js`)
- **Responsibility**: Renders the toggleable **Live Tuning Lab** (`Lab / Tune` button or `L` key) with:
  1. Live sliders for **Ball Physics**, **Racket & Shot Mechanics**, **Movement & AI**, and **Biomechanical Stroke Classifier** (`handedness`, confidence hysteresis, temporal weights).
  2. **Preset Manager**: Save named preset, Duplicate preset, Switch preset, Reset module/all, JSON Export/Import.
  3. **Nick Laboratory & Deterministic A/B Comparator**: Launch repeatable shots (`Demo A Kill`, `Demo B Floating Drop`, `Tight Rail`, `Boast`, `Off-Back-Wall Drive`) and compare Preset A vs Preset B trajectories side-by-side with identical seeds.
  4. **Automated Invariant Test Runner**: Runs and displays pass/fail status for court bounds, wall/tin rules, nick physics, Auto-T-Return, decoupled shot disguise, and biomechanical Forehand/Backhand classification.
- **Interface**: `new TuningPanel(engine, store = tuningStore)`; `TestHarness.runAll(liveEngine)` (static); `TuningConfig.js` exports `SIM_VERSION`, `DEFAULT_TUNING_PARAMS` (groups: `ballPhysics`, `shotMechanics`, `movementAndAI`, `rulesAndView`), `BUILTIN_PRESETS`, `createSeededRNG`, `TuningConfigStore`, and the `tuningStore` singleton.

### 3.11 `ArgonSquashEngine` — Root Orchestrator (`src/game_engine.js`)
- **Responsibility**: Top-level game state machine and composition root. Owns the Three.js scene/renderer, both actor objects (`player`, `opponent`), the ball, camera rig, HUD wiring, intro/replay/spectator modes, multiplayer room sync against `/api/match/*`, and the `DOMContentLoaded` bootstrap. Exported as `ArgonTennisEngine` and aliased `ArgonSquashEngine`.
- **Phase state machine**: `SETUP -> SERVE_STANCE -> SERVE_TOSS -> RALLY -> POINT_OVER` (+ `REPLAY`, `RACKET_SPIN`, intro/spectator states). `_setupPointServe()` positions actors via `_getServeStandingPositions()` (which derives both box positions from `score.serviceSide`); `_startServeToss(actor)` begins the serve.
- **Camera**: `cameraMode` (`'RALLY_CAM' | 'SERVE_CAM' | 'CORNER_NICK_CAM' | 'INTRO_PAN' | 'SHOWCASE_CAM' | 'REPLAY_CAM'`), `manualCameraOverride`, `_computeTargetCameraPose()` per-mode poses, `onCycleCamera` bound to `KeyC` and HUD camera pills.
- **Also owns**: `normalizeCourtThemeId()` UI-theme mapping, `_updateProjectedHUD()` server tag projection, `_projectToScreen()`.

### 3.12 `AudioEngine` (`src/audio_engine.js`)
- **Responsibility**: All audio output through one WebAudio graph (`ctx` -> `masterGain` -> `sfxGain` / `musicSynthGain` / `reverbSend`).
- **Exports**: `LYRIA_TRACKS` (14 jukebox tracks: 7 synth originals + 3 synth remixes + 4 legacy mp3s — count corrected 2026-10-21, see §5.10), `JUKEBOX_TRACK_LIST`, `ORIGINAL_DEFAULT_TRACK_IDS`, `STATE_TO_TRACK` (game-state -> track map), `NARRATOR_USP_INVITES` (scripted narrator lines), `GEMINI_TTS_CLIPS = {}` (empty clip map, currently unused), `AudioEngine`.
- **Referee voice today**: `playVoiceCallout` -> `SpeechSynthesisUtterance` with `_selectDeepMaleVoice()` (prefers `Google UK English Male`/system male voice, `en-GB`), `refereeVoicePitch`/`refereeVoiceRate` tunables, and `_playRefereeBaritonePA` (oscillator formant bed behind speech). `announceScore(outcome)` composes callout text + chime.
- **Runtime invariants (invisible to codegraph — document-only)**:
  - Two track types in `LYRIA_TRACKS`: `'audio'` = HTMLAudioElement streaming remote `www.gstatic.com` mp3s (4 legacy tracks, no local audio files ship in `dist/`); `'synth'` = 7 original Web Audio sequencer tracks.
  - **Autoplay gate**: `'audio'` elements at `volume=0`/`muted` count as muted for the browser autoplay policy → `el.play()` CAN resolve before any gesture, then `_fadeAudio` raises volume → audible music on load. `'synth'` tracks run on `AudioContext`, which **cannot** resume pre-gesture under any code path → silent until first click. Therefore `STATE_TO_TRACK` state→type mapping decides whether music is audible on page load. `deeea2e` remapped every state to synth tracks, regressing audible autoplay — see §5.6.
  - **`jukeboxMode`** (`'auto' | 'locked' | 'shuffle'`): rotation advances only via the `_synthTimer` 256-step boundary (synth) or the element `ended` event (audio). `loop:true` mp3s never `ended` → audio tracks cannot self-advance; only `court_intro`/`victory_fanfare` (`loop:false`) even fire `ended`, and those handlers ignore `'auto'` mode. Manual `next/prevJukeboxTrack` currently sets `jukeboxMode='locked'` — one skip silently kills all rotation and `playMusicForState`.
  - `playWelcomeIntro` sets `_welcomePlayed` before verifying the context; a pre-gesture call permanently swallows the one-shot welcome.

### 3.13 `HudUI` (`src/hud_ui.js`)
- **Responsibility**: Wii-styled DOM HUD facade — scoreboard, center banners, timing gauge & grade popups, server-position tag, let/stroke advisory, modals (rules/controls/companion), jukebox panel, camera label pills. Renders Mii avatars via `mii_avatars.js`.

### 3.14 `MotionController` (`src/motion_controls.js`)
- **Responsibility**: Input abstraction for swing generation — keyboard/mouse, MediaPipe Pose + Hands webcam tracking (with optical-flow fallback), and phone-relay polling against `/api/match/state` + `/api/racket/*`. Emits `onSwing`, `onToss`, `onRoomState` callbacks consumed by `ArgonSquashEngine`. Roles `p1`/`p2` support 2-player split.

### 3.15 Mii Presentation Stack
- **`src/mii_avatars.js`**: `MII_PROFILES` (player1 Ammaar, player2 Maya, opponent1 Matt, opponent2 Akira), `resolveMiiProfile`, `getMiiAvatarSVG`, `renderAllHudMiiAvatars` — 2D SVG badge avatars for HUD/menus.
- **`src/mii_body_animation.js`**: `MII_RIG_PIVOTS` and pose helpers driving the 3D Mii rigs (idle, swing, locomotion).
- **`src/mii_facial_fx.js`**: `FACIAL_STATES` (`NEUTRAL`, `BLINK`, `FOCUSED_SQUINT`, ...) and facial expression animation.
- **`src/mii_model_overhaul.js`**: `upgradeMiiCharacterMaterials`, `upgradeRacketMaterials`, `upgradeCharacterShadowBlob`, `updateCharacterContactShadow`, `createDoubleRingShadowTexture` — Wii rim-lighting shader injection and contact shadows.
- **`src/racket_kinematics.js`**: Racket mount/pose kinematics per actor (rim/throat world points consumed by `swing_vfx`).
- **`src/swing_vfx.js`**: `SHOT_VFX_PALETTES`, `getShotPalette`, `sampleActorRacketRimWorldPoints`, `RacketRibbonTrail` — swing ribbon trails and shot-colored particle FX.

### 3.16 Deployment Edge (`vite.config.ts`, `public/companion.html`, `scripts/download-assets.mjs`, `scripts/argonSquashRelayPlugin.sh`, `public/argonSquashRelayPlugin.sh`)
- **`argonSquashRelayPlugin`** (dev/preview middleware only — **absent from `dist/`**): in-memory room state, `/api/racket/*` (phone state/swing/telemetry/feedback), `/api/match/*` (create/state/sync), `/api/tunnel/status`, `/assets/*` -> `www.gstatic.com` fallback proxy. `GEMINI_API_KEY` is defined via `loadEnv` but `@google/genai` is declared in `package.json` and **never imported** — see §5.4 cleanup.
- **`public/companion.html`**: Static phone-racket client posting to `/api/racket/*`; works only behind the relay middleware (dev/preview or an equivalent host).
- **`public/` deploy rule**: Any static asset referenced by a relative root path in `index.html` (e.g. `<link href="./styles.css">`) MUST live under `public/` — Vite copies `public/` verbatim into `dist/`; root-level files are dev-only and silently 404 on static hosts. (2026-10-17: `styles.css` moved root → `public/` after the side-docked menu rendered centered on surge.)
- **`scripts/download-assets.mjs`**: Build-time fetcher for GLB models and MediaPipe assets into `public/assets/` — one-time vendoring, not a runtime dependency.
- **Static hosting boundary**. The portrait edition publishes only the versioned web folder to https://squash.robin.mba/. Solo exhibition, walk-up shots and local portraits work on the static host. Multiplayer rooms and phone controllers still require a relay.
- **Web-first release**. Run `./build_all.sh web` to publish just the browser game or `./build_all.sh` to continue with native packages after HTTPS verification. The deploy step checks the stamped inventory and rejects links. This existing Surge domain needs no DNS update. The original squash-arcade.surge.sh site is separate.

---

### 3.17 `BiomechStrokeClassifier` (`src/squash/BiomechStrokeClassifier.js`) — Player-Relative Temporal Forehand/Backhand Classification

#### 3.17.1 Legacy Classifier Audit (Actual Implementation Deficiencies)
The legacy classifier inside `MotionController._evaluateHandTrail` relied on three fragile heuristics:
1. **Horizontal Swing Velocity Sign (`vx < -0.14` = Forehand; `vx > +0.14` = Backhand)**: Conflated finishing swing vector with anatomical stroke identity. Legitimate forehand inside-out drives, forehand open-faced cut drops carving outward, and left-handed cross-body strokes violate this rule; conversely, cross-body follow-throughs or late wrist snaps reversed stroke identity mid-swing.
2. **2D Index/Pinky MCP Horizontal Ordering (`idxX < pnkX`)**: Treated 2D screen projection of `lm[5].x` vs `lm[17].x` as definitive evidence of pronation/supination without accounting for forearm elevation, wrist flexion, camera perspective foreshortening, or handedness.
3. **Static Screen Centerline Fallback (`first.x < bodyCenterX`)**: Ignored torso rotation, hitting-shoulder/elbow lever geometry, temporal preparation history, and confidence degradation under partial occlusion.

#### 3.17.2 Approved Biomechanical Architecture & Separation of Concerns
`BiomechStrokeClassifier` is a standalone, zero-DOM-coupled biomechanical classifier module (reusable across both **Argon Squash** and **VirtuaSquash**) that strictly separates **Stroke Identity** from **Shot Mechanics**:

- **Independent Output Contract (`StrokeClassificationResult`)**:
  ```ts
  interface StrokeClassificationResult {
    strokeSide: 'forehand' | 'backhand' | 'uncertain'; // Canonical anatomical stroke identity
    lockedStrokeSide: 'forehand' | 'backhand' | 'uncertain'; // Hysteresis-stabilized side
    confidence: number; // [0.0 .. 1.0] overall biomechanical confidence
    phase: 'IDLE' | 'PREPARATION' | 'BACKSWING_APEX' | 'FORWARD_SWING' | 'INFERRED_CONTACT' | 'FOLLOW_THROUGH';
    handedness: 'right' | 'left';
    shotMechanics: {
      shotType: 'drive' | 'drop' | 'cut_drop' | 'lob' | 'boast' | 'volley_kill';
      cutModifier: boolean;
      isDeceptiveLateRelease: boolean;
      speedNormalized: number;
      dirX: number;
      dirY: number;
    };
    swingKinematics: {
      peakSpeed: number;
      contactVelocity: { vx: number; vy: number; vz: number };
      peakAcceleration: number;
      followThroughVector: { dx: number; dy: number };
      isCrossBodyFollowThrough: boolean;
    };
    racquetFaceOrientation: {
      normal3D: { nx: number; ny: number; nz: number };
      openFaceCutDeg: number;
      pronationState: 'supinated_open' | 'neutral_square' | 'pronated_closed' | 'uncertain';
      orientationConfidence: number; // Degrades gracefully to 0 under foreshortening/occlusion
    };
    playerGeometry: {
      sDomPrep: number;      // Preparation lateral offset in dominant-shoulder units (+ = Forehand side, - = Backhand side)
      sDomApex: number;      // Backswing apex lateral offset in dominant-shoulder units
      sDomContact: number;   // Inferred contact lateral offset in dominant-shoulder units
      elbowLeverageScore: number; // Hitting wrist vs elbow/shoulder anatomical configuration [-1..+1]
      torsoYawDeg: number;   // Estimated upper-torso coil angle
    };
    evidenceBreakdown: {
      prepApexScore: number;     // [-1 (BH) .. +1 (FH)]
      contactZoneScore: number;  // [-1 (BH) .. +1 (FH)]
      armChainScore: number;     // [-1 (BH) .. +1 (FH)]
      palmNormalScore: number;   // [-1 (BH) .. +1 (FH)]
      kinematicSupportScore: number; // [-1 (BH) .. +1 (FH)]
    };
  }
  ```

#### 3.17.3 Canonical Player-Centric Coordinate Transformation
Before any biomechanical calculation, raw camera landmarks `(u, v, z)` are transformed into the **True Player Anatomical Frame**:
1. **Camera Perspective Normalization**:
   - Let `u_raw ∈ [0, 1]` be raw image horizontal coordinate.
   - We transform into **Player-Facing Physical Coordinates** where `+X_phys` always corresponds to the player's **Anatomical Right Side** when facing the camera/TV:
     - For `facingMode === 'user'` (Front-facing camera): in raw unmirrored sensor space, the player's anatomical right arm is at smaller `u_raw` (`x_phys = 0.5 - u_raw`); in already-mirrored display space (`u_mirrored = 1 - u_raw`), `x_phys = u_mirrored - 0.5`. `BiomechStrokeClassifier.normalizePoint()` explicitly accepts `{ coordSpace: 'raw_sensor' | 'display_mirrored', facingMode: 'user' | 'environment' }` so mirrored and unmirrored feeds map to the exact same anatomical frame.
2. **Torso Origin, Shoulder Width & Dominant-Side Basis Vector ($\hat{\mathbf{u}}_{dom}$)**:
   - From MediaPipe Pose landmarks (`left_shoulder [11]`, `right_shoulder [12]`, `left_elbow [13]`, `right_elbow [14]`, `left_hip [23]`, `right_hip [24]`) or adaptive upper-body torso tracking:
     - Torso Center: $\mathbf{C}_{torso}(t) = \frac{1}{2}(\mathbf{S}_L(t) + \mathbf{S}_R(t))$
     - Shoulder Span: $W_{sh}(t) = \max(0.10, \|\mathbf{S}_R(t) - \mathbf{S}_L(t)\|)$
     - Dominant Lateral Axis:
       $$\hat{\mathbf{u}}_{dom} = \begin{cases} +1 \cdot \hat{\mathbf{u}}_{right} & \text{if handedness = 'right'} \\ -1 \cdot \hat{\mathbf{u}}_{right} & \text{if handedness = 'left'} \end{cases}$$
   - Any hitting-hand/wrist position $\mathbf{H}(t)$ is projected into **Dominant-Shoulder Normalized Coordinates**:
     $$s_{dom}(t) = \frac{(\mathbf{H}(t) - \mathbf{C}_{torso}(t)) \cdot \hat{\mathbf{u}}_{dom}(t)}{W_{sh}(t)}$$
     - **$s_{dom}(t) > 0$**: Hitting hand is on the player's **Dominant / Open (Forehand) side** of their torso centerline.
     - **$s_{dom}(t) < 0$**: Hitting hand is across the midline on the player's **Non-Dominant (Backhand) side** of their torso centerline.

#### 3.17.4 Temporal Sequence Classification (`Preparation → Backswing → Forward Swing → Contact → Follow-Through`)
Instead of classifying from a single 2-point velocity delta, `BiomechStrokeClassifier` maintains a sliding temporal buffer (`600ms` window) and segments each stroke into phases:
1. **`PREPARATION` & `BACKSWING_APEX`** (Primary Weight: `0.55`):
   - Records where the racket/hand is loaded (`sDomPrep`) and reaches peak coil (`sDomApex`) before forward acceleration begins.
   - Once forward acceleration peaks (`FORWARD_SWING`), the preparation/backswing evidence is **latched** so that a cross-body follow-through (`FOLLOW_THROUGH` crossing into negative `s_dom`) or a deceptive late wrist flick cannot overwrite the preparation side.
2. **`INFERRED_CONTACT` & Hitting-Arm Chain Geometry** (Secondary Weight: `0.30`):
   - Evaluates the hand's player-relative position at peak speed (`sDomContact`) and, when Pose elbow/shoulder landmarks are present, the **Elbow-to-Wrist Lever Configuration** (whether the hitting wrist is loaded lateral to the hitting shoulder/elbow in an open forehand slot or across the chest/lead shoulder in a backhand slot).
3. **3D Palm Surface Normal & Supporting Kinematics** (Supporting Weight: `0.15`):
   - Computes the 3D cross-product palm normal $\mathbf{n}_{palm} = (\mathbf{P}_9 - \mathbf{P}_0) \times (\mathbf{P}_5 - \mathbf{P}_{17})$ weighted by `foreshorteningConfidence` (downweighting edge-on or occluded views).
   - Uses horizontal velocity only as a weak supporting cue (`weight <= 0.08`), ensuring that an inside-out Forehand (`vx` moving toward the dominant side) or a vertical Forehand/Backhand Cut Drop (`vx ≈ 0`) is classified accurately by its player-relative preparation and contact geometry.
4. **Confidence & Anti-Flicker Hysteresis**:
   - If total weighted evidence magnitude $|E_{total}| < \theta_{uncertain}$ (default `0.22`) or landmark visibility is degraded, `strokeSide` reports `'uncertain'`, and `lockedStrokeSide` retains the last high-confidence stance (`>= 0.52`) with exponential decay rather than flickering rapidly between `FH` and `BH`.

---

## 4. Preserved mechanics and complete target behavior

This document defines the integrated target. Implementation and independent validation states are recorded separately in CHECKLIST.md. The historical proposal register is retained in [HISTORY/ARCHITECTURE-before-smart-volleys.md](HISTORY/ARCHITECTURE-before-smart-volleys.md); it is not an additional prerequisite for this release. Older front-court-only volley, mandatory back-wall patience, flat-drive and wrong-box handout instructions are superseded here.

### 4.1 Preserved physical and presentation invariants

BallPhysics remains the sole flight, collision, nick and bounce authority at 120 Hz with four substeps. Court coordinates and rules in sections 2–3 remain authoritative. ShotTrajectorySolver retains the bounded 55-probe drive/boast solver: a soft back-wall drive reaches the front around 2.05 m, first lands around rear z=3.8 m and x=±2.8 m, then rebounds naturally. Intentional side-front boasts retain their physical solution before AI execution variation. Ideal shot solves remain exact; committed human attacks apply the actual contact-quality contract in section 4.6. Preparation controls disguise and pose, independently of power. Existing lob, scoring, audio, identity, candy spectacle, controls and ordinary tactical variety remain.

StrokeMotion keeps side-on preparation, opposite-foot step, hip rotation and a single scheduled contact against the moving live ball. No teleport, fake reach, frozen ball or instant hit. The engine revalidates phase, hitter token, floor bounce and 1.15 m horizontal reach at contact. When no volley is reachable, preserve the current floor–back-wall–sit-up timing.

### 4.2 AI attacking accuracy (TASK-40)

Winner-margin chance defaults to 0.20 instead of 0.38. TuningConfig and TuningPanel expose chance and execution yaw/elevation/pace bounds. For AI drop, kill and attacking side-front boast only, sample a bounded yaw ±0.75°, elevation ±0.5° and pace ±2% from the injected random source once at committed shot execution. Apply to the final launch vector after any precise solver. This random variation never applies to human inputs, drives, lobs or explicit intentional tin/out errors; deterministic human contact quality is specified in section 4.6. Real physics determines the resulting nick, miss or bounce. Never manufacture a winner classification. Compare actual seeded nick frequency with unperturbed launches.

### 4.3 Opportunity-driven volleys (TASK-41)

VolleyPlanner exports planVolleyContact({actor, opponent, ball, predictedTrajectory, params, requestedShot}) -> plan|null. A plan contains contact time relative to now, contact position, movement target, shot family and target corner. Inspect future trajectory samples after front-wall contact and before the first floor bounce, subtracting the current shot age from sample time. Account for movement speed/acceleration, reaction, stroke preparation, physical reach, height, body and shot-lane clearance. Court depth is never a volley exclusion.

AI tests the volley opportunity before back-wall and bounced-ball patience gates. Commit only when the real scheduled stroke can reach the ball. A drop is desirable when the opponent cannot cover the front placement; prefer the opposite front corner when both players are on the same side and the lane is clear. Otherwise use a safe volley drive or the requested suitable family. Human early chip/1–5 inputs use the same planner within the existing 0.52 s input buffer; 2 means drop, including volley drop. Explicit directional aim wins over assistance. At actual contact, zero floor bounces means isVolley=true at every depth; combine volley and disguise in labels. Preserve explicit shot-family identity.

Good length is arcing placement into the rear quarter, denying reachable interceptions through height, wall proximity and depth. Waiting is the result of that placement. There is no artificial requirement to let a reachable volley bounce.

### 4.4 Point aftermath and recorded replay (TASK-42)

PointPresentation owns a bounded rolling recording of ball, actor, racket and collision state. RALLY -> POINT_SETTLE finalizes scoring once, clears pending strokes/inputs and disables gameplay. Continue a cloned ball through the real collision integrator without rule adjudication: the nick rolls out, tin/out balls fall, bounce and dribble. Settle lasts at least 1.5 s, ends after speed below 0.2 m/s for 0.3 s, and is bounded at 5 s.

POINT_REPLAY plays the actual recorded final action and aftermath over four seconds, including recorded actor/racket transforms. It never reruns AI, rules or randomness. Orbit and zoom around the recorded decisive event, with a wider framing that retains the approaching ball. Restore normal camera state before serve/result. Awarded game/match outcomes wait for the finish presentation before results. The canned NickLab replay is onboarding-only.

Any fresh keydown or pointerdown skips the entire remaining finish sequence. Capture and consume its repeat/release/click chain before all gameplay and HUD handlers; held input from the winning shot does not skip. Pause suspends playback; restarting cancels recording/presentation and invalidates delayed callbacks. No skip gesture may toss, swing or activate an underlying button.

### 4.5 Serve readiness (TASK-43)

ServeSetup exports evaluateServeSetup({server,receiver,serviceSide,params}) -> {ready,reason,correctionTargets}. RulesEngine score.serviceSide is authoritative. Test server arrival in the selected box, receiver clearance from that box, inter-player distance/swing clearance and stable movement. Both toss and serve contact require readiness; require 0.2 s stable readiness before toss. Moving toward the box is not permission to toss.

Wrong-box staging/crowding pauses setup, announces the correction and moves both actors to safe service-staging targets using ordinary locomotion, with visible guidance. A setup correction does not award a point. A genuine foot fault at actual legal-side contact retains existing adjudication. Do not invent a blanket receiver-half rule. Each setup has a point token; delayed correction/input cannot affect a later point.

### 4.6 Human attacking precision (TASK-44; operator clarification)

Successful contact alone must not grant an exact nick. At committed human drop/kill/attacking-boast contact, derive deterministic contact quality from the actual ball relative to the actor's strike pocket and the actor's balance/movement. A compact sweet pocket preserves full precision; late, stretched or hurried contacts open the target margin and leave a more retrievable ball. This is not a random human error lottery. Explicit manual aim and family remain, and no contact is fabricated. Drives/lobs retain their existing reliable placement. Feedback explains balanced versus stretched timing. Direct pure-solver tests describe ideal launch construction, never human gameplay success rates. AI execution variation remains its separate skill model.

### 4.7 Whole-court gameplay framing (TASK-45; operator correction)

The normal Rally/Auto and serve cameras must show all four floor corners and the legal wall envelope at desktop, landscape and portrait aspect ratios, even during lateral tracking. Fit the court envelope to the actual perspective frustum with HUD margin rather than a fixed camera distance. Preserve the existing view direction, field of view and bounded lateral tracking, pulling back only as required. Cinematic replay is temporary and must restore the selected gameplay camera immediately on exit. Keep orbit cameras inside side walls to avoid opaque wall occlusion. The source camera constants in 96c84d4, the recovered local snapshot and 7b1df9b match; do not claim a particular synced commit caused the observed viewport change.

**Match camera by device (SQUASH-LIFELIKE-001; operator choice of 22 December 2026, which supersedes the all-corners rule for desktop rallies only).** `rulesAndView.matchCamera` defaults to `'auto'`. `'close'` and `'court'` force one view.

| Setting | Screen | Rally camera |
|---|---|---|
| `'auto'` | Fine primary pointer and aspect ratio of at least 1.2 | Close: both players, the ball and the front wall to 2.2 m stay in frame; unused corners may leave it |
| `'auto'` | Coarse primary pointer (phone, tablet), either orientation, or aspect ratio below 1.2 | Whole court: all four corners |
| `'close'` / `'court'` | Any | As named |

`usesCloseCamera(setting, aspect, coarsePointer)` in `src/squash/CourtCamera.js` is the only place this is decided. The engine calls it every frame with the live aspect ratio, so resizing or rotating changes the view without a reload. The serve camera and every other camera keep the whole-court rule.

### 4.8 Stroke orientation and mirrored backhands (TASK-46)

The character rig's eyes and chest face local +Z. Root yaw PI faces the front wall; positive offset closes a right-handed backhand toward the left wall, negative offset closes a forehand toward the right wall. Stroke preparation, contact, follow-through, recovery and locomotion use that same convention, with handedness mirroring the stance once. The ordinary ball-tracking yaw is continuous across the actor's centre line. The racket controller honours an explicit stroke side selected relative to the actor; its legacy court-half anticipation must never replace that side. Preserve opposite-foot planting, existing racket paths and scheduled live contact; orientation must not alter reach, ball physics or shot selection.

Gameplay root orientation is yaw-only: every facing write replaces the complete root Euler rotation with `(0, yaw, 0)` (TASK-52). Replay retains quaternion interpolation for faithful recorded poses. Quaternion playback can represent the same yaw with root X/Z rotations of PI; subsequent gameplay must clear those equivalent Euler components when taking ownership again. Apply this contract to character setup, serve/showcase placement, locomotion, ready poses, active strokes and recovery. Hip, head and limb animation remain articulated below the root. Normal replay completion and early skip must both return to the canonical gameplay orientation.

### 4.9 Live reception timing (TASK-47)

Predicted sample timestamps are measured from the shot, so all approach decisions subtract the ball's current shot age. Bounced-ball receivers choose remaining legal samples before the second bounce, never a sample already passed. A used-up prediction falls back to the live ball. Stop staging when contact is due so receivers actually close the last distance. If a scheduled contact fails while the same incoming ball is still legally playable, reset the cancelled swing's cooldown so a new real stroke can be prepared. Successful contact retains normal cooldown and recovery. Preserve reachable volley priority and real deep-length/back-wall rebound patience; this correction applies to both AI roles and human automatic footwork.

### 4.10 Clear rearward-facing replay openings (TASK-48)

Every automatic point replay opens on the front-wall side of the decisive event, looking toward the rear wall, then orbits and zooms on the recorded ball. Enter with a camera cut so the opening does not sweep through players from the previous gameplay view. Keep the orbit inside the side walls. Make the front wall transparent while the replay camera is in front of it, restoring normal wall treatment and the selected whole-court gameplay view on exit. A compact bordered corner toast announces replay and the skip gesture, with a brief pulse respecting reduced-motion preferences. No central replay banner obscures the action. Recorded poses, scoring, aftermath duration and skip behaviour remain unchanged.

### 4.11 Red-player ownership and learning from shot choices (TASK-49)

The red player is the user's player in solo play and the target of spectator shot influence. Mark the front and back of that jersey YOU; repeat the red identity in the scoreboard and above the shot controls with mode-appropriate guidance. Keep existing explicit second-player controls separate.

The shot chips display red's current chosen family while watching AI play, including a changed plan before contact and the final executed family. Blink once when a new shot is chosen or the family changes, then retain one highlight until the next choice; never blink every frame. Blue's shots must not replace that highlight. Normalise drive/topspin, drop/slice, boast, lob and kill/smash to the existing five chips. Keep visible volley context in the choice label. Display updates do not alter human-selected input, AI decisions, or shot timing. During replay retain red's last choice without inventing new decisions.

### 4.12 Opponent-aware volley placement (TASK-50; queued)

An available volley is an opportunity to take time away, not an automatic drop. Evaluate the opponent's ability to reach the intended placement, including their current position and travel time. When the opponent is waiting in the front court, prefer a legal deep straight or crosscourt volley that clears their interception height and reaches the rear corner away from them. Merely choosing the opposite front corner does not make a drop sensible when the opponent can cover it. Retain volley drops when the opponent cannot cover the front placement. Choose trajectory height and depth intelligently within the existing physical solver; do not force a flat interceptible drive, guarantee a winner, or alter ball speed after contact. If no useful volley is reachable, retain the established deep-length/back-wall sit-up reception. Apply the tactical decision to both AI players and reflect red's final choice on the existing chips without overriding an explicit human shot-family choice.

### 4.13 Selectable serve repertoire (TASK-51; exploratory queue)

Allow the five shot chips and keys 1–5 to select red's serve family in human play and influence red's serve in spectator mode. Preserve the existing toss, service-box readiness, legal serve validation and red-choice feedback. Serve trajectories need their own observed tuning ranges; rally parameters must not be copied blindly. Candidate mappings are Drive = ordinary hard serve, Lob = high lob serve, Boast = experimental corkscrew-style attempt, Drop = unresolved, and Kill = potentially a faster hard serve. These are hypotheses for live experimentation, not approved numerical ranges or a claim that every proposed trajectory is viable. Establish a useful, clearly described legal meaning for each offered family before exposing it; if Drop or corkscrew cannot be made useful, record the finding and resolve that choice explicitly. Include the complete selection, trajectory, feedback and both-service-box observations within this task. No serve experimentation is included in the current deployed evaluation build.

### 4.14 Mobile court visibility and player identity (TASK-53)

Compact layouts (viewport at most 900 CSS pixels, or coarse-pointer devices at most 1200 pixels) begin with the setup panel rolled up before the game loads. One Menu handle opens and closes the configuration panel without restarting the rally or changing who controls red. Explicit expansion remains under user control; a resize must not repeatedly reopen the panel. Desktop retains the existing expanded first-load setup.

The compact top bar contains the score, both avatars, a separate legible YOU / red identity label, and the Menu handle. Secondary tactical, camera, replay, help, skill and tuning controls belong in the opened setup panel or their existing secondary controls, not a row competing with the scoreboard. All retained functions remain reachable. The identity label is outside the avatar's clipped circle, with stable space reserved for both portraits and score. Keep arcade colour and gloss, whole-court gameplay framing, touch-sized controls and the existing red shot-choice feedback. The initial sound-unlock prompt becomes a small corner control on compact screens. Open setup content scrolls within the available viewport and rolls back up completely.

### 4.15 Visible tin through the replay front wall (TASK-54)

The front-wall replay viewpoint must retain a readable tin boundary. Keep the actual tin panel and top border visible instead of hiding them. Use a slightly darker panel in normal play; from a transparent front-wall viewpoint show a darker translucent panel and a translucent red top strip, preserving sight of the ball and players behind it. Draw the boundary clearly over the transparent front wall without disabling scene depth testing or moving the real boundary. Restore normal tin treatment when leaving that viewpoint, including replay skip and camera changes. Tin height, collision geometry, scoring, orbit and zoom remain unchanged.

### 4.16 Referee announcement follows the appeal ruling (TASK-55)

The authoritative appeal decision must reach the shared point callout formatter. NO_LET announces "No let!", STROKE announces "Stroke!", and YES_LET announces "Yes, let!". Explicit decision metadata takes precedence over explanatory prose; text-only legacy callers must distinguish a denied let before considering a granted let. The banner and spoken referee announcement use the same formatted result, retaining the existing handout, score, game and match wording. A rejected appeal must never be announced as granted merely because its explanation contains the word "let". Preserve appeal adjudication, awarded points, actual let replay behaviour and sound settings.

### 4.17 Replay shadows belong to the displayed frame (TASK-56)

Recorded point replay owns actor transforms while live animation remains suspended. Contact shadows are derived presentation and must still update on every displayed replay frame: use each recorded actor position and root height above that position, rather than the final live animation's hop offset. This keeps shadows beneath moving or airborne replay players instead of marking their eventual resting locations. Do not resume live body, racket, face, movement or stroke simulation to update shadows.

The ball keeps one rendered ball and its soft floor contact shadow. During automatic point replay, suppress only the ball core's hard light-cast shadow, whose displaced dark disk can look like a second ball on the floor in the close camera. Restore the normal ball caster when returning to gameplay, including skip and restart. Actor lighting shadows, physical ball motion, recorded poses, scoring, tin visibility, orbit/zoom and ordinary gameplay shadows remain unchanged.

### 4.18 Relay traffic requires a backend and a requested session (TASK-57)

The static production build has no relay backend and must issue no automatic match-state, match-sync or racket-feedback requests. Relay capability is enabled only by the Vite development server or an explicit VITE_RELAY_ENABLED=true build configured with a same-origin backend. Capability alone does not start polling: require an explicit room, successful room creation, phone input selection or opening phone pairing. Ordinary solo/spectator startup remains silent. Leaving the requested input/session stops polling unless another relay consumer remains.

The motion controller owns one cancellable request chain. Schedule the next request only after the previous one completes, use a five-second request timeout, ignore stale responses after room changes/stop/disposal, and cancel timers and requests together. Poll at the existing responsive interval only for connected phones or an active remote peer, otherwise wait one second. Transient failures back off exponentially and stop after three consecutive failures; missing/unauthorized endpoints or non-JSON/invalid relay responses stop immediately. Retry requires an explicit new session request. Gate network haptics on confirmed phone connection and match snapshots on confirmed relay availability; local vibration remains available. Preserve actual phone event decoding and gameplay.

### 4.19 One committed racket hand and continuous backhand preparation (TASK-58)

Handedness selects the racket hand independently of forehand/backhand stroke side. Retain that hand through preparation, contact, follow-through and recovery; explicit user hand changes apply outside a committed stroke. Mirror the complete legacy right-handed grip trajectory once for left-handed play. One final grip synchronization after body and stroke posing aligns the selected hand with the real racket handle; the free hand balances away from the handle instead of copying its position during backhands. Backhand loading crosses the dominant arm in front of the torso while the existing shoulder turn and opposite-foot plant remain.

Start each racket swing at its actual displayed position/orientation, not a forehand/backhand preset. Preparation uses the same actor-relative stroke side as StrokeMotion, and neutral ready position belongs to the selected hand rather than the previous court side. Keep continuous recovery into the neutral grip and preserve scheduled ball contact, reach, shot physics and replayed recorded transforms.

### 4.20 Clear court and three entry methods (TASK-59)

HUD-1: Keep the live court free of the bottom settings/music dock. Reparent existing controls into the hamburger menu, retaining their IDs, listeners and state. The menu is available at all viewport sizes, begins collapsed, scrolls independently, and exposes camera, replay, handedness, sound/music, referee, rules and setup. Preserve candy colour, gloss and red-player identity. Keep the five shot chips and Let directly accessible in a compact bottom strip; place red ownership/choice, shot continuum and last-shot information in a compact upper region. The continuum remains descriptive, not a new timing-to-direction control; do not promise automatic cross/boast/nick results. Preserve existing squash physics, camera envelope, stroke execution and shot-choice blinking.

HUD-2: Lead setup with three equally explicit entry methods: keyboard/mouse (including touch shot chips), Wii-style phone racket, Kinect-style camera play. Keyboard starts the existing red-player match. Phone opens its focused animated instructions and offers pairing only when the configured RELAY_ENABLED capability is true (relayAvailable only becomes true after connection); the static host displays an honest unavailable state with a keyboard alternative, without requests to absent APIs. Camera opens its focused instructions and only requests permission on the user's Start Camera action; successful activation starts red-player play, denial remains recoverable with retry/keyboard actions. Existing selected match options carry through. Handedness and front/back camera controls remain reachable in the menu. No new multiplayer/tournament promises or billing work.

### 4.21 Protected arcade briefing presentation (TASK-60)

BRIEF-1: After 18 seconds of unobstructed AI showcase, present a rounded, arcade-styled foreground card over a dimmed, still-running rally. Show brief squash-placement principles (tight rails, deep arcing length, interception when available, moving the opponent rather than relying on winners), then phone, then camera. Between complete sequences allow 95 seconds of gameplay. Do not launch over another modal, an open menu, skills demo, human match or hidden document. On-demand menu guides open the selected method immediately and remain until navigation/start/dismissal. Use one container for all chapters, clear Next/Back/Close and a chapter indicator; pause automatic progression while hidden. Explicit exit restores the court, releases speech ownership and focus, and restarts the showcase interval. Input within the briefing must not trigger gameplay or skip a background point replay.

BRIEF-2: Short captions and narration convey the same instructions. AudioEngine.beginBriefingNarration(text, onComplete) and endBriefingNarration() own a tokenized speech channel. Ordinary score/voice calls and already-scheduled referee timers cannot cancel, replace or queue over it. Closing, changing chapter, muting or starting play cancels obsolete speech safely. Advance an automatic chapter only after its minimum readable display time and narration completion; silent/unsupported speech uses bounded reading time. Preserve normal referee calls outside briefings. Welcome and legacy USP invitations use the same protected briefing path. Dim gameplay notices beneath the card; prevent stale center banners flashing on dismissal.

BRIEF-3: ArcadeSchematic exports createArcadeSchematic(mode), returning an accessible SVG string for placement, phone or camera. Show a recognizable red-shirt Mii-style character in an isometric room facing a TV/tablet. Phone chapter: an enlarged hinged foldable closes, floats into the racket hand, camera pulls back, arm swings and the red avatar on the TV mirrors the swing. Folding is optional for ordinary phones. Camera chapter: show camera field of view, full-body stance/arm pose tracking, then matched real-person/avatar swings. The diagram is instruction, not a representation of a connected device. Use locally authored SVG/CSS animation, no external asset or model dependency. Reduced-motion mode retains meaningful static diagrams and captions. Layout fits desktop, portrait phone and short landscape with scrolling available and reachable controls.

Entity ownership: src/squash/CourtHUD.js owns layout relocation/menu entry wiring; public/court-hud.css owns responsive HUD rules. src/squash/ArcadeBriefing.js owns chapter content, lifecycle and start actions; src/squash/ArcadeSchematic.js owns diagrams; public/arcade-briefing.css owns card/diagram presentation. src/game_engine.js integrates lifecycle and existing game callbacks; src/audio_engine.js owns narration priority. New modules replace no gameplay owner: the existing minified HudUI and oversized game engine are unsuitable homes for independent diagram/lifecycle implementations. index.html loads both stylesheets. Existing IDs remain single instances.

## 5. Acceptance and release protocol

DOCS/TEST_RUBRIC.md maps the six complete entities to behavior evidence. Each CHECKLIST item contains all production changes, tests and deterministic acceptance needed to stand alone on baseline 7b1df9b. Shared files are integrated serially; no task imports another task's new module or depends on another task's acceptance. Existing interfaces are explicit prerequisites, not hidden sibling tasks.

For follow-up work the operator explicitly directs no automated tests: do not add or run them. Diagnose the reported behaviour, inspect the affected runtime paths, observe focused examples in the running game, and build for deployment. Older test instructions in completed tasks are historical evidence only. Implementation [X], independent semantic review ✅, rendered observation and human feel evaluation remain distinct; never imply that browser observation proves every possible rally.

Source and generated build are committed and pushed. Back up prior dist outside the public directory, build once for the release (version.txt and package version plus public/deployment.json sourceCommit/builtAt), deploy exactly that dist, and verify served bytes against hashes excluding CNAME. Inspect desktop and mobile-width public gameplay. Browser viewport evidence does not assert physical mobile/controller acceptance.

## Local portrait athletes
From master c4fe075, preserve court, simulation, scoring, controls and networking. Independently replace the character subsystem from caller contracts only. No donor rig, prototype or legacy character assets. Setup portraits open an accessible camera or file dialog with framing, review, apply and reset. Only a session-local canvas crosses into the HUD and athlete rig. No transmission or storage. The 3D head fits facial landmarks locally, with sculpted projection when detection fails. Original articulated bodies and spectators replace model downloads. Preserve racket contact and replay state. Verify via browser on desktop and narrow screens.

## Linux GPG runtime compatibility
The original AppDir has libgcrypt.so.20 but delegates libgpg-error.so.0 to the host. The Debian 13 builder satisfies gpgrt_add_post_log_func and masks a failure on older distributions. Keep the two libraries together inside the AppDir, select the packaged pair before inherited library paths and verify resolution with an older host library first in the inherited search path. Preserve the installed system libraries. Build a fresh Linux release via build_all.sh and retain the earlier files.

### On-court likeness and motion

The player reference governs body proportions and movement. Keep the court, simulated positions, racket contact, camera, point rules and shot selection independent of the rendered body. The character brief on the anatomical prototype branch (7edeefc) distinguishes procedural players from a scanned and skinned human model.

The default portraits are fictional adults generated for this edition. Each half of players.png has its own 478 landmarks in players.json. The shared head generator uses those points or a local portrait in the game and in Players. The rig uses shaped limb segments with a procedural jersey and shoe anchors in court coordinates. It approximates skin, hair and clothing and lacks continuous skin deformation, cloth simulation and individual expression capture. Verify at rally distance and in motion as well as checking the face editor.

### Portrait application

Drag the captured photo or upload directly within the oval. The editor snapshots the crop into a separate canvas at confirmation. The live player has a single opaque head surface with a feathered photo texture. The gallery copies the active player's mesh and texture pixels and owns its GPU resources. Only a matching live texture can trigger the applied message. The tab owns the image until removal or reload.

### Lob placement

For an ordinary rally lob, solve from the actual ball position, with a shared first-bounce target 0.675 m inside the rear glass and 0.45 m inside the chosen side wall. Account for the extra distance of a cross-court lob. Check the flight using BallPhysics at the existing fixed step. The ball should drop from high behind the service box before touching the rear glass. Explicit aiming selects the side. Neutral input favours space away from the receiver. A lob serve starts at the live toss position, clears the service line and targets the opposite rear quarter. Intentional AI mistakes and interceptions can change the outcome.


## Portrait athlete squash racquet (SQUASH-RACQUET-001)

**Observed baseline:** `loadAssetsAndStart()` in `src/game_engine.js` loads `tennis_racket.glb` and passes the scene to all four `_prepareAthlete` calls. The method clones it and scales it (1.02, 1.22, 1.02), while `attachAthlete` builds only the body. This is the root cause: the portrait athletes still hold tennis-derived equipment. `RacketGrip.placeRacketHand` uses local Y=.08 through that scale (pivot-space .0976); `getRacketRimWorldPoints` uses the scaled legacy throat, centre and tip (.345, .545, .755). `StrokeMotion.applyPose` uses the reported centre to visually align the racquet with the live ball; `SwingVFXManager` samples the rim. `ShotController.computeShotExecution` and the engine's player/opponent strike commits independently calculate velocity/spin from the live ball, actor positions, inputs and tuning; physical horizontal contact reach is 1.15 m. The gallery renders heads only.

**Design decision:** use a shared original procedural teardrop racquet, not a stretched tennis model, downloaded mesh, or new character rig. Geometry is in court metres, XY string plane, +Y toward the head and +Z face normal. Set mesh root scale to unity. Butt at Y=0; visible tip at Y=.686; maximum outside head width approximately .204 m; frame tube radius .008 m; head centreline at tip .678 and tapering to throat around .310. Use a symmetrical closed smooth contour with half-width stations (Y, X): (.310,0), (.353,.049), (.410,.080), (.480,.094), (.550,.094), (.610,.077), (.655,.046), (.678,0), mirrored. Single slim shaft from Y=.155 to .310, with 7–9 mm radius, dark textured-looking grip from .012 to .174, small butt cap and collar, pale intersecting string grid clipped to inner contour (no strings extending outside it). Distinct neutral graphite frame and actor-colour accent; recognizable slender silhouette from both faces and edge. Batch string segments into one or a small number of meshes; retain cast/receive shadows. Build once per actor from a shared factory, no runtime asset fetch. Historic tennis GLB remains stored; it is not loaded as player equipment.

**Contracts:** `src/squash/SquashRacquet.js` exports `createSquashRacquet(paletteKey)` and attaches plain numeric local anchors to its returned group via `userData.racquetAnchors = {grip: .0976, throat: .310, center: .500, tip: .686}`. All anchors lie along Y; +Z remains face normal. Centre is inside string bed. `_prepareAthlete(actor,paletteKey)` installs the new group on the existing unchanged racketPivot and retains initialization, names, role and shadow treatment. Remove only the tennis GLB load from runtime asset initialization; retain stadium load and all athlete attachments. `RacketGrip.placeRacketHand` takes grip Y from metadata when present and preserves the legacy fallback. `getRacketRimWorldPoints` uses the new metadata when present, preserving old fallbacks and matrix/normal transformations. SwingVFX's mesh-only fallback also uses metadata where present. No changes to the stroke trajectory algorithm; its existing contact alignment now targets the true visible string bed. Grip remains at the previous pivot-space position; dominant-side selection and free hand logic unchanged.

**Non-regression boundary:** do not edit BallPhysics, RulesEngine, ShotController, movement/AI, StrokeMotion timing, ball reach, racket pivot choreography, portrait/editor/gallery, actor skeleton or replay recording/ownership. No user journey redesign. Mesh-only visual contact alignment and effects can change to follow the physical racquet, but scoring, trajectories and controls must not. Preserve existing dist releases. Build via the existing root build script and only publish verified artifacts; use the approved web target first, validate actual rallies, replay, both handedness settings and profile editor before publication; verify served version and bytes. No automated unit tests. Record exact observed scope, including any unverified native or live path.


### Release attestation for this correction (CC2)

The currently inspected `scripts/stamp-build.mjs` computes BUILD from epoch seconds modulo 10000. The active Admin-Manual CC2 (2026-12-20) requires real epoch minutes modulo 100000. Correct the stamper expression to `String(Math.floor(buildTime.getTime() / 60000) % 100000).padStart(5, '0')` before the first changed-product build. This new racquet source revision allocates the next MINOR once through the existing script. No hand-written product version and no repeated rebuild merely to retry delivery. Existing releases and stamps remain untouched. The current build script's retry identity behavior beyond this first changed revision is not changed by this narrowly scoped correction.


## Active-site shot ownership and stadium mark (SQUASH-NUDGE-LOGO-001; 2026-12-21)

Live https://squash.robin.mba/deployment.json reports v1.23.07592, commit 36b65ecd29aa4fec450a0d036e19289a665d41ae. This is the Portrait edition in rebots-online/squash-arcade, not the Unreal rewrite. In the actual subsequent local game, key 5 displayed RED: Kill but the next blue `_commitOpponentSquashStrike` carried requested smash and produced VOLLEY KILL. A later legal second floor bounce produced `Two Bounces`, winner opponent and one score increment. The exact operator rally is unavailable. The confirmed cause is shared spectatorShotNudge consumption in both AI callbacks; `_stepPhysics` must allow only the red/player callback to consume it. Blue's normal tactical choice remains unchanged. Keep nudge expiry, red-choice feedback, contact eligibility, physics and scoring unchanged; user control must never be silently redirected to blue. Retain nudge until red's next eligible attempt or expiry, and clear on point reset as existing. No general restitution or physics tuning change. In the actual browser, press 5 during red's outgoing shot and observe blue receiving normally followed by red's next eligible kill; record lastHitter, requested shot and floor-bounce/ruling/score on legal terminal contact. Distinguish a let, nick, handout or return between bounces from a missed point. Do not assert the exact reported rally was reproduced.

The stadium generator currently draws two unauthorized pharmaceutical-style hexagons in `drawRocheHexSampleLogo`. Use Robin's supplied original 64×64 alpha WebP, `src/assets/rochefavico.webp` (from the user's attachment), not a recreated or redrawn mark. Import it via Vite in a new `src/squash/StadiumBranding.js` module; inline the small asset where Vite config allows. Load/decode once before canvas creation in `loadAssetsAndStart`, then create the two CanvasTexture variants with existing flipY, material/transparency and UV placements. Retain central ROCHE SQUASH wordmark and position; draw original logo at both existing flank centres, aspect-preserving with alpha and no pharmaceutical hexagon/outline. Use same image for both sides. Preserve arena layout and surrounding geometry. New helper owns image decode and logo/banner render; remove obsolete pharmaceutical drawing code from runtime, preserve repository history. If the logo fails to decode, report the real failure in console and retain the existing plain ROCHE SQUASH wordmark without a fabricated logo; do not stop the game. Verify logo texels and both stands in actual court and confirm offline build inventory. Source fixes follow prior racquet change; do not erase the pending v1.24.63832 release or its bundle.

## Lifelike court themes, footwork and facing (SQUASH-LIFELIKE-001)

`src/squash/CourtLook.js` dresses the shared court. Each entry in `LOOKS` is data: background, exposure, light panels, lights and court materials. `psa_glass` is Broadcast Night (glass show court, seated crowd, lighting rig) and `studio_dark` is Studio Dark (one spotlight, no crowd). `hardwood_club` and `neon_studio` keep the original scene. A theme never changes the court markings, camera or physics. The original star and impact bursts are off in the lifelike themes. Touch devices, or `?quality=low`, get no floor mirror, smaller shadows and fewer spectators.

The continuous body in `src/lifelike_body.js` is on by default; `?body=classic` shows the jointed one. Steps come from physical travel: a shoe stays planted until the body passes it, then steps. Both shoes are down at contact with the lead shoe in front, and the back toe may drag into a wide lunge. `fitRacketToReach` turns the racket about its string centre so the hand stays within reach, without moving the contact point or the face.

**Facing.** Squash players face the front wall, not each other. While travelling, `footwork()` in `src/athletes.js` turns the body toward the direction of travel but never more than `MAX_TURN` = 90 degrees (square to the side wall) from the front wall (root yaw PI). A player moving back therefore side-steps or backs up with the chest toward the front wall. The turning side is chosen when a run starts, from `gait.side`, and held until the next run or cut, so the body does not flip when travel is nearly straight back. Court positions, step count, step timing, the wall-side stance (90 degrees) and the stroke's own rotation do not change. The feet already step along the travel direction in court coordinates.

**Traditional swing (operator direction, 22 December 2026).** The swing begins with the player square to the side wall, sideways to the front wall, swinging off the opposite foot, with momentum across the body that continues as they recover the T. This replaces the 55 degree contact angle of TASK-46. Angles are measured from the front wall toward the hitting side.

| Moment | Body angle | Owner |
|---|---|---|
| Ball within reach, before the swing | 90: the wind-up reaches it even while the player is still travelling, once the ball is near | `footwork()` in `src/athletes.js` |
| Loading | 90 | `StrokeMotion.update` |
| Contact | `CONTACT_YAW` = 78, still side-on, opposite shoe planted in front | `StrokeMotion.update` |
| End of follow-through | `THROUGH_YAW` = 25 past the front wall, across the body | `StrokeMotion.update` |
| Recovery | Continues the same way round toward the T; never turns back to the hitting side while the player drifts outward from the stroke | `footwork()` |

The rear shoe comes through as the first recovery step. These are pose changes. Ball flight, contact time, contact point, court positions and movement speed stay as they are. Position after contact is covered next.

**Smooth recovery to the T (operator direction, 22 December 2026: "recovering after a swing off the opposite foot should be a smooth motion back to the T").** This is a movement physics change. Players usually meet the ball while still running, at about 4.3 m/s away from the T. Until now the stroke's step target held them through the follow-through, and ordinary acceleration needed about 0.3 s to stop them.

- In `PlayerMovement.stepActorLocomotion`, the stroke's step target applies only until contact. From contact the player heads for `targetPos`, normally the T.
- From contact to the end of the follow-through, the planted front foot pushes off: acceleration is `movementAndAI.recoveryPushOff` (1.6) times `playerAccelerationMps2`. Velocity still changes continuously, so there is no jump.
- Returning to the T, the player brakes in time to stop on it: target speed is the smaller of the top recovery speed and `sqrt(2 * 0.85 * playerAccelerationMps2 * distance)`. The older linear slow-down began 0.55 m out, too late at 5.85 m/s, so players ran about 0.4 m past the T and stepped back. Approaches to the ball keep the linear rule.
- Stopping without that overshoot leaves the trailing shoe behind. When a player who isn't receiving stops with the back shoe more than 0.12 m from its standing place, `footwork` adds one closing step that brings it under the hips.
- The same rule serves both players. Top speed, ball flight, contact timing and shot choice are unchanged.

Push-offs of 1, 1.6 and 2.2 were compared over about 250 points each. 1 left the drift almost as it was. 2.2 reversed the body within about 0.1 s, too abrupt for a real player. 1.6 cut the drift at 0.3 s from 0.44 m to 0.17 m, with points shared 53 to 47.

**Inside the court.** The swing's lean and lunge could carry the head and hands through a side wall: hidden in Studio Dark, visible through the glass in Broadcast Night. No part of the drawn player may pass a side wall. `keepInside(actor)` in `src/squash/RacketGrip.js`, called by `_updateAthlete` after the racket grip is placed and before `fitRacketToReach`, tips the trunk away from the near wall at the hips until a 0.12 m head clears it. `finishPose` applies the same limit after its own lean. `fitRacketToReach` keeps the hands 0.05 m inside: near contact by turning the racket about the centre of its strings, so the contact point stays put, and otherwise by carrying the racket closer. The free hand is clamped the same way. Root position, foot plants, contact time and the ball are not touched.

**Seated crowd hair.** Hair is a cap concentric with the head and slightly larger, open at a clean hairline. Two crossing low-detail ellipsoids gave a jagged edge.

**Studio Dark visibility.** Players' heads and the front wall must stay distinct from the surroundings. The side walls are a lighter charcoal than the background, and the two rear rim lights reach the front corners. These are values in `LOOKS.studio_dark` only.

**Observed and not changed.** The two players can pass within about 0.5 m of each other near the T and overlap on screen. That comes from the movement simulation, which this change does not touch.

## Lifelike body by default (SQUASH-BODY-DEFAULT-001, operator request 23 December 2026)

The skinned body in `src/lifelike_body.js` is the standard look. The original athlete stays in the code, so players can switch back.

**Choosing the body.** `lifelike` or `classic`, first match wins: the `body` address parameter; the saved setting (localStorage key `body`); `lifelike`. Unknown values are ignored. An address parameter applies to that visit and is not saved. Storage that throws counts as empty.

**Switching.** The menu section "Sound, camera & controls" has a labelled checkbox, "Lifelike players". It saves the setting and changes all four actors at once, during a match too, without a reload. `setBody(actor, lifelike)` shows one set of parts and hides the other; it never changes gameplay state. If the player starts in classic, the model loads on first switch.

**Loading.** The model address is `./assets/models/athlete.glb`, relative like the other models, so it resolves in the web app, a subfolder, and the Tauri desktop and Android builds. When lifelike is chosen, startup waits for the model alongside the stadium, so the first frame shows the right body. If it can't load, the classic athlete stays and the game starts.

**Replays.** `PointPresentation` pairs recorded transforms with nodes by index, so the node list must not change in the middle of a replay. The `LifelikeBody` group and everything in it are left out of recording and playback, and so are the jersey marks, which sit further out on the lifelike shirt; the body poses itself from the rig, which is recorded. A body that arrives or is switched during a replay therefore changes nothing else.

## Coached footwork and circling (SQUASH-FOOTWORK-001, operator direction 23 December 2026)

"This should follow the 'official' footwork that the coaching (e.g. squash canada) manuals teach, like the circulating coordinated motions." "Set in the traditional footwork, which leads to usually hitting off the opposite leg and few steps in certain order rather than many little steps and random foot order."

Sources: Squash Canada, [Grip, Ready Position and Swing](https://squash.ca/wp-content/uploads/2020/10/Grip-Ready-Position-and-Swing.pdf) and [Gameplay](https://squash.ca/wp-content/uploads/2020/10/Gameplay.pdf). They teach: a ready position about one and a half racquet lengths behind the short line; a split step as the opponent starts the stroke; moving as soon as the ball's direction is known, in as few steps as possible, smooth and balanced; when going back, pivot first and then step; recovering to the T unless the ball is there; clearing the opponent. They don't describe circling step by step, so that part below is this project's reading of the operator's words.

Measured before the change (three seeded matches): long approaches took 3 steps at the median and 5 at the 90th percentile, the opposite foot stepped last in 86% of them, and in recovery the same foot stepped twice running in 19% of steps, because the stroke and the running gait each planned their own steps.

**One step sequence.** `footwork()` in `src/athletes.js` owns every step except the lead shoe's step into contact, which stays with `StrokeMotion`. The order for one exchange is fixed:

| Phase | Feet |
|---|---|
| Split step | As the other player's stroke begins, both feet leave the floor together, about 0.03 m, and land together shoulder-width at about contact. Knees bend on landing. Only for a player who is standing or nearly standing. Pose only: it never delays movement; the first running step ends it. |
| Approach | Steps alternate. Their number is the fewest whose body travel is at most 1.55 m each. The last one is the opposite foot (`leadFoot` for the side being played), so the first foot follows from the count. The split step makes either foot free to start. Going back, the body pivots before the first step leaves the floor. |
| Contact | Both shoes down, opposite shoe in front. As before. |
| Push-off | Both shoes stay planted until the body travels back toward its target. The shoe left behind in the direction of travel steps first. |
| Recovery | Steps alternate from there, fewest that keep each at most 1.55 m, then at most one closing step into the ready stance. |

While a run lasts, a moved target lengthens or shortens the steps still to come. It changes their number only by two, so the finishing foot stays right, and never restarts the order. Only a reversal of direction starts a new run, and its first step is the foot that did not step last. The same foot never steps twice in a row except after a split step. A shoe the body has outrun starts its own step early, from where it is drawn, even while the other shoe is still coming down: the flight phase of a run. If it can't step yet, it stays down and drags its toe. The hips sink up to 0.26 m to keep a back toe planted in a long stance. No shoe hangs in the air outside its own step. Court positions, contact time and ball flight are not touched by this part.

**Circling.** Movement physics, in `PlayerMovement.stepActorLocomotion`. When a player's straight path to the target passes within 0.80 m of the other player and closes on them, the desired direction bends around that player, on the side the path already favours. Both players then turn the same way round, as in coaching: the striker leaves on one side while the receiver comes in on the other. The player who has just hit gives way more (the receiver has right of way to the ball). The bend starts early enough to be a smooth curve within the normal acceleration limit. The old repulsion stays only as a backstop, strong enough that body centres don't come within 0.37 m (`passingMinGapM`); 0.45 m kept receivers off balls played close to the striker. No jumps in position or velocity.

**Ready position.** The recovery target (`movementAndAI.tTargetZ`) stays at z = 0.92 m, about 0.35 m behind the short line. Coaching puts it about 1.0 m behind. On six seeded matches that nothing was tuned on, that depth took points lost to a double bounce from 45 to 57 and "Stroke" calls from 20 to 30. Moving it back needs faster forward movement or earlier reading of the drop shot first.
