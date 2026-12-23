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

## Limits

- After contact the movement simulation lets the player drift outward for about 0.3 s before returning to the T. That is physics and was left alone.
- Not observed: frame rate on a real GPU or Android, the desktop and Android builds, left-handed play with the lifelike body.
- With the capture camera almost level with the back wall, software rendering once drew the floor over a player. It did not appear from other positions. Not checked on a real GPU.
