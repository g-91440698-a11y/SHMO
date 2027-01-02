import { productionTime, timestamp } from './time-source.js'
import { State } from './race-state.js'

export function createRaceClock(source = productionTime) {
  let state = State.IDLE
  let originMs = null
  let completionMs = null
  let lastMs = 0

  function now() {
    const ms = timestamp(source.now())
    if (ms < lastMs) throw new RangeError('Time reversed')
    lastMs = ms
    return ms
  }

  function requireState(expected) {
    if (state !== expected) throw new Error('Expected ' + expected + ', got ' + state)
  }

  function getElapsedSeconds() {
    if (originMs === null) return 0
    return ((completionMs ?? now()) - originMs) / 1000
  }

  return Object.freeze({
    prepare() {
      requireState(State.IDLE)
      state = State.READY
    },
    start() {
      requireState(State.READY)
      originMs = now()
      state = State.RUNNING
    },
    complete() {
      requireState(State.RUNNING)
      completionMs = now()
      state = State.COMPLETED
    },
    reset() {
      originMs = completionMs = null
      state = State.IDLE
    },
    getElapsedSeconds,
    getSnapshot: () => Object.freeze({ state, originMs, completionMs, elapsedSeconds: getElapsedSeconds() })
  })
}
