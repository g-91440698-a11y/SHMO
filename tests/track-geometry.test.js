import test from 'node:test'
import assert from 'node:assert/strict'
import { Box3, Matrix4, Raycaster, Triangle, Vector3 } from 'three'
import { CORRIDOR as c, WORLD_CONFIG as w } from '../src/config/world-config.js'
import { createStadium } from '../src/environment/stadium.js'

const site = createStadium()
site.updateMatrixWorld(true)
const track = site.getObjectByName('track')
const ground = site.getObjectByName('ground')
const { index, attributes: { position } } = track.geometry
const vertices = Array.from({ length: position.count }, (_, i) =>
  new Vector3().fromBufferAttribute(position, i).applyMatrix4(track.matrixWorld))
const bounds = new Box3().setFromObject(track, true)
const { min, max } = bounds
const size = bounds.getSize(new Vector3())
const center = bounds.getCenter(new Vector3())
// Float32 resolution near Z=9.76. X endpoints are exact integers.
// Propagate the width error along the length for the area check.
const epsilon = 1e-6
function near(actual, expected, tolerance = epsilon) {
  assert.ok(Math.abs(actual - expected) <= tolerance, actual + ' vs ' + expected)
}

test('TRG01 configured corridor', () => {
  assert.ok(Object.isFrozen(w) && Object.isFrozen(c))
  assert.equal(min.x, w.startX - w.preStartLength)
  assert.equal(max.x, w.finishX + w.runOutLength)
  assert.equal(min.z, w.trackMinZ)
  near(size.z, w.laneCount * w.laneWidth)
})
test('TRG02 metric world', () => {
  assert.equal(w.metersPerUnit, 1)
  assert.deepEqual(track.getWorldScale(new Vector3()).toArray(), [1, 1, 1])
})
test('TRG03 race references on surface', () => {
  const hits = [w.startX, w.finishX].map(x =>
    new Raycaster(new Vector3(x, 1, center.z), new Vector3(0, -1, 0)).intersectObject(track)[0].point)
  assert.deepEqual(hits.map(p => p.x), [0, 100])
  assert.equal(hits[0].distanceTo(hits[1]), 100)
})
test('TRG04 pre-start', () => assert.equal(w.startX - min.x, 3))
test('TRG05 run-out', () => assert.equal(max.x - w.finishX, 17))
test('TRG06 min X', () => assert.equal(min.x, -3))
test('TRG07 max X', () => assert.equal(max.x, 117))
test('TRG08 length', () => assert.equal(size.x, 120))
test('TRG09 min Z', () => assert.equal(min.z, 0))
test('TRG10 max Z', () => near(max.z, 9.76))
test('TRG11 width', () => near(size.z, 9.76))
test('TRG12 indexed area and orientation', () => {
  let area = 0
  for (let i = 0; i < index.count; i += 3) {
    const face = new Triangle(...[i, i+1, i+2].map(k => vertices[index.getX(k)]))
    assert.ok(face.getNormal(new Vector3()).y > 0)
    area += face.getArea()
  }
  near(area, 1171.2, size.x * epsilon)
})
test('TRG13 centre X', () => assert.equal(center.x, 57))
test('TRG14 centre Z', () => near(center.z, 4.88))
test('TRG15 flat at ground', () => assert.ok(vertices.every(v => v.y === 0)))
test('TRG16 finite geometry and transforms', () => {
  for (const attr of Object.values(track.geometry.attributes)) assert.ok(attr.array.every(Number.isFinite))
  site.traverse(o => assert.ok(o.matrixWorld.elements.every(Number.isFinite)))
})
test('TRG17 matte terracotta', () => {
  assert.equal(track.material.color.getHex(), 0xb65d47)
  assert.ok(track.material.isMeshStandardMaterial && track.material.roughness >= 0.9)
  assert.equal(track.material.metalness, 0)
})
test('TRG18 single surface and shared ground edges', () => {
  assert.equal(site.getObjectByName('reservation'), undefined)
  for (const v of vertices) {
    const rim = ground.geometry.attributes.position
    assert.ok(Array.from({ length: rim.count }, (_, i) =>
      new Vector3().fromBufferAttribute(rim, i).applyMatrix4(ground.matrixWorld)).some(p => p.equals(v)))
  }
  for (const x of [-2, 0, 57, 100, 116]) for (const z of [0.1, 4, 9.7]) {
    const ray = new Raycaster(new Vector3(x, 1, z), new Vector3(0, -1, 0))
    assert.deepEqual(ray.intersectObject(site).map(hit => hit.object.name), ['track'])
  }
})
test('TRG19 each permanent instance clears measured footprint', () => {
  const matrix = new Matrix4()
  for (const mesh of site.children.filter(o => o.isInstancedMesh)) {
    mesh.geometry.computeBoundingBox()
    for (let i = 0; i < mesh.count; i++) {
      mesh.getMatrixAt(i, matrix)
      const b = mesh.geometry.boundingBox.clone().applyMatrix4(matrix.premultiply(mesh.matrixWorld))
      assert.ok(b.max.x < min.x || b.min.x > max.x || b.max.z < min.z || b.min.z > max.z, mesh.name)
    }
  }
})
test('TRG20 only stadium and plain two-triangle track', () => {
  const names = []
  site.traverse(o => { if (o.isMesh || o.isLine) names.push(o.name) })
  assert.deepEqual(names.sort(), ['canopy','ground','infield','perimeter','seats','supports and towers','terraces','track','trees'])
  assert.equal(position.count, 4)
  assert.deepEqual([...index.array], [0, 1, 2, 0, 2, 3])
  assert.equal(track.material.map, null)
})
