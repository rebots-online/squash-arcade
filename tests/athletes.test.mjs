import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Group, Vector3, Box3 } from 'three';
import { attachAthlete, AthleteMotion, finishPose } from '../src/athletes.js';
import { syncRacketGrip } from '../src/squash/RacketGrip.js';

for (const handedness of ['left', 'right']) {
  test(`athlete keeps ${handedness} grip and connected limbs through movement`, () => {
    const actor = {
      root: new Group(), parts: {}, pos: new Vector3(), vel: new Vector3(), handedness,
      racketPivot: new Group(), racketMesh: new Group(),
      racketKinematics: {offHandTargetPos: new Vector3(.3,1,.2)}
    };
    actor.root.add(actor.racketPivot);
    actor.racketPivot.add(actor.racketMesh);
    attachAthlete(actor, handedness === 'left' ? 'p1' : 'p2');
    const head = actor.parts.head;
    const size = new Box3().setFromObject(head).getSize(new Vector3());
    assert.ok(size.y > .22 && size.y < .29);
    const motion = new AthleteMotion();
    for (let i = 0; i < 90; i++) {
      const t = i / 60;
      actor.vel.set(Math.sin(4*t)*4,0,Math.cos(4*t)*4);
      actor.pos.addScaledVector(actor.vel,1/60);
      actor.root.rotation.y = t*2;
      actor.racketPivot.position.set(.32*Math.sin(7*t),1,.3);
      actor.racketPivot.rotation.z = t;
      motion.animate(actor,1/60,{elapsedTime:t,ball:{pos:new Vector3(0,1,-3)}});
      syncRacketGrip(actor,1/60);
      finishPose(actor);
      const hand = handedness === 'left' ? actor.parts.handL : actor.parts.handR;
      const grip = actor.racketMesh.localToWorld(new Vector3(0,.08,0));
      assert.ok(hand.getWorldPosition(new Vector3()).distanceTo(grip) < 1e-6);
      for (const {upper,lower,end} of actor.rig.limbs) {
        for (const [segment,target] of [[upper,lower],[lower,end]]) {
          const tip = segment.localToWorld(new Vector3(0,1,0));
          assert.ok(tip.distanceTo(target.getWorldPosition(new Vector3())) < 1e-6);
        }
      }
    }
    head.userData.unsubscribe();
  });
}
