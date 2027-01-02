import { BufferGeometry, Color, Float32BufferAttribute, Group, Mesh, MeshStandardMaterial } from 'three'
import { body } from './athlete-specifications.js'

// Elliptical rings follow the lateral slope between joint centres.
function shape(rows, slope) {
  const vertices = [], colors = [], indices = [], n = 16
  const color = new Color()
  function loft(rings) {
    const base = vertices.length/3
    rings.forEach(([y,d,w,x,tint],j) => {
      if (tint !== undefined) color.setHex(tint)
      for (let i=0;i<n;i++) {
        const a = 2*Math.PI*i/n
        vertices.push(x+d*Math.cos(a)/2,y,slope*y+w*Math.sin(a)/2)
        colors.push(color.r,color.g,color.b)
        const k = base+j*n+i, next = base+j*n+(i+1)%n
        if (j) indices.push(k-n,k,next,next,next-n,k-n)
        if (i>0 && i<n-1) {
          if (!j) indices.push(base,k,next)
          if (j===rings.length-1) indices.push(base+j*n,next,k)
        }
      }
    })
  }
  loft(rows)
  if (rows===body.profiles.head) {
    loft([[.053,.021,.024,.098,0xb87955],[.062,.033,.028,.101],[.101,.009,.009,.096]])
    for (const z of [-.035,.035]) {
      const start = vertices.length
      loft([[.089,.006,.011,.094,0x30252a],[.097,.007,.015,.094]])
      for (let i=start+2;i<vertices.length;i+=3) vertices[i]+=z
    }
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position',new Float32BufferAttribute(vertices,3))
  geometry.setAttribute('color',new Float32BufferAttribute(colors,3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

// A factory owns one pool. Its last live instance releases the shared GPU assets.
export function createAthleteFactory() {
  const geometries = new Map()
  let material, users = 0
  return function create() {
    material ??= new MeshStandardMaterial({vertexColors:true,roughness:.82})
    const joints = Object.create(null), parts = Object.create(null)
    for (const [name,[parent,x,y,z]] of Object.entries(body.pivots)) {
      const joint = joints[name] = new Group()
      joint.name = name
      joint.position.set(x,y,z)
      if (parent) joints[parent].add(joint)
    }
    function attach(name, pivot, profile, end) {
      const key = end ? name : profile
      const tip = joints[end]?.position
      if (!geometries.has(key)) geometries.set(key,shape(body.profiles[profile],tip ? tip.z/tip.y : 0))
      const mesh = parts[name] = new Mesh(geometries.get(key),material)
      mesh.name = name+'Surface'
      joints[pivot].add(mesh)
    }
    for (const key of ['pelvis','torso','neck','head']) attach(key,key,key)
    for (const s of ['left','right']) {
      attach(s+'UpperArm',s+'Shoulder','UpperArm',s+'Elbow')
      attach(s+'Forearm',s+'Elbow','Forearm',s+'Wrist')
      attach(s+'Hand',s+'Wrist','Hand')
      attach(s+'Thigh',s+'Hip','Thigh',s+'Knee')
      attach(s+'Shin',s+'Knee','Shin',s+'Ankle')
      attach(s+'Foot',s+'Ankle','Foot')
    }
    users++
    let disposed = false
    return Object.freeze({root:joints.root,joints:Object.freeze(joints),parts:Object.freeze(parts),
      get disposed() { return disposed },
      dispose() {
        if (disposed) return
        disposed = true
        joints.root.removeFromParent()
        if (--users===0) {
          geometries.forEach(g => g.dispose())
          geometries.clear()
          material.dispose()
          material = undefined
        }
      }
    })
  }
}
export const createAthleteModel = () => createAthleteFactory()()
function live(model) {
  if (!model || model.disposed !== false || !model.root?.isGroup) throw new TypeError('Invalid or disposed model')
  return model
}
export const getAthleteJoint = (model,name) => live(model).joints[name] ?? null
export const getAthleteBodyPart = (model,name) => live(model).parts[name] ?? null
export function getAthleteTorsoReference(model) {
  const mesh = getAthleteBodyPart(model,'torso')
  mesh.updateWorldMatrix(true,false)
  return {mesh, geometry:mesh.geometry, matrixWorld:mesh.matrixWorld, pivot:model.joints.torso}
}
export function resetAthletePose(model) {
  for (const [name,joint] of Object.entries(live(model).joints)) {
    if (joint===model.root) continue // Placement belongs to the caller.
    joint.position.fromArray(body.pivots[name],1)
    joint.rotation.set(0,0,0)
    joint.scale.setScalar(1)
  }
  model.root.updateMatrixWorld(true)
}
export const disposeAthleteModel = model => model.dispose()
