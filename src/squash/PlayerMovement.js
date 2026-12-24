// ============================================================================
// ARGON SQUASH — PLAYER MOVEMENT & AUTO-T-RETURN CONTROLLER
// Implements Section 10: Prominent AUTO-T-RETURN: ON / OFF toggle, realistic
// acceleration, inertia, court boundary clamping, and shared-court clearing.
// ============================================================================

import * as THREE from 'three';
import { COURT_SPECS } from './CourtGeometry.js';

const _desiredVel = new THREE.Vector3();

import { planVolleyContact } from './VolleyPlanner.js';

export class PlayerMovement {
  /**
   * Computes the canonical T-Position recovery target from `params.movementAndAI`.
   */
  static getTRecoveryPosition(params = {}, offsetRole = 'player') {
    const ma = params.movementAndAI || {};
    const tx = Number(ma.tTargetX ?? COURT_SPECS.T_POS.x);
    const tz = Number(ma.tTargetZ ?? COURT_SPECS.T_POS.z);
    // Slight natural staggered offset so both shared-court players don't stand on the exact same millimeter
    const roleOffsetX = offsetRole === 'player' ? -0.18 : 0.18;
    const roleOffsetZ = offsetRole === 'player' ? 0.08 : -0.08;
    return new THREE.Vector3(tx + roleOffsetX, 0, tz + roleOffsetZ);
  }

  /**
   * TASK-23: Estimated seconds until the ball reaches `strikePos` — the nearest
   * predicted-trajectory sample's timestamp. For live off-back-wall rebounds
   * (past the prediction horizon) falls back to distance/horizontal speed.
   */
  static _estimateContactTimeSec(predictedTrajectory, strikePos, ball) {
    if (ball?.hitBackWallThisShot && ball.vel?.z < 0) {
      const dist = Math.hypot(strikePos.x - ball.pos.x, strikePos.z - ball.pos.z);
      const sp = Math.max(0.6, Math.hypot(ball.vel.x, ball.vel.z));
      return dist / sp;
    }
    const samples = predictedTrajectory?.samples;
    if (samples?.length) {
      const age = Math.max(0, Number(ball?.timeSinceHitSec) || 0);
      let bestT = age;
      let bestD = Infinity;
      for (const s of samples) {
        if (s.t < age || s.bounceCount >= 2) continue;
        const d = Math.hypot(s.pos.x - strikePos.x, s.pos.z - strikePos.z);
        if (d < bestD) {
          bestD = d;
          bestT = s.t;
        }
      }
      return Math.max(0, bestT - age);
    }
    return 0; // No future prediction: close on the live ball without staging.
  }

  static remainingBounceContact(predictedTrajectory, ball) {
    const age = Math.max(0, Number(ball?.timeSinceHitSec) || 0);
    const sample = predictedTrajectory?.samples?.find(s =>
      s.t >= age && s.bounceCount === 1 && s.pos.y >= 0.12 && s.pos.y <= 1.32
    );
    return sample?.pos || ball.pos;
  }

  /**
   * TASK-23 staged arrival: re-issue the actor's targetPos as only the fraction
   * of remaining distance coverable before contact (arrive ~100ms early, still
   * stepping through the shot) so receivers never plant-and-wait at intercept.
   * Call AFTER targetPos has been set to the strike position for this frame.
   */
  static _applyTimedArrival(actor, strikePos, tContact, params = {}) {
    const ma = params.movementAndAI || {};
    const maxSpeed = Math.min(Number(ma.playerMaxSpeedMps ?? 6.8), actor.maxSpeed || Infinity);
    const dx = actor.targetPos.x - actor.pos.x;
    const dz = actor.targetPos.z - actor.pos.z;
    const dist = Math.hypot(dx, dz);
    if (dist < 0.02) return;
    const travelTime = dist / Math.max(1, maxSpeed);
    const lead = tContact - 0.1;
    const pace = lead > 0 ? travelTime / lead : 1;
    if (pace < 1) {
      const f = Math.max(0.16, pace);
      // Arc the entry: bias the staged step toward the T line so the runner
      // cycles behind the ball (T -> corner -> T) instead of beelining.
      const pull = (1 - f) * 0.35;
      const tx = COURT_SPECS.T_POS.x - actor.pos.x;
      const tz = COURT_SPECS.T_POS.z - actor.pos.z;
      const tl = Math.hypot(tx, tz) || 1;
      actor.targetPos.set(
        actor.pos.x + dx * f + (tx / tl) * pull,
        0,
        actor.pos.z + dz * f + (tz / tl) * pull
      );
      actor._stagedApproach = true;
    } else {
      actor._stagedApproach = false;
    }
    // Closed-stance windup ramps in over the last ~0.55s before contact.
    // rotation.y > 0 faces -x, < 0 faces +x; righty winds chest toward +x side.
    const w = THREE.MathUtils.clamp(1 - tContact / 0.55, 0, 1);
    const sign = actor.handedness === 'left' ? 1 : -1;
    actor.strokeWindupYaw = 0.42 * w * w * sign;
  }

  /**
   * Updates an actor's target position during a rally based on whether they are:
   * - The Receiver (moving to intercept the incoming ball after front-wall rebound), OR
   * - The Hitter (recovering toward the T if AUTO-T-RETURN is ON, or holding position if OFF).
   */
  static updatePlayerRallyTarget({
    player,
    opponent,
    ball,
    keysDown,
    poseLungeOffset,
    params,
    interceptPoint,
    predictedTrajectory,
    requestedShot = {}
  }) {
    const ma = params.movementAndAI || {};
    const autoT = ma.autoTReturn !== false;
    player.strokeWindupYaw = 0;

    // 1. Check for manual keyboard locomotion (WASD / Arrow keys)
    let manualX = 0;
    let manualZ = 0;
    if (keysDown) {
      if (keysDown.has('KeyA') || keysDown.has('ArrowLeft')) manualX -= 1;
      if (keysDown.has('KeyD') || keysDown.has('ArrowRight')) manualX += 1;
      if (keysDown.has('KeyW') || keysDown.has('ArrowUp')) manualZ -= 1;
      if (keysDown.has('KeyS') || keysDown.has('ArrowDown')) manualZ += 1;
    }

    const hasManualInput = manualX !== 0 || manualZ !== 0;

    if (hasManualInput) {
      const len = Math.hypot(manualX, manualZ) || 1;
      player.targetPos.set(
        THREE.MathUtils.clamp(player.pos.x + (manualX / len) * 1.4, -2.78, 2.78),
        0,
        THREE.MathUtils.clamp(player.pos.z + (manualZ / len) * 1.4, -4.1, 4.48)
      );
      return;
    }

    // 2. Check for live full-body webcam pose lunge offset around the T
    if (poseLungeOffset && poseLungeOffset.active) {
      const tPos = this.getTRecoveryPosition(params, 'player');
      player.targetPos.set(
        THREE.MathUtils.clamp(tPos.x + poseLungeOffset.x * 2.6, -2.78, 2.78),
        0,
        THREE.MathUtils.clamp(tPos.z + poseLungeOffset.z * 2.5, -3.8, 4.42)
      );
      return;
    }

    // 3. When opponent just hit the ball -> Player is Receiver
    if (ball && ball.inPlay && ball.lastHitter === 'opponent') {
      if (autoT) {
        const volleyPlan = planVolleyContact({actor:player,opponent,ball,predictedTrajectory,params,requestedShot});
        if (volleyPlan) {
          player.targetPos.copy(volleyPlan.targetPos);
          return;
        }
        // Check if this is a deep drive that will hit the Back Glass Wall before bouncing twice
        const willComeOffBackWall = Boolean(
          predictedTrajectory?.willHitBackWallBeforeSecondBounce &&
            predictedTrajectory?.optimalBackWallStrikePos
        );

        let targetBallPos = interceptPoint || ball.pos;
        if (ball.hitBackWallThisShot && ball.vel.z < 0) {
          // Ball has already rebounded forward off the back wall — step into the rising ball!
          targetBallPos = ball.pos;
        } else if (willComeOffBackWall) {
          // Let the deep drive hit the back wall first and wait at the rising forward rebound pocket!
          targetBallPos = predictedTrajectory.optimalBackWallStrikePos;
        } else {
          targetBallPos = this.remainingBounceContact(predictedTrajectory, ball);
        }

        // Stand slightly beside the ball's path (~0.42m lateral spacing) for clean racket swing clearance
        const strikeSpacingX = targetBallPos.x >= 0 ? -0.42 : 0.42;
        const zOffset = willComeOffBackWall || ball.hitBackWallThisShot ? 0.12 : 0.18;
        player.targetPos.set(
          THREE.MathUtils.clamp(targetBallPos.x + strikeSpacingX, -2.78, 2.78),
          0,
          THREE.MathUtils.clamp(targetBallPos.z + zOffset, -4.1, 4.46)
        );

        // TASK-23: pace the approach so arrival coincides with contact —
        // staged target behind the ball's line, never arrive-plant-wait.
        const tContact = PlayerMovement._estimateContactTimeSec(
          predictedTrajectory,
          targetBallPos,
          ball
        );
        PlayerMovement._applyTimedArrival(player, targetBallPos, tContact, params);
      }
      return;
    }

    // 4. When Player just hit the ball -> Recovery Phase!
    if (ball && ball.inPlay && ball.lastHitter === 'player') {
      if (autoT) {
        const tPos = this.getTRecoveryPosition(params, 'player');
        // Yield clearance: recover on the far side of the ball's lane and hang
        // slightly deep — dead-center T-homing parks the body on the receiver's
        // run line and spams lets.
        const yieldSide = ball.pos.x >= 0 ? -1 : 1;
        player.targetPos.set(
          THREE.MathUtils.clamp(tPos.x + yieldSide * 0.55, -2.4, 2.4),
          0,
          THREE.MathUtils.clamp(tPos.z + 0.22, -4.1, 4.46)
        );
      } else {
        // AUTO-T-RETURN: OFF -> Player remains where they played the shot unless manually moved!
        player.targetPos.copy(player.pos);
      }
    }
  }

  /**
   * Circling: when the straight path from `actor` to `target` passes through the
   * other player's space, returns the heading (radians in XZ) along the tangent
   * around them; otherwise null. Each takes the side its own path already favours,
   * so two players meeting turn the same way round without sharing any state.
   */
  static _headingAround(actor, other, target, clearance, minGap) {
    const ox = other.pos.x - actor.pos.x;
    const oz = other.pos.z - actor.pos.z;
    const gap = Math.hypot(ox, oz);
    const dx = target.x - actor.pos.x;
    const dz = target.z - actor.pos.z;
    const dist = Math.hypot(dx, dz);
    const along = (ox * dx + oz * dz) / dist;
    // A target beside the other player must stay reachable, so never ask for
    // more room around them than the target itself has.
    const targetRoom = Math.hypot(target.x - other.pos.x, target.z - other.pos.z);
    const radius = Math.max(minGap, Math.min(clearance, targetRoom));
    const nearest = THREE.MathUtils.clamp(along, 0, dist) / dist;
    const miss = Math.hypot(ox - dx * nearest, oz - dz * nearest);
    // Once a side is chosen it holds until the other player is behind or well clear.
    if (along <= 0 || miss >= radius + (actor._passSide ? 0.3 : 0)) {
      actor._passSide = 0;
      return null;
    }
    if (!actor._passSide) {
      // +1: they are on the positive-angle side of the path, so pass on the other.
      // Dead centre counts as +1 for both players.
      let side = dx * oz - dz * ox < 0 ? -1 : 1;
      // Unless that way round runs into a wall.
      const passX = other.pos.x + side * (dz / dist) * radius;
      const passZ = other.pos.z - side * (dx / dist) * radius;
      if (Math.abs(passX) > COURT_SPECS.RIGHT_WALL_X - 0.4 || passZ > COURT_SPECS.BACK_WALL_Z - 0.34) side = -side;
      actor._passSide = side;
    }
    if (miss >= radius) return null;
    // Tangent to their circle; already inside it, steer progressively outward.
    const half = gap > radius
      ? Math.asin(radius / gap)
      : Math.PI / 2 + (1 - gap / radius) * Math.PI / 4;
    return Math.atan2(oz, ox) - actor._passSide * half;
  }

  /**
   * Steps physical locomotion with acceleration, inertia, T-recovery speed scaling,
   * court boundary clamping, and circling around the other player.
   */
  static stepActorLocomotion(actor, otherActor, dt, params = {}, isRecoveringToT = false) {
    const ma = params.movementAndAI || {};
    const baseMaxSpeed = Number(ma.playerMaxSpeedMps ?? 6.8);
    const accel = Number(ma.playerAccelerationMps2 ?? 18.5);
    const recoveryScale = isRecoveringToT ? Number(ma.tRecoverySpeedScale ?? 0.86) : 1.0;
    const maxSpeed = Math.min(baseMaxSpeed, actor.maxSpeed || baseMaxSpeed) * recoveryScale;

    // The stroke's step target holds only until contact; through the follow-through
    // the planted front foot pushes off toward targetPos, normally the T.
    const swinging = actor.strokeMotion?.phase === 'swing';
    const pushingOff = swinging && actor.strokeMotion.contactEmitted;
    const locomotionTarget = swinging && !pushingOff && actor.strokeMotion.stepTargetWorld
      ? actor.strokeMotion.stepTargetWorld : actor.targetPos;
    const dx = locomotionTarget.x - actor.pos.x;
    const dz = locomotionTarget.z - actor.pos.z;
    const dist = Math.hypot(dx, dz);
    const other = otherActor !== actor ? otherActor : null;
    const minGap = Number(ma.passingMinGapM ?? 0.37);

    if (dist > 0.04) {
      // Returning to the T, brake in time to stop on it: the linear ramp starts too late
      // at recovery speed and overshoots. 0.85 keeps braking within the acceleration limit.
      // Approaches to the ball keep the linear slow-down within 0.55m of the target.
      const targetSpeed = isRecoveringToT
        ? Math.min(maxSpeed, Math.sqrt(2 * 0.85 * accel * dist))
        : maxSpeed * Math.min(1.0, dist / 0.55);
      _desiredVel.set((dx / dist) * targetSpeed, 0, (dz / dist) * targetSpeed);
      // The stroke's own step into the ball is left alone. The striker gives way
      // more: the receiver has right of way to the ball and only avoids contact.
      // Only players within the look-ahead bend: from farther off they will have
      // moved before the two meet, and the detour would only cost time.
      if (other && (!swinging || pushingOff)
        && Math.hypot(other.pos.x - actor.pos.x, other.pos.z - actor.pos.z) < Number(ma.passingLookAheadM ?? 1.5)) {
        const clearance = isRecoveringToT ? Number(ma.passingClearanceM ?? 0.8) : minGap;
        const heading = this._headingAround(actor, other, locomotionTarget, clearance, minGap);
        if (heading !== null) _desiredVel.set(Math.cos(heading) * targetSpeed, 0, Math.sin(heading) * targetSpeed);
      }
    } else {
      _desiredVel.set(0, 0, 0);
    }

    // Apply physical acceleration/inertia limit (dv <= accel * dt)
    const dvX = _desiredVel.x - actor.vel.x;
    const dvZ = _desiredVel.z - actor.vel.z;
    const dvMag = Math.hypot(dvX, dvZ);
    const maxDv = accel * (pushingOff ? Number(ma.recoveryPushOff ?? 1.6) : 1) * dt;

    if (dvMag > maxDv && dvMag > 1e-5) {
      actor.vel.x += (dvX / dvMag) * maxDv;
      actor.vel.z += (dvZ / dvMag) * maxDv;
    } else {
      actor.vel.x = _desiredVel.x;
      actor.vel.z = _desiredVel.z;
    }

    // Backstop for circling: brake the part of the velocity that heads into the
    // other player, so that both stopping leaves minGap between body centres.
    if (other) {
      const sepX = actor.pos.x - other.pos.x;
      const sepZ = actor.pos.z - other.pos.z;
      const sepDist = Math.hypot(sepX, sepZ);
      const minPersonalSpace = 0.62;
      if (sepDist > 0.001) {
        const closing = -(actor.vel.x * sepX + actor.vel.z * sepZ) / sepDist;
        const excess = closing - Math.sqrt(Number(ma.passingBrakeScale ?? 3) * accel * Math.max(0, sepDist - minGap));
        if (excess > 0) {
          actor.vel.x += (sepX / sepDist) * excess;
          actor.vel.z += (sepZ / sepDist) * excess;
        }
      }
      if (sepDist > 0.001 && sepDist < minPersonalSpace) {
        const push = (minPersonalSpace - sepDist) * 3.2 * dt;
        actor.pos.x += (sepX / sepDist) * push;
        actor.pos.z += (sepZ / sepDist) * push;
      }
    }

    actor.pos.x += actor.vel.x * dt;
    actor.pos.z += actor.vel.z * dt;

    // Clamp strictly inside the 4 walls (allowing players to step into the back corners for off-back-wall digs)
    const wallMarginX = 0.40;
    const wallMarginBackZ = 0.34;
    actor.pos.x = THREE.MathUtils.clamp(
      actor.pos.x,
      COURT_SPECS.LEFT_WALL_X + wallMarginX,
      COURT_SPECS.RIGHT_WALL_X - wallMarginX
    );
    actor.pos.z = THREE.MathUtils.clamp(
      actor.pos.z,
      COURT_SPECS.FRONT_WALL_Z + 0.65,
      COURT_SPECS.BACK_WALL_Z - wallMarginBackZ
    );

    const actualSpeed = Math.hypot(actor.vel.x, actor.vel.z);
    if (actualSpeed > 0.12) {
      actor.stridePhase = (actor.stridePhase || 0) + actualSpeed * dt * 4.4;
    }

    // The model faces local +Z, so PI faces the front wall at world -Z.
    let targetYaw = Math.PI + THREE.MathUtils.clamp(-actor.vel.x * 0.06, -0.35, 0.35);
    let yawRate = 1 - Math.exp(-10 * dt);

    // TASK-23 hip-driven stroke: windup holds a closed stance, hips snap open
    // toward the front wall through contact, with a slight over-rotate on the
    // follow-through. Power reads as body rotation, never arm-flap.
    if (actor.swingTimer > 0 && actor.swingDuration > 0) {
      const p = 1 - actor.swingTimer / actor.swingDuration;
      const closedYaw =
        actor.swingType === 'backhand'
          ? 0.45
          : actor.swingType === 'smash'
            ? 0.3
            : -0.45; // righty forehand closed chest faces +x side wall
      const open = THREE.MathUtils.smoothstep(p, 0.3, 0.82);
      targetYaw = Math.PI + closedYaw * (1 - open) + -closedYaw * 0.18 * open;
      yawRate = 1 - Math.exp(-(10 + 30 * open) * dt);
    } else if (actor.strokeWindupYaw) {
      targetYaw += actor.strokeWindupYaw;
      yawRate = 1 - Math.exp(-7 * dt);
    }
    // Do not rotate away from the stroke between physics and rendered pose updates.
    actor.root.rotation.set(0, actor.strokeMotion && actor.strokeMotion.phase !== 'idle'
      ? actor.strokeMotion.yawRad
      : THREE.MathUtils.lerp(actor.root.rotation.y, targetYaw, yawRate), 0);
    actor.root.position.copy(actor.pos);
  }
}

export default PlayerMovement;
