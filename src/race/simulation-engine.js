import { parameters } from './sprint-parameters.js'
import { motionAt } from './sprint-motion-model.js'
import { createReactions } from './reaction-model.js'
import { createRaceClock } from './race-clock.js'
import { stationaryField, State } from './race-state.js'

export function createSimulationEngine(records, source) {
  const athletes = stationaryField(records)
  let reactions = createReactions(athletes, 0)
  let profiles = parameters(reactions.sample(0).athletes, 0)
  const clock = createRaceClock(source)
  let samples, intervalMs, maxGapMs, previous, interruptions

  function resetRace() {
    clock.reset()
    reactions.reset()
    samples = intervalMs = maxGapMs = previous = interruptions = 0
  }
  resetRace()

  function snapshot(time = clock.getSnapshot()) {
    const sample = reactions.sample(time.elapsedSeconds)
    const motion = Object.freeze(sample.athletes.map((a,i) => motionAt(a,profiles[i])))
    return Object.freeze({ ...time, motion, athletes: sample.athletes, reaction: sample.config,
      reactionCount: sample.reactionCount, valid: interruptions === 0,
      interruptions, samples, intervalMs, maxGapMs })
  }

  return Object.freeze({
    configureSeed(seed) {
      if (clock.getSnapshot().state !== State.IDLE) throw new Error('Seed requires IDLE')
      const candidate = createReactions(athletes, seed)
      profiles = parameters(candidate.sample(0).athletes, seed)
      reactions = candidate
    },
    prepareRace: clock.prepare,
    startRace: clock.start,
    completeRace() { clock.complete(); snapshot() },
    resetRace,
    getSnapshot: () => snapshot(),
    interrupt() {
      if (clock.getSnapshot().state === State.RUNNING) interruptions++
    },
    update() {
      const time = clock.getSnapshot()
      if (time.state === State.RUNNING) {
        // First interval starts at the race origin. Gaps never alter elapsed time.
        intervalMs = (time.elapsedSeconds - previous) * 1000
        previous = time.elapsedSeconds
        maxGapMs = Math.max(maxGapMs, intervalMs)
        samples++
      }
      return snapshot(time)
    }
  })
}
