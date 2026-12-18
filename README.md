# Squash Arcade • Portrait edition

Copyright (C)2026 Robin L. M. Cheung, MBA. All rights reserved.

This branch keeps the browser game from c4fe0756 and independently implements the athletes, spectators and portrait editor. Existing HUD import names remain for compatibility. See [related squash development](DOCS/RELATED-SQUASH.md) and the [original gameplay guide](DOCS/BASELINE-README.md). The original deployment instructions and production domains belong to the baseline.

## Play with your face

1. Open **Menu** and select **Add P1 face** or **Add P2 face**.
2. Choose **Use camera** and **Take photo**, or **Upload photo** with a JPEG, PNG or WebP up to 20 MB.
3. Face forward in even light. Center your face inside the oval with the zoom and position sliders. Select **Use face**, then start a match.
4. Use **Edit** to replace or remove the portrait. Reloading clears both slots.

The still camera closes after capture. The game uses a separate camera session for optional motion controls. Photos stay in this tab. Only the local view shows them. No account or photo upload service is involved.

The game immediately projects the crop onto a shaped head, then fits the face using MediaPipe landmarks when detected. A single photo estimates facial depth. Hair, unseen surfaces and body proportions are generic. If the fit looks wrong, try a tighter crop with your eyes level.

## Run the published build

Extract the web ZIP from the version directory under dist. In the extracted folder run `python3 -m http.server 3000 --bind 127.0.0.1` and visit http://localhost:3000/. For another device, serve that folder at the root of an HTTPS origin. Use the browser's install option for offline play. External media and phone controller services require separate connectivity.

## Develop

Use Node 24 and npm. Run `npm install`, then `npm run dev`. Check with `npm run lint` and `node --test tests/*.test.mjs`. Run `./build_all.sh web` for the stamped web folder and ZIP. Run `./build_all.sh` for native targets with Tauri 2, Rust, platform toolchains and signing configuration available. Verify individual outputs before distributing them. The original package deploy command targets the upstream site and should not be used for this edition.
