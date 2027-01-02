import test from 'node:test'
import assert from 'node:assert/strict'
import { evaluate } from '../src/race/sprint-motion-model.js'
import { calibrate, crossing } from '../src/race/sprint-calibration.js'
import { parameters } from '../src/race/sprint-parameters.js'
import { sprint } from '../src/race/sprint-specifications.js'
import { createTrackMarkings } from '../src/environment/markings.js'
import { createStartingBlocks } from '../src/environment/starting-blocks.js'
import { createRaceFormation } from '../src/athletes/athlete-race-formation.js'
import { validateContacts } from '../src/athletes/athlete-contact-validation.js'
import { motionAdapter } from '../src/athletes/athlete-motion-adapter.js'
import { createSimulationEngine } from '../src/race/simulation-engine.js'
import { createTestTime } from '../src/race/time-source.js'
import { Box3 } from 'three'
const blocks=createStartingBlocks(),paint=createTrackMarkings(),race=createRaceFormation(blocks,paint)
const records=race.entries.map(({assignment:a,model:m})=>({...a.identity,centre:a.lane.centerZ,...m.root.position}))

function fixture(seed=0) {
  const t=createTestTime()
  const e=createSimulationEngine(records,t)
  e.configureSeed(seed)
  e.prepareRace()
  e.startRace()
  return {t,e}
}
const p={V:10,tau:1.3,k:.04,T:6}
const near=(a,b,tolerance=1e-6)=>assert.ok(Math.abs(a-b)<=tolerance,a+' vs '+b)
for(const [key,bad] of Object.entries({
  V:[7,12.01,NaN,Infinity], tau:[0,.79,2.1,NaN],
  k:[0,.004,.071,Infinity], T:[0,5,Infinity,NaN]
})) for(const value of bad) test('SM-NC '+key+' '+value,()=>{
  assert.throws(()=>evaluate({...p,[key]:value},1), RangeError)
})
for(const v of [-1,NaN,Infinity]) test('SM-NC invalid seconds '+v,()=>{
  assert.throws(()=>evaluate(p,v),RangeError)
})
test('SM-NC infeasible asymptote',()=>assert.throws(()=>crossing(p,1000),RangeError))
test('SM-NC invalid seed',()=>assert.throws(()=>fixture(2**32)))
test('SM-NC active parameter mutation',()=>{
  const {e}=fixture()
  assert.throws(()=>e.configureSeed(1))
  assert.throws(()=>{e.getSnapshot().motion[0].parameters.k=0})
  assert.throws(()=>{sprint.V[0]=0})
})
for(const key of ['lane','x','z']) test('SM-NC invalid mapping '+key,()=>{
  const a=fixture().e.getSnapshot().athletes
  const first={...a[0],initial:{...a[0].initial}}
  if(key==='lane') first.lane=2
  else first.initial[key]=NaN
  assert.throws(()=>parameters([first,...a.slice(1)],0))
})
for(const time of [0,1e-12,.0001,.1,.5,1,2,4,5.999999,6,6.000001,7,12,18,50,1e6]){
  test('closed form '+time,()=>{
    const {x,v}=evaluate(p,time)
    assert.ok(Number.isFinite(x+v) && x>=0 && v>=0)
    if(!time) assert.equal(x+v,0)
    else if(time<1e-8) near(x/time**2,p.V/(2*p.tau),1e-9)
    else {
      const h=1e-6
      const left=evaluate(p,time-h), right=evaluate(p,time+h)
      assert.ok(left.x<=x && x<=right.x)
      near((right.x-left.x)/(2*h),v)
      if(time===6) {
        near(left.v,right.v)
        near(right.x-left.x,2*h*v)
      }
    }
  })
}
const targets=[12.84,12.36,12.08,12.21,12.57,12.73,13.12,12.95]
for(let i=0;i<8;i++){
  test('lane '+(i+1)+' reference calibration',()=>{
    const r=fixture().e.getSnapshot().athletes[i].reactionTimeSeconds
    const profile=calibrate(1.3,.025,6,targets[i]-r)
    near(r+crossing(profile,100),targets[i])
    near(evaluate(profile,targets[i]-r).x,100)
    assert.ok(profile.peak<profile.V && profile.limit>113)
  })
  test('lane '+(i+1)+' threshold and coordinates',()=>{
    const {t,e}=fixture()
    const r=e.getSnapshot().athletes[i].reactionTimeSeconds
    for(const delta of [-1e-8,0,1e-8,.25,12,60]) {
      t.set((r+delta)*1000)
      const m=e.update().motion[i]
      near(m.currentRootPosition.x,records[i].x+m.displacementMetres)
      assert.equal(m.currentRootPosition.z,records[i].z)
      if(delta<=0) assert.equal(m.displacementMetres+m.velocityMetresPerSecond,0)
      else assert.ok(m.displacementMetres>0)
      if(delta===60) {
        assert.equal(m.visual.x,112)
        assert.equal(m.visual.velocity,0)
        assert.ok(m.velocityMetresPerSecond>0)
      }
    }
  })
}
for(const seed of [0,1,2,3,4,5,6,42,2027,4294967295]){
  test('independent streams and frozen replay '+seed,()=>{
    const a=fixture(seed), b=fixture(seed)
    a.t.advance(7000)
    a.e.completeRace()
    const snap=a.e.getSnapshot()
    a.t.advance(20000)
    assert.deepEqual(a.e.update(),snap)
    b.t.advance(7000)
    assert.deepEqual(b.e.update().motion,snap.motion)
    b.e.resetRace()
    b.e.configureSeed((seed+1)>>>0)
    assert.notDeepEqual(b.e.getSnapshot().motion[0].parameters,snap.motion[0].parameters)
    a.e.resetRace()
    a.e.prepareRace()
    a.e.startRace()
    a.t.advance(7000)
    assert.deepEqual(a.e.update().motion,snap.motion)
  })
}
const schedules={fps30:[1000/30],fps60:[1000/60],fps120:[1000/120],
  irregular:[7,17,31],sparse:[3000],repeat:[0,39],delayed:[5,610]}
for(const gap of [50,100,250,500,1000,5000]) schedules['gap'+gap]=[gap]
for(const [name,steps] of Object.entries(schedules)) test('sampling '+name,()=>{
  const a=fixture(), b=fixture()
  let n=0
  for(const end of [180,1000,6000,7123,12500,18000]){
    while(a.t.now()<end) {
      a.t.set(Math.min(end,a.t.now()+steps[n++%steps.length]))
      a.e.update()
    }
    b.t.set(end)
    const x=a.e.getSnapshot(), y=b.e.getSnapshot()
    assert.deepEqual(x.motion,y.motion)
    assert.deepEqual(x.athletes.map(a=>a.reactionEventTimeSeconds),y.athletes.map(a=>a.reactionEventTimeSeconds))
  }
})

test('measured departure, equipment separation, cap, exact reset',()=>{
  const {t,e}=fixture()
  const apply=motionAdapter(race.entries)
  function matrices() {
    race.group.updateMatrixWorld(true)
    return race.entries.map(({model})=>Object.values(model.joints).map(j=>j.matrixWorld.toArray()))
  }
  const start=matrices()
  for(const ms of [0,100,...Array.from({length:100},(_,i)=>120+i*10),3000,6500,20000]){
    t.set(ms)
    const s=e.update()
    apply(s)
    assert.ok(matrices().flat(2).every(Number.isFinite))
    for(const [i,entry] of race.entries.entries()) {
      const m=s.motion[i],root=entry.model.root
      const bounds=new Box3().setFromObject(root,true)
      near(root.position.x,m.visual.x)
      assert.ok(bounds.min.y>=-1e-7 && bounds.max.x<117 && bounds.min.x>=-3)
      assert.ok(bounds.min.z>records[i].z-.61 && bounds.max.z<records[i].z+.61)
      if(!m.effectiveMovementTimeSeconds) assert.deepEqual(matrices()[i],start[i])
      else if(m.visual.x<.6){
        const contact=validateContacts(entry,blocks,paint)
        assert.ok(contact.handGaps.every(g=>g>0))
        assert.deepEqual(contact.errors.filter(x=>x.includes('/') || x==='penetration'),[])
      }
    }
  }
  for(let i=0;i<20;i++) {
    e.resetRace()
    apply(e.getSnapshot())
    assert.deepEqual(matrices(),start)
    e.prepareRace()
    e.startRace()
    t.advance(400)
    apply(e.update())
  }
  e.resetRace()
  apply(e.getSnapshot())
  for(const entry of race.entries) assert.deepEqual(validateContacts(entry,blocks,paint).errors,[])
  race.dispose()
})
