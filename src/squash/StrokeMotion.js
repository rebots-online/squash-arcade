import { placeRacketHand } from './RacketGrip.js';
import * as THREE from 'three';
import { COURT_SPECS } from './CourtGeometry.js';
import { getRacketRimWorldPoints } from '../racket_kinematics.js';

// The rig's eyes and chest face local +Z; PI turns them toward the front wall.
const FORWARD_YAW = Math.PI;
const CONTACT_PROGRESS = 0.34;
// Body angles from the front wall: still side-on at contact, then past the
// front wall and across the body by the end of the follow-through.
const CONTACT_YAW = THREE.MathUtils.degToRad(78);
const THROUGH_YAW = THREE.MathUtils.degToRad(25);
const MIN_STEP = .34;
const clamp = THREE.MathUtils.clamp;
const smooth = (v) => {
  const u = clamp(v, 0, 1);
  return u * u * (3 - 2 * u);
};
// Blend offsets from the front wall, not the shortest difference, so a
// 180-degree turn never passes through the back wall.
const frontOffset = (yaw) => Math.atan2(Math.sin(yaw - FORWARD_YAW), Math.cos(yaw - FORWARD_YAW));
const mixAngle = (from, to, weight) =>
  FORWARD_YAW + frontOffset(from) + (frontOffset(to) - frontOffset(from)) * weight;

function motionFor(actor) {
  if (!actor.strokeMotion) {
    actor.strokeMotion = {
      phase: 'idle', side: 'forehand', handedness: 'right',
      yawRad: actor.root?.rotation.y ?? FORWARD_YAW, prepareWeight: 0,
      elapsedSec: 0, contactDelaySec: 0.10, followThroughSec: 0.24,
      recoverSec: 0.16, progress: 0, racketDurationSec: 0.34,
      contactEmitted: false, pending: null, contactPos: null,
      leadFoot: 'left', supportFoot: 'right', leadStartWorld: null,
      leadPlantWorld: null, supportStartWorld: null, supportPlantWorld: null, stepTargetWorld: null,
      feetDown: false,
      startYawRad: actor.root?.rotation.y ?? FORWARD_YAW,
      recoverYawRad: FORWARD_YAW
    };
  }
  return actor.strokeMotion;
}

function effectiveSide(actor, ball, handedness, inputEvent = {}) {
  const k = actor.racketKinematics;
  // An incoming diagonal can still be inside the runner when the windup
  // starts. Use its projected contact side for a committed wall approach.
  const wall = actor.rig?.gait?.wall;
  if (wall && actor.rig.gait.arrived && inputEvent.side !== 'overhead' &&
      inputEvent.shotType !== 'smash' && k?.swingSide !== 'overhead' &&
      (ball.pos.x + .10*ball.vel.x) * wall > 1.65) {
    return wall * (handedness === 'left' ? -1 : 1) > 0 ? 'forehand' : 'backhand';
  }
  if (k?.swingActive && ['forehand', 'backhand', 'overhead'].includes(k.swingSide)) {
    return k.swingSide;
  }
  if (inputEvent.side === 'overhead' || inputEvent.shotType === 'smash') return 'overhead';
  if (['forehand', 'backhand'].includes(inputEvent.side)) return inputEvent.side;
  const handSign = handedness === 'left' ? -1 : 1;
  return (ball.pos.x - actor.pos.x) * handSign < -0.05 ? 'backhand' : 'forehand';
}

function stanceSign(motion) {
  return (motion.side === 'backhand' ? 1 : -1) * (motion.handedness === 'left' ? -1 : 1);
}

function setFeet(motion) {
  const rightLead = (motion.side === 'backhand') !== (motion.handedness === 'left');
  motion.leadFoot = rightLead ? 'right' : 'left';
  motion.supportFoot = rightLead ? 'left' : 'right';
}

function footPivot(actor, foot) {
  return actor.rig?.[foot === 'left' ? 'footLPivot' : 'footRPivot'];
}

// The lead step follows the other shoe. A lead shoe that has just landed in
// front stays planted, and any step it does take is a full one.
function settleLeadStep(actor, motion) {
  const from = motion.leadStartWorld, to = motion.leadPlantWorld;
  const floor = actor.pos.y + .082;
  if (from.y > floor + .01) return;            // mid-step: the stroke finishes it
  const lead = motion.leadFoot === 'left' ? 1 : -1;
  const landed = motion.supportStartWorld.y > floor + .01 ? -lead : actor.rig.gait.foot;
  if (landed === lead && motion.supportStartWorld.z - from.z > .06) {
    to.copy(from);
    return;
  }
  const dx = to.x - from.x, dz = to.z - from.z, long = Math.hypot(dx, dz);
  if (long < MIN_STEP) {
    to.x = clamp(from.x + (long > .01 ? dx / long : 0) * MIN_STEP, -3.06, 3.06);
    to.z = clamp(from.z + (long > .01 ? dz / long : -1) * MIN_STEP, -4.7, 4.7);
  }
}

/**
 * Feet into contact: the lead shoe makes its committed step, if it has one to
 * make, and a support shoe caught mid-step lands. From there the running
 * footwork owns both; with none to take them, they stay planted and ease back
 * into the pose as the stroke recovers.
 */
function strideThrough(actor, motion, recovery) {
  const lead = clamp(motion.elapsedSec / motion.contactDelaySec, 0, 1);
  const floor = actor.pos.y + .082;
  // A support shoe still in the air is down well before the lead one.
  for (const [name, from, to, u] of [
    [motion.leadFoot, motion.leadStartWorld, motion.leadPlantWorld, lead],
    [motion.supportFoot, motion.supportStartWorld, motion.supportPlantWorld, Math.min(1, lead * 2)]
  ]) {
    const pivot = footPivot(actor, name);
    if (!pivot || !from || !to) continue;
    const at = new THREE.Vector3().lerpVectors(from, to, smooth(u));
    at.y += Math.sin(Math.PI * u) * Math.min(.10, Math.hypot(to.x-from.x, to.z-from.z) * .36);
    plantPivot(pivot, at.clone().lerp(pivot.getWorldPosition(new THREE.Vector3()), recovery));
    // The running gait carries on from where the shoes really are.
    const leg = actor.rig.legs?.find(l => l.sign === (name === 'left' ? 1 : -1));
    if (leg?.anchor) {
      leg.anchor.set(at.x, at.y - floor, at.z);
      leg.takeoff.copy(leg.anchor);
    }
  }
  const gait = actor.rig.gait;
  if (lead < 1 || !gait) return;
  motion.feetDown = true;
  gait.foot = motion.leadFoot === 'left' ? 1 : -1;
}

function plantPivot(pivot, worldPosition) {
  if (!pivot?.parent || !worldPosition) return;
  pivot.position.copy(pivot.parent.worldToLocal(worldPosition.clone()));
}

/** Physics owns contact timing; this layer changes articulated poses, never positions of game bodies. */
export class StrokeMotion {
  static readyYaw(actor, ball) {
    if (actor.rig?.gait && ball?.inPlay) return actor.rig.gait.yaw;
    return FORWARD_YAW - Math.atan2((ball?.pos.x ?? actor.pos.x) - actor.pos.x, 3.5) * 0.28;
  }

  static prepare(actor, dt, { ball, phase, handedness = actor.handedness || 'right', predictedContactSec } = {}) {
    const motion = motionFor(actor);
    if (motion.phase === 'swing' || motion.phase === 'recover') return;
    const receiving = phase === 'RALLY' && ball?.inPlay && ball.lastHitter !== actor.role;
    const distance = receiving ? Math.hypot(ball.pos.x - actor.pos.x, ball.pos.z - actor.pos.z) : Infinity;
    const targetWeight = receiving ? clamp((3.2 - distance) / 1.6, 0, 1) : 0;
    const blend = 1 - Math.exp(-10 * Math.max(0, dt));
    motion.prepareWeight += (targetWeight - motion.prepareWeight) * blend;
    motion.handedness = handedness;
    if (receiving) motion.side = effectiveSide(actor, ball, handedness);
    setFeet(motion);
    motion.phase = motion.prepareWeight > 0.002 ? 'prepare' : 'idle';
    // Arrival prediction can be absent; live distance remains the preparation authority.
    if (Number.isFinite(predictedContactSec)) motion.predictedContactSec = predictedContactSec;
    const ordinaryYaw = this.readyYaw(actor, ball);
    const targetYaw = motion.side === 'overhead'
      ? ordinaryYaw
      : mixAngle(ordinaryYaw, FORWARD_YAW + stanceSign(motion) * Math.PI / 2, motion.prepareWeight);
    motion.yawRad = actor.rig?.gait?.yaw ?? mixAngle(motion.yawRad, targetYaw, blend);
  }

  static request(actor, { ball, inputEvent = {}, prepSnapshot = {}, isAuto = false,
    handedness = actor.handedness || 'right', gravity = 9.81 } = {}) {
    const motion = motionFor(actor);
    if (motion.pending) return true;
    if (!ball?.inPlay || ball.bounceCountOnFloor >= 2) return false;
    motion.handedness = handedness;
    motion.side = effectiveSide(actor, ball, handedness, inputEvent);
    setFeet(motion);
    motion.phase = 'swing';
    motion.elapsedSec = 0;
    motion.progress = 0;
    motion.contactEmitted = false;
    motion.contactDelaySec = 0.10;
    const g = Math.max(0.001, Number(gravity) || 9.81);
    if (ball.vel.y < 0) {
      const h = Math.max(0, ball.pos.y - COURT_SPECS.BALL_RADIUS * 1.65);
      const remainingFloorTime = (ball.vel.y + Math.sqrt(ball.vel.y ** 2 + 2 * g * h)) / g;
      motion.contactDelaySec = Math.max(0.001, Math.min(0.10, 0.60 * remainingFloorTime));
    }
    motion.startYawRad = motion.yawRad;
    motion.contactPos = null;
    motion.feetDown = false;
    motion.pending = {
      inputEvent: structuredClone(inputEvent), prepSnapshot: structuredClone(prepSnapshot), isAuto,
      ballRef: ball, rallyStrokeCount: ball.rallyStrokeCount, lastHitter: ball.lastHitter
    };
    actor.root?.updateMatrixWorld(true);
    const lead = footPivot(actor, motion.leadFoot);
    const support = footPivot(actor, motion.supportFoot);
    motion.leadStartWorld = lead?.getWorldPosition(new THREE.Vector3()) ?? null;
    motion.leadPlantWorld = motion.leadStartWorld?.clone().add(new THREE.Vector3(0, 0, -0.28)) ?? null;
    motion.supportStartWorld = support?.getWorldPosition(new THREE.Vector3()) ?? null;
    motion.supportPlantWorld = motion.supportStartWorld?.clone().setY(actor.pos.y + .082) ?? null;
    // A completed approach has already paid for the lead step. Keep that
    // landing through contact instead of replaying a second 28 cm hop.
    const gait = actor.rig?.gait;
    motion.entered = !!(gait?.arrived && motion.side !== 'overhead' && motion.leadStartWorld);
    if (motion.entered) {
      const side = motion.leadFoot === 'left' ? 1 : -1;
      motion.leadPlantWorld.copy(motion.leadStartWorld);
      const advance = (motion.leadStartWorld.x-actor.pos.x)*side;
      motion.leadPlantWorld.x = clamp(actor.pos.x+side*Math.max(.33,advance),-3.06,3.06);
      motion.leadPlantWorld.y = actor.pos.y+.082;
      // Complete a shortened plant after a staged arrival at the back glass.
      // Inertia can otherwise strand the support shoe ahead of the lead.
      if (motion.supportPlantWorld) {
        motion.leadPlantWorld.z = Math.max(COURT_SPECS.FRONT_WALL_Z+.18,
          Math.min(motion.leadPlantWorld.z,motion.supportPlantWorld.z-.28));
      }
      if (actor.racketKinematics?.swingActive) actor.racketKinematics.swingSide = motion.side;
    }
    // One committed step: land the lead shoe where the body will be braking,
    // and further out for a wide or low ball. Never add a second step.
    if (motion.leadPlantWorld && motion.side !== 'overhead') {
      const t = motion.contactDelaySec;
      const reach = new THREE.Vector3(ball.pos.x+ball.vel.x*t-actor.pos.x,0,ball.pos.z+ball.vel.z*t-actor.pos.z);
      const wide = clamp(reach.length()-.55,0,.45);
      reach.setLength(wide).addScaledVector(actor.vel,.12);
      motion.leadPlantWorld.x = clamp(motion.leadPlantWorld.x+reach.x,-3.06,3.06);
      motion.leadPlantWorld.z = clamp(motion.leadPlantWorld.z+reach.z,-4.7,4.7);
      motion.leadPlantWorld.y = Math.min(motion.leadPlantWorld.y,actor.pos.y+.082);
      // The lead shoe stays the front one, even when carried toward the back glass.
      if (motion.supportPlantWorld) motion.leadPlantWorld.z = Math.min(motion.leadPlantWorld.z,
        Math.max(-4.7,motion.supportPlantWorld.z-.28));
    }
    if (gait && motion.leadPlantWorld && motion.supportStartWorld && motion.side !== 'overhead') {
      settleLeadStep(actor, motion);
    }
    motion.stepTargetWorld = actor.pos.clone();
    motion.stepTargetWorld.z = clamp(actor.pos.z - 0.28, COURT_SPECS.FRONT_WALL_Z + 0.65, COURT_SPECS.BACK_WALL_Z - 0.34);
    motion.stepTargetWorld.x = clamp(actor.pos.x, COURT_SPECS.LEFT_WALL_X + 0.40, COURT_SPECS.RIGHT_WALL_X - 0.40);
    return true;
  }

  static update(actor, dt, { ball, phase } = {}) {
    const motion = motionFor(actor);
    if (phase !== 'RALLY' || !ball?.inPlay || ball.bounceCountOnFloor >= 2) {
      this.reset(actor);
      return null;
    }
    const token = motion.pending;
    if (token && (token.ballRef !== ball || token.lastHitter !== ball.lastHitter || token.rallyStrokeCount !== ball.rallyStrokeCount)) {
      this.reset(actor);
      return null;
    }
    if (motion.phase !== 'swing' && motion.phase !== 'recover') return null;
    motion.elapsedSec += Math.max(0, dt);
    const afterContact = motion.elapsedSec - motion.contactDelaySec;
    const followEnd = motion.contactDelaySec + motion.followThroughSec;
    const sign = stanceSign(motion);
    if (motion.elapsedSec < followEnd) {
      motion.phase = 'swing';
      motion.progress = afterContact < 0
        ? CONTACT_PROGRESS * motion.elapsedSec / motion.contactDelaySec
        : CONTACT_PROGRESS + (1 - CONTACT_PROGRESS) * clamp(afterContact / motion.followThroughSec, 0, 1);
      if (motion.side !== 'overhead') {
        if (afterContact < 0) {
          const u = clamp(motion.elapsedSec / motion.contactDelaySec, 0, 1);
          const loadedYaw = FORWARD_YAW + sign * Math.PI / 2;
          // Keep the initial loading portion side-on; then open into the contact angle.
          const load = smooth(u / 0.35);
          const open = smooth((u - 0.35) / 0.65);
          const loadingYaw = mixAngle(motion.startYawRad, loadedYaw, load);
          motion.yawRad = mixAngle(loadingYaw, FORWARD_YAW + sign * CONTACT_YAW, open);
        } else {
          motion.yawRad = mixAngle(FORWARD_YAW + sign * CONTACT_YAW, FORWARD_YAW - sign * THROUGH_YAW,
            smooth(afterContact / motion.followThroughSec));
        }
      }
    } else {
      if (motion.phase !== 'recover') {
        motion.recoverYawRad = motion.side === 'overhead' ? motion.yawRad : FORWARD_YAW - sign * THROUGH_YAW;
        motion.yawRad = motion.recoverYawRad;
      }
      motion.phase = 'recover';
      motion.progress = 1;
      if (motion.elapsedSec >= followEnd + motion.recoverSec) this.reset(actor);
    }
    if (token && !motion.contactEmitted && afterContact >= -1e-9) {
      motion.contactEmitted = true;
      motion.pending = null;
      motion.contactPos = ball.pos.clone();
      return token;
    }
    return null;
  }

  static applyPose(actor, ball) {
    const motion = motionFor(actor);
    motion.contactWeight = 0;
    if (motion.phase === 'idle') return false;
    if (motion.phase === 'prepare' && actor.rig?.gait) motion.yawRad = actor.rig.gait.yaw;
    const active = motion.phase === 'swing' || motion.phase === 'recover';
    const recovery = motion.phase === 'recover'
      ? smooth((motion.elapsedSec - motion.contactDelaySec - motion.followThroughSec) / motion.recoverSec) : 0;
    const poseWeight = active ? 1 - recovery : motion.prepareWeight;
    const ordinaryYaw = this.readyYaw(actor, ball);
    // Replay quaternions can leave an equivalent Euler with X/Z at PI.
    // Gameplay owns yaw only; retaining those components reverses the facing.
    actor.root.rotation.set(0, motion.phase === 'recover'
      ? mixAngle(motion.recoverYawRad, ordinaryYaw, recovery) : motion.yawRad, 0);
    if (motion.phase === 'recover') motion.yawRad = actor.root.rotation.y;
    const rig = actor.rig;
    if (!rig) return true;
    const hip = rig.hipPivot;
    const sign = stanceSign(motion);
    const u = active ? clamp(motion.elapsedSec / motion.contactDelaySec, 0, 1) : 0;
    const follow = clamp((motion.elapsedSec - motion.contactDelaySec) / motion.followThroughSec, 0, 1);
    if (hip) {
      hip.position.y -= 0.06 * (active ? 1 - smooth(follow) : motion.prepareWeight) * (1 - recovery);
      hip.position.z += 0.08 * (active ? smooth(u) : 0) * (1 - recovery);
      const target = motion.contactPos || ball?.pos;
      if (active && target && motion.side !== 'overhead') {
        // Lunge: sink and carry the hips toward the ball, then drive back up.
        const w = smooth(u) * (1 - smooth(follow)) * (1 - recovery);
        const to = actor.model.worldToLocal(target.clone());
        const wide = Math.hypot(to.x, to.z);
        const carry = w * clamp(wide - .55, 0, .45) / Math.max(.01, wide);
        hip.position.x += to.x * carry;
        hip.position.z += to.z * carry;
        hip.position.y -= w * clamp((.95 - to.y) * .2, 0, .13);
      }
      hip.rotation.y = THREE.MathUtils.lerp(hip.rotation.y, sign * (active ? 0.16 * (1 - u) - 0.12 * follow : 0.16), poseWeight);
    }
    actor.root.updateMatrixWorld(true);
    if (active) {
      if (motion.leadStartWorld && !motion.feetDown) strideThrough(actor, motion, recovery);
      const support = footPivot(actor, motion.supportFoot);
      const stepping = actor.rig.legs?.find(l => l.sign === (motion.supportFoot === 'left' ? 1 : -1))?.u < 1;
      if (support && !stepping) support.rotation.x += 0.22 * Math.sin(Math.PI * follow) * (1 - recovery);
    }
    // A bounded reach adjustment brings the existing racket path to the live contact,
    // without translating either game body. The hand follows the resulting grip.
    const contactTarget = motion.contactPos || ball?.pos;
    if (active && actor.racketPivot?.parent && contactTarget) {
      actor.root.updateMatrixWorld(true);
      const center = getRacketRimWorldPoints(actor).centerWorld.clone();
      const delta = contactTarget.clone().sub(center);
      // A physics step can cross contact at progress .34 and render at about .363.
      // Hold full alignment across that interval, then ease back into the carry.
      const contactWeight = motion.progress < CONTACT_PROGRESS
        ? smooth((motion.progress - 0.08) / (CONTACT_PROGRESS - 0.08))
        : 1 - smooth((motion.progress - 0.38) / 0.30);
      const weight = motion.contactWeight = contactWeight * (1 - recovery);
      // This bounds correction of the legacy local pose, not game-body reach.
      // The engine separately enforces a 1.15m actor-to-ball horizontal reach.
      if (delta.length() > 2.5) delta.setLength(2.5);
      const pivotWorld = actor.racketPivot.getWorldPosition(new THREE.Vector3());
      plantPivot(actor.racketPivot, pivotWorld.addScaledVector(delta, weight));
    }
    placeRacketHand(actor);
    actor.root.updateMatrixWorld(true);
    return true;
  }

  static reset(actor) {
    const motion = motionFor(actor);
    motion.phase = 'idle';
    motion.prepareWeight = 0;
    motion.elapsedSec = 0;
    motion.contactDelaySec = 0.10;
    motion.followThroughSec = 0.24;
    motion.recoverSec = 0.16;
    motion.progress = 0;
    motion.racketDurationSec = 0.34;
    motion.contactEmitted = false;
    motion.pending = null;
    motion.contactPos = null;
    motion.leadStartWorld = null;
    motion.leadPlantWorld = null;
    motion.supportPlantWorld = null;
    motion.supportStartWorld = null;
    motion.stepTargetWorld = null;
    motion.feetDown = false;
  }
}

export default StrokeMotion;
