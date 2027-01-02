import test from 'node:test'
import assert from 'node:assert/strict'
import { Box3, Vector3 } from 'three'
import { WORLD_CONFIG as w, CORRIDOR as c } from '../src/config/world-config.js'
import { createStadium } from '../src/environment/stadium.js'
import {
  lanes, createLaneDefinitions, getLaneById, getLaneAtZ, getLaneCenterPosition
} from '../src/environment/lanes.js'

const site = createStadium()
site.updateMatrixWorld(true)
const track = site.getObjectByName('track')
const surface = new Box3().setFromObject(track)
const field = new Box3().setFromObject(site.getObjectByName('infield'))
const first = lanes[0]
const last = lanes.at(-1)
const forward = new Vector3().subVectors(first.finishCenter, first.startCenter).normalize()
const up = new Vector3().fromBufferAttribute(track.geometry.attributes.normal, 0)
const right = forward.clone().cross(up)
const centers = [0.61, 1.83, 3.05, 4.27, 5.49, 6.71, 7.93, 9.15]
const edges = [0, 1.22, 2.44, 3.66, 4.88, 6.10, 7.32, 8.54, 9.76]
const near = (a, b) => assert.ok(Math.abs(a - b) <= 1e-6, a + ' vs ' + b)
const invalid = [NaN, Infinity, -Infinity, null, undefined, '1', true, {}, [1], 1n]

test('LNG01 configuration', () => {
  assert.equal(lanes.length, w.laneCount)
  assert.equal(first.minZ, w.trackMinZ)
  lanes.forEach(l => assert.equal(l.nominalWidth, w.laneWidth))
  assert.deepEqual(createLaneDefinitions(), lanes)
})
test('LNG02 metric scale', () => {
  assert.equal(w.metersPerUnit, 1)
  assert.ok(track.getWorldScale(new Vector3()).equals(new Vector3(1, 1, 1)))
})
test('LNG03 running direction', () => assert.ok(forward.equals(new Vector3(1, 0, 0))))
test('LNG04 track up', () => assert.ok(up.equals(new Vector3(0, 1, 0))))
test('LNG05 lateral directions', () => {
  assert.ok(right.equals(new Vector3(0, 0, 1)))
  assert.ok(up.clone().cross(forward).equals(new Vector3(0, 0, -1)))
})
test('LNG06 infield left', () => {
  assert.ok(field.max.z < surface.min.z)
  assert.ok(field.getCenter(new Vector3()).sub(surface.getCenter(new Vector3())).dot(right) < 0)
})
const distances = lanes.map(l => field.distanceToPoint(new Vector3().copy(l.startCenter)))
test('LNG07 innermost', () => assert.equal(distances.indexOf(Math.min(...distances)), 0))
test('LNG08 outermost', () => assert.equal(distances.indexOf(Math.max(...distances)), 7))
test('LNG09 lane count', () => assert.equal(lanes.length, 8))
test('LNG10 sequential IDs', () => lanes.forEach((l, i) => {
  assert.equal(l.laneId, i + 1)
  assert.equal(getLaneById(i + 1), l)
}))
test('LNG11 nominal widths', () => lanes.forEach(l => {
  assert.equal(l.nominalWidth, 1.22)
  near(l.maxZ - l.minZ, l.nominalWidth)
}))
test('LNG12 complete union', () => {
  near(lanes.reduce((sum, l) => sum + l.maxZ - l.minZ, 0), 9.76)
  near(last.maxZ - first.minZ, surface.max.z - surface.min.z)
})
test('LNG13 inner edge', () => assert.equal(first.minZ, 0))
test('LNG14 outer edge', () => assert.equal(last.maxZ, 9.76))
test('LNG15 contiguous', () => lanes.slice(1).forEach((l, i) => assert.equal(l.minZ, lanes[i].maxZ)))
test('LNG16 disjoint interiors', () => lanes.forEach((l, i) =>
  lanes.slice(i + 1).forEach(other => assert.ok(l.maxZ <= other.minZ))))
test('LNG17 centre positions', () => lanes.forEach((l, i) => {
  assert.equal(l.centerZ, centers[i])
  assert.deepEqual(getLaneCenterPosition(l.laneId, 42), { x: 42, y: 0, z: centers[i] })
}))
test('LNG18 full extent', () => lanes.forEach(l => {
  assert.deepEqual([l.surfaceMinX, l.surfaceMaxX], [-3, 117])
  for (const x of [surface.min.x, surface.max.x]) assert.equal(getLaneCenterPosition(l.laneId, x).x, x)
}))
test('LNG19 race range', () => lanes.forEach(l =>
  assert.deepEqual([l.raceStartX, l.raceFinishX, l.raceDistance], [0, 100, 100])))
test('LNG20 ground', () => lanes.forEach(l => {
  assert.equal(l.surfaceY, 0)
  assert.equal(l.surfaceY, surface.max.y)
}))
test('LNG21 starts', () => lanes.forEach((l, i) =>
  assert.deepEqual(l.startCenter, { x: 0, y: 0, z: centers[i] })))
test('LNG22 finishes', () => lanes.forEach((l, i) =>
  assert.deepEqual(l.finishCenter, { x: 100, y: 0, z: centers[i] })))
test('LNG23 boundary metadata', () => lanes.forEach((l, i) => {
  assert.equal(l.leftBoundaryZ, edges[i])
  assert.equal(l.rightBoundaryZ, edges[i+1])
  assert.equal(l.rightLineMaxZ, l.rightBoundaryZ)
  near(l.rightLineCenterZ, l.maxZ - w.lineWidth / 2)
}))
test('LNG24 marking width', () => lanes.forEach(l => near(l.rightLineMaxZ - l.rightLineMinZ, 0.05)))
test('LNG25 marking inside', () => lanes.forEach(l =>
  assert.ok(l.minZ < l.rightLineMinZ && l.rightLineMinZ < l.rightLineCenterZ &&
    l.rightLineCenterZ < l.rightLineMaxZ && l.rightLineMaxZ === l.maxZ)))
test('LNG26 interior lookup', () => lanes.forEach(l => {
  for (const z of [l.centerZ, l.rightLineCenterZ]) assert.equal(getLaneAtZ(z), l)
}))
test('LNG27 exact edges', () => edges.forEach((z, i) =>
  assert.equal(getLaneAtZ(z), lanes[i] ?? last)))
// Adjacent representable doubles on each side of a non-negative edge.
function adjacent(z, step) {
  if (!z) return Number(step) * Number.MIN_VALUE
  const value = new Float64Array([z])
  const bits = new BigUint64Array(value.buffer)
  bits[0] += step
  return value[0]
}
test('LNG28 adjacent values', () => edges.forEach((z, i) => {
  assert.equal(getLaneAtZ(adjacent(z, -1n)), lanes[i-1] ?? null)
  assert.equal(getLaneAtZ(adjacent(z, 1n)), lanes[i] ?? null)
}))
test('LNG29 invalid IDs', () => {
  for (const id of [...invalid, -1, 0, 1.2, 9]) {
    assert.equal(getLaneById(id), null)
    assert.equal(getLaneCenterPosition(id, 50), null)
  }
})
test('LNG30 invalid coordinates', () => {
  for (const z of [...invalid, -1, 10]) assert.equal(getLaneAtZ(z), null)
  for (const x of [...invalid, c.minX - 1, c.maxX + 1]) assert.equal(getLaneCenterPosition(1, x), null)
})
test('LNG31 frozen records', () => {
  for (const l of lanes) for (const obj of [lanes, l, l.startCenter, l.finishCenter]) assert.ok(Object.isFrozen(obj))
  assert.throws(() => { first.startCenter.z = 0 }, TypeError)
})
test('LNG32 original continuous surface', () => {
  assert.equal(site.children.length, 9)
  assert.equal(track.geometry.attributes.position.count, 4)
  assert.equal(track.geometry.index.count, 6)
  assert.equal(track.material.color.getHex(), 0xb65d47)
  near(surface.min.z, first.minZ)
  near(surface.max.z, last.maxZ)
})
