import { Box3, Matrix4, Ray, Triangle, Vector3 } from 'three'
import { getStartingBlockDefinition } from '../environment/starting-blocks.js'

function vertices(mesh,matrix=mesh.matrixWorld) {
  const p = mesh.geometry.attributes.position
  return Array.from({length:p.count},(_,i)=>new Vector3().fromBufferAttribute(p,i).applyMatrix4(matrix))
}
function surface(points,index) {
  const faces=[]
  for (let i=0;i<index.length;i+=3) {
    const t=new Triangle(points[index[i]],points[index[i+1]],points[index[i+2]])
    faces.push({t,b:new Box3().setFromPoints([t.a,t.b,t.c])})
  }
  return {faces,points,bounds:new Box3().setFromPoints(points)}
}

// Both directions catch a thin strut through a large face as well as the converse.
function crosses(a,b) {
  const ray=new Ray(), hit=new Vector3()
  function edge(u,v,t) {
    ray.origin.copy(u)
    const d=ray.direction.subVectors(v,u).length()
    ray.direction.normalize()
    return ray.intersectTriangle(t.a,t.b,t.c,false,hit) &&
      hit.distanceTo(u)>.0005 && hit.distanceTo(u)<d-.0005
  }
  const cuts=(s,t)=>edge(s.a,s.b,t)||edge(s.b,s.c,t)||edge(s.c,s.a,t)
  for (const f of a.faces) {
    if (!f.b.intersectsBox(b.bounds)) continue
    for (const g of b.faces) if (f.b.intersectsBox(g.b) && (cuts(f.t,g.t)||cuts(g.t,f.t))) return true
  }
  return false
}

function equipmentParts(mesh,i) {
  const matrix=new Matrix4()
  mesh.getMatrixAt(i,matrix)
  const points=vertices(mesh,matrix.premultiply(mesh.matrixWorld))
  const index=mesh.geometry.index.array
  return Object.entries(mesh.geometry.userData.parts).map(([key,{first,end}])=>{
    const indices=index.filter(j=>j>=first && j<end)
    const part=surface(points.slice(first,end),indices.map(j=>j-first))
    return {key,...part}
  })
}

// Cast into actual downward sole triangles from the centres of the eight grip faces.
// The rigid outsole can overhang the tread. Only supported points count as contact.
function footContact(shoe,pad,key,hardware) {
  const n=new Vector3(...pad.normal), tangent=new Vector3(...pad.tangent)
  const centre=new Vector3(...pad.center)
  const grips=hardware.filter(h=>h.key.startsWith(key+'Grip'))
  const gaps=[]
  let penetration=0
  for (const grip of grips) {
    const top=grip.points.filter(p=>p.clone().sub(centre).dot(n)>.001)
    if (!top.length) continue
    const patch=top.reduce((v,p)=>v.add(p),new Vector3()).divideScalar(top.length)
    const offset=patch.clone().sub(centre)
    if (Math.abs(offset.dot(tangent))>pad.dimensions.length/2 || Math.abs(offset.z)>pad.dimensions.width/2) continue
    const ray=new Ray(patch.clone().addScaledVector(n,-.01),n)
    const hit=new Vector3()
    for (const {t} of shoe.faces) {
      if (t.getNormal(new Vector3()).dot(n)>-.99999) continue
      if (ray.intersectTriangle(t.a,t.b,t.c,true,hit)) {
        gaps.push(hit.clone().sub(patch).dot(n))
        break
      }
    }
    for (const p of shoe.points) penetration=Math.max(penetration,patch.clone().sub(p).dot(n))
  }
  return {samples:gaps.length,gap:gaps.length?Math.max(...gaps.map(Math.abs)):null,penetration}
}

export function startEdge(paint) {
  paint.updateWorldMatrix(true,false)
  const {first,end}=paint.userData.ranges.start
  return Math.min(...vertices(paint).slice(first,end).map(p=>p.x))
}

export function validateContacts({model,assignment},equipment,paint) {
  const {lane,block,identity}=assignment
  const errors=[]
  const require=(condition,label)=>{ if (!condition) errors.push(label) }
  require(block===getStartingBlockDefinition(lane.laneId) && lane.laneId===identity.lane,'association')
  model.root.updateWorldMatrix(true,true)
  equipment.updateWorldMatrix(true,false)
  const origin=model.root.getWorldPosition(new Vector3())
  const hardware=equipmentParts(equipment,lane.laneId-1)
  const parts=Object.fromEntries(Object.entries(model.parts).map(([name,m])=>
    [name,surface(vertices(m),m.geometry.index.array)]))
  const bounds=new Box3().setFromObject(model.root,true)
  const line=startEdge(paint)
  const handGaps=[parts.leftHand,parts.rightHand].map(p=>p.bounds.min.y-lane.surfaceY)
  const kneeGap=Math.min(parts.rightThigh.bounds.min.y,parts.rightShin.bounds.min.y)-lane.surfaceY
  const feet=[footContact(parts.leftFoot,block.front,'front',hardware),footContact(parts.rightFoot,block.rear,'rear',hardware)]
  const clearance=names=>line-Math.max(...names.map(name=>parts[name].bounds.max.x))
  const handClearance=clearance(['leftHand','rightHand']), footClearance=clearance(['leftFoot','rightFoot'])
  const laneClearance=Math.min(bounds.min.z-lane.minZ,lane.maxZ-bounds.max.z)
  const penetration=Math.max(0,lane.surfaceY-bounds.min.y,...feet.map(f=>f.penetration))
  require(Math.abs(origin.z-lane.centerZ)<=1e-6,'centre')
  require(handGaps.every(g=>Math.abs(g)<=.002),'hands')
  require(Math.abs(kneeGap)<=.002,'knee')
  require(handClearance>0 && footClearance>0 && bounds.max.x<line,'line')
  require(laneClearance>0,'lane')
  require(penetration<=.0005,'penetration')
  feet.forEach((f,i)=>require(f.samples===8 && f.gap<=.002,i?'rear':'front'))
  for (const [name,part] of Object.entries(parts)) for (const h of hardware) {
    if (!part.bounds.intersectsBox(h.bounds)) continue
    // Intended grip contacts are checked above by support-plane separation.
    if ((name==='leftFoot' && h.key.startsWith('frontGrip')) ||
        (name==='rightFoot' && h.key.startsWith('rearGrip'))) continue
    require(!crosses(part,h),name+' / '+h.key)
  }
  return {id:identity.id,bib:identity.bib,lane:lane.laneId,block:block.laneId,origin,bounds,handGaps,
    knee:'right',kneeGap,feet,line,handClearance,footClearance,laneClearance,penetration,errors}
}
export function validateFormation(entries,equipment,paint) {
  const results=entries.map(entry=>validateContacts(entry,equipment,paint))
  for (const a of results) {
    a.adjacent=Math.min(...results.filter(b=>b!==a).map(b=>Math.max(
      b.bounds.min.z-a.bounds.max.z,a.bounds.min.z-b.bounds.max.z)))
    if (a.adjacent<=0) a.errors.push('overlap')
  }
  return results
}
