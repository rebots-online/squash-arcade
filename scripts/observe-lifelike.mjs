// Observes the running game for DOCS/TEST_RUBRIC.md "Lifelike match" (L1-L5).
// Start the game first: npx vite --port 47813 --host 127.0.0.1
// Usage: node scripts/observe-lifelike.mjs [stats] [views] [strokes] [rallies] [steps] [gap]
// SEED=1234 plays a different seeded match in stats; SEEDS=1,2,3,4,5,6 plays
// different ones in rallies and gap, to check a change on matches it wasn't tuned on.
// Needs Playwright. Pictures and measurements go to DOCS/VERIFICATION/lifelike-match/.
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); }
catch { playwright = require(execFileSync('npm', ['root', '-g'], { encoding: 'utf8' }).trim() + '/playwright'); }

const BASE = process.env.GAME_URL ?? 'http://127.0.0.1:47813/';
const OUT = fileURLToPath(new URL('../DOCS/VERIFICATION/lifelike-match/', import.meta.url));
mkdirSync(OUT, { recursive: true });
const SEEDS = (process.env.SEEDS ?? '99,1234,5150,777,31337,2026').split(',').map(Number);
const asked = process.argv.slice(2);
const want = name => !asked.length || asked.includes(name);
const browser = await playwright.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });

/** A frozen, seeded game: it only advances through step(). */
async function open(options, query = '') {
  const page = await (await browser.newContext(options)).newPage();
  page.on('pageerror', e => { console.log('PAGE ERROR', e.message); process.exitCode = 1; });
  await page.addInitScript(() => {
    let seed = 7, now = 1000, engine;
    Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const frame = requestAnimationFrame.bind(window);
    window.requestAnimationFrame = f => frame(t => window.__hold || f(t));
    performance.now = () => now; Date.now = () => 1.7e12 + now;
    window.__start = (n = 99) => { seed = n; };
    window.__step = () => { now += 1000 / 60; engine.update(1 / 60); };
    Object.defineProperty(window, '__argonSquash', { configurable: true, get: () => engine, set: v => { engine = v; window.__hold = true; } });
  });
  await page.goto(BASE + query);
  await page.waitForFunction(() => window.__argonSquash?.player?.lifelike && window.__argonSquash?.opponent?.lifelike, null, { timeout: 90000, polling: 200 });
  await page.waitForTimeout(2500);
  return page;
}

if (want('stats')) {
  const page = await open({ viewport: { width: 320, height: 240 } });
  console.log(await page.evaluate(seed => {
    const e = window.__argonSquash, DEG = 180 / Math.PI;
    // The original star effects draw from the same random numbers as the AI;
    // leave them on so a trace can be compared across versions.
    for (const n of ['spawnStarBurst', 'spawnImpactBurst']) {
      const f = Object.getPrototypeOf(e.swingVfx)[n];
      e.swingVfx[n] = function (...a) { return f.apply(e.swingVfx, a); };
    }
    e.plainEffects = false;
    window.__start(seed);
    const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
    const travel = { player: [0, 0, 0], opponent: [0, 0, 0] }, strokes = [], open = {};
    // How far each part passes a side wall (positive is through it). The head
    // is a ball of 0.12 m, hands 0.05 m; racket is the centre of the strings.
    const WALL = 3.2, SIZE = { head: .12, hand_l: .05, hand_r: .05, racket: 0 };
    const wall = {}, stretch = { swing: 1, other: 1 };
    let hash = 0;
    for (let i = 0; i < 5400; i++) {
      window.__step();
      for (const v of [e.ball.pos, e.ball.vel, e.player.pos, e.opponent.pos]) for (const c of [v.x, v.y, v.z]) hash = (hash * 31 + Math.round(c * 1e6)) | 0;
      if (e.phase !== 'RALLY') { delete open.player; delete open.opponent; continue; }
      for (const who of ['player', 'opponent']) {
        const a = e[who], m = a.strokeMotion, off = wrap(a.root.rotation.y - Math.PI) * DEG;
        a.root.updateMatrixWorld(true);
        const bone = n => a.pos.clone().setFromMatrixPosition(a.lifelike.bones[n].matrixWorld);
        for (const part in SIZE) {
          const x = part === 'racket' ? e.racketKinematics.getRacketRimWorldPoints(a).centerWorld.x : bone(part).x;
          const w = wall[part] ??= [0, -9, 0], past = Math.abs(x) + SIZE[part] - WALL;
          w[2]++; if (past > .005) w[0]++; w[1] = Math.max(w[1], past);
        }
        for (const s of ['l', 'r']) {
          const rest = a.lifelike.rest, long = rest[`upperarm_${s}`].h.distanceTo(rest[`lowerarm_${s}`].h);
          const k = bone(`upperarm_${s}`).distanceTo(bone(`lowerarm_${s}`)) / long, when = m.phase === 'swing' ? 'swing' : 'other';
          stretch[when] = Math.max(stretch[when], k);
        }
        if (m.phase !== 'swing' && m.phase !== 'recover') {
          const t = travel[who]; t[0]++; if (Math.abs(off) > 90.5) t[1]++; t[2] = Math.max(t[2], Math.abs(off));
        }
        let s = open[who];
        if (m.phase === 'swing' && m.side !== 'overhead' && (!s || s.age > 6 && m.elapsedSec < .03)) {
          const sign = (m.side === 'backhand' ? 1 : -1) * (m.handedness === 'left' ? -1 : 1);
          s = open[who] = { sign, start: wrap(m.startYawRad - Math.PI) * DEG * sign, age: 0, back: 0, last: null, lead: m.leadFoot };
          strokes.push(s);
        }
        if (!s) continue;
        s.age++;
        const turn = off * s.sign;               // 90 is square to the side wall, 0 faces the front wall
        if (m.phase === 'swing') s.side = Math.max(s.side ?? -180, turn);
        if (m.contactEmitted && s.contact === undefined) {
          s.contact = turn; s.at = s.age; s.from = a.pos.clone();
          const z = n => a.rig[n === 'left' ? 'footLPivot' : 'footRPivot'].getWorldPosition(a.pos.clone()).z;
          s.ahead = z(m.supportFoot) - z(m.leadFoot);
        }
        if (s.contact !== undefined && s.age - s.at <= 36) {
          if (s.last !== null) s.back += Math.max(0, wrap((turn - s.last) / DEG) * DEG);
          s.last = turn; s.end = turn;
          if (!s.first && m.feet) for (const [n, f] of Object.entries(m.feet)) if (f.step && f.step.start > m.contactDelaySec) s.first = n;
        }
      }
    }
    const done = strokes.filter(s => s.contact !== undefined), n = done.length;
    const mid = k => { const v = done.map(s => s[k]).sort((a, b) => a - b); return [.1, .5, .9].map(q => Math.round(v[Math.floor(q * (n - 1))])).join(' / '); };
    const share = f => `${done.filter(f).length} of ${n}`;
    return [
      `position trace ${hash}, score ${e.score.playerPoints}-${e.score.opponentPoints}`,
      ...Object.entries(travel).map(([w, t]) => `${w}: ${(100 * t[1] / t[0]).toFixed(1)}% of ${t[0]} frames between strokes turned past 90 degrees from the front wall, largest ${t[2].toFixed(0)}`),
      ...Object.entries(wall).map(([part, w]) => `${part} through a side wall in ${w[0]} of ${w[2]} frames, deepest ${w[1].toFixed(2)} m`),
      `largest arm stretch: swing ${stretch.swing.toFixed(2)}x, otherwise ${stretch.other.toFixed(2)}x`,
      `ground strokes ${n}. Body angle, 90 = square to the side wall, 0 = facing the front wall (10th / 50th / 90th percentile)`,
      `  as the swing starts ${mid('start')}`, `  most side-on during the swing ${mid('side')}`,
      `  at contact ${mid('contact')}`, `  0.6 s after contact ${mid('end')}`,
      `  turning back against the swing within 0.6 s, degrees ${mid('back')}`,
      `  starts at least 60 degrees side-on: ${share(s => s.start >= 60)}`,
      `  opposite shoe nearer the front wall at contact: ${share(s => s.ahead > .05)}`,
      `  first step after contact: rear shoe ${share(s => s.first && s.first !== s.lead)}, front shoe ${share(s => s.first === s.lead)}, none during the swing ${share(s => !s.first)}`
    ].join('\n');
  }, Number(process.env.SEED ?? 99)));
  await page.context().close();
}

// How rallies play over many seeded matches. Not part of the default run:
// it compares movement physics before and after a change.
if (asked.includes('rallies')) {
  const total = { points: [], after: { .1: [], .3: [], .6: [], 1: [] }, home: [], early: [], out: [] };
  for (const seed of SEEDS) {
    const page = await open({ viewport: { width: 320, height: 240 } });
    const got = await page.evaluate(seed => {
      const e = window.__argonSquash, points = [], hits = [], award = e._awardPoint;
      window.__start(seed);
      e._awardPoint = function (winner, reason, ...rest) {
        points.push({ winner, reason: String(reason), shots: e.ball.rallyStrokeCount });
        return award.call(this, winner, reason, ...rest);
      };
      const T = { x: 0, z: .92 };
      const far = a => Math.hypot(a.pos.x - T.x, a.pos.z - T.z);
      const live = {}, was = {};
      for (let i = 0, idle = 0; i < 36000 && idle < 2400; i++) {
        window.__step();
        idle = e.phase === 'RALLY' ? 0 : idle + 1;
        for (const who of ['player', 'opponent']) {
          const a = e[who], hit = a.strokeMotion.contactEmitted && a.strokeMotion.phase === 'swing';
          if (e.phase !== 'RALLY') { delete live[who]; was[who] = false; continue; }
          if (hit && !was[who] && e.ball.lastHitter === who) {
            const other = e[who === 'player' ? 'opponent' : 'player'];
            hits.push(live[who] = { start: far(a), age: 0, at: {}, otherFar: far(other), out: (a.vel.x * (a.pos.x - T.x) + a.vel.z * (a.pos.z - T.z)) / Math.max(.01, far(a)) });
          }
          was[who] = hit;
          const h = live[who];
          if (!h) continue;
          h.age++;
          for (const t of [.1, .3, .6, 1]) if (h.age === Math.round(t * 60)) h.at[t] = far(a) - h.start;
          if (h.home === undefined && far(a) < .9) h.home = h.age / 60;
        }
      }
      return { points, hits, score: `${e.score.playerPoints}-${e.score.opponentPoints}`, phase: e.phase };
    }, seed);
    console.log(`seed ${seed}: ${got.points.length} points, ${got.hits.length} hits, last score ${got.score}, ended in ${got.phase}`);
    total.points.push(...got.points);
    for (const h of got.hits) {
      for (const t in total.after) if (h.at[t] !== undefined) total.after[t].push(h.at[t]);
      if (h.start > 1.2 && h.home !== undefined) total.home.push(h.home);
      total.early.push(h.otherFar);
      total.out.push(h.out);
    }
    await page.context().close();
  }
  const mid = (v, q = .5) => [...v].sort((a, b) => a - b)[Math.floor(q * (v.length - 1))];
  const shots = total.points.map(p => p.shots), n = shots.length, reasons = {};
  for (const p of total.points) reasons[p.reason] = (reasons[p.reason] ?? 0) + 1;
  console.log([
    `${n} points. Shots per rally: mean ${(shots.reduce((a, b) => a + b, 0) / n).toFixed(1)}, median ${mid(shots)}, 90th percentile ${mid(shots, .9)}, longest ${Math.max(...shots)}`,
    `points won by the red player ${(100 * total.points.filter(p => p.winner === 'player').length / n).toFixed(0)}%`,
    ...Object.entries(total.after).map(([t, v]) => `${t} s after a hit, distance to the T compared with contact: median ${mid(v).toFixed(2)} m, closer in ${(100 * v.filter(x => x < 0).length / v.length).toFixed(0)}%`),
    `speed away from the T at contact: 10th / 50th / 90th percentile ${[.1, .5, .9].map(q => mid(total.out, q).toFixed(1)).join(' / ')} m/s`,
    `time to get within 0.9 m of the T after a wide hit: median ${mid(total.home).toFixed(2)} s`,
    `distance of the other player from the T at each hit: median ${mid(total.early).toFixed(2)} m`,
    `how points ended: ${Object.entries(reasons).sort((a, b) => b[1] - a[1]).map(([r, c]) => `${r} ${c}`).join(', ')}`
  ].join('\n'));
}

// The order, number and length of real shoe steps, from the other player's
// contact to one's own (approach) and back (recovery). Then, from the shoes as
// drawn: time off the floor outside their own step, and sliding on the floor.
if (asked.includes('steps')) {
  const matches = await Promise.all([99, 1234, 5150].map(async seed => {
    const page = await open({ viewport: { width: 320, height: 240 } });
    const got = await page.evaluate(seed => {
      const e = window.__argonSquash, out = [], track = {}, hung = [];
      let slid = 0, dragged = 0;
      window.__start(seed);
      for (const who of ['player', 'opponent']) track[who] = { air: {}, mode: null };
      for (let i = 0; i < 9000; i++) {
        window.__step();
        for (const who of ['player', 'opponent']) {
          const a = e[who], s = track[who], m = a.strokeMotion;
          if (e.phase !== 'RALLY') {
            s.mode = null;
            for (const f of Object.values(s.air)) { if (f.hung) hung.push(f.hung / 60); f.hung = 0; f.was = null; }
            continue;
          }
          const mode = e.ball.lastHitter === who ? 'recovery' : 'approach';
          a.root.updateMatrixWorld(true);
          const both = [];
          for (const [name, pivot] of [['left', 'footLPivot'], ['right', 'footRPivot']]) {
            const at = a.rig[pivot].getWorldPosition(a.pos.clone()), f = s.air[name] ??= { up: false };
            // A shoe's own step: the running gait's, the split-step hop, or the stroke's lead step.
            const g = a.rig.gait, stepping = (g.moving && a.rig.legs.find(l => l.sign === (name === 'left' ? 1 : -1)).u < 1)
              || g.split < .14 || (m.phase === 'swing' && !m.feetDown);
            const high = at.y - a.pos.y > .082 + .03;
            if (high && !stepping) f.hung = (f.hung ?? 0) + 1;
            else if (f.hung) { hung.push(f.hung / 60); f.hung = 0; }
            if (!high && f.was) {
              const d = Math.hypot(at.x - f.was.x, at.z - f.was.z);
              if (d < 1) { slid += d; if (!stepping) dragged += d; }
            }
            f.was = high ? null : at;
            const up = at.y - a.pos.y > .105;
            if (up && !f.up) { f.from = at; f.began = i; f.split = false; }
            if (up) both.push(f);
            if (!up && f.up && s.mode) {
              const step = { foot: name, long: Math.hypot(at.x - f.from.x, at.z - f.from.z), split: f.split };
              // A step still in the air at contact belongs to the approach it ends.
              (f.began < s.at && s.last ? s.last : s.now).steps.push(step);
            }
            f.up = up;
          }
          // Both shoes are also up in a running flight, which is not a split step.
          if (a.rig.gait.split < .14) both.forEach(f => { f.split = true; });
          if (mode !== s.mode) {
            if (s.now) { s.now.net = Math.hypot(a.pos.x - s.now.from.x, a.pos.z - s.now.from.z); s.now.lead = mode === 'recovery' ? m.leadFoot : null; s.now.high = m.side === 'overhead'; s.now.done = !!s.mode; }
            s.last = s.mode ? s.now : null; s.mode = mode; s.at = i;
            out.push(s.now = { mode, steps: [], from: a.pos.clone() });
          }
        }
      }
      return { runs: out.filter(o => o.done && !o.high), hung, slid, dragged };
    }, seed);
    await page.context().close();
    return got;
  }));
  const all = matches.flatMap(x => x.runs), hung = matches.flatMap(x => x.hung);
  const at = (v, q) => [...v].sort((a, b) => a - b)[Math.floor(q * (v.length - 1))];
  const metres = k => matches.map(x => x[k].toFixed(1)).join(' / ');
  console.log(`shoes off the floor outside their own step: ${hung.length} times, 90th percentile ${at(hung, .9)?.toFixed(2)} s, 95th ${at(hung, .95)?.toFixed(2)} s, longest ${Math.max(0, ...hung).toFixed(2)} s, over 0.2 s ${hung.filter(t => t > .2 + 1e-9).length}, over 0.4 s ${hung.filter(t => t > .4 + 1e-9).length}`);
  console.log(`shoes sliding on the floor, metres per match: ${metres('slid')}; outside their own step ${metres('dragged')}`);
  for (const mode of ['approach', 'recovery']) for (const [lo, hi] of [[0, .8], [.8, 1.6], [1.6, 2.6], [2.6, 9]]) {
    const runs = all.filter(o => o.mode === mode && o.net >= lo && o.net < hi);
    if (!runs.length) continue;
    const real = runs.map(o => o.steps.filter(s => !s.split)), long = real.flatMap(r => r.map(s => s.long));
    let twice = 0, pairs = 0; const order = {};
    for (const r of real) {
      for (let i = 1; i < r.length; i++) { pairs++; if (r[i].foot === r[i - 1].foot) twice++; }
      const k = r.map(s => s.foot[0].toUpperCase()).join('') || '-'; order[k] = (order[k] ?? 0) + 1;
    }
    const lead = runs.filter((o, i) => real[i].at(-1)?.foot === o.lead).length;
    console.log(`${mode} ${lo}-${hi} m, ${runs.length} runs: steps ${[.1, .5, .9].map(q => at(real.map(r => r.length), q)).join('/')} (10/50/90th), length ${at(long, .5)?.toFixed(2)} m, under 0.3 m ${(100 * long.filter(x => x < .3).length / long.length).toFixed(0)}%, same foot twice ${twice} of ${pairs}`
      + (mode === 'approach' ? `, opposite foot last ${lead} of ${runs.length}, split step in ${runs.filter(o => o.steps.some(s => s.split)).length}` : '')
      + `; ${Object.entries(order).sort((a, b) => b[1] - a[1]).slice(0, 6).map(x => x.join(' ')).join(', ')}`);
  }
}

// How close the two players' centres come while a rally is on.
if (asked.includes('gap')) {
  const all = await Promise.all([SEEDS.slice(0, 2), SEEDS.slice(2, 4), SEEDS.slice(4)].map(async seeds => {
    const got = [];
    for (const seed of seeds) {
      const page = await open({ viewport: { width: 320, height: 240 } });
      got.push(...await page.evaluate(seed => {
        const e = window.__argonSquash, passes = [];
        let now = null; window.__start(seed);
        for (let i = 0, idle = 0; i < 36000 && idle < 2400; i++) {
          window.__step(); idle = e.phase === 'RALLY' ? 0 : idle + 1;
          const d = Math.hypot(e.player.pos.x - e.opponent.pos.x, e.player.pos.z - e.opponent.pos.z);
          if (e.phase === 'RALLY' && d < .6) { if (now === null) passes.push(now = { d }); now.d = Math.min(now.d, d); } else now = null;
        }
        return passes.map(p => p.d);
      }, seed));
      await page.context().close();
    }
    return got;
  }));
  const d = all.flat();
  console.log(`centres under 0.6 m: ${d.length} passes, under 0.45 m: ${d.filter(x => x < .45).length}, under 0.35 m: ${d.filter(x => x < .35).length}, closest ${Math.min(...d).toFixed(2)} m`);
}

const save = (name, url) => writeFileSync(OUT + name, Buffer.from(url.split(',')[1], 'base64'));

// One forehand and one backhand, front view and overhead, from wind-up to recovery.
if (want('strokes')) {
  const page = await open({ viewport: { width: 360, height: 400 } });
  save('strokes.jpg', await page.evaluate(() => {
    const e = window.__argonSquash, w = 360, h = 400, moments = [-.02, 0, .12, .24, .42, .6];
    window.__start();
    const sheet = document.createElement('canvas'), g = sheet.getContext('2d');
    sheet.width = w * moments.length; sheet.height = h * 4;
    ['forehand', 'backhand'].forEach((side, row) => {
      let a;
      const begins = () => [e.player, e.opponent].find(x => x.strokeMotion?.phase === 'swing' && x.strokeMotion.side === side && x.strokeMotion.elapsedSec < .03 && Math.abs(x.pos.x) > .8);
      for (let i = 0; i < 8000 && !(a = e.phase === 'RALLY' && begins()); i++) window.__step();
      const other = a === e.player ? e.opponent : e.player;
      let sinceContact = null;
      moments.forEach((at, col) => {
        while (col && (sinceContact ?? -1) < at - 1e-6) {
          window.__step();
          if (sinceContact !== null) sinceContact += 1 / 60;
          else if (a.strokeMotion.contactEmitted) sinceContact = 0;
        }
        [[0, 1.9, 3.3], [0, 5.2, .01]].forEach(([x, y, z], view) => {
          other.root.visible = false;
          e.camera.up.set(0, 1, 0);
          e.camera.position.set(a.pos.x + x, y, a.pos.z + z);
          e.camera.fov = view ? 34 : 42;
          e.camera.lookAt(a.pos.x, view ? 0 : .85, a.pos.z);
          e.camera.updateProjectionMatrix();
          e.renderer.render(e.scene, e.camera);
          const top = (row * 2 + view) * h;
          g.drawImage(e.canvas, col * w, top, w, h);
          g.fillStyle = '#fff'; g.font = '16px sans-serif';
          g.fillText(`${side} ${col ? `contact +${at.toFixed(2)} s` : 'swing starts'}`, col * w + 8, top + 20);
          other.root.visible = true;
        });
      });
      for (let i = 0; i < 30; i++) window.__step();
    });
    return sheet.toDataURL('image/jpeg', .88);
  }));
  await page.context().close();
}

// The rally picture on each kind of screen, in both lifelike courts.
if (want('views')) {
  const touch = { hasTouch: true, isMobile: true };
  for (const [name, options] of [
    ['desktop', { viewport: { width: 1280, height: 720 } }],
    ['phone', { viewport: { width: 390, height: 844 }, ...touch }],
    ['phone-sideways', { viewport: { width: 844, height: 390 }, ...touch }]
  ]) {
    const page = await open(options);
    for (const theme of ['psa_glass', 'studio_dark']) {
      const [url, close] = await page.evaluate(theme => {
        const e = window.__argonSquash;
        e.tuningStore.setParam('rulesAndView', 'courtTheme', theme);
        for (let i = 0, rally = 0; i < 6000 && rally < 150; i++) { window.__step(); rally = e.phase === 'RALLY' ? rally + 1 : 0; }
        e.renderer.render(e.scene, e.camera);
        return [e.canvas.toDataURL('image/jpeg', .9), e._closeCamera('RALLY_CAM')];
      }, theme);
      save(`${name}-${theme}.jpg`, url);
      console.log(`${name} ${theme}: ${close ? 'close' : 'whole court'} camera`);
    }
    await page.context().close();
  }
}

await browser.close();
