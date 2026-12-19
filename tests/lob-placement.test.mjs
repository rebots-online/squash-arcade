import test from 'node:test';
import assert from 'node:assert/strict';
import { Vector3 } from 'three';
import { engineFixture } from './engine-fixture.mjs';
import { BallPhysics } from '../src/squash/BallPhysics.js';
import { ShotController, SQUASH_SHOT_TYPES } from '../src/squash/ShotController.js';
import { COURT_SPECS as court } from '../src/squash/CourtGeometry.js';
import { DEFAULT_TUNING_PARAMS as params } from '../src/squash/TuningConfig.js';

const controller = new ShotController();

function checkLob({ x, y, z, charge }, targetSide, explicit = true) {
  // For explicit aiming, deliberately place the opponent in the requested
  // corner. For auto aiming, require placement on the unoccupied side.
  const receiverX = (explicit ? targetSide : -targetSide) * 1.7;
  const dirX = explicit ? .8 * targetSide : 0;
  const context = JSON.stringify({ x, y, z, charge, dirX, receiverX });
  const pos = new Vector3(x, y, z);
  const rebound = z >= 4;
  const shot = controller.computeShotExecution({
    actor: { pos: new Vector3(x * .9, 0, z) },
    opponent: { pos: new Vector3(receiverX, 0, court.T_POS.z) },
    ball: {
      pos: pos.clone(), vel: new Vector3(0, -2, rebound ? -3 : 3), spin: new Vector3(),
      bounceCountOnFloor: y > 1 ? 0 : 1, hitBackWallThisShot: rebound
    },
    inputEvent: { shotType: 'lob', speed: 1.12, dirX },
    prepSnapshot: { chargeNormalized: charge, durationSec: .42 * charge },
    params
  });
  assert.equal(shot.shotId, SQUASH_SHOT_TYPES.HIGH_LOB, context);

  // Start at the actual impact, ignoring the solver's own classification.
  const { events, firstFloorBouncePos: landing, samples } = BallPhysics.simulateTrajectory(
    { pos, vel: shot.vel, spin: shot.spin }, params, null, { dt: 1 / 120, maxTimeSec: 4 }
  );
  assert.ok(!events.some(e => e.isOut || e.isTin || e.surface === 'tin'), 'fault ' + context);
  assert.equal(events[0]?.surface, 'front_wall', context);
  assert.equal(events[1]?.surface, 'floor', 'side or back glass before floor ' + context);
  const boxRear = court.SHORT_LINE_Z + court.SERVICE_BOX_SIZE;
  assert.ok(landing.z > boxRear, 'short or service box ' + context);
  assert.ok(Math.abs(landing.z - 4.20) < .2, 'depth ' + landing.z + ' ' + context);
  assert.ok(Math.abs(landing.x - targetSide * 2.75) < .2, 'lateral ' + landing.x + ' ' + context);
  const { vel } = samples.findLast(s => s.t < events[1].t && s.bounceCount === 0);
  const descent = Math.atan2(-vel.y, Math.hypot(vel.x, vel.z)) * 180 / Math.PI;
  assert.ok(descent >= 38, 'shallow descent ' + descent + ' ' + context);
  return landing.z;
}

for (const z of [-3.8, -2, .92, 2.75, 4.15, 4.8]) {
  test('straight and crosscourt lobs drop steeply to equal depth from z=' + z, () => {
    for (const x of [-2.8, -.35, .35, 2.8]) {
      for (const y of [.14, .7, 1.5, 2.6]) {
        for (const charge of [0, .45, 1]) {
          const contact = { x, y, z, charge };
          const straight = checkLob(contact, Math.sign(x));
          const cross = checkLob(contact, -Math.sign(x));
          assert.ok(Math.abs(straight - cross) < .12, JSON.stringify({ contact, straight, cross }));
        }
      }
    }
  });
}

test('a neutral lob selects the corner away from the receiver', () => {
  for (const x of [-2.8, 2.8]) {
    for (const target of [-1, 1]) {
      checkLob({ x, y: .75, z: .5, charge: .45 }, target, false);
    }
  }
});

for (const sign of [-1, 1]) {
  const side = sign < 0 ? 'left' : 'right';
  for (const y of [1.05, 1.6, 2.02]) {
    test('lob serve from ' + side + ' at ' + y + ' m lands in opposite quarter', () => {
      const e = engineFixture();
      e.phase = 'SERVE_STANCE';
      e.pointToken = 1;
      e.serveReadySec = .25;
      e.score.server = 'player';
      e.score.serviceSide = side;
      e.player.pos.set(sign * 1.85, 0, 1.51);
      e.player.targetPos.copy(e.player.pos);
      e.opponent.pos.set(-sign * 1.45, 0, 1.915);
      e.opponent.targetPos.copy(e.opponent.pos);
      e._projectToScreen = () => null;
      e.hud.showTimingPopup = () => {};
      e._startServeToss(e.player);
      assert.equal(e.phase, 'SERVE_TOSS');
      e.ball.pos.y = y;
      const contact = new Vector3(sign * 2.1, y, 1.29);
      assert.ok(contact.distanceTo(e.ball.pos) < 1e-6);
      e._executeServeHit(e.player, { shotType: 'lob' });
      assert.equal(e.phase, 'RALLY');
      assert.ok(contact.distanceTo(e.ball.pos) < 1e-6);
      const { events, firstFloorBouncePos: landing } = BallPhysics.simulateTrajectory(e.ball, params);
      assert.equal(events[0].surface, 'front_wall');
      assert.ok(events[0].pos.y > court.SERVICE_LINE_Y && events[0].pos.y < court.FRONT_WALL_OUT_Y);
      assert.ok(!events.some(event => event.isOut || event.isTin));
      assert.ok(landing && landing.x * sign < 0 && landing.z > court.SHORT_LINE_Z);
    });
  }
}
