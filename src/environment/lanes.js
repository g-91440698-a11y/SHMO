import { WORLD_CONFIG as w, CORRIDOR as c } from '../config/world-config.js'

// +X forward, +Y up, +Z to the runner's right. Canonical millimetres
// keep decimal boundaries (including half-line centres) reproducible.
const metric = value => Math.round(value * 1000) / 1000
const edge = index => metric(w.trackMinZ + index * w.laneWidth)
const point = (x, z) => Object.freeze({ x, y: w.groundY, z })

export function createLaneDefinitions() {
  return Object.freeze(Array.from({ length: w.laneCount }, (_, index) => {
    const minZ = edge(index)
    const maxZ = edge(index + 1)
    const centerZ = metric((minZ + maxZ) / 2)
    return Object.freeze({
      laneId: index + 1, nominalWidth: w.laneWidth, minZ, centerZ, maxZ,
      surfaceY: w.groundY, surfaceMinX: c.minX, surfaceMaxX: c.maxX,
      raceStartX: w.startX, raceFinishX: w.finishX, raceDistance: c.distance,
      startCenter: point(w.startX, centerZ), finishCenter: point(w.finishX, centerZ),
      leftBoundaryZ: minZ, rightBoundaryZ: maxZ,
      rightLineMinZ: metric(maxZ - w.lineWidth),
      rightLineCenterZ: metric(maxZ - w.lineWidth / 2),
      rightLineMaxZ: maxZ
    })
  }))
}

export const lanes = createLaneDefinitions()

export function getLaneById(id) {
  return Number.isInteger(id) && id >= 1 && id <= lanes.length ? lanes[id - 1] : null
}

export function getLaneCenterPosition(id, x) {
  const lane = getLaneById(id)
  return lane && Number.isFinite(x) && x >= c.minX && x <= c.maxX
    ? point(x, lane.centerZ) : null
}

// Never round input. Shared edges map to the next lane for software lookup
// only. The outside edge belongs to the last lane. No infringement decisions.
export function getLaneAtZ(z) {
  if (!Number.isFinite(z) || z < c.minZ || z > c.maxZ) return null
  return lanes.find(lane => z < lane.maxZ) ?? lanes.at(-1)
}
