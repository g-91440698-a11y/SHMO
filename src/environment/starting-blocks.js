import {
  Box3, BoxGeometry, BufferGeometry, Color, CylinderGeometry, Float32BufferAttribute,
  InstancedMesh, Matrix4, MeshStandardMaterial, Vector3
} from 'three'
import { WORLD_CONFIG as w, CORRIDOR } from '../config/world-config.js'
import { lanes, getLaneById } from './lanes.js'
import { getStartLineDefinition } from './markings.js'

const freeze = Object.freeze
const start = getStartLineDefinition()
const xyz = (...values) => freeze(values)

// Provisional SHMO dimensions in metres. These are not WA dimensional limits.
export function createStartingBlockSpecifications() {
  return freeze({
    rail: freeze({ length: 0.90, width: 0.07, height: 0.049, clearance: 0.20 }),
    plate: freeze({ length: 0.18, width: 0.14, thickness: 0.020, tread: 0.006 }),
    offset: 0.113, baseHeight: 0.018, pitch: 0.03,
    front: freeze({ x: -0.48, angle: 45, foot: 'left' }),
    rear: freeze({ x: -0.78, angle: 60, foot: 'right' })
  })
}
export const specs = createStartingBlockSpecifications()
const { rail, plate } = specs

// Local +X runs down the slope, +Y points out of the pad, +Z across it.
// Matrix origin is the contact centre. Plates slope up towards the rear.
function contact(setting, origin) {
  const a = setting.angle * Math.PI / 180
  const sin = Math.sin(a), cos = Math.cos(a)
  const normal = xyz(sin, cos, 0)
  const tangent = xyz(cos, -sin, 0)
  const center = xyz(origin[0] + setting.x,
    origin[1] + specs.baseHeight + plate.length / 2 * sin + plate.thickness * cos,
    origin[2] + (setting.foot === 'left' ? -specs.offset : specs.offset))
  return freeze({
    ...setting, center, normal, tangent, across: xyz(0, 0, 1), dimensions: plate,
    matrix: freeze(new Matrix4().makeRotationZ(-a).setPosition(...center).toArray())
  })
}

export function createStartingBlockDefinitions() {
  return freeze(lanes.map(l => {
    const origin = xyz(start.farEdgeX, w.groundY, l.centerZ)
    return freeze({
      laneId: l.laneId, origin, forward: xyz(1, 0, 0), groundY: w.groundY,
      startX: start.farEdgeX, matrix: freeze(new Matrix4().makeTranslation(...origin).toArray()),
      front: contact(specs.front, origin), rear: contact(specs.rear, origin)
    })
  }))
}
export const blocks = createStartingBlockDefinitions()
export function getStartingBlockDefinition(id) {
  return getLaneById(id) ? blocks[id - 1] : null
}
export function getFootplateContactMetadata(id) {
  const b = getStartingBlockDefinition(id)
  return b && freeze({ front: b.front, rear: b.rear })
}

// Batch the fixed components once. Named vertex ranges retain part identity.
function assemblyGeometry() {
  const positions = [], normals = [], colors = [], indices = [], parts = {}
  const alloy = 0x98a8b4, steel = 0x526476, bright = 0xdbe3e7, rubber = 0x192834
  const translate = (...p) => new Matrix4().makeTranslation(...p)
  function add(name, geometry, tint, matrix) {
    const first = positions.length / 3
    geometry.applyMatrix4(matrix)
    const { position, normal } = geometry.attributes
    const rgb = new Color(tint).toArray()
    // Snap residuals from translated Float32 half-heights to the support plane.
    for (let j = 0; j < position.count; j++) {
      if (Math.abs(position.getY(j)) < 1e-9) position.setY(j, 0)
    }
    positions.push(...position.array)
    normals.push(...normal.array)
    for (let i = 0; i < position.count; i++) colors.push(...rgb)
    for (const i of geometry.index.array) indices.push(i + first)
    parts[name] = { first, end: first + position.count }
    geometry.dispose()
  }
  const box = (name, size, tint, matrix) => add(name, new BoxGeometry(...size), tint, matrix)
  const mid = -rail.clearance - rail.length / 2
  box('rail', [rail.length, rail.height, rail.width], alloy, translate(mid, rail.height / 2, 0))
  box('channel', [0.78, 0.002, 0.037], steel, translate(mid, rail.height + 0.001, 0))
  for (let i = -11; i <= 11; i++) {
    box('slot' + i, [0.008, 0.002, 0.029], rubber,
      translate(specs.front.x + (i-5)*specs.pitch, rail.height + 0.003, 0))
  }
  for (const side of [-1, 1]) {
    const x = mid + side * (rail.length / 2 - 0.04)
    box('base' + side, [0.08, 0.012, 0.23], steel, translate(x, 0.006, 0))
    for (const sign of [-1, 1]) {
      add('anchor' + side + ':' + sign, new CylinderGeometry(0.012, 0.012, 0.008, 6),
        bright, translate(x, 0.016, sign * 0.087))
    }
  }
  for (const key of ['front', 'rear']) {
    const b = blocks[0], pad = b[key]
    const local = new Matrix4().fromArray(b.matrix).invert().multiply(new Matrix4().fromArray(pad.matrix))
    const place = (x,y,z) => local.clone().multiply(translate(x,y,z))
    const z = local.elements[14]
    box(key + 'Plate', [plate.length, plate.thickness - plate.tread, plate.width], bright,
      place(0, -(plate.thickness + plate.tread)/2, 0))
    box(key + 'Pad', [plate.length, plate.tread, plate.width], rubber, place(0, -plate.tread/2, 0))
    // Leave a smooth central patch for the contact reference.
    for (let i = -4; i <= 4; i++) if (i) {
      box(key + 'Grip' + i, [0.006, 0.002, 0.126], 0x394955, place(i*0.018, 0.001, 0))
    }
    box(key + 'Shoe', [0.23, specs.baseHeight, 0.156], steel,
      translate(pad.x - 0.026, specs.baseHeight/2, z))
    box(key + 'Clamp', [0.07, 0.029, 0.06], alloy,
      translate(pad.x, 0.029, Math.sign(z)*0.052))
    // Two diagonal struts join the shoe to the underside of each pedal.
    for (const sign of [-1, 1]) {
      const top = new Vector3(-0.045, -plate.thickness, sign*0.048).applyMatrix4(local)
      const bottom = new Vector3(pad.x - 0.126, specs.baseHeight, top.z)
      const delta = top.clone().sub(bottom)
      const brace = new Matrix4().makeRotationZ(Math.atan2(delta.y, delta.x))
      brace.setPosition(bottom.lerp(top, 0.5))
      box(key + 'Brace' + sign, [delta.length(), 0.015, 0.014], alloy, brace)
    }
    const pivot = place(0.079, -plate.thickness, 0).multiply(new Matrix4().makeRotationX(Math.PI/2))
    add(key + 'Pivot', new CylinderGeometry(0.010, 0.010, 0.158, 12), steel, pivot)
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(positions, 3))
  g.setAttribute('normal', new Float32BufferAttribute(normals, 3))
  g.setAttribute('color', new Float32BufferAttribute(colors, 3))
  g.setIndex(indices)
  g.userData.parts = parts
  g.computeBoundingBox()
  return g
}

export function createStartingBlocks() {
  const mesh = new InstancedMesh(assemblyGeometry(),
    new MeshStandardMaterial({ vertexColors: true, metalness: 0.25, roughness: 0.64 }), blocks.length)
  mesh.name = 'starting-blocks'
  blocks.forEach((b,i) => mesh.setMatrixAt(i, new Matrix4().fromArray(b.matrix)))
  mesh.receiveShadow = true
  mesh.castShadow = true
  return mesh
}

export function validateStartingBlockPlacement(mesh) {
  mesh.updateWorldMatrix(true, false)
  const matrix = new Matrix4()
  const boxes = blocks.map((b,i) => {
    mesh.getMatrixAt(i, matrix)
    matrix.premultiply(mesh.matrixWorld)
    const box = new Box3(), p = new Vector3()
    const pos = mesh.geometry.attributes.position
    for (let j = 0; j < pos.count; j++) box.expandByPoint(p.fromBufferAttribute(pos,j).applyMatrix4(matrix))
    return box
  })
  return boxes.map(({ min, max },i) => {
    const lane = lanes[i]
    const gaps = {
      start: start.minX - max.x, back: min.x - CORRIDOR.minX,
      left: min.z - lane.minZ, right: lane.maxZ - max.z,
      adjacent: Math.min(i ? min.z - boxes[i-1].max.z : Infinity,
        i+1 < boxes.length ? boxes[i+1].min.z - max.z : Infinity)
    }
    return { laneId: lane.laneId, min: min.toArray(), max: max.toArray(), gaps,
      valid: mesh.count === blocks.length && Object.values(gaps).every(v => Number.isFinite(v) && v > 0)
        && Math.abs(min.y - w.groundY) <= 1e-6 && Number.isFinite(max.y) }
  })
}

export function disposeStartingBlocks(mesh) {
  mesh.removeFromParent()
  mesh.dispose()
  mesh.geometry.dispose()
  mesh.material.dispose()
}
