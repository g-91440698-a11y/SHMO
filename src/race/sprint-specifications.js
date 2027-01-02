// SI units. Test cap is an absolute root coordinate, never a finish event.
export const sprint = Object.freeze({
  version: 'sprint-v1', transition: 6, capX: 112, attempts: 32,
  V: Object.freeze([8,12]), tau: Object.freeze([.8,2]), k: Object.freeze([.005,.070])
})

export function validate(p) {
  for (const key of ['V','tau','k']) {
    const [lo,hi] = sprint[key]
    if (!Number.isFinite(p[key]) || p[key] < lo || p[key] > hi) throw new RangeError(key)
  }
  if (p.T !== sprint.transition) throw new RangeError('Transition')
}
