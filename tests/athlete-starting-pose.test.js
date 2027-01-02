import test from 'node:test'
import assert from 'node:assert/strict'
import { Box3, Raycaster, Vector3 } from 'three'
import { createTrackMarkings } from '../src/environment/markings.js'
import { createStartingBlocks } from '../src/environment/starting-blocks.js'
import { createRaceFormation } from '../src/athletes/athlete-race-formation.js'
import { validateContacts, validateFormation } from '../src/athletes/athlete-contact-validation.js'

const equipment=createStartingBlocks(), paint=createTrackMarkings()
const race=createRaceFormation(equipment,paint)
const bounds=o=>new Box3().setFromObject(o,true)
const near=(v,t)=>assert.ok(Math.abs(v-t)<1e-6,v+' vs '+t)
const matrices=m=>Object.values(m.joints).map(j=>j.matrixWorld.toArray())
const inspect=e=>validateContacts(e,equipment,paint)
const [first,second]=race.entries
test('formation occupancy and distinct roots',()=>{
  assert.equal(race.group.children.length,8)
  assert.equal(new Set(race.entries.map(e=>e.model.root)).size,8)
})
for (const [i,e] of race.entries.entries()) {
  const {model:m,assignment:a}=e
  const {parts:p,joints:j}=m
  const label=a.identity.id
  test(label+' lane and actual body containment',()=>{
    const b=bounds(m.root)
    near(m.root.position.z,[.61,1.83,3.05,4.27,5.49,6.71,7.93,9.15][i])
    assert.ok(b.min.z>i*1.22 && b.max.z<(i+1)*1.22)
    assert.ok(b.min.y>=-.0005)
    assert.ok(b.max.x<0 && b.min.x>=-3)
    assert.ok(p.head.getWorldPosition(new Vector3()).x>j.pelvis.getWorldPosition(new Vector3()).x)
    assert.deepEqual(race.results[i].errors,[])
  })
  test(label+' hands and distal thigh ground contacts',()=>{
    for (const part of [p.leftHand,p.rightHand,p.rightThigh]) {
      const attr=part.geometry.attributes.position
      const v=Array.from({length:attr.count},(_,k)=>new Vector3().fromBufferAttribute(attr,k).applyMatrix4(part.matrixWorld))
      const low=v.reduce((a,b)=>a.y<b.y?a:b)
      near(low.y,0)
      assert.ok(low.x<0)
      if (part===p.rightThigh) assert.ok(low.distanceTo(j.rightKnee.getWorldPosition(new Vector3()))<.08)
    }
  })
  for (const [key,shoe] of [['front',p.leftFoot],['rear',p.rightFoot]]) {
    test(label+' '+key+' independent bidirectional finite tread probe',()=>{
      const pad=a.pads[key], n=new Vector3(...pad.normal)
      const centre=new Vector3(...pad.center).addScaledVector(new Vector3(...pad.tangent),.036)
      const up=new Raycaster(centre.clone().addScaledVector(n,-.01),n)
      const down=new Raycaster(centre.clone().addScaledVector(n,.012),n.clone().negate())
      const sole=up.intersectObject(shoe)[0], grip=down.intersectObject(equipment)[0]
      assert.equal(grip.instanceId,i)
      near(sole.point.distanceTo(grip.point),0)
      assert.ok(sole.point.distanceTo(new Vector3(...pad.center))<.07)
      assert.ok(bounds(shoe).max.x<0)
      near(sole.face.normal.clone().transformDirection(shoe.matrixWorld).dot(n),-1)
    })
  }
  test(label+' neutral restoration, deterministic rigid pose',()=>{
    const before=matrices(m)
    e.neutral()
    near(bounds(m.root).max.y,1.75)
    assert.ok(bounds(m.root).max.x < -1.1)
    e.crouch()
    assert.deepEqual(matrices(m),before)
    for (const joint of Object.values(j)) {
      assert.ok(joint.matrixWorld.elements.every(Number.isFinite))
      near(joint.matrixWorld.determinant(),1)
    }
  })
}
test('all pairs spatially disjoint',()=>{
  for (const [i,a] of race.entries.entries()) for (const b of race.entries.slice(i+1))
    assert.ok(!bounds(a.model.root).intersectsBox(bounds(b.model.root)))
})
test('NC3 wrong block',()=>{
  const assignment={...first.assignment,block:second.assignment.block}
  assert.ok(inspect({...first,assignment}).errors.includes('association'))
})
function fault(name,modify,expected) {
  test(name,()=>{
    const other=matrices(second.model)
    modify(first.model.joints)
    try { assert.ok(inspect(first).errors.includes(expected)) }
    finally { first.crouch() }
    assert.deepEqual(matrices(second.model),other)
  })
}
fault('NC4 grounded hand beyond line',j=>j.leftWrist.position.add(
  new Vector3(.32,0,0).applyQuaternion(j.leftElbow.getWorldQuaternion(j.leftElbow.quaternion.clone()).invert())),'line')
fault('NC5 knee lifted',j=>{j.pelvis.position.y+=.04},'knee')
fault('NC6 shoe separated from plate',j=>{j.leftAnkle.position.y+=.04},'front')
fault('NC7 shoe translated across infinite plane outside pad',j=>{j.rightAnkle.position.z+=.2},'rear')
test('NC8 overlapping adjacent models',()=>{
  first.model.root.position.z=second.model.root.position.z
  try {
    const results=validateFormation([first,second],equipment,paint)
    assert.ok(results.every(r=>r.errors.includes('overlap')))
  } finally { first.crouch() }
})
test('release personal resources once without invalidating peers',()=>{
  const f=createRaceFormation(equipment,paint)
  const [a,b]=f.entries
  let released=0
  for (const r of [a.presentation.bib.geometry,a.presentation.bib.material,a.model.parts.torso.material])
    r.addEventListener('dispose',()=>released++)
  a.dispose()
  a.dispose()
  assert.equal(released,3)
  assert.deepEqual(inspect(b).errors,[])
  f.dispose()
  f.dispose()
  assert.equal(f.group.children.length,0)
  const next=createRaceFormation(equipment,paint)
  assert.equal(next.results.length,8)
  next.dispose()
})
