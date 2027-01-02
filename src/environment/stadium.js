import {
  BoxGeometry, Color, Group, IcosahedronGeometry, InstancedMesh,
  Mesh, MeshStandardMaterial, Object3D, BufferGeometry, Float32BufferAttribute
} from 'three'
import { createTrack, trackCorners } from './track.js'
import { CORRIDOR as c, WORLD_CONFIG } from '../config/world-config.js'

// Provisional architectural dimensions only. None define track geometry.
export const SITE = Object.freeze({ length: 160, width: 112, centerZ: -32 })

// Outer rim, track opening and bottom rim share the same corner order.
// The top consists of four trapezoids, with no face beneath the running surface.
function createGround() {
  const left = c.centerX - SITE.length / 2
  const right = c.centerX + SITE.length / 2
  const back = SITE.centerZ - SITE.width / 2
  const front = SITE.centerZ + SITE.width / 2
  const rim = y => [left,y,back, left,y,front, right,y,front, right,y,back]
  const vertices = [...rim(0), ...trackCorners(), ...rim(-1.2)]
  const indices = [8,10,9, 8,11,10]
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    indices.push(i,j,j+4, i,j+4,i+4, i,i+8,j+8, i,j+8,j)
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3))
  geometry.setIndex(indices)
  const ground = new Mesh(geometry, new MeshStandardMaterial({
    color: 0xc5d1d1, roughness: 0.86, flatShading: true
  }))
  ground.name = 'ground'
  ground.receiveShadow = true
  return ground
}

export function createStadium() {
  const group = new Group()
  group.position.y = WORLD_CONFIG.groundY
  const box = new BoxGeometry()
  const solid = new MeshStandardMaterial({ roughness: 0.86 })
  const transform = new Object3D()
  const x = c.centerX

  // Each batch shares one primitive, with per-instance transforms and colours.
  function batch(name, items, geometry = box, cast = false) {
    const mesh = new InstancedMesh(geometry, solid, items.length)
    mesh.name = name
    items.forEach(([px, y, z, w, h, d, color, tilt = 0], i) => {
      transform.position.set(px, y, z)
      transform.scale.set(w, h, d)
      transform.rotation.x = tilt
      transform.updateMatrix()
      mesh.setMatrixAt(i, transform.matrix)
      mesh.setColorAt(i, new Color(color))
    })
    mesh.receiveShadow = true
    mesh.castShadow = cast
    group.add(mesh)
  }

  group.add(createGround(), createTrack())
  batch('infield', Array.from({ length: 16 }, (_, i) =>
    [x - 60 + 8*i, 0.025, -31, 8, 0.05, 52, i%2 ? 0x67ad74 : 0x70b77a]))

  const tiers = [], seats = [], structure = [], roof = []
  const navy = 0x213e54, white = 0xf8faf4, orange = 0xff7439
  for (let row = 0; row < 14; row++) {
    const z = -62 - row * 1.1
    const top = 0.65 + row * 0.56
    tiers.push([x, top/2, z, 122, top, 1.1, 0x95a8b0])
    for (let bay = 0; bay < 8; bay++) {
      for (let i = 0; i < 22; i++) {
        const px = x - 52.5 + bay * 15 + (i - 10.5) * 0.6
        const color = row === 6 || row === 7 ? white :
          [0x006d81, 0x008ea4, 0x0da7ac, 0x135876][(bay + Math.floor(row/3)) % 4]
        seats.push([px, top + 0.19, z, 0.53, 0.38, 0.58, color])
      }
    }
  }
  for (let i = 0; i <= 8; i++) {
    const px = x - 60 + 15*i
    structure.push([px, 6.75, -79, 0.65, 13.5, 0.75, navy],
      [px, 13.55, -74, 0.5, 0.55, 15, navy, -0.10])
    if (i < 8) {
      roof.push([px+7.5, 14, -74, 14.9, 0.46, 15, white, -0.10],
        [px+7.5, 14.62, -66.5, 14.9, 0.54, 0.18, orange])
    }
  }
  structure.push([x, 0.45, -60, 122, 0.9, 0.4, navy])
  for (const dx of [-74, 74]) {
    for (const z of [-64, 11]) {
      structure.push([x+dx, 11, z, 0.52, 22, 0.52, navy],
        [x+dx, 22, z, 5, 2.8, 0.45, navy])
      for (let i=0; i<6; i++) for (let j=0; j<3; j++) {
        structure.push([x+dx-2+i*0.8, 21.2+j*0.8, z+0.25, 0.68, 0.65, 0.15, white])
      }
    }
  }
  batch('terraces', tiers, box, true)
  batch('seats', seats)
  batch('supports and towers', structure, box, true)
  batch('canopy', roof, box, true)

  const edge = [], crowns = []
  for (const sign of [-1,1]) {
    edge.push([x + sign*79.5, 0.5, -32, 0.45, 1, 112, navy],
      [x, 0.5, -32 + sign*55.5, 159, 1, 0.45, navy])
    for (let i=0; i<9; i++) {
      const px = x + sign*74, z = -53 + i*6.5
      edge.push([px, 1.35, z, 0.42, 2.7, 0.42, 0x81674c])
      crowns.push([px, 3.9, z, 2.25, 2.6+i%3*0.45, 2.25, i%2 ? 0x358369 : 0x4d9865])
    }
  }
  batch('perimeter', edge)
  batch('trees', crowns, new IcosahedronGeometry(1, 0), true)
  return group
}
