import test from 'node:test'
import assert from 'node:assert/strict'
import { createTestTime, productionTime } from '../src/race/time-source.js'
import { createRaceClock } from '../src/race/race-clock.js'

test('production monotonic milliseconds', () => {
  const start = productionTime.now()
  assert.ok(Number.isFinite(start) && productionTime.now() >= start)
})
for (const value of [-1, NaN, Infinity, -Infinity, '10', null]) {
  test('reject test time ' + value, () => {
    const t = createTestTime(20)
    assert.throws(() => t.advance(value), RangeError)
    assert.throws(() => t.set(value), RangeError)
    assert.equal(t.now(), 20)
  })
}
test('controlled advances and equal readings', () => {
  const t = createTestTime(10)
  t.advance(1.25)
  t.set(11.25)
  assert.throws(() => t.set(11))
  assert.equal(t.now(), 11.25)
})
const steps = ['prepare', 'start', 'complete']
for (const [index, state] of ['IDLE','READY','RUNNING','COMPLETED'].entries()) {
  test(state + ' lifecycle and reset', () => {
    const t = createTestTime(82)
    const c = createRaceClock(t)
    for (const step of steps.slice(0,index)) c[step]()
    t.advance(25)
    const s = c.getSnapshot()
    assert.equal(s.state, state)
    assert.equal(s.originMs, index < 2 ? null : 82)
    assert.equal(s.completionMs, index === 3 ? 82 : null)
    assert.equal(s.elapsedSeconds, index === 2 ? .025 : 0)
    assert.deepEqual(c.getSnapshot(), s)
    c.reset()
    assert.deepEqual(c.getSnapshot(), newIdle())
  })
  for (const step of steps.filter(s => s !== steps[index])) {
    test('RC-NC ' + state + ' rejects ' + step, () => {
      const c = createRaceClock(createTestTime())
      for (const op of steps.slice(0,index)) c[op]()
      const before = c.getSnapshot()
      assert.throws(() => c[step](), /Expected/)
      assert.deepEqual(c.getSnapshot(), before)
    })
  }
}
function newIdle() {
  return { state:'IDLE', elapsedSeconds:0, originMs:null, completionMs:null }
}
for (const invalid of [99, NaN, Infinity]) {
  test('source fault during completion ' + invalid, () => {
    let ms = 100
    const c = createRaceClock({ now: () => ms })
    c.prepare()
    c.start()
    ms = invalid
    assert.throws(c.complete, RangeError)
    ms = 101
    assert.equal(c.getSnapshot().state, 'RUNNING')
    assert.equal(c.getElapsedSeconds(), .001)
  })
}
test('long duration preserves fractional milliseconds', () => {
  const t = createTestTime(1e8)
  const c = createRaceClock(t)
  c.prepare()
  c.start()
  t.advance(86400000.125)
  assert.equal(c.getElapsedSeconds(), 86400.000125)
})
