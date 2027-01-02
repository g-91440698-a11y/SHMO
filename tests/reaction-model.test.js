import test from 'node:test'
import assert from 'node:assert/strict'
import { reactionSpec, validateReaction } from '../src/race/reaction-specifications.js'
import { seededRandom } from '../src/race/seeded-random.js'
import { reactionAt } from '../src/race/reaction-model.js'

// Independent Python arbitrary-precision arithmetic, reduced modulo 2**32.
const vectors = {
  "0": [
    1144304738,
    1416247,
    958946056,
    627933444,
    2007157716,
    2340967985,
    2642484575,
    2787370982
  ],
  "1": [
    2693262067,
    11749833,
    2265367787,
    4213581821,
    4159151403,
    1207330352,
    2632122864,
    3095568220
  ],
  "42": [
    2581720956,
    1925393290,
    3661312704,
    2876485805,
    750819978,
    2261697747,
    1173505300,
    2683257857
  ],
  "2027": [
    4243380750,
    2220341847,
    842663863,
    1770801123,
    1502608732,
    1873472932,
    3501374278,
    2770584122
  ],
  "4294967295": [
    3850105811,
    813802916,
    3073704848,
    4054706436,
    3630262831,
    2315588663,
    2922715533,
    2042566601
  ]
}
test('immutable approved seconds', () => {
  assert.throws(() => { reactionSpec.min = 0 })
  assert.equal(validateReaction(.12), .12)
  assert.equal(validateReaction(.25), .25)
})
for (const invalid of [-1, .119999, .250001, NaN, Infinity, '0.2']) {
  test('AR-NC invalid threshold ' + invalid, () => {
    assert.throws(() => reactionAt(1, invalid), RangeError)
  })
}
for (const seed of [-1, 2**32, .5, NaN, Infinity, '42', null]) {
  test('AR-NC invalid seed ' + seed, () => assert.throws(() => seededRandom(seed), RangeError))
}
for (const [seed, expected] of Object.entries(vectors)) {
  test('known words and independent streams ' + seed, () => {
    const a = seededRandom(Number(seed)), b = seededRandom(Number(seed))
    for (const next of [a,b]) assert.deepEqual(expected.map(() => next()*2**32), expected)
  })
}
test('ties share an event time', () => {
  assert.deepEqual([.15,.15].map(t => reactionAt(.18,t).reactionEventTimeSeconds), [.15,.15])
})
test('reject impossible elapsed seconds', () => {
  for (const t of [-1,NaN,Infinity]) assert.throws(() => reactionAt(t,.13))
})
for (const [i,word] of vectors[0].entries()) {
  const threshold = .12 + .13 * (word / 2**32)
  for (const offset of [-1,0,1]) {
    test('lane ' + (i+1) + ' adjacent float offset ' + offset, () => {
      const floats = new Float64Array([threshold])
      const bits = new BigUint64Array(floats.buffer)
      bits[0] += BigInt(offset)
      const elapsed = floats[0]
      const s = reactionAt(elapsed,threshold)
      assert.equal(s.reactionState, offset < 0 ? 'WAITING' : 'REACTED')
      assert.equal(s.reactionEventTimeSeconds, offset < 0 ? null : threshold)
      assert.equal(s.effectiveMovementSeconds, offset > 0 ? elapsed-threshold : 0)
      if (process.env.SHMO_REACTION) console.log(JSON.stringify({
        boundary: i+1, threshold, elapsed, offset, ...s
      }))
    })
  }
}
