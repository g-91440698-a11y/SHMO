import { departure } from './departure-pose.js'

export function motionAdapter(entries) {
  const poses = entries.map(e => departure(e.model))
  let moving = false
  return snapshot => {
    if (!moving && !snapshot.reactionCount) return
    moving = snapshot.reactionCount > 0
    snapshot.motion.forEach((m,i) => poses[i](m.effectiveMovementTimeSeconds,m.visual.x))
  }
}
