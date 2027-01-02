import test from 'node:test'
import assert from 'node:assert/strict'
import { Box3, Vector3, Triangle } from 'three'
import { body, createAthleteSpecifications } from '../src/athletes/athlete-specifications.js'
import {
  createAthleteModel, createAthleteFactory, getAthleteJoint, getAthleteBodyPart,
  getAthleteTorsoReference, resetAthletePose, disposeAthleteModel
} from '../src/athletes/athlete-model.js'
import { createAthletePreview } from '../src/athletes/athlete-preview.js'
import { createStartingBlocks } from '../src/environment/starting-blocks.js'

const near = (a,b) => assert.ok(Math.abs(a-b)<1e-6, a+' vs '+b)
const box = o => {
  o.updateWorldMatrix(true,true)
  return new Box3().setFromObject(o,true)
}
const size = o => box(o).getSize(new Vector3())
const position = o => o.getWorldPosition(new Vector3())
const m = createAthleteModel()
const {parts,joints} = m
const preview = createAthletePreview()
const all = preview.models
const links = {
  UpperArm:['Shoulder','torso'], Forearm:['Elbow','Shoulder'], Hand:['Wrist','Elbow'],
  Thigh:['Hip','pelvis'], Shin:['Knee','Hip'], Foot:['Ankle','Knee']
}
function dimensions(spec) {
  assert.ok(Number.isFinite(spec.height) && spec.height>0)
  for (const rows of Object.values(spec.profiles)) {
    let previous = -Infinity
    for (const [y,d,w,x] of rows) {
      assert.ok([y,d,w,x].every(Number.isFinite) && d>0 && w>0 && y>previous)
      previous = y
    }
  }
}
function hierarchy(model) {
  for (const [key,[joint,parent]] of Object.entries(links)) for (const side of ['left','right']) {
    const node = model.joints[side+joint]
    assert.ok(node)
    assert.equal(node.parent,model.joints[parent] ?? model.joints[side+parent])
    assert.equal(model.parts[side+key].parent,node)
  }
}
test('metric positive profiles', () => dimensions(createAthleteSpecifications()))
test('nested dimensions immutable', () => assert.throws(() => {body.profiles.head[0][1]=0},TypeError))
test('joint offsets immutable', () => assert.throws(() => {body.pivots.leftHip[3]=1},TypeError))
test('reject zero depth fixture', () => assert.throws(() => dimensions({height:1,profiles:{bad:[[0,0,1,0]]}})))
test('reject missing joint fixture', () => assert.throws(() => hierarchy({...m,joints:{...joints,leftKnee:null}})))
test('reject ungrounded fixture', () => {
  const fixture = createAthleteModel()
  fixture.root.position.y = .1
  assert.throws(() => near(box(fixture.root).min.y,0))
  fixture.dispose()
})
test('standing envelope', () => near(size(m.root).y,1.75))
test('head position and width', () => {
  near(box(parts.head).max.y,1.75)
  near(size(parts.head).z,.16)
})
test('neck joins head and shirt', () => {
  for (const p of [parts.head,parts.torso]) assert.ok(box(parts.neck).intersectsBox(box(p)))
})
test('pelvis centre and waist junction', () => {
  near(position(joints.pelvis).y,.94)
  assert.ok(box(parts.pelvis).intersectsBox(box(parts.torso)))
})
test('sagittal forward shoe projection', () => {
  const b = box(parts.leftFoot)
  near(b.max.x,.2025)
  near(b.min.x,-.0705)
})
test('face projects toward positive X', () => assert.ok(box(parts.head).max.x> .125))
test('both soles touch ground', () => {
  for (const foot of [parts.leftFoot,parts.rightFoot]) near(box(foot).min.y,0)
})
test('no submerged parts', () => Object.values(parts).forEach(p => assert.ok(box(p).min.y>=0)))
test('16 distinct surfaces', () => assert.equal(new Set(Object.values(parts)).size,16))
test('17 independent pivot nodes', () => assert.equal(new Set(Object.values(joints)).size,17))
test('axial chain', () => {
  const chain = [joints.root,joints.pelvis,joints.torso,joints.neck,joints.head]
  chain.slice(1).forEach((node,i) => assert.equal(node.parent,chain[i]))
})
test('limb chains', () => hierarchy(m))
test('acyclic, finite, neutral hierarchy', () => {
  m.root.updateMatrixWorld(true)
  const seen = new Set()
  m.root.traverse(o => {
    assert.ok(!seen.has(o) && o.matrixWorld.elements.every(Number.isFinite))
    seen.add(o)
    near(o.quaternion.w,1)
  })
  assert.equal(seen.size,33)
})
test('finite world vertices and nondegenerate triangles', () => {
  for (const p of Object.values(parts)) {
    const {index,attributes} = p.geometry
    const points = Array.from({length:attributes.position.count},(_,i) =>
      new Vector3().fromBufferAttribute(attributes.position,i).applyMatrix4(p.matrixWorld))
    for (let i=0;i<index.count;i+=3) {
      const tri = new Triangle(...[0,1,2].map(j => points[index.getX(i+j)]))
      assert.ok(Number.isFinite(tri.getArea()) && tri.getArea()>0)
    }
  }
})
for (const [part,[pivot]] of Object.entries(links)) {
  test(part+' mirrored transformed vertices', () => {
    const [a,b] = ['left','right'].map(s => parts[s+part])
    box(m.root)
    const point = (o,i) => new Vector3().fromBufferAttribute(o.geometry.attributes.position,i).applyMatrix4(o.matrixWorld)
    for (let i=0;i<a.geometry.attributes.position.count;i++) {
      const l = point(a,i), r = point(b,i-i%16+(16-i%16)%16)
      near(l.x,r.x)
      near(l.y,r.y)
      near(l.z,-r.z)
    }
  })
  test(pivot+' lateral orientation and connection', () => {
    const l = position(getAthleteJoint(m,'left'+pivot)), r = position(joints['right'+pivot])
    assert.ok(l.z<0 && r.z>0)
    near(l.z,-r.z)
    assert.ok(box(parts['right'+part]).containsPoint(r))
  })
}
test('torso surface excludes pelvis and limbs', () => {
  const ref = getAthleteTorsoReference(m)
  assert.equal(ref.mesh,parts.torso)
  assert.equal(ref.mesh.children.length,0)
  assert.notEqual(ref.geometry,parts.pelvis.geometry)
  near(size(ref.mesh).y,.46)
})
test('torso metadata follows root', () => {
  const a = createAthleteModel()
  a.root.position.x = 5
  near(getAthleteTorsoReference(a).matrixWorld.elements[12],5)
  a.dispose()
})
test('unknown names are not prototype keys', () => {
  assert.equal(getAthleteJoint(m,'constructor'),null)
  assert.equal(getAthleteBodyPart(m,'missing'),null)
})
test('invalid model rejected', () => assert.throws(() => getAthleteJoint(null,'head'),TypeError))
test('eight unique models', () => assert.equal(new Set(all.map(a=>a.root)).size,8))
test('independent joint matrices', () => {
  const matrices = all.flatMap(a=>Object.values(a.joints).map(j=>j.matrix))
  assert.equal(new Set(matrices).size,136)
})
test('apron outside track, within stadium', () => {
  const b = box(preview.group)
  assert.ok(b.min.z>9.76 && b.max.z<24)
  near(b.min.y,0)
})
test('clear of blocks', () => assert.ok(!box(preview.group).intersectsBox(box(createStartingBlocks()))))
test('all 28 model pairs separate', () => {
  all.forEach((a,i) => all.slice(i+1).forEach(b => assert.ok(!box(a.root).intersectsBox(box(b.root)))))
})
test('shared resources and independent surfaces', () => {
  const meshes = all.flatMap(a=>Object.values(a.parts))
  assert.equal(new Set(meshes).size,128)
  assert.equal(new Set(meshes.map(p=>p.geometry)).size,14)
  assert.equal(new Set(meshes.map(p=>p.material)).size,1)
})
test('elbow moves only its own distal chain', () => {
  const [a,b] = all
  const positions = [a.joints.leftWrist,a.joints.leftElbow,a.joints.rightWrist,b.joints.leftWrist]
  const before = positions.map(position)
  a.joints.leftElbow.rotation.z = .6
  assert.ok(position(positions[0]).distanceTo(before[0])>.1)
  positions.slice(1).forEach((p,i)=>near(position(p).distanceTo(before[i+1]),0))
  resetAthletePose(a)
  near(position(positions[0]).distanceTo(before[0]),0)
})
test('knee reset restores sole and preserves placement', () => {
  const a = all[3], origin = position(a.root)
  a.joints.rightKnee.rotation.z = -.8
  assert.ok(box(a.parts.rightFoot).min.y>.01)
  resetAthletePose(a)
  near(box(a.parts.rightFoot).min.y,0)
  near(origin.distanceTo(position(a.root)),0)
})
test('release last owner once, recreate fresh resources', () => {
  const make = createAthleteFactory(), a = make(), b = make()
  const {geometry,material} = a.parts.torso
  let releases = 0
  for (const r of [geometry,material]) r.addEventListener('dispose',()=>releases++)
  disposeAthleteModel(a)
  assert.equal(releases,0)
  assert.equal(b.parts.torso.geometry,geometry)
  b.dispose()
  b.dispose()
  assert.equal(releases,2)
  const c = make()
  assert.notEqual(c.parts.torso.geometry,geometry)
  c.dispose()
})
test('disposed access rejected', () => {
  const a = createAthleteModel()
  a.dispose()
  assert.throws(()=>resetAthletePose(a), TypeError)
})
test('preview disposal detaches all roots', () => {
  const p = createAthletePreview()
  p.dispose()
  assert.ok(p.models.every(a=>a.disposed && !a.root.parent))
})
