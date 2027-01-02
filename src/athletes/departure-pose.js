import { Box3 } from 'three'

// One static drive pose after release. No stride cycle or contact simulation.
const drive = {
  torso:-.24, neck:.15, leftHip:.85, leftKnee:-1.22, leftAnkle:.29,
  rightHip:-.22, rightKnee:-.15, rightAnkle:.18,
  leftShoulder:-.65, leftElbow:1.2, rightShoulder:.77, rightElbow:1.23
}
function smooth(value) {
  const t = Math.min(1,Math.max(0,value))
  return t*t*(3-2*t)
}

export function departure(model) {
  const { joints,root } = model
  const controls = Object.entries(joints).filter(([key]) => key !== 'root')
    .map(([key,j]) => ({ j, start:j.rotation.clone(), end:drive[key] ?? 0 }))
  const initial = joints.pelvis.position.y
  const box = new Box3()
  let settled = false
  return (seconds,x) => {
    root.position.x = x
    if (settled && seconds >= .65 && x >= .37) return
    settled = seconds >= .65 && x >= .37
    const blend = smooth((seconds-.125)/.45)
    for (const {j,start,end} of controls) {
      if (blend === 0) j.rotation.copy(start)
      else j.rotation.z = start.z + Math.atan2(Math.sin(end-start.z),Math.cos(end-start.z))*blend
    }
    joints.pelvis.position.y = initial
    if (!seconds) return
    // Lift clear of the tread before extending. Keep the lowest vertex above
    // the equipment until the root has passed it, then lower onto the track.
    root.updateWorldMatrix(true,true)
    const floor = .235*Math.min(1,seconds/.125)*(1-smooth((x+.05)/.42))
    joints.pelvis.position.y += floor - box.setFromObject(root,true).min.y
  }
}
