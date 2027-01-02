import { seededRandom, algorithm } from './seeded-random.js'
import { sprint } from './sprint-specifications.js'
import { calibrate, crossing } from './sprint-calibration.js'

export function parameters(field,seed) {
  seededRandom(seed) // reject before uint32 domain separation
  const draw = seededRandom((seed ^ 0x53505254) >>> 0)
  if (field.length !== 8) throw new RangeError('Expected eight lanes')
  return Object.freeze(Array.from(field,(a,i) => {
    if (a.lane !== i+1 || a.initial.z !== a.centre || !Number.isFinite(a.initial.x) ||
        a.initial.x < -3 || a.initial.x > 0 || a.initial.y !== 0)
      throw new RangeError('Invalid start')
    for (let attempt=1;attempt<=sprint.attempts;attempt++) {
      const tau = .8+1.2*draw(), k = .005+.065*draw()
      const target = 12+1.2*draw()
      const r = a.reactionTimeSeconds
      try {
        const p = calibrate(tau,k,sprint.transition,target-r)
        crossing(p,sprint.capX-a.initial.x)
        return Object.freeze({ ...p, algorithm, version:sprint.version, target, attempt,
          displacement100:r+crossing(p,100), root100:r+crossing(p,100-a.initial.x) })
      } catch (error) {
        if (!(error instanceof RangeError)) throw error
      }
    }
    throw new RangeError('No feasible sprint profile')
  }))
}
