import test from 'node:test'
import assert from 'node:assert/strict'
import { Box3, Matrix4, Raycaster, Scene, Vector3 } from 'three'
import { WORLD_CONFIG as w, CORRIDOR as c } from '../src/config/world-config.js'
import { createStadium } from '../src/environment/stadium.js'
import { lanes } from '../src/environment/lanes.js'
import { markings, createTrackMarkings } from '../src/environment/markings.js'
import {
  blocks, specs, createStartingBlocks, createStartingBlockDefinitions, createStartingBlockSpecifications,
  disposeStartingBlocks, getStartingBlockDefinition, getFootplateContactMetadata, validateStartingBlockPlacement
} from '../src/environment/starting-blocks.js'

const mesh = createStartingBlocks()
const stadium = createStadium()
const paint = createTrackMarkings()
const scene = new Scene()
scene.add(stadium, paint, mesh)
scene.updateMatrixWorld(true)
const { position, normal } = mesh.geometry.attributes
const parts = mesh.geometry.userData.parts
const results = validateStartingBlockPlacement(mesh)
const keys = ['front', 'rear']
const vector = a => new Vector3(...a)
const near = (a,b) => assert.ok(Math.abs(a-b) <= 1e-6, a+' vs '+b)
function transform(i) {
  const m = new Matrix4()
  mesh.getMatrixAt(i,m)
  return m.premultiply(mesh.matrixWorld)
}
function points(name,i=0) {
  const {first,end} = parts[name]
  const matrix = transform(i)
  return Array.from({length:end-first}, (_,j) =>
    new Vector3().fromBufferAttribute(position,first+j).applyMatrix4(matrix))
}
const bounds = (name,i) => new Box3().setFromPoints(points(name,i))
const center = (name,i) => bounds(name,i).getCenter(new Vector3())
function eachPad(check) {
  blocks.forEach((b,i) => keys.forEach(key => check(b[key], key, i)))
}
function contactHit(p,i) {
  const n = vector(p.normal)
  return new Raycaster(vector(p.center).addScaledVector(n,0.01),n.negate(),0,0.02)
    .intersectObject(mesh).find(hit=>hit.instanceId===i)
}

test('SB01 deep frozen equipment defaults', () => {
  for (const obj of [specs,...Object.values(specs)]) assert.ok(Object.isFrozen(obj))
  assert.throws(()=>{ specs.front.x=0 },TypeError)
})
test('SB02 positive rail, pedal and tread dimensions', () => {
  for (const v of [...Object.values(specs.rail),...Object.values(specs.plate)]) assert.ok(Number.isFinite(v)&&v>0)
  assert.ok(specs.plate.tread<specs.plate.thickness)
})
test('SB03 fresh reproducible definitions', () => {
  assert.deepEqual(createStartingBlockSpecifications(),specs)
  assert.deepEqual(createStartingBlockDefinitions(),blocks)
})
test('SB04 exactly eight independent instances', () => {
  assert.equal(mesh.count,8)
  assert.equal(new Set(blocks.map(b=>b.origin[2])).size,8)
})
test('SB05 lane assignment and lookup', () => lanes.forEach((l,i)=>{
  assert.equal(getStartingBlockDefinition(l.laneId),blocks[i])
  assert.equal(blocks[i].laneId,i+1)
}))
test('SB06 measured rail centres', () => [0.61,1.83,3.05,4.27,5.49,6.71,7.93,9.15]
  .forEach((z,i)=>near(center('rail',i).z,z)))
test('SB07 one central rail per instance', () =>
  assert.equal(Object.keys(parts).filter(n=>n==='rail').length*mesh.count,8))
test('SB08 two steel plates per instance', () =>
  assert.equal(Object.keys(parts).filter(n=>n.endsWith('Plate')).length*mesh.count,16))
test('SB09 rail size measured from vertices', () => {
  const size=bounds('rail').getSize(new Vector3())
  near(size.x,0.9)
  near(size.y,0.049)
  near(size.z,0.07)
})
test('SB10 actual forward rail orientation', () => blocks.forEach((b,i)=>{
  const axis=new Vector3(1,0,0).transformDirection(transform(i))
  assert.deepEqual(axis.toArray(),b.forward)
  assert.equal(axis.x,1)
}))
test('SB11 measured pedal stagger', () => blocks.forEach((b,i)=>{
  near(center('frontPad',i).x-center('rearPad',i).x,
    0.30-(b.front.normal[0]-b.rear.normal[0])*specs.plate.tread/2)
}))
test('SB12 left front right rear', () => blocks.forEach((b,i)=>{
  near(center('frontPlate',i).z-lanes[i].centerZ,-0.113)
  near(center('rearPlate',i).z-lanes[i].centerZ,0.113)
  assert.deepEqual([b.front.foot,b.rear.foot],['left','right'])
}))
test('SB13 measured pad inclination', () => eachPad((p,k,i)=>{
  const hit=contactHit(p,i)
  const expected = k === 'front' ? 45 : 60
  assert.equal(p.angle,expected)
  // A 0.18 m edge reconstructed from Float32 vertices below 1 m has
  // endpoint uncertainty below 6e-8 m per axis. Compare in radians.
  assert.ok(Math.abs(Math.acos(hit.face.normal.y) - expected*Math.PI/180) <= 1e-6)
}))
test('SB14 plate length width thickness in contact frame', () => eachPad((p,k,i)=>{
  const inv=new Matrix4().fromArray(p.matrix).invert()
  const local=[...points(k+'Plate',i),...points(k+'Pad',i)].map(v=>v.applyMatrix4(inv))
  const size=new Box3().setFromPoints(local).getSize(new Vector3())
  near(size.x,0.18)
  near(size.z,0.14)
  near(size.y,0.02)
}))
test('SB15 inclined surfaces face forward and up', () => eachPad((p,k,i)=>{
  const n=contactHit(p,i).face.normal
  assert.ok(n.x>0 && n.y>0 && Math.abs(n.z)<1e-6)
}))
test('SB16 staggered supports engage rail and shoes', () => keys.forEach(k=>{
  const clamp=bounds(k+'Clamp')
  assert.ok(clamp.intersectsBox(bounds('rail')))
  assert.ok(clamp.intersectsBox(bounds(k+'Shoe')))
}))
test('SB17 paired struts connect backing to shoe', () => keys.forEach(k=>{
  for(const side of [-1,1]){
    const strut=bounds(k+'Brace'+side)
    assert.ok(strut.intersectsBox(bounds(k+'Plate')) && strut.intersectsBox(bounds(k+'Shoe')))
  }
}))
test('SB18 rail pitch and usable stations', () => {
  assert.equal(Object.keys(parts).filter(n=>n.startsWith('slot')).length,23)
  for(let j=-10;j<=11;j++) near(center('slot'+j).x-center('slot'+(j-1)).x,0.03)
  near(center('slot5').x,blocks[0].front.x)
  near(center('slot-5').x,blocks[0].rear.x)
})
test('SB19 raised grip pattern on both pads', () => eachPad((p,k,i)=>{
  const inv=new Matrix4().fromArray(p.matrix).invert()
  for(const j of [-4,-1,1,4]){
    const box=new Box3().setFromPoints(points(k+'Grip'+j,i).map(v=>v.applyMatrix4(inv)))
    near(box.min.y,0)
    near(box.max.y,0.002)
    assert.ok(box.min.z > -0.07 && box.max.z < 0.07)
  }
}))
test('SB20 independent world bounds for all eight', () => results.forEach((r,i)=>{
  const box=new Box3().setFromPoints(Object.keys(parts).flatMap(k=>points(k,i)))
  assert.deepEqual(box.min.toArray(),r.min)
  assert.deepEqual(box.max.toArray(),r.max)
  assert.ok(r.valid)
}))
test('SB21 within pre-start', () => results.forEach(r=>{
  assert.ok(r.min[0]>c.minX && r.max[0]<w.startX)
  near(r.gaps.back,1.9)
}))
test('SB22 positive start edge clearance', () => results.forEach(r=>near(markings.start.farEdgeX-r.max[0],0.2)))
test('SB23 no paint intersection', () => {
  const pos=paint.geometry.attributes.position
  const {first,end}=paint.userData.ranges.start
  for(let j=first;j<end;j++) assert.ok(results.every(r=>r.max[0]<pos.getX(j)))
})
test('SB24 lane containment including stripe clearance', () => results.forEach((r,i)=>{
  assert.ok(r.min[2]>lanes[i].minZ && r.max[2]<lanes[i].rightLineMinZ)
  near(r.gaps.left,0.418)
  near(r.gaps.right,0.418)
}))
test('SB25 adjacent separation', () => results.slice(1).forEach((r,i)=>near(r.min[2]-results[i].max[2],0.836)))
test('SB26 ground supports on track plane', () => {
  for(const k of ['rail','base-1','base1','frontShoe','rearShoe']) assert.equal(bounds(k).min.y,w.groundY)
})
test('SB27 no penetration across all vertices', () => {
  for(let i=0;i<position.count;i++) assert.ok(position.getY(i)>=0)
})
test('SB28 ground pads rest on actual track', () => blocks.forEach((b,i)=>{
  for(const name of ['base-1','base1','frontShoe','rearShoe']){
    const hit=new Raycaster(center(name,i),new Vector3(0,-1,0)).intersectObject(stadium.getObjectByName('track'))[0]
    near(hit.point.y,bounds(name,i).min.y)
  }
}))
test('SB29 finite buffers and transforms', () => {
  for(const attr of Object.values(mesh.geometry.attributes)) assert.ok(attr.array.every(Number.isFinite))
  assert.ok(mesh.instanceMatrix.array.every(Number.isFinite))
})
test('SB30 valid nondegenerate indexed triangles', () => {
  const idx=mesh.geometry.index.array
  for(let j=0;j<idx.length;j+=3){
    const [a,b,d]=Array.from(idx.slice(j,j+3),i=>new Vector3().fromBufferAttribute(position,i))
    assert.ok(b.sub(a).cross(d.sub(a)).length()>1e-9)
  }
})
test('SB31 finite normalized vertex normals', () => {
  for(let j=0;j<normal.count;j++) near(new Vector3().fromBufferAttribute(normal,j).length(),1)
})
test('SB32 contact centres hit actual rubber surfaces', () => eachPad((p,k,i)=>{
  const hit=contactHit(p,i)
  const {first,end}=parts[k+'Pad']
  assert.ok(hit.face.a>=first && hit.face.a<end)
  near(hit.point.distanceTo(vector(p.center)),0)
}))
test('SB33 metadata normals match triangle normals', () => eachPad((p,k,i)=>{
  near(vector(p.normal).length(),1)
  near(vector(p.normal).distanceTo(contactHit(p,i).face.normal),0)
}))
test('SB34 orthonormal contact basis', () => eachPad(p=>{
  const t=vector(p.tangent), n=vector(p.normal)
  near(t.dot(n),0)
  near(t.length(),1)
  near(t.cross(n).distanceTo(vector(p.across)),0)
}))
test('SB35 rigid world transforms', () => eachPad(p=>{
  const matrix=new Matrix4().fromArray(p.matrix)
  near(matrix.determinant(),1)
  near(new Vector3().applyMatrix4(matrix).distanceTo(vector(p.center)),0)
  near(new Vector3(0,1,0).transformDirection(matrix).distanceTo(vector(p.normal)),0)
}))
test('SB36 frozen contact metadata', () => blocks.forEach(b=>{
  const data=getFootplateContactMetadata(b.laneId)
  assert.ok(Object.isFrozen(data))
  for(const k of keys){
    assert.equal(data[k],b[k])
    assert.ok(Object.isFrozen(b[k]) && Object.values(b[k]).every(Object.isFrozen))
  }
}))
test('SB37 identical translated geometry', () => blocks.slice(1).forEach((b,i)=>{
  for(const k of keys){
    const diff=vector(b[k].center).sub(vector(blocks[i][k].center))
    near(diff.distanceTo(new Vector3(0,0,1.22)),0)
  }
}))
test('SB38 invalid lane inputs', () => {
  for(const id of [-1,0,9,1.1,'2',null,{},Infinity,NaN]){
    assert.equal(getStartingBlockDefinition(id),null)
    assert.equal(getFootplateContactMetadata(id),null)
  }
})
test('SB39 one shared GPU batch', () => {
  assert.ok(mesh.isInstancedMesh && mesh.material.isMeshStandardMaterial)
  assert.equal(mesh.material.map,null)
  assert.equal(mesh.geometry.groups.length,0)
})
test('SB40 release instance, geometry and material', () => {
  const copy=createStartingBlocks(), disposed=new Set()
  scene.add(copy)
  for(const obj of [copy,copy.geometry,copy.material]) obj.addEventListener('dispose',()=>disposed.add(obj))
  disposeStartingBlocks(copy)
  assert.equal(copy.parent,null)
  assert.equal(disposed.size,3)
})
test('SB41 unchanged stadium and seating', () => {
  assert.equal(stadium.children.length,9)
  assert.equal(stadium.getObjectByName('seats').count,2464)
})
test('SB42 unchanged track', () => {
  const track=stadium.getObjectByName('track')
  assert.equal(track.material.color.getHex(),0xb65d47)
  assert.equal(track.geometry.index.count,6)
})
test('SB43 original lane union', () => {
  assert.equal(lanes.at(-1).maxZ-lanes[0].minZ,9.76)
  lanes.forEach(l=>assert.equal(l.nominalWidth,1.22))
})
test('SB44 measurement references unchanged', () => {
  assert.equal(markings.finish.plane.x-markings.start.farEdgeX,100)
  assert.equal(paint.geometry.index.count/3,166)
})
test('SB45 static equipment without athlete or signal objects', () => {
  assert.deepEqual(scene.children,[stadium,paint,mesh])
  assert.equal(mesh.children.length,0)
  assert.equal(mesh.animations.length,0)
  assert.deepEqual(Object.keys(blocks[0]),['laneId','origin','forward','groundY','startX','matrix','front','rear'])
})
test('SB46 validator rejects moved equipment', () => {
  const copy=createStartingBlocks()
  copy.position.x=0.25
  assert.ok(validateStartingBlockPlacement(copy).every(r=>!r.valid))
  disposeStartingBlocks(copy)
})
