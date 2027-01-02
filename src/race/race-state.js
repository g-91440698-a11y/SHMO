export const State = Object.freeze({
  IDLE: 'IDLE', READY: 'READY', RUNNING: 'RUNNING', COMPLETED: 'COMPLETED'
})

// Copy only scalar identity and metre coordinates from the scene adapter.
export function stationaryField(records) {
  if (!Array.isArray(records) || records.length !== 8) throw new RangeError('Eight lanes required')
  const ids = new Set()
  return Object.freeze(Array.from(records, ({ id, lane, centre, x, y, z }, index) => {
    if (!id || typeof id !== 'string' || ids.has(id) || lane !== index + 1 ||
        ![centre, x, y, z].every(Number.isFinite) || z !== centre)
      throw new RangeError('Invalid lane assignment')
    ids.add(id)
    const position = Object.freeze({ x, y, z })
    return Object.freeze({ id, lane, centre, initial: position, position,
      velocityMps: 0, movement: 'stationary' })
  }))
}
