import { reactionSpec as spec, validateReaction } from './reaction-specifications.js'
import { algorithm, seededRandom } from './seeded-random.js'

export function effectiveMovementTime(elapsed, threshold) {
  if (!Number.isFinite(elapsed) || elapsed < 0) throw new RangeError('Invalid elapsed time')
  return Math.max(0, elapsed - validateReaction(threshold))
}

export function reactionAt(elapsed, threshold) {
  const effectiveMovementSeconds = effectiveMovementTime(elapsed, threshold)
  const reached = elapsed >= threshold
  return {
    reactionState: reached ? spec.reacted : spec.waiting,
    reactionEventTimeSeconds: reached ? threshold : null,
    effectiveMovementSeconds
  }
}

// The engine supplies the validated stationary field in ascending lane order.
export function createReactions(field, seed) {
  const next = seededRandom(seed)
  if (field.length !== spec.count) throw new RangeError('Eight lanes required')
  const parameters = Array.from(field, (a, i) => {
    if (a.lane !== i + 1) throw new RangeError('Expected ascending lanes')
    return Object.freeze({ ...a, reactionTimeSeconds:
      validateReaction(spec.min + next() * (spec.max - spec.min)) })
  })
  const config = Object.freeze({ seed, algorithm, spec })
  const observed = Array(spec.count).fill(null)
  let cached

  // The first engine sample (including an inspector read) is diagnostic.
  // Never use observation time to decide whether a threshold was crossed.
  function sample(elapsed) {
    if (cached?.elapsed === elapsed) return cached
    let reactionCount = 0
    const athletes = parameters.map((a, i) => {
      const status = reactionAt(elapsed, a.reactionTimeSeconds)
      if (status.reactionEventTimeSeconds !== null) {
        observed[i] ??= elapsed
        reactionCount++
      }
      return Object.freeze({ ...a, ...status, firstObservedReactionSeconds: observed[i] })
    })
    cached = Object.freeze({ elapsed, config, athletes: Object.freeze(athletes), reactionCount })
    return cached
  }
  return Object.freeze({ sample, reset() { observed.fill(null); cached = undefined } })
}
