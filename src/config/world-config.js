// Right-handed: +X running direction, +Y up, Z lateral. Distances in metres.
// WA01–03 and the SHMO eight-lane brief. References are edges, not paint centres.
export const WORLD_CONFIG = Object.freeze({
  metersPerUnit: 1, groundY: 0, startX: 0, finishX: 100,
  preStartLength: 3, runOutLength: 17,
  laneCount: 8, laneWidth: 1.22, laneWidthTolerance: 0.01,
  lineWidth: 0.05, trackMinZ: 0
})

const w = WORLD_CONFIG
const minX = w.startX - w.preStartLength
const maxX = w.finishX + w.runOutLength
const width = w.laneCount * w.laneWidth
const length = maxX - minX

export const CORRIDOR = Object.freeze({
  minX, maxX, minZ: w.trackMinZ, maxZ: w.trackMinZ + width,
  width, length, area: length * width, distance: w.finishX - w.startX,
  centerX: (minX + maxX) / 2, centerZ: w.trackMinZ + width / 2
})
