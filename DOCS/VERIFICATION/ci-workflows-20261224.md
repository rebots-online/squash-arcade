# TASK-72, 73, 74 verification — 2026-12-24

**Clean GitHub machines, commit 69ad6e2**
- Run 51488419063 (`ubuntu-24.04`, 4 compiler jobs), v1.24.67968: environment 107 s, web 9 s, Linux 319 s, Windows 238 s, Android 405 s, 1094 s in total. Peak memory in use 4.1 GB. Tools 3.7 GB, caches 7.7 GB.
- Run 51488418898 (`windows-latest`), v1.24.67967: msi 29.7 MB and msix 29.4 MB with the rehearsal identity.

**Files downloaded and checked**
- SHA256SUMS matches every file, and web, deb, rpm, exe, AppImage and APK carry the same version.
- Web: AI match played in Chrome with the default and `?body=lifelike` players; no page errors or failed requests.
- AppImage: started on a virtual screen and played a match.
- exe and setup exe are NSIS files; the setup contains `squash-arcade.exe`. The msi reads as version 1.24.6796. The msix manifest has `Rehearsal.SquashArcade`, version 1.24.6796.0.
- APK and AAB have no signature. Their library and the debug symbols share build ID 24058a1dd801af260a14dded5f09beb8a60d7449.

**First and second build, same computer, separate caches, commit d3a31a0**

| Step | First (s) | Second (s) |
|---|---|---|
| Web | 14 | 11 |
| Linux | 745 | 165 |
| Windows | 430 | 210 |
| Android | 775 | 417 |
| Total | 1964 | 803 |

The second build had a new version stamp and no other change. It recompiled 1 to 3 crates per platform instead of 189 to 254. Caches grew from 7.9 to 8.5 GB. The computer was heavily loaded (load 36 to 48), so compare the columns, not the absolute times.

**On the self-hosted runner container, by hand as its `runner` user, commit f20ce52** (10 cores, 16 GB memory, 102 GB disk, 8 compiler jobs, not yet registered)

| Step | First (s) | Cached (s) | Second app (s) |
|---|---|---|---|
| Web | 4 | 4 | 4 |
| Linux | 122 | 42 | 119 |
| Windows | 115 | 85 | 123 |
| Android | 235 | 107 | not run |
| Total | 476 | 238 | |
| Peak memory (GB) | 3.5 | 2.9 | 2.6 |

- Setup took 158 s. A second run took 1 s and downloaded nothing. The runner user cannot write to the tools.
- The first attempt failed in Android because platform 36 was missing. GitHub's machine had downloaded it during the build. Fixed in f20ce52.
- The second app was the same source under another name, with cargo offline. It used its own target folder and shared cargo, npm, Bun and NSIS downloads, but compiled its own crates again. Every AppImage build still fetches a 1 MB runtime file.
- A dry run of the cache limit listed the least recently used app first and kept an app whose job was running.
- Caches: 4.8 GB for one app, 7.3 GB for two (compressed file system). Limit set to 60 GB.

**Not tested:** a registered run on the self-hosted runner; actual removal of caches over the limit; Android signing in Actions; Store signing or upload; running the exe, setup, msi or msix on Windows; installing the APK. The "waiting for registration" notice ran locally only.
