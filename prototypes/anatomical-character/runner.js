/**
 * Isolated practice orchestration. The game modules are read-only dependencies:
 * there is no replacement ball integrator or contact clock in this file.
 */
import * as THREE from 'three';
import { BallPhysics } from '../../src/squash/BallPhysics.js';
import { COURT_SPECS } from '../../src/squash/CourtGeometry.js';
import { PlayerMovement } from '../../src/squash/PlayerMovement.js';
import { StrokeMotion } from '../../src/squash/StrokeMotion.js';
import { ShotController } from '../../src/squash/ShotController.js';
import { DEFAULT_TUNING_PARAMS, createSeededRNG } from '../../src/squash/TuningConfig.js';
import { RacketKinematicsController } from '../../src/racket_kinematics.js';
import { syncRacketGrip } from '../../src/squash/RacketGrip.js';
import { OpponentAI } from '../../src/squash/OpponentAI.js';
import { planVolleyContact } from '../../src/squash/VolleyPlanner.js';
import { createAthlete, prepareBasePose, solveAnatomy } from './rig.js';

export const FIXED_DT = 1 / 120;
const MIN_CONTACT_Y = .12;
const CONTACT_REACH = 1.15;
const MAX_FRAME_STEPS = 24;
const INPUT_WINDOW = .8;
const legalSides = new Set(['auto', 'forehand', 'backhand', 'overhead']);
const legalShots = new Set(['drive', 'topspin', 'cross', 'drop', 'disguised_drop', 'lob', 'boast', 'back_wall_boast', 'kill', 'smash']);
const otherRole = role => role === 'player' ? 'opponent' : 'player';
const isStroke = actor => actor.strokeMotion?.phase === 'swing' || actor.strokeMotion?.phase === 'recover';
const distXZ = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const clamp = THREE.MathUtils.clamp;

export class PracticeRunner {
  constructor(options = {}) {
    this.params = structuredClone(DEFAULT_TUNING_PARAMS);
    this.settings = {
      autoT: true, autoPlay: true, shotType: 'drive',
      strokeSide: 'auto', selectedRole: 'player', ...options.settings
    };
    this.actors = [
      createAthlete('player', new THREE.Vector3(-.8, 0, 1.9), options.playerProfile),
      createAthlete('opponent', new THREE.Vector3(1.65, 0, 1.55), options.opponentProfile)
    ];
    this.player = this.actors[0];
    this.opponent = this.actors[1];
    this.ball = {
      pos: new THREE.Vector3(), vel: new THREE.Vector3(), spin: new THREE.Vector3(),
      targetLanding: new THREE.Vector3(), inPlay: false, rallyStrokeCount: 0
    };
    this.keysDown = new Set();
    this.touchKeys = new Set();
    this.events = [];
    this.status = {};
    this.accumulator = 0;
    this.seed = options.seed ?? 20261015;
    this.racketController = new RacketKinematicsController();
    this.reset();
  }

  actor(role) { return this.actors.find(a => a.role === role); }

  setSetting(name, value) {
    if (name === 'autoT' || name === 'autoPlay') {
      this.settings[name] = Boolean(value);
      if (name === 'autoT') this.params.movementAndAI.autoTReturn = this.settings.autoT;
    } else if (name === 'selectedRole' && this.actor(value)) {
      this.settings.selectedRole = value;
      this.keysDown.clear();
      this.touchKeys.clear();
    } else if (name === 'strokeSide' && legalSides.has(value)) {
      this.settings.strokeSide = value;
    } else if (name === 'shotType' && legalShots.has(value)) {
      this.settings.shotType = value;
    }
    return this.settings[name];
  }

  setHandedness(role, hand) {
    const a = this.actor(role);
    if (!a || !['left', 'right'].includes(hand)) return false;
    // Do not change the hand in the middle of an already committed stroke.
    if (isStroke(a)) a.pendingHandedness = hand;
    else { a.handedness = hand; if (a.profile) a.profile.handedness = hand; }
    return true;
  }

  setMove(x = 0, z = 0) {
    this.touchKeys.clear();
    if (x < -.15) this.touchKeys.add('KeyA');
    if (x > .15) this.touchKeys.add('KeyD');
    if (z < -.15) this.touchKeys.add('KeyW');
    if (z > .15) this.touchKeys.add('KeyS');
  }

  requestStroke(role = this.settings.selectedRole) {
    const actor = this.actor(role);
    if (!actor || !this.ball.inPlay || this.ball.lastHitter === role || isStroke(actor)) return false;
    this.manualRequests[role] = this.simTime + INPUT_WINDOW;
    this._event('input', 'Stroke queued', { role });
    return true;
  }

  reset() {
    this.simTime = 0;
    this.accumulator = 0;
    this.totalShots = 0;
    this.points = 0;
    this.pointResult = '';
    this.lastShot = null;
    this.lastHitter = null;
    this.events.length = 0;
    this.manualRequests = { player: -Infinity, opponent: -Infinity };
    this.keysDown.clear();
    this.touchKeys.clear();
    const rng = createSeededRNG(this.seed);
    this.shotController = new ShotController(() => rng.next());
    this.ai = new OpponentAI('opponent', () => rng.next());
    this.params.movementAndAI.autoTReturn = this.settings.autoT !== false;
    for (const actor of this.actors) {
      actor.pos.set(actor.role === 'player' ? -.8 : 1.65, 0, actor.role === 'player' ? 1.9 : 1.55);
      actor.vel.set(0, 0, 0);
      actor.targetPos.copy(actor.pos);
      actor.root.position.copy(actor.pos);
      actor.root.rotation.set(0, Math.PI, 0);
      actor.stridePhase = 0;
      actor.swingTimer = 0;
      actor.swingCooldown = 0;
      actor.swingDuration = .34;
      actor.swingType = 'forehand';
      actor.strokeWindupYaw = 0;
      actor.manualPrepCharge = 0;
      actor.freeHandPose = null;
      actor.pendingHandedness = null;
      actor.strokeMotion = null;
      actor.racketKinematics = null;
      StrokeMotion.reset(actor);
      this.racketController.initActor(actor);
      actor._engineRef = this;
    }
    this._feed('opponent');
    this._pose(FIXED_DT);
    this._updateStatus();
  }

  tick(dt) {
    if (!Number.isFinite(dt) || dt <= 0) return 0;
    this.accumulator = Math.min(this.accumulator + dt, MAX_FRAME_STEPS * FIXED_DT);
    let steps = 0;
    while (this.accumulator + 1e-9 >= FIXED_DT && steps < MAX_FRAME_STEPS) {
      this.accumulator = Math.max(0, this.accumulator - FIXED_DT);
      this._step(FIXED_DT);
      steps++;
    }
    return steps;
  }

  _event(type, label, extra = {}) {
    this.events.push({ type, label, t: this.simTime, ...extra });
    if (this.events.length > 80) this.events.shift();
  }

  _feed(role) {
    const server = this.actor(role);
    // This is a practice-ball launch (not a scored serve or recorded stroke).
    // Seed it with the existing serve solver and let the same physics handle
    // all ensuing bounces, out/tin detection and contacts.
    const serviceSide = server.pos.x < 0 ? 'left' : 'right';
    const shot = this.shotController.computeServeExecution({
      actor: server, serviceSide, inputEvent: { speed: .93, dirX: .15 }, params: this.params
    });
    this.ball.pos.copy(server.pos).add(new THREE.Vector3(serviceSide === 'left' ? .25 : -.25, 1.18, -.18));
    Object.assign(this.ball, {
      inPlay: true, lastHitter: role, rallyStrokeCount: 0,
      bounceCountOnFloor: 0, hitFrontWallThisShot: false, hitBackWallThisShot: false,
      wallHitCountThisShot: 0, timeSinceHitSec: 0, lastBounceWasNick: false,
      shotType: 'serve', isPowerShot: false
    });
    this.ball.vel.copy(shot.vel);
    this.ball.spin.copy(shot.spin);
    this.phase = 'RALLY';
    this.refeedAt = Infinity;
    this.manualRequests.player = this.manualRequests.opponent = -Infinity;
    for (const a of this.actors) {
      StrokeMotion.reset(a);
      a.racketKinematics.swingActive = false;
      a.swingTimer = a.swingCooldown = a.manualPrepCharge = 0;
      this.shotController.clearPreparation(a.role);
    }
    this._predict();
    this._event('feed', 'Practice feed', { role });
  }

  _predict() {
    this.predicted = BallPhysics.simulateTrajectory(this.ball, this.params);
    this.ball.targetLanding.copy(this.predicted.firstFloorBouncePos || this.predicted.optimalInterceptPos);
  }

  _endPoint(reason) {
    if (this.phase !== 'RALLY') return;
    this.phase = 'POINT_OVER';
    this.ball.inPlay = false;
    this.pointResult = reason;
    this.points++;
    this.refeedAt = this.simTime + 1.05;
    this._event('point', reason);
    for (const a of this.actors) {
      this.shotController.clearPreparation(a.role);
      StrokeMotion.reset(a);
      a.racketKinematics.swingActive = false;
      a.swingTimer = 0;
      a.targetPos.copy(a.pos);
    }
  }

  _manualKeys(actor) {
    return actor.role === this.settings.selectedRole
      ? new Set([...this.keysDown, ...this.touchKeys]) : null;
  }

  _choice(actor) {
    const selected = actor.role === this.settings.selectedRole;
    // The practice partner alternates rails and cross-courts, producing
    // forehand and backhand opportunities rather than a perpetual same-corner drill.
    const requested = selected ? this.settings.shotType :
      ((this.totalShots % 6 === 3 || this.totalShots % 6 === 4) ? 'cross' : 'drive');
    const shotType = requested === 'drive' ? 'topspin' : requested;
    let side = selected ? this.settings.strokeSide : 'auto';
    if (shotType === 'smash') side = 'overhead';
    return {
      shotType, side, speed: shotType.includes('drop') ? .9 : 1.12,
      cutModifier: shotType.includes('drop'),
      dirX: shotType === 'cross' ? -Math.sign(this.ball.pos.x || 1) * .6 :
        shotType.includes('boast') ? Math.sign(this.ball.pos.x || 1) * .8 : 0
    };
  }

  _contactFuture(actor) {
    // Mirror only the delay *prediction* for deciding when to ask the existing
    // contact clock to start. StrokeMotion.request still owns actual delay.
    const ball = this.ball;
    let delay = .10;
    if (ball.vel.y < 0) {
      const g = this.params.ballPhysics.gravity;
      const h = Math.max(0, ball.pos.y - COURT_SPECS.BALL_RADIUS * 1.65);
      delay = Math.max(.001, Math.min(.10, .60 * ((ball.vel.y + Math.sqrt(ball.vel.y ** 2 + 2 * g * h)) / g)));
    }
    const age = ball.timeSinceHitSec + delay;
    let prev = null;
    for (const s of this.predicted?.samples || []) {
      if (s.t >= age) {
        // Trajectory samples are recorded at the end of their physics tick.
        // Their index-time error is at most a tick; use strict live gating at impact.
        if (prev && prev.bounceCount === s.bounceCount) {
          const factor = clamp((age - prev.t) / (s.t - prev.t), 0, 1);
          return { pos: prev.pos.clone().lerp(s.pos, factor), bounceCount: s.bounceCount, delay };
        }
        return { pos: s.pos, bounceCount: s.bounceCount, delay };
      }
      prev = s;
    }
    return null;
  }

  _canRequest(actor, choice) {
    const ball = this.ball;
    if (!ball.inPlay || ball.lastHitter === actor.role || !ball.hitFrontWallThisShot ||
        ball.bounceCountOnFloor >= 2 || actor.swingCooldown > 0 || isStroke(actor)) return false;
    const future = this._contactFuture(actor);
    if (!future || future.bounceCount >= 2) return false;
    // Avoid the highest-speed attempts while retaining live inertial contact;
    // this is a practice scheduling limit, not a change to movement physics.
    if (Math.hypot(actor.vel.x, actor.vel.z) > 6.4) return false;
    const maxY = this.params.shotMechanics.contactHeightReachMeters;
    if (future.pos.y < MIN_CONTACT_Y || future.pos.y > maxY) return false;
    if (choice.side === 'overhead' && future.pos.y < 1.28) return false;
    if (choice.side === 'forehand' || choice.side === 'backhand') {
      const sign = (actor.handedness === 'left' ? -1 : 1) * (choice.side === 'forehand' ? 1 : -1);
      if ((future.pos.x - actor.pos.x) * sign < -.08) return false;
    }
    const approximateBody = actor.pos.clone().addScaledVector(actor.vel, future.delay * .5);
    approximateBody.z -= .10; // legacy 0.28m locomotion target, not a body warp
    if (distXZ(approximateBody, future.pos) > CONTACT_REACH - .10) return false;
    if (distXZ(actor.pos, ball.pos) > 1.70) return false;
    return true;
  }

  _beginStroke(actor, choice, auto) {
    if (!this._canRequest(actor, choice)) return false;
    const future = this._contactFuture(actor);
    if (choice.side === 'auto') {
      const hand = actor.handedness === 'left' ? -1 : 1;
      choice.side = future.pos.y > 1.68 && choice.shotType === 'smash' ? 'overhead' :
        (future.pos.x - actor.pos.x) * hand < -.05 ? 'backhand' : 'forehand';
    }
    const prep = this.shotController.clearPreparation(actor.role);
    // Trigger the kinematic swing first, to synchronize the selected dominant
    // forehand/backhand/overhead with StrokeMotion's effective-side contract.
    this.racketController.triggerSwing(actor, choice);
    const requested = StrokeMotion.request(actor, {
      ball: this.ball, inputEvent: choice, prepSnapshot: prep,
      isAuto: auto, handedness: actor.handedness, gravity: this.params.ballPhysics.gravity
    });
    if (!requested) { actor.racketKinematics.swingActive = false; return false; }
    actor.swingCooldown = .48;
    actor.manualPrepCharge = 0;
    this.manualRequests[actor.role] = -Infinity;
    this._event('prepare', 'Stroke requested', { role: actor.role, side: actor.strokeMotion.side });
    return true;
  }

  _commit(actor, token) {
    const ball = this.ball;
    const valid = ball.inPlay && ball.hitFrontWallThisShot && ball.lastHitter !== actor.role &&
      ball.bounceCountOnFloor < 2 && ball.pos.y >= MIN_CONTACT_Y &&
      ball.pos.y <= this.params.shotMechanics.contactHeightReachMeters &&
      distXZ(ball.pos, actor.pos) <= CONTACT_REACH;
    if (!valid) {
      StrokeMotion.reset(actor);
      actor.racketKinematics.swingActive = false;
      actor.swingCooldown = actor.swingTimer = 0;
      this._event('miss', 'Contact missed', { role: actor.role });
      return;
    }
    const result = this.shotController.computeShotExecution({
      actor, ball, opponent: this.actor(otherRole(actor.role)), inputEvent: token.inputEvent,
      prepSnapshot: token.prepSnapshot, params: this.params
    });
    ball.vel.copy(result.vel);
    ball.spin.copy(result.spin);
    Object.assign(ball, {
      lastHitter: actor.role, rallyStrokeCount: ball.rallyStrokeCount + 1,
      bounceCountOnFloor: 0, hitFrontWallThisShot: false, hitBackWallThisShot: false,
      wallHitCountThisShot: 0, timeSinceHitSec: 0, lastBounceWasNick: false,
      shotType: result.shotId, isPowerShot: result.speedKmh > 95
    });
    this.totalShots++;
    this.lastHitter = actor.role;
    this.lastShot = { ...result, role: actor.role, side: actor.strokeMotion.side, handedness: actor.handedness };
    this.racketController.triggerImpactRecoil(actor, 1);
    if (actor.role === 'player') this.ai.recordPlayerShot(result, ball, this.params);
    this._predict();
    this._event('contact', result.label, {
      role: actor.role, side: actor.strokeMotion.side, speedKmh: result.speedKmh,
      handedness: actor.handedness
    });
  }

  _step(dt) {
    this.simTime += dt;
    this.phase = this.phase || 'RALLY';
    if (this.phase === 'RALLY') {
      let fault = null;
      BallPhysics.stepBallPhysics(this.ball, dt, this.params, null, {
        onCollision: event => {
          if (event.surface === 'front_wall' || event.surface === 'back_wall' ||
            event.surface === 'floor' || event.isNick || event.isTin || event.isOut) {
            this._event('bounce', event.isTin ? 'Tin' : event.isOut ? 'Out' : event.surface,
              { surface: event.surface, pos: event.pos.toArray(), bounceNumber: event.bounceNumber });
          }
          if (!fault) {
            if (event.isTin) fault = 'Tin';
            else if (event.isOut) fault = 'Out';
            else if ((event.surface === 'floor' || event.isNick) && !this.ball.hitFrontWallThisShot) fault = 'Down before front wall';
            else if (this.ball.bounceCountOnFloor >= 2) fault = 'Second bounce';
          }
        }
      });
      if (fault || this.ball.bounceCountOnFloor >= 2) this._endPoint(fault || 'Second bounce');
    }
    for (const actor of this.actors) {
      actor.swingCooldown = Math.max(0, (actor.swingCooldown || 0) - dt);
      if (!isStroke(actor) && actor.pendingHandedness) {
        actor.handedness = actor.pendingHandedness;
        if (actor.profile) actor.profile.handedness = actor.handedness;
        actor.pendingHandedness = null;
      }
      StrokeMotion.prepare(actor, dt, { ball: this.ball, phase: this.phase, handedness: actor.handedness });
      const prep = this.shotController.getPrepState(actor.role);
      if (this.phase === 'RALLY' && this.ball.lastHitter !== actor.role && !isStroke(actor)) {
        if (!prep.active && actor.strokeMotion.prepareWeight > .08) this.shotController.beginPreparation(actor.role, this.simTime);
        if (prep.active) this.shotController.updatePreparation(actor.role, dt, this.params);
      } else if (prep.active) this.shotController.clearPreparation(actor.role);
      const token = StrokeMotion.update(actor, dt, { ball: this.ball, phase: this.phase });
      if (token) this._commit(actor, token);
    }
    if (this.phase === 'RALLY') {
      this._moveAndAsk(dt);
    } else {
      for (const actor of this.actors) PlayerMovement.stepActorLocomotion(actor, this.actor(otherRole(actor.role)), dt, this.params, false);
      if (this.simTime >= this.refeedAt) {
        const feeder = otherRole(this.ball.lastHitter);
        // The next drill begins from sane court position with an actual
        // solver feed, never an in-rally teleport. Actors remain where played.
        this._feed(feeder);
      }
    }
    this._pose(dt);
    this._updateStatus();
  }

  _practiceStance(actor, keys) {
    // A manually selected stroke side requests a *physical* approach on that
    // side of the ball, not an animation switch at contact. The original
    // movement targets still win for automatic/manual and committed strokes.
    const choice = this._choice(actor);
    if (actor.role !== this.settings.selectedRole || !this.settings.autoT || keys?.size ||
      !['forehand', 'backhand'].includes(choice.side) || isStroke(actor) ||
      this.ball.lastHitter === actor.role) return;
    const ball = this.ball, hand = actor.handedness === 'left' ? -1 : 1;
    const side = (choice.side === 'forehand' ? 1 : -1) * hand;
    const volley = planVolleyContact({ actor, opponent: this.actor(otherRole(actor.role)), ball,
      predictedTrajectory: this.predicted, params: this.params, requestedShot: choice });
    const contact = volley?.contactPos ||
      (ball.hitBackWallThisShot && ball.vel.z < 0 ? ball.pos :
       this.predicted?.optimalBackWallStrikePos ||
         PlayerMovement.remainingBounceContact(this.predicted, ball));
    const spacing = contact.x - side * .42;
    // When the requested stance is against a wall, use the available stance
    // and leave the selected shot request pending until a suitable opportunity.
    if (Math.abs(spacing) > 2.78) return;
    actor.targetPos.set(spacing, 0, clamp(contact.z + .15, -4.1, 4.46));
    const toContact = PlayerMovement._estimateContactTimeSec(this.predicted, contact, ball);
    PlayerMovement._applyTimedArrival(actor, contact, toContact, this.params);
  }

  _moveAndAsk(dt) {
    const p = this.player, o = this.opponent, b = this.ball;
    const pKeys = this._manualKeys(p), oKeys = this._manualKeys(o);
    PlayerMovement.updatePlayerRallyTarget({
      player: p, opponent: o, ball: b, keysDown: pKeys, params: this.params,
      interceptPoint: this.predicted?.optimalInterceptPos, predictedTrajectory: this.predicted,
      requestedShot: this._choice(p)
    });
    if (oKeys?.size) {
      // This branch is keyboard locomotion, where role-independent key handling wins.
      PlayerMovement.updatePlayerRallyTarget({
        player: o, opponent: p, ball: b, keysDown: oKeys, params: this.params,
        predictedTrajectory: this.predicted
      });
    } else if (b.lastHitter === 'opponent' && !this.settings.autoT) {
      o.targetPos.copy(o.pos);
    } else if (this.settings.autoT || o.role !== this.settings.selectedRole) {
      this.ai.updateAI({
        opponent: o, player: p, ball: b, dt, params: this.params, predictedTrajectory: this.predicted
      });
    }
    this._practiceStance(p, pKeys);
    this._practiceStance(o, oKeys);
    for (const actor of this.actors) {
      PlayerMovement.stepActorLocomotion(actor, this.actor(otherRole(actor.role)), dt, this.params,
        b.lastHitter === actor.role && this.settings.autoT);
    }
    for (const actor of this.actors) {
      // The other participant always remains a practice partner; autoPlay
      // gates the selected actor only.
      const auto = this.settings.autoPlay || actor.role !== this.settings.selectedRole;
      const queued = this.manualRequests[actor.role] >= this.simTime;
      if ((auto || queued) && !isStroke(actor)) this._beginStroke(actor, this._choice(actor), !queued);
    }
  }

  _pose(dt) {
    for (const actor of this.actors) {
      const motion = actor.strokeMotion;
      const k = actor.racketKinematics;
      if (motion.phase === 'swing') {
        // Match the production engine: the legacy swing follows the committed
        // contact phase instead of racing its own visual elapsed clock.
        k.swingElapsed = motion.progress * motion.racketDurationSec - dt;
        k.swingDuration = motion.racketDurationSec;
        k.swingActive = true;
        actor.swingDuration = motion.racketDurationSec;
        actor.swingTimer = (1 - motion.progress) * motion.racketDurationSec;
      }
      this.racketController.update(actor, dt, { phase: this.phase, ball: this.ball, elapsedTime: this.simTime });
      prepareBasePose(actor, dt, this.ball);
      if (!StrokeMotion.applyPose(actor, this.ball)) {
        actor.root.rotation.set(0, StrokeMotion.readyYaw(actor, this.ball), 0);
      }
      syncRacketGrip(actor, dt);
      solveAnatomy(actor, this.ball);
      actor.root.updateMatrixWorld(true);
    }
  }

  _updateStatus() {
    Object.assign(this.status, {
      phase: this.phase, receiver: this.phase === 'RALLY' ? otherRole(this.ball.lastHitter) : null,
      shots: this.totalShots, rallyShots: this.ball.rallyStrokeCount, point: this.points,
      pointResult: this.pointResult, lastShot: this.lastShot?.label || 'Practice feed',
      lastShotData: this.lastShot, lastHitter: this.lastHitter, simTime: this.simTime,
      events: this.events,
      preparation: Object.fromEntries(this.actors.map(a => [a.role, a.strokeMotion?.prepareWeight || 0])),
      actorPhases: Object.fromEntries(this.actors.map(a => [a.role, a.strokeMotion?.phase || 'idle']))
    });
  }
}

export default PracticeRunner;
