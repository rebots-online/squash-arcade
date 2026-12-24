# Squash Arcade • Portrait edition

Copyright (C)2026 Robin L. M. Cheung, MBA. All rights reserved.

This branch keeps the browser game from c4fe0756 and independently implements the athletes, spectators and portrait editor. Existing HUD import names remain for compatibility. See [related squash development](DOCS/RELATED-SQUASH.md) and the [original gameplay guide](DOCS/BASELINE-README.md). The original deployment instructions in the baseline guide are historical.

## Play immediately

Open [squash.robin.mba](https://squash.robin.mba/). The court starts a live exhibition automatically. Tap a shot along the bottom or press **1–5** to influence play. Leave the controls alone and the rally continues. No installation, account, camera or setup is required.

## Play with your face

1. Open **Players** and select **Change face** under either athlete.
2. Choose **Use camera** and **Take photo**, or **Upload photo** with a JPEG, PNG or WebP up to 20 MB.
3. Face forward in even light. Drag the photo inside the oval or use the arrow keys. Adjust Zoom to change the size. Select **Use face**. Inspect the head from different angles, then close Players to return to the rally.
4. The Players panel confirms when the match uses your photo. Use **Change face** to replace or remove it. Reloading clears both slots.

The still camera closes after capture. The game uses a separate camera session for optional motion controls. Photos stay in this tab. Only the local view shows them. No account or photo upload service is involved.

The game immediately projects the crop onto a shaped head, then fits the face using MediaPipe landmarks when detected. A single photo estimates facial depth. Hair, unseen surfaces and body proportions are generic. If the fit looks wrong, try a tighter crop with your eyes level.

## Run the published build

Extract the web ZIP from the version directory under dist. In the extracted folder run `python3 -m http.server 3000 --bind 127.0.0.1` and visit http://localhost:3000/. For another device, serve that folder at the root of an HTTPS origin. Use the browser's install option for offline play. External media and phone controller services require separate connectivity.

## Develop

Use Node 24 and npm. Run `npm install`, then `npm run dev`. Check with `npm run lint` and `node --test tests/*.test.mjs`. Run `./build_all.sh web` for the stamped web folder and ZIP. Run `./build_all.sh` for native targets with Tauri 2, Rust, platform toolchains and signing configuration available. Verify individual outputs before distributing them. Both commands publish the stamped web folder to https://squash.robin.mba/ and verify the homepage and deployment metadata before native packaging. Install the Surge CLI on PATH and curl. See [hosting credentials](DOCS/HOSTING-CREDENTIALS.md) for account configuration. Use `npm run deploy` to retry the same release without stamping again. Use `SQUASH_OFFLINE=1 ./build_all.sh web` for local-only packaging. Preflight and resume do not publish.

## Builds on GitHub Actions

"Build all platforms" builds the web zip, AppImage, deb, rpm, Windows exe and installer, and ARM64 Android packages. It never publishes the site. Download the results from the run page. Prepare a self-hosted Ubuntu 24.04 runner once with `scripts/ci/tauri2-runner-setup.sh`; later builds reuse its tools and caches. "Microsoft Store packages" builds the msi and msix by hand once the Store identity is set. See SQUASH-CI-001 in [the architecture](DOCS/ARCHITECTURE.md).

To connect a prepared runner to a private repository, open that repository's Settings > Actions > Runners > New self-hosted runner, copy the token (it lasts one hour), and run this as root on the runner:

```bash
cd /opt/actions-runner && runuser -u runner -- ./config.sh --unattended --url https://github.com/OWNER/PRIVATE-REPO --token TOKEN && systemctl restart actions-runner
```

Another Tauri 2 app can use the same machine: its job runs `/opt/tauri2/bin/tauri2-job APP` before building and `/opt/tauri2/bin/tauri2-cache-prune APP` at the end.

## Build and recover a release

Use `./build_all.sh` from the repository root. It stamps the version once, builds the web app first, then invokes the native stages. Use `./build_all.sh all --check` to check the toolchains without starting a new release. These checks establish tool availability only. A successful package build also depends on the platform SDKs, local signing configuration and dependencies.

To finish a partially built release in the same checkout, use the following commands. Each retry verifies the existing web and native inputs before packaging. The existing web distribution, generated Tauri configuration, icons and initialized Android project must still be present.

```sh
./build_all.sh windows --resume
./build_all.sh android --resume
```

For a fresh checkout, run the full build. A shared SDK installation can be selected with `SQUASH_TOOLS`. The managed workspace keeps the compilers and SDKs outside the repository. Keep Android signing material outside the project as well. The Android signer reads the local organization signing configuration after Gradle finishes. Neither target requires publishing to an app store.

Find the current artifacts via the stamped links under `dist/`. The corresponding version directory contains the files themselves.
