// Provisional uniform simulation parameters in seconds, inclusive validation.
export const reactionSpec = Object.freeze({
  version: 1, count: 8, min: .120, max: .250, origin: 0,
  reference: 'elapsedSeconds', waiting: 'WAITING', reacted: 'REACTED'
})

export function validateReaction(seconds) {
  if (!Number.isFinite(seconds) || seconds < reactionSpec.min || seconds > reactionSpec.max)
    throw new RangeError('Reaction outside approved range')
  return seconds
}
