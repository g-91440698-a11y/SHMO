import test from 'node:test'
import assert from 'node:assert/strict'
import { writeFileSync } from 'node:fs'
import { Scene, Matrix4, Box3, Vector3 as V, Triangle, Ray, Raycaster } from 'three'
import { createStadium } from '../src/environment/stadium.js'
import { lanes } from '../src/environment/lanes.js'
import { createTrackMarkings, markings } from '../src/environment/markings.js'
import { createStartingBlocks, blocks } from '../src/environment/starting-blocks.js'

const scene = new Scene(), stadium = createStadium(), paint = createTrackMarkings(), gear = createStartingBlocks()
scene.add(stadium, paint, gear)
scene.updateMatrixWorld(true)
const track = scene.getObjectByName('track'), ground = scene.getObjectByName('ground')
const lengthTolerance = 5e-6
function near(actual, expected, tolerance = lengthTolerance) {
  assert.ok(Number.isFinite(actual) && Math.abs(actual - expected) <= tolerance, [actual, expected, tolerance].join(' / '))
}
function check(values, expected, tolerance) {
  assert.equal(values.length, expected.length)
  values.forEach((v,i) => near(v, expected[i], tolerance))
}
let seq = 0
const verify = (name, fn) => test('DV' + String(++seq).padStart(2,'0') + ' ' + name, fn)
const box = points => new Box3().setFromPoints(points)
const size = b => b.getSize(new V()).toArray()
function read(mesh, i = 0) {
  const m = new Matrix4()
  if (mesh.isInstancedMesh) mesh.getMatrixAt(i,m)
  m.premultiply(mesh.matrixWorld)
  const pos = mesh.geometry.attributes.position
  const points = Array.from({length:pos.count}, (_,j) => new V().fromBufferAttribute(pos,j).applyMatrix4(m))
  return {points, matrix:m.elements, bounds:box(points)}
}
function triangles(mesh, points) {
  const indices = mesh.geometry.index.array
  return Array.from({length:indices.length/3}, (_,i) => new Triangle(...Array.from(indices.slice(i*3,i*3+3), j => points[j])))
}
const normal = t => t.getNormal(new V())
const surface = read(track), base = read(ground), faces = triangles(track,surface.points)
const architecture = stadium.children.filter(m => m.isInstancedMesh).flatMap(m =>
  Array.from({length:m.count}, (_,i) => {
    const {matrix,bounds} = read(m,i)
    return {name:m.name,i,matrix,bounds}
  }))
const clear = b => assert.ok(!b.intersectsBox(surface.bounds))
verify('metric root matrices', () => {
  for (const m of [stadium,track,ground,paint,gear]) assert.ok(m.matrixWorld.equals(new Matrix4()))
})
verify('foundation envelope', () => {
  check(base.bounds.min.toArray(),[-23,-1.2,-88])
  check(base.bounds.max.toArray(),[137,0,24])
})
verify('foundation opening and top area', () => {
  const top = triangles(ground,base.points).filter(t => normal(t).y > .99)
  near(top.reduce((a,t) => a+t.getArea(),0),160*112-1171.2,.0001)
  for (const p of surface.points) assert.ok(base.points.some(q => q.equals(p)))
})
verify('all architecture clear in plan', () => {
  for (const {bounds,matrix} of architecture) {
    assert.ok(matrix.every(Number.isFinite))
    clear(bounds.clone().expandByVector(new V(0,100,0)))
    assert.ok(bounds.min.y >= -lengthTolerance)
  }
})
verify('infield, tiers, seats and canopy on negative Z', () => {
  for (const [name,count] of Object.entries({infield:16,terraces:14,seats:2464,canopy:16})) {
    const group = architecture.filter(a => a.name === name)
    assert.equal(group.length,count)
    assert.ok(group.every(a => a.bounds.max.z <= -5))
  }
})
verify('four tower heads at stadium corners', () => {
  const heads = architecture.filter(a => a.bounds.max.y > 23.39)
  assert.equal(heads.length,4)
  heads.forEach(a => near(a.bounds.max.y,23.4))
})
const {min,max} = surface.bounds
verify('track end coordinates and +X extent', () => check([min.x,max.x,max.x-min.x],[-3,117,120]))
verify('lateral extent and centre', () => {
  check([min.z,max.z],[0,9.76])
  check(surface.bounds.getCenter(new V()).toArray(),[57,0,4.88])
})
verify('ground and upward winding', () => {
  surface.points.forEach(p => near(p.y,0,0))
  faces.forEach(t => near(normal(t).y,1))
})
const area = faces.reduce((a,t) => a+t.getArea(),0)
verify('indexed area', () => near(area,1171.2,.0001))
verify('rectangular terracotta surface', () => {
  assert.equal(track.material.color.getHex(),0xb65d47)
  for (const x of [-3,117]) for (const z of [0,9.76]) assert.ok(surface.points.some(p => p.distanceTo(new V(x,0,z)) < lengthTolerance))
  assert.equal(faces.length,2)
})
verify('single continuous surface through foundation', () => {
  for (let x=-2.91;x<117;x+=.91) for (let z=.03;z<9.76;z+=.28) {
    const hits = new Raycaster(new V(x,2,z),new V(0,-1,0)).intersectObject(stadium).filter(h => h.point.y >= 0)
    assert.deepEqual(hits.map(h => h.object.name),['track'])
  }
})

// Classify indexed pairs by physical footprint, without the production range map.
const ink = read(paint), tris = triangles(paint,ink.points)
const tiles = tris.filter((_,i) => i%2===0).map((t,i) => {
  const u = tris[2*i+1], b = box([t.a,t.b,t.c,u.a,u.b,u.c])
  const colors = Array.from(paint.geometry.index.array.slice(i*6,i*6+6),j =>
    new V().fromBufferAttribute(paint.geometry.attributes.color,j).toArray()).flat()
  return { ...b, dx:b.max.x-b.min.x,dz:b.max.z-b.min.z,area:t.getArea()+u.getArea(),colors }
})
const stripes = tiles.filter(t => t.dx>90).sort((a,b) => a.max.z-b.max.z)
const digits = tiles.filter(t => t.min.x>98 && t.max.x<100)
const black = tiles.filter(t => t.colors[0]===0)
const cross = tiles.filter(t => t.min.z>=0 && t.dx<.051)
verify('indexed coplanar offset layer', () => {
  assert.equal(scene.children.filter(m => m.name==='markings').length,1)
  assert.ok(paint.material.polygonOffset && paint.material.polygonOffsetFactor<0)
  tris.forEach(t => near(normal(t).y,1))
  check([ink.bounds.min.y,ink.bounds.max.y],[0,0],0)
})
verify('solid rectangular tiles with uniform colours', () => {
  for (const t of tiles) {
    near(t.area,t.dx*t.dz,1e-10)
    assert.ok(t.colors.every(c => c===Number(!black.includes(t))))
  }
  assert.equal(tiles.length,18+2+18+digits.length)
})
verify('no stacked paint interiors', () => {
  for (const a of tiles) for (const b of tiles) if (a!==b)
    assert.ok(a.max.x<=b.min.x || b.max.x<=a.min.x || a.max.z<=b.min.z || b.max.z<=a.min.z)
})
verify('nine longitudinal white lines including external inner edge', () => {
  assert.equal(stripes.length,9)
  stripes.forEach((t,i) => check([t.min.z,t.max.z,t.dz,t.colors[0]],[1.22*i-.05,1.22*i,.05,1]))
})
function spans(z) {
  const runs = []
  for (const t of tiles.filter(t => t.min.z<z && z<t.max.z).sort((a,b) => a.min.x-b.min.x)) {
    if (runs.at(-1)?.[1]===t.min.x) runs.at(-1)[1]=t.max.x
    else runs.push([t.min.x,t.max.x])
  }
  return runs
}
verify('unbroken painted longitudinal extents', () => stripes.forEach(t => check(spans(t.max.z-.025).flat(),[-3,100.05])))
verify('eight black finish patches', () => {
  assert.equal(black.length,8)
  black.forEach((t,i) => {
    check([t.min.x,t.dx,t.dz,t.max.z],[100,.02,.05,(i+1)*1.22])
    assert.ok(t.dx<=.02)
  })
})
verify('transverse paint covers full width', () => {
  for (const z of [.01,1.17,2.3,9.75]) assert.ok(cross.some(t => t.min.z<=z && t.max.z>=z))
  for (const x of [.025,100.01,100.035]) near(cross.filter(t => t.min.x<x && x<t.max.x).reduce((s,t)=>s+t.dz,0),9.76)
})
verify('eight lane records and exact measurement references', () => {
  assert.equal(lanes.length,8)
  check([markings.start.farEdgeX,markings.finish.nearEdgeX],[0,100],0)
})
const measured = stripes.slice(1).map((t,i) => {
  const lo = stripes[i].max.z, hi = t.max.z, z = (lo+hi)/2
  const glyph = digits.filter(p => p.min.z>lo && p.max.z<hi)
  const bounds = box(glyph.flatMap(p => [p.min,p.max]))
  const rows = Array.from({length:5},(_,r) => [z-.2,z,z+.2].reduce((n,y) =>
    n*2+Number(glyph.some(p => p.min.x<99.4-r*.2 && p.max.x>99.4-r*.2 && p.min.z<y && p.max.z>y)),0)).join('')
  return {id:i+1,lo,hi,z,width:hi-lo,bounds,rows}
})
const races = measured.map(({id,z}) => {
  const [[start,sEnd],[finish,fEnd]] = spans(z).filter(([x]) => x<1 || x>=100)
  return {id,z,start,sEnd,finish,fEnd,distance:finish-start,deviation:finish-start-100}
})
for (const [i,l] of measured.entries()) {
  verify('lane '+l.id+' right-inclusive width, centre and digit', () => {
    const def=lanes[i]
    check([l.lo,l.hi,l.z,l.width],[i*1.22,l.id*1.22,.61+i*1.22,1.22])
    check([def.laneId,def.minZ,def.maxZ,def.centerZ,def.rightLineMinZ],[l.id,l.lo,l.hi,l.z,stripes[l.id].min.z])
    near(l.width,1.22,.01)
    check(size(l.bounds),[1,0,.6])
    check([l.bounds.getCenter(new V()).z,100-l.bounds.max.x],[l.z,.5])
    assert.equal(l.rows,['26227','71747','71717','55711','74717','74757','71222','75757'][i])
  })
  verify('lane '+l.id+' centre cut and edge distance', () => {
    const {start,sEnd,finish,fEnd,distance} = races[i]
    near(fEnd,100.05,2**-18)
    assert.equal(fEnd,Math.fround(100.05))
    check([start,finish,distance],[0,100,100],0)
    check([sEnd-start,fEnd-finish,start-min.x,max.x-finish],[.05,.05,3,17])
  })
}

const assemblies = [], contacts = []
verify('single instanced equipment batch', () => {
  assert.ok(gear.isInstancedMesh && gear.material.vertexColors)
  assert.equal(gear.count,8)
  assert.equal(blocks.length,8)
})
for (const [i,l] of measured.entries()) {
  const {points,matrix,bounds} = read(gear,i)
  const parts = gear.geometry.userData.parts
  const part = name => points.slice(parts[name].first,parts[name].end)
  const boxes = Object.fromEntries(Object.keys(parts).map(k => [k,box(part(k))]))
  const rail = boxes.rail
  const gaps = [races[i].start-bounds.max.x,bounds.min.x-min.x,bounds.min.z-l.lo,l.hi-bounds.max.z]
  if (i) gaps.push(bounds.min.z-assemblies[i-1].bounds.max.z)
  assemblies.push({id:l.id,matrix,bounds,gaps,boxes})
  verify('assembly '+l.id+' fit, grounding and connected components', () => {
    check(matrix,new Matrix4().makeTranslation(0,0,l.z).elements)
    check(size(rail),[.9,.049,.07])
    near(rail.getCenter(new V()).z,l.z)
    // Pivot ends extend 79 mm each way from the 113 mm offset.
    check(gaps.slice(0,4),[.2,1.9,.418,.418])
    assert.ok(gaps.every(d => d>0))
    if (i) near(gaps[4],.836)
    near(bounds.min.y,0,0)
    for (const k of ['rail','base1','base-1','frontShoe','rearShoe']) near(boxes[k].min.y,0,0)
    const linked = [rail]
    for (const b of linked) for (const other of Object.values(boxes))
      if (!linked.includes(other) && b.clone().expandByScalar(lengthTolerance).intersectsBox(other)) linked.push(other)
    assert.equal(linked.length,Object.keys(parts).length)
    const slots = Object.keys(parts).filter(k => k.startsWith('slot')).map(k => boxes[k].getCenter(new V()).x).sort((a,b)=>a-b)
    assert.equal(slots.length,23)
    slots.slice(1).forEach((x,j) => near(x-slots[j],.03))
  })
  for (const key of ['front','rear']) {
    const front = key==='front', meta=blocks[i][key], angle=front?45:60
    const centre = new V(...meta.center), n = new V(...meta.normal)
    const ray = new Ray(centre.clone().addScaledVector(n,.01),n.clone().negate())
    const range = parts[key+'Pad']
    const hits = triangles(gear,points).flatMap((t,j) => {
      const idx = gear.geometry.index.getX(3*j)
      if (idx<range.first || idx>=range.end) return []
      const hit = ray.intersectTriangle(t.a,t.b,t.c,true,new V())
      return hit ? [{hit,n:normal(t)}] : []
    })
    const actual = hits[0]?.n ?? new V()
    const slope = Math.atan2(actual.x,actual.y)
    const axis = new V(actual.y,-actual.x,0)
    const projected = box([...part(key+'Pad'),...part(key+'Plate')].map(p => new V(p.dot(axis),p.dot(actual),p.z)))
    const midpoint = projected.getCenter(new V())
    const contact = axis.clone().multiplyScalar(midpoint.x).addScaledVector(actual,projected.max.y)
    contact.z = midpoint.z
    contacts.push({lane:l.id,key,meta,hits,contact,dimensions:size(projected),degrees:slope*180/Math.PI})
    verify('lane '+l.id+' '+key+' measured pad face and basis', () => {
      assert.equal(blocks[i].laneId,l.id)
      assert.equal(meta.foot,front?'left':'right')
      assert.ok(Object.isFrozen(meta) && Object.values(meta).every(Object.isFrozen))
      assert.ok(hits.length && actual.x>0 && actual.y>0)
      near(slope,angle*Math.PI/180,1e-6)
      near(meta.angle,angle,0)
      check(size(projected),[.18,.02,.14])
      check([contact.x,contact.z],[front?-.48:-.78,l.z+(front?-.113:.113)])
      near(contact.distanceTo(centre),0)
      near(hits[0].hit.distanceTo(centre),0)
      const first = new Raycaster(ray.origin,ray.direction).intersectObject(gear)[0]
      assert.equal(first.instanceId,i)
      near(first.point.distanceTo(centre),0)
      assert.ok(first.face.a >= range.first && first.face.a < range.end)
      near(n.length(),1,1e-12)
      check(meta.normal,actual.toArray(),1e-6)
      check(meta.tangent,axis.toArray(),1e-6)
      check(meta.across,axis.clone().cross(actual).toArray(),1e-6)
      check(meta.matrix,new Matrix4().makeBasis(axis,actual,new V(0,0,1)).setPosition(contact).elements)
    })
  }
}
verify('integrated static scope', () => {
  assert.equal(contacts.length,16)
  assert.deepEqual(scene.children,[stadium,paint,gear])
  scene.traverse(o => assert.ok(!o.isSkinnedMesh && !o.animations.length && !o.isAudio))
})
verify('reject wrong units', () => assert.throws(() => near(122,1.22)))
verify('reject nonfinite transformed coordinate', () => assert.throws(() => check([0,NaN],[0,0])))
verify('reject displaced finish edge', () => assert.throws(() => near(100.025,100)))
verify('reject isolated corridor intrusion', () => assert.throws(() => clear(new Box3(new V(1,-1,1),new V(2,1,2)))))
if (process.env.SHMO_DV_EXPORT === '1') {
  const evidence = {
    'world-geometry':{base,architecture}, 'track-dimensions':{surface,faces,area},
    'lane-dimensions': measured, 'marking-dimensions':{tiles,ink,indices:[...paint.geometry.index.array]},
    'race-distances': races, 'starting-block-dimensions':assemblies, 'footplate-contacts':contacts,
    'integrated-spatial-checks':{checks:seq,track:surface.bounds,paint:ink.bounds,assemblies:assemblies.map(a => a.gaps),architectureCount:architecture.length}
  }
  for (const [name,value] of Object.entries(evidence))
    writeFileSync('docs/checkpoints/CP02.06/'+name+'.json',JSON.stringify(value),{flag:'wx'})
}
