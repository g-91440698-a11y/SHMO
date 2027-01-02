import test from 'node:test'
import assert from 'node:assert/strict'
import { Box3, Raycaster, Scene, Vector3 } from 'three'
import { WORLD_CONFIG as w, CORRIDOR as c } from '../src/config/world-config.js'
import { lanes } from '../src/environment/lanes.js'
import { createStadium } from '../src/environment/stadium.js'
import {
  markings as m, createMarkingDefinitions, createTrackMarkings, disposeTrackMarkings,
  getStartLineDefinition, getFinishLineDefinition, getLaneMarkingDefinitions
} from '../src/environment/markings.js'

const site = createStadium()
const paint = createTrackMarkings()
const scene = new Scene()
scene.add(site, paint)
scene.updateMatrixWorld(true)
const { position, color } = paint.geometry.attributes
const ranges = paint.userData.ranges
const near = (a,b) => assert.ok(Math.abs(a-b) <= 1e-6, a + ' vs ' + b)
function bounds(name) {
  const { first, end } = ranges[name]
  const box = new Box3()
  for (let i = first; i < end; i++) box.expandByPoint(new Vector3().fromBufferAttribute(position, i))
  return box
}
function hits(x, z, object = paint) {
  return new Raycaster(new Vector3(x, 1, z), new Vector3(0, -1, 0)).intersectObject(object)
}
const start = bounds('start')
const finish = bounds('finish')
const every = fn => lanes.forEach((lane,i) => fn(lane, m.right[i], bounds('right' + lane.laneId)))
const { start: s, finish: f } = m

test('MK01 shared API and reproducible configuration', () => {
  assert.deepEqual(createMarkingDefinitions(), m)
  assert.equal(getStartLineDefinition(), s)
  assert.equal(getFinishLineDefinition(), f)
  assert.equal(getLaneMarkingDefinitions(), m.right)
  assert.equal(m.y, w.groundY)
})
test('MK02 immutable nested records', () => {
  for (const obj of [m,s,f,f.plane,m.inner,m.right,m.numbers,...m.right,...m.numbers]) assert.ok(Object.isFrozen(obj))
  assert.throws(() => { f.plane.x = 101 }, TypeError)
})
test('MK03 eight right stripes', () => {
  assert.equal(m.right.length, 8)
  assert.equal(Object.keys(ranges).filter(k => k.startsWith('right')).length, 8)
})
test('MK04 nominal 50 mm', () => every((l,r) => near(r.maxZ-r.minZ, 0.05)))
test('MK05 lateral placement', () => every((l,r) => {
  assert.equal(r.minZ, l.rightLineMinZ)
  assert.equal(r.maxZ, l.maxZ)
  assert.ok(r.minZ > l.minZ)
}))
test('MK06 centres', () => assert.deepEqual(m.right.map(r => r.centerZ),
  [1.195,2.415,3.635,4.855,6.075,7.295,8.515,9.735]))
test('MK07 unique outside stripe', () => {
  assert.deepEqual(m.right.filter(r => r.outer).map(r => r.laneId), [8])
  assert.equal(hits(45, 9.735).length, 1)
  assert.equal(hits(45, 9.77).length, 0)
})
test('MK08 inner line entirely outside lane 1', () => {
  assert.deepEqual([m.inner.minZ, m.inner.maxZ], [-0.05, 0])
  near(bounds('inner').min.z, -0.05)
  assert.equal(bounds('inner').max.z, lanes[0].minZ)
})
test('MK09 existing foundation supports inside stripe', () => {
  for (const x of [-2, 38, 100]) near(hits(x,-0.025,site.getObjectByName('ground'))[0].point.y,0)
})
test('MK10 lane widths including paint', () => every((l,r) => near(r.minZ-l.minZ+w.lineWidth,1.22)))
test('MK11 total width excludes inside stripe', () => near(m.right.at(-1).maxZ-m.inner.maxZ,9.76))
test('MK12 start bounds', () => assert.deepEqual([s.minX,s.centerX,s.maxX],[0,0.025,0.05]))
test('MK13 finish bounds', () => assert.deepEqual([f.minX,f.centerX,f.maxX],[100,100.025,100.05]))
test('MK14 far start edge', () => assert.equal(s.farEdgeX, Math.min(s.minX,s.maxX)))
test('MK15 near finish edge', () => assert.equal(f.nearEdgeX, Math.min(f.minX,f.maxX)))
test('MK16 exact reference distance', () => {
  assert.equal(f.nearEdgeX-s.farEdgeX,100)
  assert.equal(m.distance,c.distance)
})
test('MK17 vertical plane independent of centre', () => {
  assert.deepEqual(f.plane,{axis:'x',x:100})
  assert.notEqual(f.plane.x,f.centerX)
})
test('MK18 paint perpendicular across all lanes', () => {
  for (const line of [s,f]) {
    assert.equal(line.minZ,c.minZ)
    assert.equal(line.maxZ,c.maxZ)
    near(line.maxX-line.minX,w.lineWidth)
  }
})
test('MK19 approach and finish extent', () => {
  for (const r of [m.inner,...m.right]) assert.deepEqual([r.minX,r.maxX],[-3,100.05])
})
test('MK20 unpainted run-out', () => {
  for (const r of [m.inner,...m.right]) assert.equal(hits(100.1,r.centerZ).length,0)
})
test('MK21 measured start mesh', () => {
  assert.equal(start.min.x,0)
  near(start.max.x,0.05)
})
test('MK22 measured finish mesh uses nearest Float32 endpoint', () => {
  assert.equal(finish.min.x,100)
  assert.equal(finish.max.x,Math.fround(100.05))
  // Half an ULP in [64,128). Only the far paint edge needs this allowance.
  assert.ok(Math.abs(finish.max.x-f.maxX) <= 2**-18)
})
test('MK23 actual mesh race distance', () => assert.equal(finish.min.x-start.min.x,100))
test('MK24 transverse mesh spans', () => {
  for (const b of [start,finish]) {
    near(b.min.z,0)
    near(b.max.z,9.76)
  }
})
test('MK25 measured separator widths', () => every((l,r,b) => near(b.max.z-b.min.z,0.05)))
test('MK26 measured positions', () => every((l,r,b) => {
  near(b.min.z,l.rightLineMinZ)
  near(b.max.z,l.maxZ)
  near((b.min.z+b.max.z)/2,r.centerZ)
}))
test('MK27 paint through transverse joins', () => every((l,r,b) => {
  assert.equal(b.min.x,-3)
  for (const x of [-2,0.024,0.051,50,99.999,100.01,100.049]) assert.ok(hits(x,r.centerZ).length)
}))
test('MK28 flat and finite geometry', () => {
  assert.ok(position.array.every(Number.isFinite))
  for (let i=0;i<position.count;i++) assert.equal(position.getY(i),0)
})
test('MK29 eight distinct stencils', () => {
  assert.deepEqual(m.numbers.map(n => n.laneId), lanes.map(l => l.laneId))
  assert.equal(Object.keys(ranges).filter(k => k.startsWith('number')).length,8)
})
test('MK30 stencil dimensions and centring', () => every(l => {
  const b=bounds('number'+l.laneId)
  near(b.max.x-b.min.x,1)
  near(b.max.z-b.min.z,0.6)
  near(b.getCenter(new Vector3()).z,l.centerZ)
}))
test('MK31 numbers clear of stripes and finish', () => every(l => {
  const b=bounds('number'+l.laneId)
  assert.ok(b.min.z>l.minZ && b.max.z<l.rightLineMinZ)
  assert.equal(b.max.x,99.5)
  assert.equal(b.min.x,98.5)
}))
test('MK32 digit 2 reads forward with upper stroke on right', () => {
  const z=lanes[1].centerZ
  assert.ok(hits(99.2,z+0.2).length && hits(98.8,z-0.2).length)
  assert.equal(hits(99.2,z-0.2).length + hits(98.8,z+0.2).length,0)
})
test('MK33 black intersections confined to leading 20 mm', () => {
  let black=0
  for(let i=0;i<position.count;i++) {
    if(color.getX(i)!==0) continue
    black++
    assert.ok(position.getX(i)>=100 && position.getX(i)<=Math.fround(100.02))
    assert.ok(m.right.some(r=>position.getZ(i)>=Math.fround(r.minZ) && position.getZ(i)<=Math.fround(r.maxZ)))
  }
  assert.equal(black,32)
})
test('MK34 white base paint and offset', () => {
  assert.ok(paint.material.polygonOffset && paint.material.polygonOffsetFactor<0)
  assert.equal(paint.material.color.getHex(),0xffffff)
  assert.ok(paint.material.vertexColors)
  for(let i=0;i<ranges.finish.first;i++) assert.deepEqual([color.getX(i),color.getY(i),color.getZ(i)],[1,1,1])
})
test('MK35 release material and geometry', () => {
  const copy=createTrackMarkings()
  scene.add(copy)
  const events=[]
  for(const obj of [copy.material,copy.geometry]) obj.addEventListener('dispose',()=>events.push(obj))
  disposeTrackMarkings(copy)
  assert.equal(copy.parent,null)
  assert.equal(new Set(events).size,2)
})
test('MK36 stadium and track remain independent', () => {
  assert.equal(site.children.length,9)
  const t=site.getObjectByName('track')
  assert.equal(t.material.color.getHex(),0xb65d47)
  assert.equal(t.geometry.index.count,6)
  assert.equal(new Box3().setFromObject(t).max.x,117)
})
test('MK37 only one extra paint batch, no blocks or athletes', () => {
  assert.deepEqual(scene.children.map(o=>o.name),[site.name,'markings'])
  assert.equal(paint.children.length,0)
  assert.equal(paint.geometry.groups.length,0)
  assert.equal(paint.material.map,null)
})
test('MK38 nondegenerate upward triangles', () => {
  const index=paint.geometry.index.array
  for(let i=0;i<index.length;i+=3) {
    const [a,b,d]=Array.from(index.slice(i,i+3),j=>new Vector3().fromBufferAttribute(position,j))
    assert.ok(b.sub(a).cross(d.sub(a)).y>0)
  }
})
