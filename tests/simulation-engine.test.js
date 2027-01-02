import test from 'node:test'
import assert from 'node:assert/strict'
import { assignLanes } from '../src/athletes/athlete-lane-assignment.js'
import { createTestTime } from '../src/race/time-source.js'
import { createSimulationEngine } from '../src/race/simulation-engine.js'

const records = assignLanes().map(({identity,block,lane}) => ({
  ...identity, centre: lane.centerZ, x: block.origin[0] - .555, y: block.origin[1], z: block.origin[2]
}))
function running() {
  const t = createTestTime(123.25)
  const e = createSimulationEngine(records,t)
  e.prepareRace()
  e.startRace()
  return {t,e}
}

const schedules = {
  '30fps':[1000/30], '60fps':[1000/60], '120fps':[1000/120],
  irregular:[4,17,55,2,31], sparse:[5000], repeated:[0,16,0,30], delayed:[10,250,10,1000]
}
for (const [schedule, intervals] of Object.entries(schedules)) {
  for (const expected of [.1,1,10,12.345,15,60]) {
    test(schedule + ' ' + expected + ' seconds', () => {
      const {t,e} = running()
      let ms = 0, samples = 0, max = 0
      while (ms < expected * 1000) {
        const gap = Math.min(expected * 1000 - ms, intervals[samples++ % intervals.length])
        max = Math.max(max, gap)
        ms += gap
        t.set(123.25 + ms)
        assert.ok(Math.abs(e.update().elapsedSeconds - ms/1000) <= .000001)
      }
      e.completeRace()
      const {elapsedSeconds:actual,maxGapMs} = e.getSnapshot()
      const error = Math.abs(actual - expected)
      assert.ok(error <= .000001 && Math.abs(maxGapMs - max) < .000001)
      assert.equal(e.getSnapshot().samples,samples)
      t.advance(5000)
      assert.equal(e.update().elapsedSeconds,actual)
      e.resetRace()
      assert.equal(e.getSnapshot().elapsedSeconds,0)
      if (process.env.SHMO_TABLE) console.log(JSON.stringify({
        expected,actual,error,schedule,samples,maxGapMs,result:'PASS'
      }))
    })
  }
}
for (const gap of [50,100,250,500,1000,5000]) {
  test('render interruption ms ' + gap, () => {
    const {t,e} = running()
    t.advance(16)
    e.update()
    t.advance(gap)
    const s = e.update()
    assert.equal(s.elapsedSeconds,(16+gap)/1000)
    assert.ok(Math.abs(s.maxGapMs-gap)<1e-6)
    assert.equal(s.samples,2)
    assert.equal(s.valid,true)
  })
}
test('stationary lane mapping and immutable positions', () => {
  const {e,t} = running()
  const before = e.getSnapshot()
  t.advance(10000)
  const after = e.update()
  assert.equal(after.athletes.length,8)
  assert.throws(() => after.athletes.pop())
  assert.throws(() => { after.valid = false })
  after.athletes.forEach((a,i) => {
    assert.equal(a.id,records[i].id)
    assert.equal(a.lane,i+1)
    assert.equal(a.velocityMps,0)
    assert.equal(a.position.z,records[i].centre)
    assert.throws(() => { a.position.x = 1 })
    assert.deepEqual(a.position,before.athletes[i].initial)
  })
})
test('duplicate lane rejected', () => {
  assert.throws(() => createSimulationEngine([...records.slice(0,7),records[0]]), RangeError)
})
test('visibility interruption persists through completion until reset', () => {
  const {t,e} = running()
  e.interrupt()
  t.advance(5000)
  e.completeRace()
  assert.equal(e.getSnapshot().valid,false)
  assert.equal(e.getSnapshot().interruptions,1)
  assert.equal(e.getSnapshot().elapsedSeconds,5)
  assert.throws(e.startRace)
  e.resetRace()
  e.interrupt()
  assert.equal(e.getSnapshot().valid,true)
  assert.equal(e.getSnapshot().interruptions,0)
})
test('independent deterministic engines', () => {
  const a = running(), b = running()
  for (const ms of [0,100,105,1200]) {
    a.t.advance(ms)
    b.t.advance(ms)
    assert.deepEqual(a.e.update(),b.e.update())
  }
  a.e.resetRace()
  assert.equal(b.e.getSnapshot().state,'RUNNING')
})
