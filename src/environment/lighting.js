import { Color, DirectionalLight, HemisphereLight, PCFShadowMap } from 'three'
import { CORRIDOR } from '../config/world-config.js'
import { SITE } from './stadium.js'

export function daylight(scene, renderer) {
  scene.background = new Color(0xdcebf2)
  scene.add(new HemisphereLight(0xf3faff, 0xd2dad3, 1.65))
  const sun = new DirectionalLight(0xfff4dc, 2.35)
  sun.target.position.set(CORRIDOR.centerX, 0, SITE.centerZ)
  sun.position.copy(sun.target.position).add({ x: -70, y: 120, z: 65 })
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  Object.assign(sun.shadow.camera, { left: -105, right: 105, top: 105, bottom: -105, near: 1, far: 300 })
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.normalBias = 0.09
  sun.shadow.bias = -0.00015
  scene.add(sun, sun.target)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFShadowMap
  // All casters and sunlight are static.
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.needsUpdate = true
}
