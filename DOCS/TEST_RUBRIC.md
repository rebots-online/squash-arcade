# Clear-court arcade briefing demonstration — 2026-10-25

Requirements HUD-1/2 and BRIEF-1/2/3 are defined before implementation in architecture v2.7.0. Execute this continuous journey in the completed browser application, recording the screen and named stills under DOCS/VERIFICATION/arcade-briefing/. Evidence must distinguish observed screen/motion/speech from device actions unavailable on this host.

| Scene | Entry / actions / carried state | Required observations |
|---|---|---|
| A | Fresh desktop showcase; enable Sound; let AI play, then wait for the first briefing | HUD-1: settings absent from floor, red identity and upper continuum, shot chips. BRIEF-1/2: placement card after initial gameplay, rally/score continue underneath without replacing captions/narration. Record placement still and narration interval. |
| B | Continue automatically through phone then camera chapters | BRIEF-3: close-up fold closes and flies to hand, pullback and corresponding screen swing; camera field/pose/full body and mirrored screen swing. Captions stay readable, chapter only advances after narration/read time. Card closes to uninterrupted court. |
| C | Open hamburger; inspect settings and each of the three equal play entries; open Phone guide explicitly | HUD-1/2 and BRIEF-1: original controls reachable, menu scroll; focused requested guide stays open. Static relay limitation shown without failing polling, keyboard alternative. Next/Back/Close stay accessible and restore focus. |
| D | Open Camera guide; start camera; observe real permission/device outcome | HUD-2: permission only on action, successful acquisition starts play; unavailable/denied camera stays in guide with retry and keyboard alternative. Inspect front/back/handedness access. Physical pose acceptance remains unobserved without camera/person. |
| E | Start keyboard match with existing setup; perform chip/key shot and return to showcase | HUD-2: red controlled, match starts through ceremony, existing chips/highlighting retained. BRIEF-1/2: no auto briefing in human match, ordinary referee resumes; no stale speech/caption after closing guide or starting. |
| F | Resize same app to 390×844 portrait then 844×390 landscape; cycle cameras via menu and reopen each guide | HUD-1 and BRIEF-3: court floor clear, upper information compact, readable card/diagram/actions, no horizontal clipping; short screens scroll. Enable reduced motion: diagrams remain instructive and text/navigation usable without animated travel. |
| G | Keyboard Tab/Shift-Tab/Escape through requested briefing; switch tab away/back during automatic briefing; mute/unmute and close/reopen | BRIEF-1/2/3: focus contained/restored, no behind-card shots or replay skips, hidden-tab progression paused, no old speech resumes after close, normal announcements resume. |

Delivery: build only to run/deliver, commit/push source and release, publish to squash-arcade.surge.sh, compare served release metadata and assets, repeat the visible entry/menu/briefing on public URL. Log unobserved speech/device/recording portions explicitly. Existing tasks 50/51 and native/billing work remain queued, outside this increment.

# Historical smart volleys release rubric

Each row is independently evaluated; implementation, fresh review, rendered observation and operator feel are distinct. No inference from build success to gameplay.

| Entity | Deterministic evidence | Rendered evidence |
|---|---|---|
| TASK-40 | Seeded real-physics nick rate versus exact baseline; human/drive/lob invariance; random samples once | Observe variety and occasional imperfect attacking placements over an AI rally sample |
| TASK-41 | Reachable front/mid/rear and mirrored volley/drop; unreachable/high/blocked balls denied; age and human buffer; bounce timing retained | AI interception anywhere court, rear volley drop, early human 2 drop, cross placement; side-on step/contact retained |
| TASK-42 | Recorded state playback, bounded settle/replay, no duplicate scoring, all terminal reasons, key/pointer skip and reset | Actual terminal shot shown again; nick roll/out/tin land/dribble; orbit tracks event; any key/tap skips without firing serve/HUD; match result after replay |
| TASK-43 | Both roles/sides, arrival/stability, crowding correction without point, legal receiver positions, contact guard, stale tokens | Wrong-side crowded setup halted and announced, players separate before toss; correct service side after handout |

| TASK-44 | Deterministic real-contact attack precision, perfect versus stretched physics outcomes, no human random draws; drive/lob unchanged | Mistimed killer attempt leaves a retrievable ball; balanced sweet contact remains rewarding |
| TASK-45 | Whole-court envelope projection at desktop/mobile aspects and lateral extremes | All court boundaries visible in normal play, resize and after replay |

Release evidence: all baseline plus new tests, lint, fresh whole-branch review, versioned build; pushed commits; exact Surge file hashes; public desktop/mobile-width UI and gameplay. Physical-device and human feel remain operator evaluation unless directly observed.


## Portrait athlete squash racquet

SQUASH-RACQUET-001 / TASK-61; architecture v2.8.0. No automated unit tests. Use the actual game, not an isolated mock.

| Scene | Action | Required observation |
|---|---|---|
| R1 | Fresh desktop court, observe both red and blue athletes from ready pose and through rallies | Slender elongated teardrop, narrow shaft, distinct string grid and grip; neither racquet looks like a tennis racquet. Hold is centred on dominant hand; free hand remains separate. |
| R2 | Watch forehand, backhand, serve, follow-through and point replay; skip and return to play | Visible string-bed centre follows the ball at rendered contact; ricochets, score, stroke cadence, reach and replay remain operational; no dependency on tennis asset load. |
| R3 | Enter keyboard match, select shot and change handedness outside committed stroke | Chips/keys still influence play and selected hand retains grip, no jump to free hand; actual rally proceeds. |
| R4 | Open Players, use local portrait editor and gallery; close; resize to portrait phone and observe court | Both portrait slots remain usable, new racquet visible on court at narrow viewport; no change in crown/face/jersey. |
| R5 | Build from root with stamped release script; compare release and served version/bytes if published | Prior release directories preserved, current version's real files and links resolve, no manual version changes. Distinguish rendered browser evidence from physical devices, native packaging and live publication. |

Record actual observations and unobserved scenes separately, not a blanket PASS.

## Lifelike match

SQUASH-LIFELIKE-001 / TASK-64 and TASK-65; architecture v2.9.0. No unit tests. Use the actual game.

| Scene | Action | Required observation |
|---|---|---|
| L1 | Desktop rally at 1280x720, then resize to 700x900 and back | Close view keeps both players and the ball in frame; the narrow window shows all four corners; no reload needed. |
| L2 | Phone 390x844 and 844x390 rally | All four floor corners visible in both orientations. |
| L3 | Watch both players through several rallies, including recovery to the T | Chest stays toward the front wall while travelling; no sudden flip; shoes stay planted; both shoes down at contact. |
| L3a | Slow the game; watch forehand and backhand from both players | Side-on before the swing and at contact, opposite foot in front, body turns across after the ball, rear foot comes through, and the turn carries on toward the T without reversing. |
| L3b | Watch wide shots beside each side wall in both lifelike courts | Head, hands and racket stay inside the court; arms keep a natural length; spectators' hair has a clean edge. |
| L3c | Slow the game; watch a wide shot from contact until the player is back at the T | One continuous arc: the body brakes on the front foot, pushes off and flows back to the T, without a pause, jump or sliding shoes. |
| L4 | Switch all four court themes in play; in Studio Dark watch both front corners | Same court, camera and play in each; heads and front wall readable. |
| L5 | Point replay, skip and return to play | Replay matches the rally; gameplay camera restored. |
| L6 | Left-handed player; Android device; real GPU | Racket stays in the chosen hand; record the measured frame rate and device. |

Record actual observations and unobserved scenes separately, not a blanket PASS.
