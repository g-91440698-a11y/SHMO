import { validate, sprint } from './sprint-specifications.js'

export function evaluate(p,t) {
  validate(p)
  if (!Number.isFinite(t) || t < 0) throw new RangeError('Movement seconds')
  const { V,tau,k,T } = p
  const z = Math.min(T,t)/tau
  const fraction = -Math.expm1(-z)
  // Avoid cancellation in z + expm1(-z) near zero.
  const x = V*tau*(z < .001
    ? z*z*(.5 + z*(-1/6 + z*(1/24 - z/120)))
    : z - fraction)
  const v = V*fraction
  if (t <= T) return { x, v, phase: t === 0 ? 'WAITING' : 'ACCELERATION' }
  const exponent = -k*(t-T)
  return { x: x - v/k*Math.expm1(exponent), v: v*Math.exp(exponent), phase: 'ENDURANCE' }
}

export function motionAt(a,p) {
  const t = a.effectiveMovementSeconds
  const { x,v,phase } = evaluate(p,t)
  const root = Object.freeze({ ...a.initial, x: a.initial.x+x })
  const capped = root.x >= sprint.capX
  return Object.freeze({
    athleteId:a.id, lane:a.lane, reactionTimeSeconds:a.reactionTimeSeconds,
    effectiveMovementTimeSeconds:t, parameters:p, motionPhase:phase,
    displacementMetres:x, velocityMetresPerSecond:v,
    initialRootPosition:a.initial, currentRootPosition:root,
    visual:Object.freeze({ x:capped ? sprint.capX : root.x, velocity:capped ? 0 : v, capped })
  })
}
