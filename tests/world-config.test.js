import test from 'node:test'
import assert from 'node:assert/strict'
import { Box3, Matrix4 } from 'three'
import { WORLD_CONFIG as w, CORRIDOR as c } from '../src/config/world-config.js'
import { createStadium } from '../src/environment/stadium.js'

const close = (actual, expected) => assert.ok(Math.abs(actual - expected) <= 1e-9, `${actual} vs ${expected}`)
const cases = [
  ['metres per unit',w.metersPerUnit,1], ['ground',w.groundY,0],
  ['start reference',w.startX,0], ['finish reference',w.finishX,100],
  ['distance',c.distance,100], ['pre-start',c.minX,-3], ['run-out',c.maxX,117],
  ['reserved length',c.length,120], ['lane count',w.laneCount,8],
  ['nominal lane width',w.laneWidth,1.22], ['width',c.width,9.76],
  ['line width',w.lineWidth,0.05], ['area',c.area,1171.2]
]
cases.forEach(([label, actual, expected],i) =>
  test('SP'+String(i+1).padStart(2,'0')+' '+label, () => close(actual, expected)))
test('SP14 derived boundaries', () => {
  close(c.length, w.preStartLength + c.distance + w.runOutLength)
  close(c.width, c.maxZ - c.minZ)
  close(c.maxZ,9.76)
  close(c.minZ,0)
  close(c.area,(c.maxX-c.minX)*w.laneCount*w.laneWidth)
  close(w.laneWidthTolerance,0.01)
})
test('SP15 valid immutable configuration', () => {
  for (const obj of [w,c]) {
    assert.ok(Object.isFrozen(obj))
    assert.ok(Object.values(obj).every(Number.isFinite))
  }
  assert.ok(Number.isInteger(w.laneCount) && w.laneCount>0 && w.laneWidth>w.lineWidth)
  assert.ok(w.preStartLength>=3 && w.runOutLength>=17 && w.finishX>w.startX)
})

const site = createStadium()
site.updateMatrixWorld(true)
const bounds = name => new Box3().setFromObject(site.getObjectByName(name))
test('G01 ground and envelope', () => {
  close(bounds('ground').max.y,0)
  const all = new Box3().setFromObject(site)
  assert.deepEqual(all.min.toArray(),[-23,-1.2,-88].map(Math.fround))
  assert.deepEqual(all.max.toArray(),[137,22 + Math.fround(2.8) / 2,24])
})
test('G02 track and infield', () => {
  const r = bounds('track')
  // Track vertices use Float32. Compare their stored dimensions separately.
  close(r.min.x,c.minX)
  close(r.max.x,c.maxX)
  close(r.max.y,0)
  close(r.min.y,0)
  assert.ok(Math.abs(r.min.z-c.minZ)<1e-6 && Math.abs(r.max.z-c.maxZ)<1e-6)
  assert.equal(bounds('infield').max.z,-5)
})
test('G03 every instance finite and outside corridor footprint', () => {
  const matrix = new Matrix4()
  for (const obj of site.children) {
    assert.ok(obj.matrixWorld.elements.every(Number.isFinite))
    if (['ground','track'].includes(obj.name)) continue
    assert.ok(obj.isInstancedMesh && obj.count>0)
    obj.geometry.computeBoundingBox()
    for (let i=0;i<obj.count;i++) {
      obj.getMatrixAt(i,matrix)
      assert.ok(matrix.elements.every(Number.isFinite))
      const b = obj.geometry.boundingBox.clone().applyMatrix4(matrix.premultiply(obj.matrixWorld))
      assert.ok(b.max.x<c.minX || b.min.x>c.maxX || b.max.z<c.minZ || b.min.z>c.maxZ, obj.name+' '+i)
    }
  }
})
