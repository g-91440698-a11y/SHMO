import test from 'node:test'
import assert from 'node:assert/strict'
import { assignLanes } from '../src/athletes/athlete-lane-assignment.js'
import { createTestTime } from '../src/race/time-source.js'
import { createSimulationEngine } from '../src/race/simulation-engine.js'

const records = assignLanes().map(({identity,block,lane}) => ({
  ...identity, centre: lane.centerZ, x: block.origin[0] - .555, y: block.origin[1], z: block.origin[2]
}))

function fixture(seed = 0) {
  const t = createTestTime(1000)
  const e = createSimulationEngine(records,t)
  e.configureSeed(seed)
  return {e,t}
}
const values = e => e.getSnapshot().athletes.map(a => a.reactionTimeSeconds)
const seeds = [0,1,42,2027,4294967295]
for (const seed of seeds) {
  test('stable mapping and replay ' + seed, () => {
    const {e} = fixture(seed)
    const times = values(e)
    assert.equal(times.length,8)
    assert.ok(times.every(t => t >= .120 && t <= .250))
    e.prepareRace()
    e.startRace()
    e.resetRace()
    assert.deepEqual(values(e),times)
    assert.deepEqual(values(fixture(seed).e),times)
    assert.notDeepEqual(values(fixture((seed ^ 1) >>> 0).e),times)
    const lanes = e.getSnapshot().athletes.map(a => [a.id,a.lane])
    assert.deepEqual(lanes,records.map(a => [a.id,a.lane]))
    if (process.env.SHMO_REACTION) console.log(JSON.stringify({
      seed, lanes, times, algorithm:e.getSnapshot().reaction.algorithm,
      min:Math.min(...times), max:Math.max(...times), mean:times.reduce((a,b)=>a+b)/8, repeatable:true
    }))
  })
}
const expected = [1144304738,1416247,958946056,627933444,2007157716,2340967985,2642484575,2787370982].map(word => .12 + .13 * word / 2**32)
const schedules = {
  fps30:[1000/30], fps60:[1000/60], fps120:[1000/120], irregular:[7,31,13],
  sparse:[600], repeated:[0,25], delayed:[10,400]
}
for (const gap of [50,100,250,500,1000,5000]) schedules['gap'+gap] = [gap]
for (const [schedule,gaps] of Object.entries(schedules)) {
  test('crossing schedule ' + schedule, () => {
    const {e,t} = fixture()
    e.prepareRace()
    e.startRace()
    let n = 0
    const seen = Array(8).fill(null)
    let s
    do {
      t.advance(gaps[n++ % gaps.length])
      s = e.update()
      const elapsed = (t.now()-1000)/1000
      assert.equal(s.originMs,1000)
      assert.equal(s.elapsedSeconds,elapsed)
      assert.equal(s.reactionCount,expected.filter(x => x <= elapsed).length)
      s.athletes.forEach((a,i) => {
        if (elapsed >= expected[i]) seen[i] ??= elapsed
        assert.equal(a.reactionEventTimeSeconds,seen[i] === null ? null : expected[i])
        assert.equal(a.firstObservedReactionSeconds,seen[i])
        assert.equal(a.velocityMps,0)
        assert.deepEqual(a.position,a.initial)
      })
    } while (s.elapsedSeconds < .3)
    assert.equal(s.reactionCount,8)
    assert.deepEqual(e.update().athletes,s.athletes)
    if (process.env.SHMO_REACTION) s.athletes.forEach((a,i) => console.log(JSON.stringify({
      schedule,seed:0,lane:a.lane,expected:expected[i],actual:a.reactionEventTimeSeconds,
      observed:seen[i],maxGapMs:s.maxGapMs,error:Math.abs(expected[i]-a.reactionEventTimeSeconds),result:'PASS'
    })))
  })
}
for (const count of [0,1,2,3]) {
  test('seed policy and reset after ' + count + ' transitions', () => {
    const {e,t} = fixture()
    for (const fn of [e.prepareRace,e.startRace,e.completeRace].slice(0,count)) fn()
    t.advance(900)
    const s = e.getSnapshot()
    assert.equal(s.reactionCount,count === 2 ? 8 : 0)
    if (count) assert.throws(() => e.configureSeed(12))
    assert.deepEqual(s,e.getSnapshot())
    e.resetRace()
    assert.ok(e.getSnapshot().athletes.every(a => a.reactionState === 'WAITING' && a.firstObservedReactionSeconds === null))
  })
}
test('independent engines, interrupted completion and immutable configuration', () => {
  const {e,t} = fixture(), b = fixture(42)
  e.prepareRace()
  e.startRace()
  e.interrupt()
  t.advance(180)
  e.completeRace()
  const s = e.getSnapshot()
  assert.ok(!s.valid && s.reactionCount > 0 && s.reactionCount < 8)
  assert.throws(() => { s.athletes[0].reactionTimeSeconds = 0 })
  assert.throws(() => { s.reaction.seed = 1 })
  t.advance(5000)
  assert.deepEqual(e.update(),s)
  b.e.resetRace()
  assert.deepEqual(e.getSnapshot(),s)
  assert.equal(b.e.getSnapshot().reaction.seed,42)
})
test('AR-NC reversed lanes', () => assert.throws(() => createSimulationEngine([...records].reverse())))

test('formation joints, kit, identity and contacts across reaction lifecycle', async () => {
  const { createTrackMarkings } = await import('../src/environment/markings.js')
  const { createStartingBlocks } = await import('../src/environment/starting-blocks.js')
  const { createRaceFormation } = await import('../src/athletes/athlete-race-formation.js')
  const { validateFormation } = await import('../src/athletes/athlete-contact-validation.js')
  const blocks = createStartingBlocks(), paint = createTrackMarkings()
  const race = createRaceFormation(blocks,paint)
  const { e,t } = fixture(42)
  function inspect() {
    race.group.updateMatrixWorld(true)
    return race.entries.map(({model,assignment}) => [
      model.root.position.toArray(), assignment.identity.bib, assignment.identity.id,
      model.parts.torso.material.color.getHexString(),
      ...Object.values(model.joints).map(j => j.matrixWorld.toArray())
    ])
  }
  const initial = inspect()
  for (const step of [() => {},e.prepareRace,e.startRace,() => t.advance(300),e.completeRace,e.resetRace]) {
    step()
    const s = e.update()
    assert.deepEqual(inspect(),initial)
    assert.ok(validateFormation(race.entries,blocks,paint).every(r => !r.errors.length))
    s.athletes.forEach((a,i) => {
      const { x,y,z } = a.position
      assert.deepEqual([x,y,z],initial[i][0])
      assert.equal(a.id,initial[i][2])
      assert.equal(a.velocityMps,0)
    })
  }
  race.dispose()
})
