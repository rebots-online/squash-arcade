# Lifelike match: observed behaviour

- Change: SQUASH-LIFELIKE-001, TASK-65 and TASK-66. Code: 6445f47. Version 1.26.66631.
- Observed 22 December 2026 (Toronto) in Chromium with software rendering, on the Vite development server.
- Repeat: `npx vite --port 47813 --host 127.0.0.1`, then `node scripts/observe-lifelike.mjs`.

## Swing and facing, 90 seconds of seeded play

| | Before (7d02641) | After |
|---|---|---|
| Ball and player position trace, score | -1081932899, 4-3 | -1081932899, 4-3 |
| Body angle at contact, median (90 = square to the side wall) | 55 | 78 |
| Ground strokes starting at least 60 degrees side-on | 19 of 30 | 28 of 30 |
| Opposite shoe in front at contact | 30 of 30 | 30 of 30 |
| Turning back against the swing within 0.6 s, median / 90th percentile | 0 / 0 | 0 / 3 degrees |
| Time between strokes turned past 90 degrees from the front wall, player / opponent | 33.4% / 37.2% | 0% / 0% |

In 22 of 30 strokes the rear shoe took the first step after contact; in the other 8 no step fell within the swing. [Swing pictures](lifelike-match/strokes.jpg) show one forehand and one backhand from behind and above.

## Camera

| Screen | Rally view | Pictures |
|---|---|---|
| Desktop 1280x720 | Close | [Broadcast Night](lifelike-match/desktop-psa_glass.jpg), [Studio Dark](lifelike-match/desktop-studio_dark.jpg) |
| Phone 390x844 | Whole court | [Broadcast Night](lifelike-match/phone-psa_glass.jpg), [Studio Dark](lifelike-match/phone-studio_dark.jpg) |
| Phone 844x390 | Whole court | [Broadcast Night](lifelike-match/phone-sideways-psa_glass.jpg), [Studio Dark](lifelike-match/phone-sideways-studio_dark.jpg) |

The implementing agent also reported that a 700x900 desktop window shows the whole court, that resizing past the limit switches without a reload, and that all four floor corners stay in frame in every rally frame on both phone shapes.

## Studio Dark

Side walls now read as charcoal against the black surroundings, and both heads can be made out in the front corners: [before](lifelike-match/studio-dark-corners-a-before.jpg), [after](lifelike-match/studio-dark-corners-a-after.jpg). Dark hair is still only modestly separated from the front wall.

## Inside the side walls (TASK-67, 492436f)

Same seeded play, 4,638 player frames in rallies. Position trace and score unchanged.

| Through a side wall | Before | After |
|---|---|---|
| Head | 100 frames, up to 0.30 m | 0 |
| Left hand | 53 frames, up to 0.09 m | 0 |
| Right hand | 24 frames, up to 0.39 m | 0 |
| Centre of the racket strings | 18 frames, up to 0.06 m | 0 |

The implementing agent also reported: around contact with a ball almost on the wall, the racket tip still crosses it in 16 frames, by up to 0.11 m; one high backhand volley meets the ball 0.11 m from the centre of the strings, against 0.06 m before; a knee crosses by up to 0.06 m in 8 frames.

## Smooth recovery to the T (TASK-68, 3a19ded)

The movement physics changed here on the operator's direction, so position traces differ from the tables above. Six seeded matches of ten minutes each, `node scripts/observe-lifelike.mjs rallies`:

| | Before (5a32e3b) | After |
|---|---|---|
| Points played | 245 | 263 |
| Shots per rally, mean / median / 90th percentile / longest | 5.2 / 5 / 8 / 14 | 5.7 / 5 / 10 / 24 |
| Points won by the red player | 55% | 59% |
| Distance to the T 0.3 s after a hit, against contact | +0.44 m | +0.18 m |
| Same at 0.6 s | -0.38 m | -1.26 m |
| Time to get back within 0.9 m of the T after a wide hit | 1.05 s | 0.78 s |
| Points ended by two bounces | 55 | 23 |
| Points ended by "Stroke" (failed to clear) | 17 | 25 |
| Points ended in the tin | 50 | 68 |

In the four routes to a side wall or back corner and back, players used to run up to about 0.4 m past the T and step back; they now stop on it with both shoes flat. Without the closing step the back shoe was left about 1 m behind.

`stats` over five seeds (`SEED=99, 1234, 5150, 777, 31337`): 142 of 155 ground strokes start at least 60 degrees side-on (before: 130 of 149); the opposite shoe leads at contact in all 155; no head goes through a side wall. Seed 99 alone is the weakest, 24 of 30. Trace for seed 99: 525629755, score 2-6. Lint clean, 82 Node tests pass, `vite build` passes.

## Limits

- Players meet the ball at about 4.3 m/s, so they still travel about 0.2 m further out before turning back.
- Not observed: frame rate on a real GPU or Android, the desktop and Android builds, left-handed play with the lifelike body.
- With the capture camera almost level with the back wall, software rendering once drew the floor over a player. It did not appear from other positions. Not checked on a real GPU.

## Coached footwork and circling (TASK-70, TASK-71), 23 and 24 December 2026

Pictures: `lifelike-match/footwork.jpg` (one run, stroke and recovery, seed 1234) and `lifelike-match/strokes.jpg`. Repeat with `scripts/observe-lifelike.mjs steps stats gap rallies`; `SEEDS=11,222,3333,44444,555,6060` plays the matches nothing was tuned on.

| Seeds 99, 1234, 5150 | Before the shoe fix | After |
|---|---|---|
| Same foot twice in a row | 10.9% | 2.2% |
| Steps in an approach over 2.6 m, median / 90th percentile | 3 / 4 | 3 / 4 |
| Opposite foot lands last in those | 135 of 140 | 140 of 140 |
| Steps in a recovery over 2.6 m | 4 / 4 | 4 / 5 (limit was 3 / 4) |
| Shoe in the air outside its own step, longest | 1.68 s | 0.10 s |
| Sliding on the floor, metres per match | 35.1, 38.7, 32.6 | 43.8, 45.0, 38.6 |

| Six matches not used for tuning | Before circling | After |
|---|---|---|
| Passes under 0.35 m between body centres | 135 | 0 |
| Closest | 0.04 m | 0.38 m |
| Shots per rally | 5.7 | 5.2 |
| Double bounces / "Stroke" calls | 25 / 21 in 265 points | 45 / 20 in 269 points |

A ready position 1.23 m back gave 57 double bounces and 30 "Stroke" calls in 277 points, so it stays at 0.92 m.
