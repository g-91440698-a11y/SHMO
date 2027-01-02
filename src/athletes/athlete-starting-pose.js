import { Box3, Vector3 } from 'three'
import { resetAthletePose } from './athlete-model.js'

const angle = p => Math.atan2(p.y,p.x)
const length = p => Math.hypot(p.x,p.y)
const minimum = mesh => new Box3().setFromObject(mesh,true).min.y
function solve(fn,lo,hi) {
  let a = fn(lo), b = fn(hi)
  if (!Number.isFinite(a+b) || a*b>0) throw new RangeError('Contact not bracketed')
  for (let i=0;i<30;i++) {
    const mid = (lo+hi)/2, value = fn(mid)
    if (!Number.isFinite(value)) throw new RangeError('Invalid pose')
    if (Math.abs(value)<1e-9) return
    if (value*a>0) { lo=mid; a=value } else hi=mid
  }
  if (Math.abs(fn((lo+hi)/2))>1e-7) throw new Error('Contact unresolved')
}

// Fixed sagittal two-link solve. The existing lateral offsets put each sole 1 mm inboard of pad centre.
export function applyStartingPose(model,block) {
  resetAthletePose(model)
  const {root,joints:j,parts:p} = model
  const [x,y,z] = block.origin
  root.position.set(x-.555,y,z)
  root.rotation.set(0,0,0)
  function leg(side,pad) {
    const hip=j[side+'Hip'], knee=j[side+'Knee'], ankle=j[side+'Ankle']
    // Sole centre sits on the 2 mm raised grip ridges, parallel to the tread.
    const target = new Vector3(...pad.center).addScaledVector(new Vector3(...pad.normal),.078125+.002)
      .addScaledVector(new Vector3(...pad.tangent),side==='right' ? -.100 : -.090)
    const delta = target.sub(hip.getWorldPosition(new Vector3()))
    if (Math.abs(delta.z-knee.position.z-ankle.position.z)>pad.dimensions.width/2-.054) throw new Error('Lateral mismatch')
    const a=length(knee.position), b=length(ankle.position), d=length(delta)
    const bend = Math.acos((a*a+d*d-b*b)/(2*a*d))
    if (!Number.isFinite(bend)) throw new RangeError('Unreachable ankle')
    const upper = angle(delta)+bend
    const lower = Math.atan2(delta.y-a*Math.sin(upper),delta.x-a*Math.cos(upper))
    hip.rotation.z = upper-angle(knee.position)
    knee.rotation.z = lower-angle(ankle.position)-hip.rotation.z
    ankle.rotation.z = -pad.angle*Math.PI/180-hip.rotation.z-knee.rotation.z
  }
  solve(height=>{
    j.pelvis.position.y = height
    leg('right',block.rear)
    root.updateWorldMatrix(true,true)
    return Math.min(minimum(p.rightThigh),minimum(p.rightShin))-y
  },.34,.49)
  leg('left',block.front)
  const lean = -59*Math.PI/180
  j.torso.rotation.z = lean
  j.neck.rotation.z = .58
  j.head.rotation.z = .24
  for (const side of ['left','right']) {
    const upper = -.12
    j[side+'Shoulder'].rotation.z = upper-lean
    solve(lower=>{
      j[side+'Elbow'].rotation.z = lower-upper
      j[side+'Wrist'].rotation.z = -lower
      root.updateWorldMatrix(true,true)
      return minimum(p[side+'Hand'])-y
    },-.1,1.2)
  }
  for (const joint of Object.values(j)) if (!joint.matrixWorld.elements.every(Number.isFinite))
    throw new Error('Non-finite pose')
  return model
}
