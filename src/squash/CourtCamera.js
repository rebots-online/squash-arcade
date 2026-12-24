import { Vector3, MathUtils } from 'three';
import { COURT_SPECS as C } from './CourtGeometry.js';

export const COURT_CAMERA_POINTS = [-1,1].flatMap(side=>[
  new Vector3(side*C.HALF_WIDTH,0,C.FRONT_WALL_Z),
  new Vector3(side*C.HALF_WIDTH,0,C.BACK_WALL_Z),
  new Vector3(side*C.HALF_WIDTH,C.FRONT_WALL_OUT_Y,C.FRONT_WALL_Z),
  new Vector3(side*C.HALF_WIDTH,C.BACK_WALL_OUT_Y,C.BACK_WALL_Z)
]);

/** Preserve viewpoint; retreat only enough to contain every point. */
function retreat({targetPos,targetLook,aspect,fov,points,wide,high}) {
  const back=targetPos.clone().sub(targetLook).normalize();
  const right=new Vector3(0,1,0).cross(back).normalize();
  const up=back.clone().cross(right).normalize();
  const tanV=Math.tan(MathUtils.degToRad(fov/2)),tanH=tanV*Math.max(.2,aspect);
  let distance=targetPos.distanceTo(targetLook);
  for(const point of points) {
    const delta=point.clone().sub(targetLook),depth=delta.dot(back);
    distance=Math.max(distance,depth+Math.abs(delta.dot(right))/(tanH*wide),depth+Math.abs(delta.dot(up))/(tanV*high));
  }
  return {targetPos:targetLook.clone().addScaledVector(back,distance+.02),targetLook:targetLook.clone()};
}

/** Rally view: 'close' and 'court' force one; otherwise wide screens with a fine pointer go close. */
export function usesCloseCamera(setting, aspect, coarsePointer) {
  if (setting === 'close') return true;
  if (setting === 'court') return false;
  return !coarsePointer && aspect >= 1.2;
}

/** Contain the complete court. */
export function fitCourtCamera({targetPos,targetLook,aspect=16/9,fov=48}) {
  return retreat({targetPos,targetLook,aspect,fov,points:COURT_CAMERA_POINTS,wide:.9,high:.68});
}

/**
 * Match camera: as close as it can be while both players, the ball and the
 * front wall up to the service line stay framed. Court corners that nobody is
 * using may leave the picture.
 */
export function fitActionCamera({targetPos,targetLook,aspect=16/9,fov=48,players,ball}) {
  const points=[-1,1].flatMap(side=>[0,2.2].map(y=>new Vector3(side*C.HALF_WIDTH*.94,y,C.FRONT_WALL_Z)));
  for(const {pos} of players) for(const side of [-.6,.6]) {
    points.push(new Vector3(pos.x+side,-.1,pos.z+.35),new Vector3(pos.x+side,1.95,pos.z));
  }
  points.push(new Vector3(ball.pos.x,MathUtils.clamp(ball.pos.y,0,3.6),MathUtils.clamp(ball.pos.z,C.FRONT_WALL_Z,C.BACK_WALL_Z)));
  return retreat({targetPos,targetLook,aspect,fov,points,wide:.92,high:.80});
}
