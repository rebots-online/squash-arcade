import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Group, Vector3 } from 'three';
import { engineFixture } from './engine-fixture.mjs';
import { attachAthlete, AthleteMotion } from '../src/athletes.js';
import { RacketKinematicsController } from '../src/racket_kinematics.js';
import { PlayerMovement } from '../src/squash/PlayerMovement.js';
import { StrokeMotion } from '../src/squash/StrokeMotion.js';
import { COURT_SPECS } from '../src/squash/CourtGeometry.js';

const T = new Vector3(COURT_SPECS.T_POS.x, 0, COURT_SPECS.T_POS.z);
const dt = 1 / 120;
// Pivot centres are 82 mm above the soles. Allow a small roll at contact.
const grounded = shoe => Math.abs(shoe.y - .082) < .023;

function runRoute(sign, deep) {
  const engine = engineFixture();
  const { player, ball } = engine;
  const target = new Vector3(sign * 2.4, 0, deep ? 4 : T.z);
  const length = target.distanceTo(T);
  const axis = target.clone().sub(T).normalize();
  Object.assign(player, { parts: {}, racketPivot: new Group(), handedness: 'right', swingArcMesh: new Group() });
  player.root.add(player.racketPivot);
  player.root.rotation.y = Math.PI;
  player.pos.copy(T);
  player.targetPos.copy(T);
  attachAthlete(player, 'p1');
  engine.bodyAnimator = new AthleteMotion();
  engine.racketKinematics = new RacketKinematicsController();
  engine.racketKinematics.initActor(player);
  Object.assign(ball, { lastHitter: 'opponent', rallyStrokeCount: 2 });
  ball.pos.set(3 * sign, .7, target.z - .25);
  ball.vel.set(0, 0, 1);

  // Isolate the route from interception prediction. Use the real acceleration,
  // fixed-step stroke clock and rendered athlete including final leg constraints.
  function frame() {
    let contact;
    for (let i = 0; i < 2; i++) {
      const context = { ball, phase: engine.phase };
      StrokeMotion.prepare(player, dt, context);
      contact = StrokeMotion.update(player, dt, context) || contact;
      PlayerMovement.stepActorLocomotion(player, null, dt, engine.tuningStore.params, ball.lastHitter === player.role);
      engine.elapsedTime += dt;
    }
    engine._updateAthlete(player, 2 * dt);
    const forward = player.parts.torso.getWorldDirection(new Vector3());
    forward.y = 0;
    forward.normalize();
    return {
      contact, position: player.pos.clone(),
      progress: player.pos.clone().sub(T).dot(axis) / length,
      forward, travel: forward.dot(axis),
      left: player.parts.footL.getWorldPosition(new Vector3()),
      right: player.parts.footR.getWorldPosition(new Vector3())
    };
  }

  frame();
  player.targetPos.copy(target);
  const approach = [];
  while (player.pos.distanceTo(target) > .32 && approach.length < 90) approach.push(frame());
  assert.ok(approach.length < 90, 'athlete reached stroke range');
  const side = sign > 0 ? 'forehand' : 'backhand';
  engine.racketKinematics.triggerSwing(player, { side, shotType: 'topspin' });
  assert.ok(StrokeMotion.request(player, { ball, inputEvent: { side } }));
  const load = [];
  while (!load.at(-1)?.contact && load.length < 10) load.push(frame());
  assert.ok(load.at(-1).contact, 'contact emitted');
  ball.lastHitter = player.role;
  ball.pos.set(0, 1, -3);
  player.targetPos.copy(T);
  let recovered;
  for (let i = 0; i < 110; i++) recovered = frame();
  player.parts.head.userData.unsubscribe();
  return { approach, load, recovered, axis };
}

// Count a travel plant only after an airborne shoe has advanced on this
// route. Exclude initial weight shifts, the contact lunge and all recovery.
function advancingPlants(approach, axis) {
  const plants = [];
  const distance = (p) => p.clone().sub(T).dot(axis);
  for (const foot of ['left', 'right']) {
    let start = approach[0][foot];
    let raised = false;
    for (const [frame, pose] of approach.entries()) {
      const shoe = pose[foot];
      if (shoe.y > .125) raised = true;
      if (shoe.y > .10) continue;
      if (raised && distance(shoe) - distance(start) > .30) {
        plants.push({ frame, foot, metres: distance(shoe) });
      }
      raised = false;
      start = shoe;
    }
  }
  return plants.sort((a, b) => a.frame - b.frame);
}

for (const deep of [true, false]) for (const sign of [-1, 1]) {
  const route = (sign < 0 ? 'left' : 'right') + (deep ? ' rear corner' : ' wall');
  test('T to ' + route + ' and back with the articulated athlete', t => {
    const { approach, load, recovered, axis } = runRoute(sign, deep);
    const lead = sign < 0 ? 'right' : 'left';
    const support = sign < 0 ? 'left' : 'right';
    const contact = load.at(-1);
    const travel = approach.filter(p => p.progress >= .25 && p.progress <= .65);
    const facing = travel.reduce((sum, p) => sum + p.travel, 0) / travel.length;
    const plants = advancingPlants(approach, axis);
    const stride = contact[support].z - contact[lead].z;
    t.diagnostic(`Travel alignment ${facing.toFixed(2)}, ${plants.length} travel plant${plants.length === 1 ? '' : 's'}, ${lead} shoe ahead by ${stride.toFixed(2)} m`);
    assert.ok(facing > .55, 'chest faces into the run, not backpedalling');
    if (deep) {
      assert.equal(plants.length, 2, 'one-two approach before the final lunge');
      assert.notEqual(plants[0].foot, plants[1].foot);
      assert.ok(plants[1].metres > plants[0].metres + .3, 'second step advances');
    } else {
      assert.deepEqual(plants.map(p => p.foot), [support], 'one support step before the wall lunge');
    }
    assert.ok(load.some(p => p.forward.x * sign > .9), 'turn side-on before contact');
    // An early plant must remain grounded through the swing. Measure the last
    // stride from support transfer, without demanding a second hop on impact.
    const entry = approach.slice(plants.at(-1).frame).concat(load);
    assert.ok(Math.max(...entry.map(p => p[lead].y)) > contact[lead].y + .04, 'opposite shoe lifts into the lunge');
    assert.ok([lead, support].every(foot => grounded(contact[foot])), 'both shoes planted at contact');
    assert.ok(stride > .15, 'opposite shoe ahead toward the front wall');
    assert.ok(recovered.position.distanceTo(T) < .1 && recovered.forward.z < -.9, 'face front at the T');
    for (const shoe of [recovered.left, recovered.right]) {
      assert.ok(grounded(shoe) && shoe.distanceTo(T) < .5, 'settled shoes under the athlete');
    }
  });
}
