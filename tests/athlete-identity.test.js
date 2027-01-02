import test from 'node:test'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
import { createIdentities, identities, identityById, identityByLane, applyPresentation } from '../src/athletes/athlete-identities.js'
import { assignLanes } from '../src/athletes/athlete-lane-assignment.js'
import { createAthleteFactory, getAthleteTorsoReference } from '../src/athletes/athlete-model.js'
import { getLaneById } from '../src/environment/lanes.js'
import { getStartingBlockDefinition } from '../src/environment/starting-blocks.js'

const colours=['dc2626','2563eb','eab308','16a34a','ea580c','9333ea','0891b2','db2777']
const assignments=assignLanes()
test('immutable roster with unique IDs, bibs, lanes and colours',()=>{
  assert.ok(Object.isFrozen(identities))
  for (const field of ['id','bib','lane','colour']) assert.equal(new Set(identities.map(a=>a[field])).size,8)
  assert.deepEqual(createIdentities(),identities)
})
test('strict lookups reject coercion',()=>{
  for (const key of [0,9,1.5,'1',NaN,{},null]) assert.equal(identityByLane(key),null)
  for (const id of ['P1','A09','a01',1,null]) assert.equal(identityById(id),null)
})
test('NC1 duplicate athlete',()=>assert.throws(()=>assignLanes([identities[1],...identities.slice(1)]),/Duplicate or missing/))
test('NC2 duplicate lane',()=>assert.throws(()=>assignLanes([identities[0],{...identities[1],lane:1},...identities.slice(2)]),/Duplicate lane/))
test('invalid assignments rejected',()=>{
  assert.throws(()=>assignLanes([]))
  for (const change of [{lane:0},{id:'A09'},{bib:7},{colour:'red'}])
    assert.throws(()=>assignLanes([{...identities[0],...change},...identities.slice(1)]))
})
test('order independent mapping',()=>assert.deepEqual([...assignLanes([...identities].reverse())].reverse(),assignments))
const create=createAthleteFactory()
for (const [i,a] of assignments.entries()) {
  const id='A0'+(i+1)
  test(id+' identity and canonical environment references',()=>{
    assert.equal(a.identity,identityById(id))
    assert.equal(a.identity,identityByLane(i+1))
    assert.equal(a.identity.bib,i+1)
    assert.equal(a.lane,getLaneById(i+1))
    assert.equal(a.block,getStartingBlockDefinition(i+1))
    assert.equal(a.pads.front,a.block.front)
    assert.equal(a.pads.rear,a.block.rear)
    assert.throws(()=>{a.identity.lane=0},TypeError)
  })
  test(id+' kit tint isolated from neutral geometry and other surfaces',()=>{
    const model=create(), other=create(), original=other.parts.torso.material
    const kit=applyPresentation(model,a.identity)
    assert.equal(model.parts.torso.material.color.getHexString(),colours[i])
    assert.equal(model.parts.torso.geometry,other.parts.torso.geometry)
    assert.equal(other.parts.torso.material,original)
    for (const [name,p] of Object.entries(model.parts)) if (name!=='torso') assert.equal(p.material,original)
    assert.throws(()=>applyPresentation(model,a.identity))
    kit.dispose()
    assert.equal(model.parts.torso.material,original)
    model.dispose()
    other.dispose()
  })
  test(id+' bib decoded in screen order on both faces',()=>{
    const model=create()
    const kit=applyPresentation(model,a.identity)
    const {position:p,color:c}=kit.bib.geometry.attributes
    for (const side of [1,-1]) {
      const pixels=Array.from({length:5},()=>[0,0,0])
      for (let n=0;n<p.count;n+=4) {
        const v=new Vector3().fromBufferAttribute(p,n)
        if (v.x*side<0 || c.getX(n)>.1) continue
        const x=Math.floor(((.07-side*v.z)/.014+.01)/2)-1
        const y=Math.floor(((.32-v.y)/.011+.01)/2)-1
        pixels[y][x]=1
      }
      assert.equal(pixels.map(row=>parseInt(row.join(''),2)).join(''),['26227','71747','71717','55711','74717','74757','71222','75757'][i])
    }
    const ref=getAthleteTorsoReference(model)
    assert.equal(kit.bib.parent,ref.pivot)
    assert.equal(ref.mesh.children.length,0)
    ref.pivot.rotation.z=.64
    model.root.updateMatrixWorld(true)
    assert.ok(kit.bib.matrixWorld.equals(ref.mesh.matrixWorld))
    kit.dispose()
    model.dispose()
  })
}
