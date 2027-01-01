import {
  Scene, Color, Fog, PerspectiveCamera, WebGLRenderer, HemisphereLight,
  DirectionalLight, GridHelper, Mesh, MeshStandardMaterial, PlaneGeometry,
  ShadowMaterial, PCFShadowMap
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

const canvas = document.querySelector('canvas')
const warning = document.querySelector('[role="alert"]')
let renderer

function unavailable() {
  renderer?.setAnimationLoop(null)
  warning.hidden = false
}

function start() {
  renderer = new WebGLRenderer({ canvas, antialias: true })
  canvas.addEventListener('webglcontextlost', unavailable)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFShadowMap

  const scene = new Scene()
  scene.background = new Color(0xe6eef2)
  scene.fog = new Fog(scene.background, 7, 19)
  const camera = new PerspectiveCamera(38, 1, 0.1, 60)
  const key = new DirectionalLight(0xfff4de, 3)
  key.position.set(4, 8, 3)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  key.shadow.normalBias = 0.015
  scene.add(key, new HemisphereLight(0xffffff, 0xb4c3dc, 1.65))

  const floor = new Mesh(new PlaneGeometry(48, 48), new ShadowMaterial({ opacity: 0.16 }))
  floor.rotation.x = -Math.PI / 2
  floor.receiveShadow = true
  const grid = new GridHelper(48, 48, 0x9aafbd, 0xc7d5dd)
  grid.position.y = 0.002
  scene.add(floor, grid)

  const cube = new Mesh(
    new RoundedBoxGeometry(2, 2, 2, 4, 0.09),
    new MeshStandardMaterial({ color: 0xff591e, roughness: 0.36 })
  )
  cube.geometry.computeBoundingBox()
  cube.position.y = -cube.geometry.boundingBox.min.y
  cube.castShadow = true
  scene.add(cube)

  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas
    if (!width || !height) return
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.position.set(4, 3.6, 6).multiplyScalar(Math.max(1, 0.86 / camera.aspect))
    camera.position.y += 0.9
    camera.lookAt(0, 0.9, 0)
    camera.updateProjectionMatrix()
  }
  resize()
  new ResizeObserver(resize).observe(canvas)
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  renderer.setAnimationLoop(time => {
    try {
      if (!reducedMotion.matches) cube.rotation.y = time * 0.00028
      renderer.render(scene, camera)
    } catch {
      unavailable()
    }
  })
}

try {
  start()
} catch {
  unavailable()
}
