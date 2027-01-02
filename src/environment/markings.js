import { BufferGeometry, Float32BufferAttribute, Mesh, MeshBasicMaterial } from 'three'
import { WORLD_CONFIG as w, CORRIDOR as c } from '../config/world-config.js'
import { lanes } from './lanes.js'

const freeze = Object.freeze
const width = w.lineWidth

export function createMarkingDefinitions() {
  const transverse = x => ({
    minX: x, maxX: x + width, centerX: x + width / 2,
    minZ: c.minZ, maxZ: c.maxZ, referenceX: x
  })
  const start = freeze({ ...transverse(w.startX), farEdgeX: w.startX })
  const finish = freeze({
    ...transverse(w.finishX), nearEdgeX: w.finishX, farEdgeX: w.finishX + width,
    plane: freeze({ axis: 'x', x: w.finishX })
  })
  // SHMO straight only. Guide the approach, leave the run-out clear.
  const extent = { minX: c.minX, maxX: finish.maxX }
  const inner = freeze({ ...extent, minZ: c.minZ - width, maxZ: c.minZ, centerZ: c.minZ - width / 2 })
  const right = freeze(lanes.map(l => freeze({
    ...extent, laneId: l.laneId, minZ: l.rightLineMinZ, maxZ: l.rightLineMaxZ,
    centerZ: l.rightLineCenterZ, outer: l === lanes.at(-1)
  })))
  // Facilities Manual 2.2.1.6 permits numbers at least 0.50 m high.
  // SHMO stencil reads along +X, with its right side toward +Z.
  const numbers = freeze(lanes.map(l => freeze({
    laneId: l.laneId, minX: finish.nearEdgeX - 1.5, maxX: finish.nearEdgeX - 0.5,
    minZ: l.centerZ - 0.3, maxZ: l.centerZ + 0.3, centerZ: l.centerZ
  })))
  return freeze({ start, finish, inner, right, numbers, y: w.groundY,
    distance: finish.nearEdgeX - start.farEdgeX })
}

export const markings = createMarkingDefinitions()
export const getStartLineDefinition = () => markings.start
export const getFinishLineDefinition = () => markings.finish
export const getLaneMarkingDefinitions = () => markings.right

// Rows from the top (+X) of each local stencil. No font or texture.
const digits = [
  ['010','110','010','010','111'], ['111','001','111','100','111'],
  ['111','001','111','001','111'], ['101','101','111','001','001'],
  ['111','100','111','001','111'], ['111','100','111','101','111'],
  ['111','001','010','010','010'], ['111','101','111','101','111']
]

export function createTrackMarkings() {
  const { inner, right, start, finish, numbers, y } = markings
  const vertices = [], colors = [], indices = [], ranges = {}
  function part(name, build) {
    const first = vertices.length / 3
    build()
    ranges[name] = { first, end: vertices.length / 3 }
  }
  function rect(x0, x1, z0, z1, color = 1) {
    const i = vertices.length / 3
    vertices.push(x0,y,z0, x0,y,z1, x1,y,z1, x1,y,z0)
    for (let k = 0; k < 12; k++) colors.push(color)
    indices.push(i,i+1,i+2, i,i+2,i+3)
  }
  // Tile the intersections instead of stacking paint at equal depth.
  const lines = [inner, ...right]
  for (const line of lines) {
    part(line === inner ? 'inner' : 'right' + line.laneId, () => {
      const { minX, maxX, minZ, maxZ } = line
      rect(minX, start.minX, minZ, maxZ)
      rect(start.maxX, finish.minX, minZ, maxZ)
      if (line === inner) {
        rect(start.minX, start.maxX, minZ, maxZ)
        rect(finish.minX, maxX, minZ, maxZ)
      }
    })
  }
  part('start', () => rect(start.minX, start.maxX, start.minZ, start.maxZ))
  part('finish', () => {
    // Figure 2.2.2.1 detail C, black intersections only on the finish side.
    const end = finish.nearEdgeX + 0.02
    for (const l of right) {
      rect(finish.minX, end, lanes[l.laneId - 1].minZ, l.minZ)
      rect(finish.minX, end, l.minZ, l.maxZ, 0)
    }
    rect(end, finish.maxX, finish.minZ, finish.maxZ)
  })
  for (const n of numbers) part('number' + n.laneId, () => {
    const rows = digits[n.laneId - 1]
    const dx = (n.maxX - n.minX) / rows.length
    const dz = (n.maxZ - n.minZ) / rows[0].length
    rows.forEach((row, i) => {
      for (const run of row.matchAll(/1+/g)) {
        rect(n.maxX - (i+1)*dx, n.maxX - i*dx,
          n.minZ + run.index*dz, n.minZ + (run.index + run[0].length)*dz)
      }
    })
  })
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3))
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3))
  geometry.setIndex(indices)
  const mesh = new Mesh(geometry, new MeshBasicMaterial({
    vertexColors: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1
  }))
  mesh.name = 'markings'
  mesh.userData.ranges = ranges
  return mesh
}

export function disposeTrackMarkings(mesh) {
  mesh.removeFromParent()
  mesh.geometry.dispose()
  mesh.material.dispose()
}
