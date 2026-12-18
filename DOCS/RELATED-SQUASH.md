# Squash Arcade development across repositories

The portrait edition starts at squash-arcade master c4fe0756. This review compares Git trees, commit history, release manifests and project documentation. The adjacent releases were not executed. No adjacent implementation was merged.

## Changes worth reviewing first

1. [Rear-corner lob fix and immediate red-player entry](https://github.com/rebots-online/squash-arcade/commit/038cb76e) changes ShotController to start the flight at the actual contact point and to consider the opponent. Check corner depth, charge behavior and high volley cases before integrating.
2. [Replay keyboard fix](https://github.com/rebots-online/squash-arcade/commit/6a2a5a49) handles focus left on a button. Test immediately after portrait editing.
3. [Multiplatform branch](https://github.com/rebots-online/squash-arcade/tree/codex/multiplatform-monorepo) at 36d7b619 has a successful [v1.18.86681 manifest](https://github.com/rebots-online/squash-arcade/blob/36d7b619/dist/squash-arcade-v1.18.86681-build-manifest.json) and tracked desktop and unsigned Android packages. Later account, billing and signing work has independent configuration requirements. Avoid importing it with gameplay fixes. Its original character modules are still present.
4. [Likeness Studio](https://github.com/rebots-online/squash-arcade/tree/prototype/anatomical-character/prototypes/anatomical-character) at 7edeefc1, December 16, is an isolated practice prototype targeting the same baseline. Its README describes frontal uploads, face view, customization, stroke inspection, capture and replay. The portrait edition independently implements live match integration, camera capture and local face fitting. A close-up view would help inspect results in the match edition.

## Other lines

- [squash](https://github.com/rebots-online/squash/tree/2a0db13e) contains the UE5 and MetaHuman inception plan and handoff. No playable Unreal project is present at that revision. Its multiplatform and smart-volleys branches have the same root tree IDs as the corresponding squash-arcade branches (bb803918 and 487d8113). The latter is already three commits behind arcade master.
- [vSquash](https://github.com/rebots-online/vSquash/tree/5aa5f66c) and [-VirtualSquash](https://github.com/rebots-online/-VirtualSquash/tree/0efaa7e4) have identical core engine, character and squash simulation file hashes. The November snapshot differs in HUD, HTML, CSS, metadata, package and build files. Neither supplies a new face pipeline.
- [Argon Tennis](https://github.com/rebots-online/argon-tennis-after-they-integrated-my-wii-and-webcam-controls) is a tennis motion-control snapshot. The other squash matches in the accessible GitHub search describe coaching, tracking and video analysis.
