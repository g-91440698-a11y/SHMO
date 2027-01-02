import { blocks, createStartingBlocks, specs, validateStartingBlockPlacement } from './environment/starting-blocks.js'
import { createTrackMarkings, markings } from './environment/markings.js'
import { lanes } from './environment/lanes.js'
import { Mesh, PlaneGeometry, MeshBasicMaterial, PerspectiveCamera, Scene, Vector3, WebGLRenderer } from 'three'
import { CORRIDOR } from './config/world-config.js'
import { createStadium, SITE } from './environment/stadium.js'
import { daylight } from './environment/lighting.js'

document.querySelector('#dimensions').textContent = `${CORRIDOR.length} × ${CORRIDOR.width} m · ${lanes.length} lorong spatial`
const canvas = document.querySelector('canvas')
const warning = document.querySelector('[role="alert"]')
const buttons = document.querySelectorAll('button[data-view]')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const inspect = import.meta.env.DEV && new URLSearchParams(location.search).has('inspect')
let renderer

function unavailable() {
  renderer?.setAnimationLoop(null)
  warning.hidden = false
}

function start() {
  renderer = new WebGLRenderer({ canvas, antialias: true })
  const scene = new Scene()
  const camera = new PerspectiveCamera(34, 1, 0.5, 650)
  const stadium = createStadium()
  const paint = createTrackMarkings()
  const equipment = createStartingBlocks()
  scene.add(stadium, paint, equipment)
  daylight(scene, renderer)

  // Inspection views only. Fit the selected volume to both viewport axes.
  const views = {
    top: [CORRIDOR.centerZ, 0, CORRIDOR.length, 0, CORRIDOR.width, [0, 1, 0]],
    start: [CORRIDOR.centerZ, 0, 6, 0, CORRIDOR.width, [-0.14, 1, 0], markings.start.referenceX],
    finish: [CORRIDOR.centerZ, 0, 6, 0, CORRIDOR.width, [-0.14, 1, 0], markings.finish.referenceX],
    site: [SITE.centerZ, 7, SITE.length, 24, SITE.width, [0.38, 0.85, 1]],
    stand: [(-82 + CORRIDOR.maxZ) / 2, 7, 124, 18, 82 + CORRIDOR.maxZ, [-0.12, 0.31, 1]],
    track: [CORRIDOR.centerZ, 0, CORRIDOR.length, 1, CORRIDOR.width, [1, 0.62, 0.48]]
  }
  let active = 'site'
  let blockLane = blocks[3]
  let directionBlock = [0.75, 0.78, 1]
  const railX = markings.start.farEdgeX - specs.rail.clearance - specs.rail.length / 2
  let frames = 0
  function draw() {
    if (renderer.getContext().isContextLost()) return
    try {
      renderer.render(scene, camera)
      frames++
    } catch {
      unavailable()
    }
  }
  function fit() {
    const { clientWidth: width, clientHeight: height } = canvas
    if (!width || !height) return
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2))
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    const close = active === 'block'
    const [z, y, w, h, d, direction, x = CORRIDOR.centerX] = close
      ? [blockLane.origin[2], 0.09, 1.02, 0.26, 0.5, directionBlock, railX]
      : views[active]
    camera.near = close ? 0.03 : 0.5
    const target = new Vector3(x, y, z)
    const axis = new Vector3(...direction).normalize()
    camera.position.copy(target).add(axis)
    if (active === 'top' || (close && direction[1] === 1 && !direction[0] && !direction[2])) camera.up.set(0, 0, -1)
    else camera.up.set(0, 1, 0)
    camera.lookAt(target)
    const inverse = camera.quaternion.clone().invert()
    const slope = Math.tan(camera.fov * Math.PI / 360)
    let distance = 0
    for (const i of [-1,1]) for (const j of [-1,1]) for (const k of [-1,1]) {
      const p = new Vector3(i*w/2, j*h/2, k*d/2).applyQuaternion(inverse)
      distance = Math.max(distance, p.z + 1.06 * Math.max(Math.abs(p.x)/camera.aspect, Math.abs(p.y))/slope)
    }
    camera.position.copy(target).addScaledVector(axis, distance)
    camera.far = distance + 250
    camera.updateProjectionMatrix()
    draw()
  }

  function lifecycle() {
    renderer.setAnimationLoop(inspect && !motion.matches && !document.hidden && warning.hidden ? draw : null)
    fit()
  }
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault()
    unavailable()
  })
  canvas.addEventListener('webglcontextrestored', () => {
    daylightSettings()
    warning.hidden = true
    lifecycle()
  })
  function daylightSettings() {
    renderer.shadowMap.enabled = true
    renderer.shadowMap.autoUpdate = false
    renderer.shadowMap.needsUpdate = true
  }
  for (const button of buttons) button.addEventListener('click', () => {
    active = button.dataset.view
    for (const item of buttons) item.setAttribute('aria-pressed', String(item === button))
    fit()
  })
  let highlight
  if (inspect) {
    const panel = document.createElement('section')
    panel.className = 'lane-panel'
    panel.innerHTML = `
      <label>Diagnostik · Lorong <select><option value="">Tutup</option></select></label>
      <div hidden>
        <strong></strong>
        <div>Dalam · padang (−Z) → Luar (+Z)</div>
        <output></output>
      </div>`
    document.querySelector('header').after(panel)
    const audit = document.createElement('details')
    audit.className = 'paint-audit'
    audit.innerHTML = '<summary>Ukuran cat · sisi rujukan</summary><output></output>'
    panel.after(audit)
    const blockPanel = document.createElement('section')
    blockPanel.className = 'block-panel'
    blockPanel.innerHTML = `
      <label>Blok · Lorong <select><option value="">Tutup</option></select></label>
      <label>Sudut <select>
        <option>Perspektif</option><option>Atas</option><option>Sisi</option>
        <option>Hadapan</option><option>Belakang</option>
      </select></label>
      <output hidden></output>`
    audit.after(blockPanel)
    const [pick, angle] = blockPanel.querySelectorAll('select')
    const readout = blockPanel.querySelector('output')
    const measured = validateStartingBlockPlacement(equipment)
    const directions = [directionBlock, [0,1,0], [0,0.21,1], [1,0.28,0], [-1,0.31,0]]
    const format = a => a.map(v => v.toFixed(4)).join(', ')
    for (const b of blocks) pick.add(new Option(b.laneId, b.laneId))
    function inspectBlock() {
      const b = blocks[pick.selectedIndex - 1]
      readout.hidden = !b
      if (!b) {
        blockLane = blocks[3]
        directionBlock = directions[0]
        angle.selectedIndex = 0
        readout.textContent = ''
        fit()
        return
      }
      blockLane = b
      directionBlock = directions[angle.selectedIndex]
      const { min, max, gaps } = measured[b.laneId - 1]
      const { rail, plate } = specs
      const contact = pad => `${pad.angle}° · P (${format(pad.center)}) · n (${format(pad.normal)})`
      readout.textContent = [
        `Blok ${b.laneId} · Rel ${rail.length} × ${rail.width} × ${rail.height} m`,
        `Dua plat ${plate.length} × ${plate.width} × ${plate.thickness} m`,
        `Min (${format(min)}) · Maks (${format(max)})`,
        `Jarak mula / kiri / kanan (m) · ${format([gaps.start, gaps.left, gaps.right])}`,
        'Depan kiri · ' + contact(b.front),
        'Belakang kanan · ' + contact(b.rear)
      ].join('\n')
      document.querySelector('[data-view=block]').click()
    }
    pick.addEventListener('change', inspectBlock)
    angle.addEventListener('change', inspectBlock)
    const pos = paint.geometry.attributes.position
    function bounds(name, axis) {
      const { first, end } = paint.userData.ranges[name]
      const values = Array.from({ length: end - first }, (_, i) => pos.getComponent(first + i, axis))
      return [Math.min(...values), Math.max(...values)]
    }
    const { start, finish, inner, right, numbers } = markings
    const interval = (name, def, axis) => {
      const nominal = axis === 0 ? [def.minX, def.maxX] : [def.minZ, def.maxZ]
      return nominal.join('…') + ' / ' + bounds(name, axis).map(v => v.toFixed(7)).join('…')
    }
    audit.querySelector('output').textContent = [
      'Meter · nominal / mesh Float32',
      'Mula X ' + interval('start', start, 0) + ' · pusat ' + start.centerX,
      'Tamat X ' + interval('finish', finish, 0) + ' · pusat ' + finish.centerX,
      'Sisi X ' + start.farEdgeX + ' → ' + finish.nearEdgeX + ' · jarak mesh ' +
        (bounds('finish', 0)[0] - bounds('start', 0)[0]) + ' m',
      'Dalam Z ' + interval('inner', inner, 2),
      ...right.map(l => (l.outer ? 'Luar ' : 'Kanan ') + l.laneId + ' Z ' + interval('right' + l.laneId, l, 2)),
      'Nombor 1–' + numbers.length + ' X ' + interval('number1', numbers[0], 0)
    ].join('\n')
    const select = panel.querySelector('select')
    const details = panel.querySelector('div')
    for (const lane of lanes) select.add(new Option(lane.laneId, lane.laneId))
    select.addEventListener('change', () => {
      const lane = lanes.find(item => String(item.laneId) === select.value)
      details.hidden = !lane
      if (lane) {
        if (!highlight) {
          const geometry = new PlaneGeometry(CORRIDOR.length, lane.nominalWidth)
          geometry.rotateX(-Math.PI / 2)
          highlight = new Mesh(geometry, new MeshBasicMaterial({
            color: 0x00eeff, transparent: true, opacity: 0.85, depthWrite: false,
            polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
          }))
          scene.add(highlight)
        }
        highlight.position.set(CORRIDOR.centerX, lane.surfaceY, lane.centerZ)
        details.querySelector('strong').textContent = `Lorong ${lane.laneId} · ${lane.nominalWidth} m`
        const coords = p => `(${p.x}, ${p.y}, ${p.z})`
        details.querySelector('output').textContent = [
          `Z min / tengah / maks   ${lane.minZ} / ${lane.centerZ} / ${lane.maxZ} m`,
          `Mula ${coords(lane.startCenter)} → Tamat ${coords(lane.finishCenter)}`,
          `Garis kanan kelak   Z ${lane.rightLineMinZ}–${lane.rightLineMaxZ} m · pusat ${lane.rightLineCenterZ}`
        ].join('\n')
      } else if (highlight) {
        scene.remove(highlight)
        highlight.geometry.dispose()
        highlight.material.dispose()
        highlight = undefined
      }
      draw()
    })
  }
  if (inspect) window.stadiumInfo = () => ({
    diagnostic: highlight ? {
      center: highlight.position.toArray(), ...highlight.geometry.parameters
    } : null,
    assemblies: equipment.count, blockLane: blockLane.laneId,
    frames, aspect: camera.aspect, meshes: stadium.children.filter(o => o.isMesh).length,
    calls: renderer.info.render.calls, triangles: renderer.info.render.triangles,
    ...renderer.info.memory
  })
  new ResizeObserver(fit).observe(canvas)
  motion.addEventListener('change', lifecycle)
  document.addEventListener('visibilitychange', lifecycle)
  lifecycle()
}

try { start() } catch { unavailable() }
