export const algorithm = 'Mulberry32-v1'

// Local uint32 state. Zero is valid. imul and bitwise operations retain
// the low 32 bits. Unsigned conversion scales the result into [0, 1).
export function seededRandom(seed) {
  if (!Number.isInteger(seed) || seed < 0 || seed > 0xffffffff)
    throw new RangeError('Seed must be an unsigned 32-bit integer')
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = Math.imul(state ^ (state >>> 15), state | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
