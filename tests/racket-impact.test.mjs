import test from 'node:test';
import assert from 'node:assert/strict';
import { renderRacketHit } from '../src/racket_impact.js';
import { AudioEngine } from '../src/audio_engine.js';

function strike(type, pace, rate = 48000, seed = 7) {
  return renderRacketHit(rate, type, pace, () => {
    seed = Math.imul(seed, 1664525) + 1013904223 >>> 0;
    return seed / 2 ** 32;
  });
}
const energy = pcm => pcm.reduce((sum, x) => sum + x*x, 0);
const brightness = pcm => energy(pcm.slice(1).map((x, i) => x-pcm[i])) / energy(pcm);

test('contact has a sharp onset and a short, quiet tail across output rates', () => {
  for (const rate of [22050, 44100, 48000, 96000]) {
    for (const shot of ['VOLLEY DROP','HIGH LOB','TIGHT RAIL DRIVE','SIDE-FRONT NICK BOAST','VOLLEY KILL','CRISP SERVE']) {
      const pcm = strike(shot, 42, rate);
      assert.ok(pcm.length <= rate * .13);
      assert.ok(pcm.every(x => Number.isFinite(x) && Math.abs(x) < .95));
      const total = energy(pcm);
      assert.ok(total > 0);
      assert.ok(energy(pcm.slice(0, rate*.01)) > total*.75);
      assert.ok(energy(pcm.slice(rate*.060)) < total*.0002);
    }
  }
});

test('shot family, not just level, changes contact color and outgoing pace changes attack', () => {
  const drop = strike('DISGUISED VOLLEY DROP', 20);
  const drive = strike('CROSS-COURT DRIVE', 20);
  const lob = strike('LOB SERVE', 20);
  const boast = strike('BACK-WALL BOAST', 20);
  const kill = strike('VOLLEY KILL', 20);
  assert.ok(energy(drop) < energy(drive) && energy(drive) < energy(kill));
  assert.ok(brightness(lob) < brightness(drive));
  assert.ok(brightness(boast) > brightness(drive));
  assert.ok(brightness(drop) > brightness(boast));
  assert.ok(brightness(kill) > brightness(drive));
  assert.ok(energy(strike('drive', 38)) > 2*energy(strike('drive', 10)));
  assert.notDeepEqual(strike('drive', 20, 48000, 42), strike('drive', 20));
});

test('mute skips context creation, unmuted contact plays exactly one sample through the SFX bus', () => {
  const engine = Object.create(AudioEngine.prototype);
  engine.muted = true;
  engine._ensureContext = () => assert.fail('muted contact tried to render');
  engine.playRacketHit('VOLLEY KILL', 36);
  engine.muted = false;
  engine.sfxGain = {};
  const events = [];
  engine._ensureContext = () => ({
    currentTime: 7, sampleRate: 44100,
    createBuffer(channels, frames, rate) {
      assert.equal(channels, 1);
      assert.equal(rate, 44100);
      const pcm = new Float32Array(frames);
      return {getChannelData: () => pcm};
    },
    createBufferSource() {
      return {
        connect(bus) { events.push(bus); },
        start(at) {
          assert.ok(energy(this.buffer.getChannelData(0)) > 0);
          events.push(at);
        }
      };
    }
  });
  engine.playRacketHit('VOLLEY KILL', 36);
  assert.deepEqual(events, [engine.sfxGain, 7]);
});
