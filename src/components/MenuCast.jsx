import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import MenuMii from './MenuMii'
import useIsPhone from '../hooks/useIsPhone'
import { SKITS } from '../data/skits'
import { SPARTAN_URL, spartanLeads } from '../mii3d/spartan'
import { webgl } from '../mii3d/webgl'

const GAP = 45 // half the distance between them in a scene, px
const calm = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

// The Mii and the Spartan sharing the menu. One leads (tour, channel reactions, badge gag); the
// other tags along. Now and then they meet up for a scene from skits.js. Phones, reduced
// motion and browsers without WebGL get the leader alone.
export default function MenuCast({ ref, ...props }) {
  const [spartanFirst] = useState(() => webgl && spartanLeads())
  const phone = useIsPhone()
  const duo = webgl && !phone && !calm()
  const lead = useRef(null)
  const pal = useRef(null)
  const scene = useRef(0) // bumped to end whatever scene is playing
  const { channelOpen } = props

  useEffect(() => {
    if (!duo) return undefined
    let t
    const names = Object.keys(SKITS)
    let last

    const play = async name => {
      const cast = [lead.current, pal.current]
      if (document.hidden || cast.some(c => !c || c.busy())) return
      const id = ++scene.current
      const [m, s] = spartanFirst ? [pal, lead] : [lead, pal]
      const check = () => {
        if (id !== scene.current || [lead, pal].some(r => !r.current || r.current.gone())) throw new Error('scene over')
      }
      const beat = async ms => { await new Promise(r => setTimeout(r, ms)); check() }
      // Handles are re-read on every call: MenuMii hands out a fresh one each render.
      const actor = r => ({ act: (...a) => r.current?.act(...a), say: (...a) => r.current?.say(...a), react: (...a) => r.current?.react(...a) })
      cast.forEach(c => c.hold(true))
      try {
        const [a, b] = [lead, pal].sort((p, q) => p.current.at() - q.current.at())
        const mid = Math.max(140, Math.min(window.innerWidth - 140, (a.current.at() + b.current.at()) / 2))
        await Promise.all([a.current.walkTo(mid - GAP), b.current.walkTo(mid + GAP)])
        check()
        a.current.face(1); b.current.face(-1)
        await beat(350)
        await SKITS[name]({ m: actor(m), s: actor(s), beat })
      } catch (e) {
        if (e.message !== 'scene over') throw e
      } finally {
        for (const r of [lead, pal]) r.current?.hold(false)
      }
    }
    const next = ms => {
      t = setTimeout(() => {
        const pool = names.filter(n => n !== last)
        last = pool[Math.floor(Math.random() * pool.length)]
        play(last).finally(() => next(14000 + Math.random() * 14000))
      }, ms)
    }
    next(12000)
    if (import.meta.env.DEV) window.__skit = play
    const current = scene
    return () => { clearTimeout(t); current.current++ }
  }, [duo, spartanFirst, channelOpen])

  useImperativeHandle(ref, () => ({
    cue: name => { scene.current++; lead.current?.cue(name) },
    visit: el => lead.current?.visit(el),
    leave: () => { scene.current++; return Promise.all([lead.current?.leave(), pal.current?.leave()]) },
  }))

  return (
    <MotionConfig reducedMotion="user">
      {duo && <MenuMii key="pal" ref={pal} {...props} sidekick spartan={spartanFirst ? null : SPARTAN_URL} other={lead} />}
      <MenuMii key="lead" ref={lead} {...props} spartan={spartanFirst ? SPARTAN_URL : null} other={pal} />
    </MotionConfig>
  )
}
