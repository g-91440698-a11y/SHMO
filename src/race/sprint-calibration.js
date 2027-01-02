import { evaluate } from './sprint-motion-model.js'

export function crossing(p,distance) {
  const { x,v } = evaluate(p,p.T)
  if (!Number.isFinite(distance) || distance < 0 || distance >= x+v/p.k)
    throw new RangeError('Unreachable distance')
  if (distance >= x) return p.T - Math.log1p(-(distance-x)*p.k/v)/p.k
  let lo = 0, hi = p.T
  for (let i=0;i<60;i++) {
    const mid = (lo+hi)/2
    if (evaluate(p,mid).x < distance) lo = mid
    else hi = mid
  }
  return (lo+hi)/2
}

// Displacement is linear in V. Solve for 100 m displacement, not world X.
export function calibrate(tau,k,T,seconds) {
  const reference = evaluate({ V:10,tau,k,T },seconds)
  const p = { V:1000/reference.x,tau,k,T }
  const { x,v } = evaluate(p,T)
  return { ...p, peak:v, limit:x+v/k }
}
