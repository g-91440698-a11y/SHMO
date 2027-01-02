import { BufferGeometry, Float32BufferAttribute, Mesh, MeshBasicMaterial, MeshStandardMaterial } from 'three'

export function createIdentities() {
  return Object.freeze(['#DC2626','#2563EB','#EAB308','#16A34A','#EA580C','#9333EA','#0891B2','#DB2777']
    .map((colour,i) => Object.freeze({id:'A0'+(i+1),lane:i+1,bib:i+1,colour})))
}
export const identities = createIdentities()
export const identityById = id => identities.find(a => a.id===id) ?? null
export const identityByLane = lane => identities.find(a => a.lane===lane) ?? null

// Binary rows, top first. The screen-right axis is -Z from the front, +Z from behind.
const digits = ['26227','71747','71717','55711','74717','74757','71222','75757']
function bibSurface(number,torso) {
  const pos = [], rgb = [], indices = []
  const attr = torso.geometry.attributes.position
  // Sample the actual piecewise triangular shirt at each corner.
  const {index} = torso.geometry
  function sample(y,z,side) {
    let depth = -Infinity
    for (let i=0;i<index.count;i+=3) {
      const [a,b,c] = [0,1,2].map(j=>index.getX(i+j))
      const u = attr.getY(a), v = attr.getZ(a)
      const by = attr.getY(b)-u, bz = attr.getZ(b)-v
      const cy = attr.getY(c)-u, cz = attr.getZ(c)-v
      const det = by*cz-bz*cy
      if (!det) continue
      const s = ((y-u)*cz-(z-v)*cy)/det, t = ((z-v)*by-(y-u)*bz)/det
      if (s>=-1e-7 && t>=-1e-7 && s+t<=1.0000001)
        depth = Math.max(depth,side*((1-s-t)*attr.getX(a)+s*attr.getX(b)+t*attr.getX(c)))
    }
    if (!Number.isFinite(depth)) throw new Error('Bib outside shirt')
    return side*(depth+.00085)
  }
  for (const side of [1,-1]) {
    const points = []
    for (let r=0;r<=14;r++) for (let c=0;c<=10;c++) {
      const y = .32-r*.011, z = side*(5-c)*.014
      points.push([sample(y,z,side),y,z])
    }
    for (let r=0;r<14;r++) for (let c=0;c<10;c++) {
      const row = digits[number-1][Math.floor(r/2)-1]
      const dark = c>=2 && c<8 && (Number(row) & (4>>Math.floor((c-2)/2)))
      const i=pos.length/3, k=r*11+c
      for (const j of [k,k+11,k+12,k+1]) {
        pos.push(...points[j])
        rgb.push(...(dark ? [.008,.015,.035] : [1,1,1]))
      }
      indices.push(i,i+1,i+2,i,i+2,i+3)
    }
  }
  const g = new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(pos,3))
  g.setAttribute('color',new Float32BufferAttribute(rgb,3))
  g.setIndex(indices)
  return g
}

export function applyPresentation(model,identity) {
  if (model.disposed || !identity || identityById(identity.id)!==identity || model.joints.torso.getObjectByName('bib'))
    throw new TypeError('Invalid presentation')
  const shirt = model.parts.torso, original = shirt.material
  const kit = new MeshStandardMaterial({color:identity.colour,roughness:.82})
  const bib = new Mesh(bibSurface(identity.bib,shirt),new MeshBasicMaterial({vertexColors:true}))
  bib.name = 'bib'
  model.joints.torso.add(bib)
  shirt.material = kit
  let released = false
  return {bib,dispose() {
    if (released) return
    released = true
    shirt.material = original
    bib.removeFromParent()
    bib.geometry.dispose()
    bib.material.dispose()
    kit.dispose()
  }}
}
