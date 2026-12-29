import {
  AmbientLight, AnimationMixer, Color, DirectionalLight, Group, MathUtils, PerspectiveCamera,
  Euler, Quaternion, Scene, Vector3, WebGLRenderer,
} from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js'
import { miiGLB } from '../data/mii'
import { POSES } from './poses'

// A small three.js Mii: the renderer's glTF head on Nintendo's rigged Mii body (the service
// only serves heads; the body is MiiJS's miiMaleBody.glb, hosted in public/wii/models).
// The body plays its own idle clip; the head is a separate group that follows the neck bone
// so it can look at the cursor. Body units are ~11 tall to the neck, head units (FFL) ~90.
const SHIRT = { light: '#2f55b8', dark: '#6f93ea' } // the shirt follows the site theme
const PANTS = '#74767c'
// Proportions follow WheelWizard's renderer (GPL-3.0, TeamWheelWizard/WheelWizard,
// MiiBodyModel.cs): the head mesh sits at the neck bone unscaled while the body is 7x its
// glTF units, stretched by the Mii's own build/height (studio data bytes 2 and 30).
const HEAD_SCALE = 1 / 7
const BUILD = 38
const HEIGHT = 112
const bx = (BUILD * (HEIGHT * 0.003671875 + 0.4)) / 128 + HEIGHT * 0.001796875 + 0.4
const BODY_SCALE = new Vector3(bx, HEIGHT * 0.006015625 + 0.5, bx)
// Walk cadence follows how fast he really moves, so his feet don't skate: one leg cycle
// (two steps) covers STRIDE screen px (leg ~45px, swing 0.6 rad). Tune STRIDE if feet slide.
const STRIDE = 100
const SPARTAN_STRIDE = 135 // longer legs
const SPARTAN_SCALE = 10.6 // metres -> body units, about as tall as the Mii
const MAX_CADENCE = 18 // rad/s; beyond this he just covers more ground per step
const SPARTAN_CLIPS = { crossArms: 'crossArms', guard: 'guard', cheer: 'cheer', teabag: 'crouch' } // act -> clip
const FRAME = { top: 25.5, bottom: -0.5 } // world y range kept in view

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const heads = new Map() // expression -> Promise<Group>
function loadHead(expression) {
  if (!heads.has(expression)) {
    heads.set(expression, loader.loadAsync(miiGLB(expression)).then(gltf => {
      gltf.scene.traverse(o => {
        if (!o.isMesh) return
        // glTF defaults to fully metallic, which renders black without an environment map.
        o.material.metalness = 0
        o.material.roughness = 0.85
      })
      return gltf.scene
    }).catch(err => { heads.delete(expression); throw err }))
  }
  return heads.get(expression)
}

let bodyPromise
const loadBody = () => bodyPromise ??= loader
  .loadAsync(`${import.meta.env.BASE_URL}wii/models/miiMaleBody.glb`)
  .catch(err => { bodyPromise = undefined; throw err })

const spartans = new Map() // url -> Promise<gltf>
function loadSpartan(url) {
  if (!spartans.has(url)) spartans.set(url, loader.loadAsync(url).catch(err => { spartans.delete(url); throw err }))
  return spartans.get(url)
}

const AXIS_X = new Vector3(1, 0, 0)
const BONES = ['aL', 'aR', 'lL', 'lR', 'chest']
const AXES = ['x', 'y', 'z']
const SCALARS = ['rootY', 'rootRot', 'headX', 'headY', 'headZ']
const ZERO = {}
const euler = new Euler()
const damp = (cur, target, rate, dt) => MathUtils.damp(cur, target, rate, dt)

// `spartan`: url of a Spartan .glb to show instead of the Mii (same poses, no face).
export function createMiiScene(canvas, { calm = false, spartan = null } = {}) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  const scene = new Scene()
  scene.add(new AmbientLight(0xffffff, 1.5))
  const sun = new DirectionalLight(0xffffff, 1.6)
  sun.position.set(-3, 8, 10)
  scene.add(sun)

  const root = new Group()
  scene.add(root)
  const head = new Group()
  head.scale.setScalar(HEAD_SCALE)
  root.add(head)
  const face = new Group()
  head.add(face)

  const camera = new PerspectiveCamera(18)
  const span = FRAME.top - FRAME.bottom
  camera.position.set(0, (FRAME.top + FRAME.bottom) / 2, span / 2 / Math.tan(MathUtils.degToRad(9)))

  let mixer
  let neck
  let limbs = [] // [bone, sign]: thighs and arms swung on top of the idle clip
  let bones = {} // arms, thighs and chest that poses move
  const actions = {} // clip name -> AnimationAction
  let idle
  let knees = [] // Spartan only: [calf, sign], bent as each leg swings forward
  let headBone // Spartan only: his head is part of the rig
  const clean = new Map() // bone -> its clip rotation, before the offsets below
  const frames = new Map() // bone -> its parent's rest rotation, when that isn't the body's axes
  const shirts = []
  const tint = () => shirts.forEach(m => m.color.set(s.dark ? SHIRT.dark : SHIRT.light))
  let stride = 0 // 0 standing .. 1 full walk
  let pace = 0 // smoothed screen speed, px/s
  const s = { look: { x: 0, y: 0 }, walkDir: 0, asleep: false, expression: 'normal', pose: null, dark: false }
  let poseT = 0
  let facing = 0
  const aim = { x: 0, y: 0 }
  const cur = {} // smoothed pose offsets, see poses.js
  let phase = 0
  let run = true
  let raf

  // Turn a bone by `q`, given in body axes (x = his left, z = forward).
  const unframe = new Quaternion()
  function turn(bone, q) {
    const f = frames.get(bone)
    if (f) q.premultiply(unframe.copy(f).invert()).multiply(f)
    bone.quaternion.premultiply(q)
  }

  // The first clip is the idle; the rest wait at weight 0 until an act calls for them.
  function startClips(rig, clips) {
    mixer = new AnimationMixer(rig)
    clips.forEach((clip, i) => { actions[clip.name] = mixer.clipAction(clip).setEffectiveWeight(i ? 0 : 1).play() })
    idle = actions[clips[0].name]
    mixer.update(0)
    for (const b of new Set([...limbs, ...knees].map(([b]) => b).concat(Object.values(bones), headBone ?? []))) {
      clean.set(b, b.quaternion.clone())
    }
  }

  const spartanReady = () => loadSpartan(spartan).then(gltf => {
    const rig = cloneSkinned(gltf.scene)
    rig.traverse(o => { if (o.isMesh) o.frustumCulled = false })
    rig.rotation.y = -Math.PI / 2 // modelled facing +x
    rig.scale.setScalar(SPARTAN_SCALE)
    const bone = n => rig.getObjectByName(n)
    bones = { aL: bone('l_upperarm'), aR: bone('r_upperarm'), lL: bone('l_thigh'), lR: bone('r_thigh'), chest: bone('spine1') }
    limbs = [[bones.lL, 1], [bones.lR, -1], [bones.aL, -0.5], [bones.aR, 0.5]]
    knees = [[bone('l_calf'), 1], [bone('r_calf'), -1]]
    headBone = bone('head')
    // Measured before he joins the scene, so these are relative to the body.
    rig.updateMatrixWorld(true)
    for (const b of [...Object.values(bones), ...knees.map(([b]) => b), headBone]) {
      frames.set(b, b.parent.getWorldQuaternion(new Quaternion()))
    }
    root.add(rig)
    startClips(rig, gltf.animations)
  })

  const miiReady = () => loadBody().then(gltf => {
    const rig = cloneSkinned(gltf.scene)
    rig.traverse(o => {
      if (!o.isMesh) return
      o.material = o.material.clone()
      o.material.vertexColors = false
      o.material.metalness = 0
      o.material.color = new Color(o.name.includes('pants') ? PANTS : SHIRT.light)
      if (!o.name.includes('pants')) shirts.push(o.material)
      o.frustumCulled = false
    })
    rig.scale.copy(BODY_SCALE)
    root.add(rig)
    neck = rig.getObjectByName('head')
    limbs = [['foot_l1', 1], ['foot_r1', -1], ['arm_l1', -0.5], ['arm_r1', 0.5]]
      .map(([n, k]) => [rig.getObjectByName(n), k])
    bones = {
      aL: rig.getObjectByName('arm_l1'), aR: rig.getObjectByName('arm_r1'),
      lL: rig.getObjectByName('foot_l1'), lR: rig.getObjectByName('foot_r1'),
      chest: rig.getObjectByName('chest'),
    }
    startClips(rig, gltf.animations.slice(0, 1))
    tint()
  })
  const bodyReady = spartan ? spartanReady() : miiReady()

  function setSize() {
    const { clientWidth: w, clientHeight: h } = canvas
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(setSize)
  ro.observe(canvas)
  setSize()

  let loadedFor
  async function showExpression(expression) {
    if (spartan) return
    try {
      const src = await loadHead(expression)
      if (s.expression !== expression || loadedFor === expression) return
      face.clear()
      face.add(src.clone(true))
      loadedFor = expression
    } catch { /* keep the old face */ }
  }

  const v = new Vector3()
  let lastTick = performance.now()
  function frame(now) {
    raf = requestAnimationFrame(frame)
    const dt = Math.min(0.05, (now - lastTick) / 1000)
    lastTick = now
    const moving = s.walkDir !== 0 && !calm
    pace = damp(pace, s.getSpeed ? s.getSpeed() : 0, 10, dt)
    if (moving) phase += dt * Math.min(MAX_CADENCE, s.getSpeed ? (pace * Math.PI * 2) / (spartan ? SPARTAN_STRIDE : STRIDE) : 9)
    const look = calm ? { x: 0, y: 0 } : s.look

    // His own clips blend over the idle; walking and sleeping always win.
    const clip = spartan && !moving && !s.asleep && !calm ? SPARTAN_CLIPS[s.pose] : null
    if (idle && spartan) {
      let rest = 1
      for (const name of Object.values(SPARTAN_CLIPS)) {
        const a = actions[name]
        const bob = s.pose === 'teabag' ? (1 - Math.cos(poseT * 13)) / 2 : 1
        const w = damp(a.getEffectiveWeight(), name === clip ? bob : 0, s.pose === 'teabag' ? 25 : 9, dt)
        a.setEffectiveWeight(w)
        rest -= w
      }
      idle.setEffectiveWeight(Math.max(0, rest))
    }
    // The mixer skips bones whose clip value didn't change, so take last frame's offsets off first.
    for (const [b, q] of clean) b.quaternion.copy(q)
    if (mixer && !calm) mixer.update(dt * (s.asleep ? 0.4 : 1))
    for (const [b, q] of clean) q.copy(b.quaternion)
    facing = damp(facing, moving ? s.walkDir * 0.9 : 0, 6, dt)
    // Standing still (the ends of an eased walk) stops the legs instead of shuffling.
    stride = damp(stride, moving ? (s.getSpeed ? Math.min(1, pace / 20) : 1) : 0, 10, dt)
    const swing = new Quaternion()
    for (const [bone, k] of limbs) {
      turn(bone, swing.setFromAxisAngle(AXIS_X, Math.sin(phase) * stride * 0.6 * k))
    }
    for (const [bone, k] of knees) {
      turn(bone, swing.setFromAxisAngle(AXIS_X, Math.max(0, -Math.cos(phase) * k) * stride * 0.9))
    }

    // Pose offsets: ease every channel toward what the active pose asks for (0 when none).
    poseT += dt
    const want = !calm && !clip && s.pose && !s.asleep && POSES[s.pose] ? POSES[s.pose](poseT) : {}
    for (const name of BONES) {
      const w = want[name] ?? ZERO
      const c = cur[name] ??= { x: 0, y: 0, z: 0 }
      for (const k of AXES) c[k] = damp(c[k], w[k] ?? 0, 18, dt)
      if (bones[name] && (c.x || c.y || c.z)) {
        turn(bones[name], swing.setFromEuler(euler.set(c.x, c.y, c.z)))
      }
    }
    for (const k of SCALARS) cur[k] = damp(cur[k] ?? 0, want[k] ?? 0, 14, dt)
    root.rotation.y = facing + cur.rootRot + (want.spin ?? 0)
    root.position.y = (moving ? Math.abs(Math.sin(phase)) * 0.25 : 0) + cur.rootY

    // Facing where it walks, the head looks ahead instead of at the cursor.
    aim.y = damp(aim.y, s.asleep || moving ? 0 : look.x * 0.75, 8, dt)
    aim.x = damp(aim.x, s.asleep ? 0.45 : look.y * 0.35, 8, dt)
    head.rotation.set(aim.x + cur.headX + (cur.chest?.x ?? 0), aim.y + cur.headY, cur.headZ)
    if (headBone) turn(headBone, swing.setFromEuler(euler.set(aim.x + cur.headX, aim.y + cur.headY, cur.headZ)))
    if (neck) {
      root.updateMatrixWorld(true)
      neck.getWorldPosition(v)
      head.position.copy(root.worldToLocal(v))
    }
    renderer.render(scene, camera)
  }
  raf = requestAnimationFrame(frame)

  const onVis = () => {
    if (document.hidden) { cancelAnimationFrame(raf); run = false } else if (!run) {
      run = true; lastTick = performance.now(); raf = requestAnimationFrame(frame)
    }
  }
  document.addEventListener('visibilitychange', onVis)

  return {
    ready: Promise.all([bodyReady, spartan ? null : loadHead('normal')]).then(() => showExpression(s.expression)),
    set(next) {
      if (next.pose !== undefined && next.pose !== s.pose) {
        poseT = 0
        actions[SPARTAN_CLIPS[next.pose]]?.reset().setEffectiveWeight(0)
      }
      Object.assign(s, next)
      if (next.dark !== undefined) tint()
      if (next.expression) showExpression(next.expression)
    },
    dispose() {
      cancelAnimationFrame(raf)
      document.removeEventListener('visibilitychange', onVis)
      ro.disconnect()
      renderer.dispose()
    },
  }
}
