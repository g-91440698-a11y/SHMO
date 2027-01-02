// Milliseconds throughout. Browser precision and suspension behaviour vary.
export function timestamp(ms) {
  if (!Number.isFinite(ms) || ms < 0) throw new RangeError('Invalid timestamp')
  return ms
}

export const productionTime = Object.freeze({ now: () => timestamp(performance.now()) })

export function createTestTime(initial = 0) {
  let ms = timestamp(initial)
  function set(next) {
    if (timestamp(next) < ms) throw new RangeError('Time reversed')
    ms = next
  }
  return Object.freeze({ now: () => ms, set, advance: delta => set(ms + timestamp(delta)) })
}
