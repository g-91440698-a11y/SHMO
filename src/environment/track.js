import { BufferGeometry, Float32BufferAttribute, Mesh, MeshStandardMaterial } from 'three'
import { CORRIDOR } from '../config/world-config.js'

// Clockwise in the XZ diagram. Both meshes use these exact world-space edges.
// Local Y=0 is the top of the stadium group, translated by WORLD_CONFIG.groundY.
export function trackCorners() {
  const { minX, maxX, minZ, maxZ } = CORRIDOR
  return [minX, 0, minZ, minX, 0, maxZ, maxX, 0, maxZ, maxX, 0, minZ]
}

export function createTrack() {
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(trackCorners(), 3))
  geometry.setIndex([0, 1, 2, 0, 2, 3])
  geometry.computeVertexNormals()
  const surface = new Mesh(geometry, new MeshStandardMaterial({
    color: 0xb65d47, roughness: 0.94, metalness: 0
  }))
  surface.name = 'track'
  surface.receiveShadow = true
  return surface
}
