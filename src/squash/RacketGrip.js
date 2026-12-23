import { Vector3, Quaternion } from 'three';

const grip = new Vector3();
const free = new Vector3();
const rotation = new Quaternion();
const parentRotation = new Quaternion();

/** Also used when computing a stroke pose outside the full render loop. */
export function placeRacketHand(actor) {
  const dominant = actor.handedness === 'left' ? actor.rig?.handLPivot : actor.rig?.handRPivot;
  if (!dominant?.parent || !actor.racketPivot) return;
  const handle = actor.racketMesh || actor.racketPivot;
  grip.set(0, actor.racketMesh?.userData?.racquetAnchors?.grip ?? (actor.racketMesh ? 0.08 : 0.085), 0);
  handle.localToWorld(grip);
  dominant.position.copy(dominant.parent.worldToLocal(grip));
  handle.getWorldQuaternion(rotation);
  dominant.parent.getWorldQuaternion(parentRotation);
  dominant.quaternion.copy(parentRotation.invert().multiply(rotation));
}

const centre = new Vector3(), shoulder = new Vector3(), shaft = new Vector3(), face = new Vector3();
const turned = new Vector3(), offset = new Vector3();
const turn = new Quaternion();
const REACH = .62;   // shoulder to grip with a nearly straight arm
const DROOP = .42;   // sine of the steepest head-below-wrist shaft at contact

/**
 * Bring the grip within the arm's reach. Near contact the racket turns in its
 * own string plane about the centre of the strings, so neither the contact
 * point nor the face angle changes. Any reach still beyond the body's lean is
 * given up by carrying the racket closer; the arm is never stretched for it.
 */
export function fitRacketToReach(actor) {
  const {racketPivot:pivot, racketMesh:mesh, rig} = actor;
  const dominant = actor.handedness === 'left' ? 1 : -1;
  const arm = rig?.limbs.find(part => part.arm && part.sign === dominant);
  const anchors = mesh?.userData?.racquetAnchors;
  if (!arm || !pivot?.parent || !anchors || !actor.racketKinematics) return;
  actor.root.updateMatrixWorld(true);
  arm.top.getWorldPosition(shoulder);
  arm.end.getWorldPosition(grip);
  if (grip.distanceTo(shoulder) <= REACH) return;
  const contact = actor.strokeMotion?.contactWeight || 0;
  mesh.localToWorld(centre.set(0,anchors.center,0));
  face.set(0,0,1).transformDirection(mesh.matrixWorld);
  shaft.subVectors(grip,centre);
  if (contact > 0) {
    offset.subVectors(shoulder,centre).addScaledVector(face,-face.dot(offset));
    const full = Math.atan2(turned.crossVectors(shaft,offset).dot(face),shaft.dot(offset));
    const enough = angle => {
      turned.copy(shaft).applyAxisAngle(face,angle);
      return turned.y > DROOP*shaft.length() || turned.add(centre).distanceTo(shoulder) <= REACH;
    };
    let low = 0, high = 1;
    for (let i=0;i<9;i++) {
      const mid = (low+high)/2;
      if (enough(full*mid)) high = mid; else low = mid;
    }
    turn.setFromAxisAngle(face,full*high*contact);
    shaft.applyQuaternion(turn);
    pivot.getWorldPosition(turned).sub(centre).applyQuaternion(turn).add(centre);
    pivot.parent.getWorldQuaternion(parentRotation);
    pivot.getWorldQuaternion(rotation).premultiply(turn);
    pivot.quaternion.copy(parentRotation.invert().multiply(rotation));
    pivot.position.copy(pivot.parent.worldToLocal(turned));
    grip.copy(centre).add(shaft);
  }
  offset.subVectors(shoulder,grip);
  const beyond = Math.max(0,offset.length()-REACH-.09*contact);
  if (beyond > 0) {
    pivot.getWorldPosition(turned).addScaledVector(offset.normalize(),beyond);
    pivot.position.copy(pivot.parent.worldToLocal(turned));
  }
  actor.root.updateMatrixWorld(true);
  placeRacketHand(actor);
}

/** Final presentation owner: stroke side never chooses which hand holds the racket. */
export function syncRacketGrip(actor, dt) {
  const rig = actor.rig;
  if (!rig || !actor.racketPivot || !actor.racketKinematics) return;
  const left = actor.handedness === 'left';
  const balancing = left ? rig.handRPivot : rig.handLPivot;
  placeRacketHand(actor);
  if (!balancing?.parent) return;
  actor.root.updateMatrixWorld(true);
  const k = actor.racketKinematics;
  const side = actor.strokeMotion?.phase !== 'idle'
    ? actor.strokeMotion?.side : k.swingActive ? k.swingSide : k.anticipationSide;
  free.copy(k.offHandTargetPos);
  // A squash backhand is one-handed. The other hand balances behind the torso,
  // rather than converging on the grip as the legacy tennis animation did.
  if (side === 'backhand' && !(k.isServe && k.swingActive)) free.set(left ? -0.42 : 0.42, 0.88, -0.28);
  actor.racketPivot.parent.localToWorld(free);
  balancing.parent.worldToLocal(free);
  // Body animation has already written the other hand this frame; retain our own
  // previous pose so that crossing into/out of backhand doesn't cause a snap.
  if (!actor.freeHandPose || actor.freeHandSide !== actor.handedness) {
    actor.freeHandPose = balancing.position.clone();
    actor.freeHandSide = actor.handedness;
  }
  actor.freeHandPose.lerp(free, 1 - Math.exp(-16 * Math.max(0, dt)));
  balancing.position.copy(actor.freeHandPose);
  actor.root.updateMatrixWorld(true);
}
