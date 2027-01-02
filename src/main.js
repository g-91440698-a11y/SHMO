import { motionAdapter } from './athletes/athlete-motion-adapter.js'
import { createSimulationEngine } from './race/simulation-engine.js'
import { createRaceFormation } from './athletes/athlete-race-formation.js'
import { validateContacts } from './athletes/athlete-contact-validation.js'
import { createAthletePreview } from './athletes/athlete-preview.js'
import { resetAthletePose } from './athletes/athlete-model.js'
import { AxesHelper, Box3, Group, MeshBasicMaterial as Overlay, SphereGeometry, LineSegments, LineBasicMaterial, BufferGeometry } from 'three'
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
  const {group, models} = createAthletePreview()
  const race = createRaceFormation(equipment,paint)
  scene.add(race.group)
  const engine = createSimulationEngine(race.entries.map(({ assignment, model }) => ({
    id: assignment.identity.id, lane: assignment.identity.lane,
    centre: assignment.lane.centerZ, ...model.root.position
  })))
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) engine.interrupt()
  })

  const applyMotion = motionAdapter(race.entries)
  let follow, selection, lastRender
  if (import.meta.env.DEV && inspect) {
    window.motionInfo = () => ({
      sample:lastRender,
      roots:race.entries.map(e=>e.model.root.position.toArray()),
      bounds:race.entries.map(e=>new Box3().setFromObject(e.model.root,true))
    })
    window.raceEngine = engine
    document.querySelector('footer').childNodes.forEach(node => {
      if (node.nodeType === Node.TEXT_NODE) node.textContent = node.textContent.replace('Posisi statik','Ujian gerakan')
    })
    const panel = document.createElement('section')
    panel.className = 'race-tools'
    panel.innerHTML = `<nav aria-label="Race diagnostics"><b>CP03.05</b>
      <button>Prepare</button><button>Start</button><button>Complete</button><button>Reset</button>
      <output></output></nav>
      <div class="drive"><select aria-label="Atlet"></select>
      <button>Sisi</button><button>Ikut atlet</button><button>Ulang</button>
      <samp></samp></div><details><summary>Reaksi · 0.120–0.250 s</summary>
      <form><label>Seed <input type="number" min="0" max="4294967295" required value="0"></label>
      <button type="submit">Gunakan</button> <span role="status"></span></form>
      <pre></pre></details>`
    document.querySelector('figure').before(panel)
    selection = panel.querySelector('select')
    for (const a of engine.getSnapshot().athletes) selection.add(new Option(a.id))
    const [side, individual, replay] = panel.querySelectorAll('.drive button')
    function trackRunner(mode) {
      document.querySelector('[data-view=formation]').click()
      follow = mode
      draw()
    }
    side.onclick = () => trackRunner('side')
    individual.onclick = () => trackRunner('single')
    replay.onclick = () => {
      engine.resetRace()
      engine.prepareRace()
      engine.startRace()
      draw()
      refresh()
    }
    const actions = ['prepareRace', 'startRace', 'completeRace', 'resetRace']
    const buttons = panel.querySelectorAll('nav button')
    const form = panel.querySelector('form')
    const seedInput = form.querySelector('input')
    form.onsubmit = event => {
      event.preventDefault()
      engine.configureSeed(seedInput.valueAsNumber)
      refresh()
    }
    const seconds = value => value === null ? '    —' : value.toFixed(3)
    function refresh() {
      const s = engine.getSnapshot()
      if (follow) document.querySelector('figcaption').textContent =
        'CP03.05 · ' + (follow === 'single' ? selection.value : 'Sisi')
      const m = s.motion[selection.selectedIndex]
      const p = m.parameters
      panel.querySelector('samp').textContent = [
        m.motionPhase, 'R '+seconds(m.reactionTimeSeconds)+' s', 't '+seconds(m.effectiveMovementTimeSeconds)+' s',
        'V '+seconds(p.V)+' · peak '+seconds(p.peak)+' m/s', 'τ '+seconds(p.tau)+' s',
        'k '+p.k.toFixed(5)+' /s', 'T '+p.T+' s', 'Δ '+seconds(m.displacementMetres)+' m',
        'v '+seconds(m.velocityMetresPerSecond)+' m/s', 'X '+seconds(m.initialRootPosition.x)+' → '+seconds(m.currentRootPosition.x),
        'Z '+m.currentRootPosition.z, 'Δ100 ≈ '+seconds(p.displacement100)+' s',
        m.visual.capped ? 'Paparan terhad X 112 · 0 m/s' : ''
      ].filter(Boolean).join(' · ')
      buttons.forEach((button, i) => {
        button.disabled = i < 3 && s.state !== ['IDLE','READY','RUNNING'][i]
      })
      seedInput.disabled = form.querySelector('button').disabled = s.state !== 'IDLE'
      form.querySelector('span').textContent = 'Seed ' + s.reaction.seed + ' · ' + s.reactionCount + '/8 REACTED'
      if (panel.querySelector('details').open) {
        panel.querySelector('pre').textContent = [
          'ID   L  Ambang  Status   Acara  Sampel  Efektif (s)   X / Y / Z (m) · m/s',
          ...s.athletes.map((a,i) => [
            a.id, a.lane, seconds(a.reactionTimeSeconds), a.reactionState,
            seconds(a.reactionEventTimeSeconds), seconds(a.firstObservedReactionSeconds),
            seconds(a.effectiveMovementSeconds), seconds(s.motion[i].visual.x), a.position.y, a.position.z, seconds(s.motion[i].visual.velocity)
          ].join('  '))
        ].join('\n')
      }
      panel.querySelector('output').textContent = [
        s.state, s.elapsedSeconds.toFixed(3) + ' s', s.valid ? 'Valid' : 'Invalid · reset',
        s.samples + ' samples', s.intervalMs.toFixed(1) + ' ms', 'Max ' + s.maxGapMs.toFixed(1) + ' ms'
      ].join(' · ')
    }
    buttons.forEach((button, i) => {
      button.onclick = () => {
        engine[actions[i]]()
        fit()
        refresh()
      }
    })
    refresh()
    setInterval(refresh, 100) // Readout only, including reduced-motion mode.
  }
  let raceDetail, clearRace = () => {}
  function showPreview(on) {
    const current = on ? group : race.group
    const previous = on ? race.group : group
    previous.removeFromParent()
    if (!current.parent) scene.add(current)
    document.querySelector('figcaption').textContent = on ? 'Pratonton · Tanpa lorong' : 'CP03.02 · Ke garisan'
  }
  const row = [group.position.z,.88,.6,1.95,8.1,[1,.09,0]]
  let detail, clearInspection = () => {}


  // Inspection views only. Fit the selected volume to both viewport axes.
  const views = {
    athletes: row,
    formation: [CORRIDOR.centerZ,.46,1.4,1.25,CORRIDOR.width,[1,.42,.08],-.46],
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
      lastRender = engine.update()
      applyMotion(lastRender)
      if (follow) {
        const m = lastRender.motion[selection.selectedIndex]
        const close = follow === 'single'
        race.entries.forEach((entry,i) => {
          entry.model.root.visible = !close || i === selection.selectedIndex
        })
        const x = m.visual.x, z = close ? m.currentRootPosition.z : CORRIDOR.centerZ
        camera.position.set(x + (close ? .45 : 2),close ? 1.15 : 5,z + (close ? 3.8 : 13))
        camera.lookAt(x,.88,z)
      }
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
      : active === 'formation' && raceDetail ? raceDetail
      : active === 'athletes' && detail ? detail : views[active]
    camera.near = close || raceDetail ? 0.03 : 0.5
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
    clearInspection()
    clearRace()
    if (follow === 'single') for (const entry of race.entries) entry.model.root.visible = true
    follow = null
    active = button.dataset.view
    showPreview(active==='athletes')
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
    const tools = document.createElement('section')
    tools.className = 'athlete-panel'
    tools.innerHTML = `
      <label>Model <select><option>Tutup</option></select></label>
      <label>Pandangan <select><option>Hadapan</option><option>Sisi</option><option>Belakang</option>
        <option>Serong</option><option>Dekat</option><option>Kaki</option></select></label>
      <label>Bahagian <select></select></label>
      <label>Sendi <select></select></label>
      <label><input type="checkbox"> Paksi &amp; rangka</label>
      <button>Putar 35°</button><button>Neutral</button><output hidden></output>`
    blockPanel.after(tools)
    const [which, view, part, pivot] = tools.querySelectorAll('select')
    const [rotate, reset] = tools.querySelectorAll('button')
    const axes = tools.querySelector('input'), info = tools.querySelector('output')
    models.forEach((_,i) => which.add(new Option('P'+(i+1))))
    for (const name of Object.keys(models[0].parts)) part.add(new Option(name))
    part.value = 'torso'
    for (const name of Object.keys(models[0].joints)) if (name!=='root') pivot.add(new Option(name))
    pivot.value = 'rightElbow'
    const current = () => models[which.selectedIndex-1]
    let overlay
    function clean() {
      if (!overlay) return
      overlay.removeFromParent()
      const resources = new Set()
      overlay.traverse(o => {
        if (o.geometry) resources.add(o.geometry)
        if (o.material) resources.add(o.material)
      })
      resources.forEach(r => r.dispose())
      overlay = undefined
    }
    clearInspection = () => {
      clean()
      detail = undefined
      which.selectedIndex = 0
      info.hidden = true
      for (const m of models) {
        resetAthletePose(m)
        m.root.visible = true
      }
    }
    function examine() {
      clean()
      const m = current()
      if (!m) {
        if (detail) document.querySelector('[data-view=athletes]').click()
        return
      }
      clearRace()
      showPreview(true)
      active = 'athletes'
      for (const b of buttons) b.setAttribute('aria-pressed',String(b.dataset.view===active))
      for (const other of models) other.root.visible = other===m
      const origin = m.root.getWorldPosition(new Vector3())
      const i = view.selectedIndex
      const dir = [[1,0,0],[0,0,1],[-1,0,0],[1,.14,.8],[1,.04,.35],[.36,.22,1]][i]
      detail = [origin.z,i===4?1.43:i===5?.14:.875,.46,i===4?.73:i===5?.4:1.88,.68,dir]
      const bounds = new Box3().setFromObject(m.root,true)
      const fmt = v => v.toArray().map(x => x.toFixed(3)).join(', ')
      info.hidden = false
      info.textContent = which.value+' · '+part.value+' · '+pivot.value+' · Tinggi '+(bounds.max.y-bounds.min.y).toFixed(3)
        +' m · Min ('+fmt(bounds.min)+') · Maks ('+fmt(bounds.max)+') · X merah, Y hijau, Z biru'
      overlay = new Group()
      scene.add(overlay)
      const selected = m.parts[part.value]
      const tint = new Mesh(selected.geometry.clone(),new Overlay({color:0xffb42f,transparent:true,opacity:.65,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))
      tint.applyMatrix4(selected.matrixWorld)
      overlay.add(tint)
      if (axes.checked) showSkeleton(m,pivot.value)
      fit()
    }
    tools.addEventListener('change',examine)
    rotate.onclick = () => {
      if (!current()) return
      current().joints[pivot.value].rotation.z = 35*Math.PI/180
      examine()
    }
    reset.onclick = () => {
      if (current()) resetAthletePose(current())
      examine()
    }
    window.athleteInfo = () => models.map(m => ({
      visible:m.root.visible, bounds:new Box3().setFromObject(m.root,true),
      rotations:Object.values(m.joints).map(j => j.rotation.z)
    }))
    function showSkeleton(m,key) {
        const points = [], ball = new SphereGeometry(.019,10,6)
        const dot = new Overlay({color:0xff5166,depthTest:false})
        for (const joint of Object.values(m.joints)) {
          if (joint===m.root) continue
          const marker = new Mesh(ball,dot)
          marker.position.copy(joint.getWorldPosition(new Vector3()))
          marker.renderOrder = 4
          overlay.add(marker)
          if (joint.parent!==m.root) points.push(marker.position,joint.parent.getWorldPosition(new Vector3()))
        }
        const bones = new LineSegments(new BufferGeometry().setFromPoints(points),new LineBasicMaterial({color:0xffffff,depthTest:false}))
        bones.renderOrder = 3
        const triad = new AxesHelper(.2)
        triad.applyMatrix4(m.joints[key].matrixWorld)
        triad.material.depthTest = false
        triad.renderOrder = 5
        overlay.add(bones,triad)
    }
    const panelRace = document.createElement('section')
    panelRace.className = 'race-panel athlete-panel'
    panelRace.innerHTML = `
      <label>Ke garisan <select><option>Semua</option></select></label>
      <label>Sudut <select><option>Sisi</option><option>Hadapan</option><option>Belakang</option>
        <option>Atas</option><option>Tangan kiri</option><option>Tangan kanan</option>
        <option>Lutut</option><option>Plat depan</option><option>Plat belakang</option></select></label>
      <label><input type="checkbox"> Sendi &amp; paksi</label>
      <button>Neutral</button><button>Ke garisan</button><output hidden></output>`
    tools.after(panelRace)
    const [runner,angleRace] = panelRace.querySelectorAll('select')
    const [upright,marks] = panelRace.querySelectorAll('button')
    const skeleton = panelRace.querySelector('input'), report = panelRace.querySelector('output')
    for (const {assignment:{identity:a}} of race.entries)
      runner.add(new Option(a.id+' · Lorong '+a.lane,a.id))
    let standing = false, last, selectedRunner
    clearRace = () => {
      if (!raceDetail) return
      clean()
      if (standing) selectedRunner.crouch()
      for (const e of race.entries) e.model.root.visible = true
      raceDetail = last = selectedRunner = undefined
      standing = false
      runner.selectedIndex = 0
      report.hidden = true
    }
    function inspectRace() {
      if (follow) for (const item of race.entries) item.model.root.visible = true
      follow = null
      const entry = race.entries[runner.selectedIndex-1]
      if (!entry) {
        document.querySelector('[data-view=formation]').click()
        return
      }
      clearInspection()
      showPreview(false)
      active = 'formation'
      for (const b of buttons) b.setAttribute('aria-pressed',String(b.dataset.view===active))
      if (selectedRunner && selectedRunner!==entry) selectedRunner.crouch()
      selectedRunner = entry
      for (const e of race.entries) e.model.root.visible = e===entry
      const {model,assignment:{identity:a,lane,block}} = entry
      if (standing) entry.neutral()
      else entry.crouch()
      const z=lane.centerZ, i=angleRace.selectedIndex
      const directions=[[0,.08,1],[1,.02,0],[-1,.08,0],[.01,1,0]]
      raceDetail=[z,standing?.875:.49,1.27,standing?1.9:1.2,1.21,directions[i]||directions[0],standing ? model.root.position.x : -.52]
      if (!standing && i>=4) {
        if (i<=5) {
          const mid = new Box3().setFromObject(model.parts[i===4?'leftHand':'rightHand'],true).getCenter(new Vector3())
          raceDetail=[mid.z,.08,.44,.24,.16,[.6,.18,i===4?-1:1],mid.x+.06]
        } else if (i===6) raceDetail=[z+.105,.105,.44,.32,.25,[.3,.17,1],-.36]
        else {
          const [px,py,pz] = block[i===7?'front':'rear'].center
          raceDetail=[pz,py,.46,.38,.21,[.05,.09,i===7?-1:1],px]
        }
      }
      last = standing ? null : validateContacts(entry,equipment,paint)
      report.hidden=false
      report.textContent = a.id+' · Bib '+a.bib+' · '+a.colour+' · Z '+lane.minZ+' … '+lane.maxZ+' m · '+
        (standing?'Neutral':('Blok '+last.block+' · Jarak (mm) · tangan K / Ka, lutut kanan, plat depan / belakang '+
        [...last.handGaps,last.kneeGap,...last.feet.map(f=>f.gap)].map(v=>(v*1000).toFixed(6)).join(' / ')+
        ' · Garis '+(last.handClearance*1000).toFixed(2)+' · Sisi '+(last.laneClearance*1000).toFixed(2)))
      if (skeleton.checked) {
        overlay = new Group()
        scene.add(overlay)
        showSkeleton(model,'torso')
      }
      fit()
    }
    panelRace.addEventListener('change',inspectRace)
    upright.onclick=()=>{ if (selectedRunner) { standing=true; inspectRace() } }
    marks.onclick=()=>{ standing=false; inspectRace() }
    window.formationInfo=()=>({
      participants:race.entries.map(e=>({id:e.assignment.identity.id,colour:e.model.parts.torso.material.color.getHexString(),
        bib:e.assignment.identity.bib,lane:e.assignment.lane.laneId,visible:e.model.root.visible})),
      active,standing,selected:runner.value,previewAttached:!!group.parent,formationAttached:!!race.group.parent,
      results:race.results,last
    })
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
