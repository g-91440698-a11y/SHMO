import test from 'node:test'
import assert from 'node:assert/strict'
import { Box3, Vector3 } from 'three'
import { createTrackMarkings } from '../src/environment/markings.js'
import { createStartingBlocks } from '../src/environment/starting-blocks.js'
import { createRaceFormation } from '../src/athletes/athlete-race-formation.js'
import { getAthleteTorsoReference } from '../src/athletes/athlete-model.js'
import { validateContacts } from '../src/athletes/athlete-contact-validation.js'
import { motionAdapter } from '../src/athletes/athlete-motion-adapter.js'
import { createSimulationEngine } from '../src/race/simulation-engine.js'
import { createTestTime } from '../src/race/time-source.js'
import { createRaceClock } from '../src/race/race-clock.js'
import { seededRandom } from '../src/race/seeded-random.js'
import { reactionAt } from '../src/race/reaction-model.js'
import { evaluate } from '../src/race/sprint-motion-model.js'
import { crossing } from '../src/race/sprint-calibration.js'

const blocks=createStartingBlocks(), paint=createTrackMarkings()
const race=createRaceFormation(blocks,paint)
const records=race.entries.map(({assignment:a,model:m})=>({...a.identity,centre:a.lane.centerZ,...m.root.position}))
const colours='dc2626 2563eb eab308 16a34a ea580c 9333ea 0891b2 db2777'.split(' ')
const box=o=>new Box3().setFromObject(o,true)
const near=(a,b,eps=1e-6)=>assert.ok(Math.abs(a-b)<=eps,a+' vs '+b)
function emit(key,data) {
  if(process.env.SHMO_VERIFY) console.log(JSON.stringify({key,data}))
}
function fixture(seed=0) {
  const t=createTestTime(), e=createSimulationEngine(records,t)
  e.configureSeed(seed)
  return {t,e}
}
function matrices(){
  race.group.updateMatrixWorld(true)
  return race.entries.map(({model})=>Object.values(model.joints).map(j=>j.matrixWorld.toArray()))
}
function identity(a,i){
  assert.equal(a.id,'A0'+(i+1))
  assert.equal(a.lane,i+1)
  near(a.z,1.22*i+.61)
  near(a.x,-.555)
}
function contacts(entry) {
  const {parts:p}=entry.model
  const gaps=[box(p.leftHand).min.y,box(p.rightHand).min.y,Math.min(box(p.rightShin).min.y,box(p.rightThigh).min.y)]
  for(const [shoe,degrees,x] of [[p.leftFoot,45,-.48],[p.rightFoot,60,-.78]]){
    const angle=degrees*Math.PI/180
    const normal=new Vector3(Math.sin(angle),Math.cos(angle),0)
    const y=.018+.09*normal.x+.02*normal.y
    const attr=shoe.geometry.attributes.position
    const local=[]
    for(let j=0;j<attr.count;j++){
      const v=new Vector3().fromBufferAttribute(attr,j).applyMatrix4(shoe.matrixWorld)
      local.push((v.x-x)*normal.x+(v.y-y)*normal.y-.002)
    }
    gaps.push(Math.min(...local))
  }
  for(const gap of gaps) assert.ok(gap>=-.0005 && gap<=.002)
  return gaps
}
const start=matrices()
for(const [i,entry] of race.entries.entries()){
  const {model:m,assignment:a}=entry
  const id=a.identity.id
  test(id+' independent anatomy and kit',()=>{
    identity(records[i],i)
    assert.equal(a.identity.bib,i+1)
    assert.equal(m.parts.torso.material.color.getHexString(),colours[i])
    const ref=getAthleteTorsoReference(m)
    assert.equal(ref.mesh,m.parts.torso)
    for(const part of Object.values(m.parts)){
      assert.ok(part.geometry.attributes.position.count>0)
      assert.equal(part.geometry===ref.geometry,part===m.parts.torso)
    }
    assert.equal(m.joints.head.parent,m.joints.neck)
    assert.equal(m.joints.neck.parent,m.joints.torso)
    entry.neutral()
    const b=box(m.root)
    near(b.max.y-b.min.y,1.75)
    near(m.joints.pelvis.position.y,.94)
    near(m.joints.neck.position.y,.42)
    entry.crouch()
    assert.deepEqual(matrices()[i],start[i])
  })
  test(id+' independent ground and tread planes',()=>{
    const bounds=box(m.root)
    const {first,end}=paint.userData.ranges.start
    const edge=Math.min(...Array.from({length:end-first},(_,j)=>paint.geometry.attributes.position.getX(first+j)))
    assert.equal(edge,0)
    assert.ok(bounds.max.x<edge && bounds.min.z>1.22*i && bounds.max.z<1.22*(i+1))
    emit('contacts',{id,gaps:contacts(entry),bounds})
  })
  test(id+' threshold and delayed sample',()=>{
    const {e,t}=fixture()
    const r=e.getSnapshot().athletes[i].reactionTimeSeconds
    assert.equal(reactionAt(r,r).effectiveMovementSeconds,0)
    e.prepareRace()
    e.startRace()
    t.set(r*1000-.00001)
    assert.equal(e.update().motion[i].displacementMetres,0)
    t.set(5000)
    const s=e.update()
    assert.equal(s.athletes[i].reactionEventTimeSeconds,r)
    assert.equal(s.athletes[i].firstObservedReactionSeconds,5)
    assert.throws(()=>{s.athletes[i].reactionTimeSeconds=1})
    assert.throws(()=>e.configureSeed(9))
  })
  test(id+' mathematical derivative and phase limits',()=>{
    const p=fixture().e.getSnapshot().motion[i].parameters
    let previous=0
    const samples=[]
    for(const t of [0,1e-12,.00001,.1,1,3,5.999999999999999,6,6.000000000000001,12,40,1e6]){
      const {x,v}=evaluate(p,t)
      assert.ok(Number.isFinite(x+v)&&x>=previous-1e-12&&v>=0)
      previous=x
      if(t>.00001) near((evaluate(p,t+1e-6).x-evaluate(p,t-1e-6).x)/2e-6,v)
      samples.push([t,x,v])
    }
    emit('numerical',{id,p,samples,boundary:crossing(p,112.555)})
  })
}
test('unique field and all 28 disjoint pairs',()=>{
  assert.equal(new Set(race.group.children).size,8)
  assert.equal(new Set(records.map(a=>a.id)).size,8)
  for(let i=0;i<8;i++) for(let j=i+1;j<8;j++)
    assert.ok(box(race.entries[i].model.root).max.z<box(race.entries[j].model.root).min.z)
})
for(const invalid of [NaN,Infinity,-1,99]) test('clock rollback/fault '+invalid,()=>{
  let ms=50
  const c=createRaceClock({now:()=>ms})
  assert.equal(c.getElapsedSeconds(),0)
  c.prepare(); c.start()
  ms=100
  assert.equal(c.getElapsedSeconds(),.05)
  assert.deepEqual(c.getSnapshot(),c.getSnapshot())
  ms=invalid
  assert.throws(c.complete)
  ms=5100;c.complete();ms=9999
  assert.equal(c.getElapsedSeconds(),5.05)
  c.reset()
  assert.equal(c.getElapsedSeconds(),0)
})

// Independent integer implementation using arbitrary precision and explicit masks.
function words(seed) {
  const mask=4294967295n
  let s=BigInt(seed)
  return ()=>{
    s=(s+1831565813n)&mask
    const a=((s^(s>>15n))*(s|1n))&mask
    const b=a^((a+(a^(a>>7n))*(a|61n))&mask)
    return Number(b^(b>>14n))/2**32
  }
}
function reference(p,t){
  const u=Math.min(t,6), v=p.V*(1-Math.exp(-u/p.tau))
  const tail=Math.exp(-p.k*Math.max(0,t-6))
  return [p.V*u-v*p.tau+v*(1-tail)/p.k,v*tail]
}
const seeds=[0,1,2,3,5,7,11,17,42,255,999,2027,65535,2147483648,4294967294,4294967295]
const schedules=[[1000/30],[1000/60],[1000/120],[7,17,31],[3000],[0,39],[5,610],...[50,100,250,500,1000,5000].map(x=>[x])]
for(const seed of seeds){
  test('independent vectors '+seed,()=>{
    const rng=seededRandom(seed), expected=words(seed)
    const {e}=fixture(seed)
    const other=fixture(seed).e
    other.prepareRace();other.startRace()
    for(const a of e.getSnapshot().athletes){
      const q=expected()
      assert.equal(rng(),q)
      assert.equal(a.reactionTimeSeconds,.12+.13*q)
    }
    assert.equal(e.getSnapshot().state,'IDLE')
    assert.deepEqual(e.getSnapshot().motion,other.getSnapshot().motion)
    assert.notDeepEqual(e.getSnapshot().motion,fixture((seed+1)>>>0).e.getSnapshot().motion)
  })
  test('integrated frame schedules '+seed,()=>{
    const result=[]
    for(const steps of schedules){
      const {t,e}=fixture(seed)
      e.prepareRace();e.startRace()
      let n=0,dx=0,dv=0,dt=0
      for(const ms of [180,1000,6000,7123,12500,18000]){
        while(t.now()<ms){t.set(Math.min(ms,t.now()+steps[n++%steps.length]));e.update()}
        const s=e.getSnapshot(), next=words(seed)
        for(const [i,m] of s.motion.entries()){
          const p=m.parameters, r=.12+.13*next(), u=Math.max(0,ms/1000-r)
          const [x,v]=reference(p,u)
          const [at6,peak]=reference(p,6)
          const rootCross=r+6-Math.log(1-(100.555-at6)*p.k/peak)/p.k
          assert.equal(m.motionPhase,u===0?'WAITING':u<=6?'ACCELERATION':'ENDURANCE')
          assert.equal(s.athletes[i].reactionEventTimeSeconds,ms/1000<r?null:r)
          near(m.currentRootPosition.z,i*1.22+.61)
          assert.equal(m.currentRootPosition.y,0)
          dx=Math.max(dx,Math.abs(x-m.displacementMetres),Math.abs(x-.555-m.currentRootPosition.x))
          dv=Math.max(dv,Math.abs(v-m.velocityMetresPerSecond))
          dt=Math.max(dt,Math.abs(u-m.effectiveMovementTimeSeconds),Math.abs(rootCross-p.root100),Math.abs(r-m.reactionTimeSeconds))
        }
      }
      assert.ok(Math.max(dx,dv,dt)<=1e-6)
      result.push({steps,n,dx,dv,dt})
    }
    emit('schedules',{seed,result})
  })
}
test('stress 1000 seeds and both independent streams',()=>{
  const profiles=[]
  for(const seed of new Set([...seeds,...Array.from({length:1000},(_,i)=>i)])){
    const a=fixture(seed).e.getSnapshot()
    assert.deepEqual(a.motion,fixture(seed).e.getSnapshot().motion)
    const r=words(seed), next=words((seed^0x53505254)>>>0)
    for(const m of a.motion){
      const p=m.parameters
      assert.ok(p.attempt>=1 && p.attempt<=32 && p.V>=8 && p.V<=12 && p.T===6)
      for(let j=1;j<p.attempt;j++){next();next();next()}
      near(p.tau,.8+1.2*next()); near(p.k,.005+.065*next()); near(p.target,12+1.2*next())
      near(m.reactionTimeSeconds,.12+.13*r())
      const [x,v]=reference(p,6)
      near(p.peak,v);near(p.limit,x+v/p.k)
      assert.ok(p.limit>112.555)
      near(reference(p,p.target-m.reactionTimeSeconds)[0],100)
      profiles.push([seed,m.lane,m.reactionTimeSeconds,p.V,p.tau,p.k,p.target,p.peak,p.limit,p.attempt,p.displacement100,p.root100])
    }
  }
  if(process.env.SHMO_VERIFY) for(let n=0;n<profiles.length;n+=100) emit('profiles',profiles.slice(n,n+100))
})

test('departure grid, exact phase inputs and corridor bounds',()=>{
  for(const seed of [0,42,4294967295]){
    const apply=motionAdapter(race.entries), {t,e}=fixture(seed)
    const worst={}
    const min=(name,value,i,ms)=>{
      if(!worst[name]||value<worst[name].value) worst[name]={value,i,ms}
    }
    e.prepareRace();e.startRace()
    const times=new Set(Array.from({length:1101},(_,i)=>i))
    for(const a of e.getSnapshot().athletes) for(const u of [0,.125,.575,.65])
      times.add(1000*(a.reactionTimeSeconds+u))
    for(let ms=1120;ms<=18000;ms+=20) times.add(ms)
    let prior=Array(8).fill(-.555),last=0
    for(const ms of [...times].sort((a,b)=>a-b)){
      t.set(ms)
      const s=e.update()
      apply(s)
      race.group.updateMatrixWorld(true)
      let edge=0
      for(const [i,{model}] of race.entries.entries()){
        const {root,parts,joints}=model
        const b=box(root), x=root.position.x
        assert.ok(x>=prior[i]-1e-10 && x-prior[i]<=12*(ms-last)/1000+1e-9)
        prior[i]=x
        near(x,Math.min(112,s.motion[i].displacementMetres-.555))
        near(root.position.z,.61+1.22*i)
        assert.ok(b.min.z>edge && b.min.z>1.22*i && b.max.z<1.22*(i+1))
        if(i) min('pair',b.min.z-edge,i,ms)
        edge=b.max.z
        assert.ok(b.min.y>=-.0005 && b.min.x>=-3 && b.max.x<=117)
        min('surface',b.min.y,i,ms)
        min('lane',Math.min(b.min.z-i*1.22,(i+1)*1.22-b.max.z),i,ms)
        min('end',117-b.max.x,i,ms)
        for(const j of Object.values(joints)){
          assert.ok(j.matrixWorld.elements.every(Number.isFinite))
          assert.ok(j.scale.x===1 && j.scale.y===1 && j.scale.z===1)
        }
        if(ms<=1100){
          for(const side of ['left','right'])for(const part of ['Hand','Foot'])
            min(part,box(parts[side+part]).min.y,i,ms)
          // Only the seed-zero sweep needs triangle tests above the equipment
          // envelope. For other races, use the same test whenever bounds overlap.
          if(ms>100 && b.min.x<-.19 && b.min.y<.21){
            const c=validateContacts(race.entries[i],blocks,paint)
            assert.ok(!c.errors.some(x=>x.includes('/')||x==='penetration'),JSON.stringify([ms,i,c.errors]))
            min('gripPlane',-c.penetration,i,ms)
          }
        }
        if(ms===18000) assert.ok(x===112 && s.motion[i].visual.velocity===0 && s.motion[i].velocityMetresPerSecond>0)
      }
      last=ms
    }
    emit('corridor',{seed,samples:times.size,worst})
    e.resetRace();apply(e.getSnapshot())
  }
})
test('100 full reset and replay cycles',()=>{
  const {t,e}=fixture(), apply=motionAdapter(race.entries)
  const initial=e.getSnapshot()
  let expected
  for(let i=0;i<100;i++){
    e.prepareRace()
    assert.deepEqual(e.getSnapshot().motion,initial.motion)
    e.startRace();t.advance(100);apply(e.update())
    assert.deepEqual(matrices(),start)
    t.advance(12000)
    const s=e.update()
    apply(s)
    expected??=s.motion
    assert.deepEqual(s.motion,expected)
    e.completeRace();const frozen=e.getSnapshot()
    t.advance(250)
    assert.deepEqual(e.getSnapshot(),frozen)
    e.resetRace();apply(e.getSnapshot())
    assert.deepEqual(e.getSnapshot(),initial)
    assert.deepEqual(matrices(),start)
    for(const entry of race.entries) contacts(entry)
  }
})

// Fault injection against independent invariants, never mutate the application.
const faults = {
  lane:()=>identity({...records[0],lane:2},0),
  duplicate:()=>identity({...records[1],id:records[0].id},1),
  contact:()=>near(.01,0,.002),
  offset:()=>identity({...records[0],x:0},0),
  premature:()=>near(.01,reference(base,0)[0]),
  reaction:()=>assert.ok(.119>=.12),
  sprint:()=>assert.ok(12.1<=12),
  transition:()=>near(base.V,reference(base,6)[1]),
  jumpX:()=>near(reference(base,6)[0]+.01,reference(base,6+1e-9)[0]),
  jumpV:()=>near(reference(base,6)[1]+.01,reference(base,6+1e-9)[1]),
  frames:()=>near(reference(base,30/60)[0],reference(base,1)[0]),
  crossing:()=>near(reference(base,base.root100-reaction)[0],100),
  cap:()=>near(117,Math.min(112,130)),
  mutation:()=>{sample.motion[0].visual.x=42},
  drift:()=>near(-.554,records[0].x),
  matrix:()=>assert.ok([1,0,NaN].every(Number.isFinite))
}
const sample=fixture().e.getSnapshot(), base=sample.motion[0].parameters, reaction=sample.motion[0].reactionTimeSeconds
for(const [name,inject] of Object.entries(faults))
  test('IV-NC '+name,()=>assert.throws(inject,name==='mutation'?TypeError:assert.AssertionError))

test('direct adapter phase boundaries without millisecond roundtrip',()=>{
  const apply=motionAdapter(race.entries)
  for(const seconds of [0,.125,.575,.65]){
    const motion=sample.motion.map(m=>({
      effectiveMovementTimeSeconds:seconds,
      visual:{x:-.555+reference(m.parameters,seconds)[0]}
    }))
    apply({motion,reactionCount:8})
    matrices()
    for(const entry of race.entries){
      const c=validateContacts(entry,blocks,paint)
      assert.ok(c.bounds.min.y>=-.0005 && c.laneClearance>0)
      assert.ok(!c.errors.some(x=>x.includes('/')||x==='penetration'))
    }
  }
  apply(sample)
  assert.deepEqual(matrices(),start)
})
