import { useEffect, useRef } from 'react'
import styles from './WiiBackground.module.css'

function makestar(w, h) {
  return {
    x: Math.random() * w,
    y: Math.random() * h,
    r: 0.5 + Math.random() * 1.8,
    alpha: 0.3 + Math.random() * 0.7,
    twinkleSpeed: 0.01 + Math.random() * 0.03,
    twinkleOffset: Math.random() * Math.PI * 2,
  }
}

// The sky and nebulae never change, so paint them once per size and blit them each frame.
function paintSky(w, h) {
  const sky = document.createElement('canvas')
  sky.width = w
  sky.height = h
  const ctx = sky.getContext('2d')
  const glow = (x, y, inner, outer, stops) => {
    const g = ctx.createRadialGradient(x, y, 0, inner, outer[0], outer[1])
    stops.forEach(([at, color]) => g.addColorStop(at, color))
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  }
  glow(w * 0.5, h * 0.4, w * 0.5, [h * 0.5, Math.max(w, h) * 0.8], [[0, '#0d1b3e'], [0.5, '#060d24'], [1, '#020510']])
  glow(w * 0.3, h * 0.3, w * 0.3, [h * 0.3, w * 0.35], [[0, 'rgba(80,40,160,0.08)'], [1, 'rgba(80,40,160,0)']])
  glow(w * 0.75, h * 0.6, w * 0.75, [h * 0.6, w * 0.3], [[0, 'rgba(20,80,160,0.07)'], [1, 'rgba(20,80,160,0)']])
  return sky
}

export default function WiiBackground({ darkMode }) {
  const canvasRef = useRef(null)

  // Only the dark starfield draws; light mode is pure CSS and costs nothing here.
  useEffect(() => {
    if (!darkMode) return undefined
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf, sky, stars
    let last = 0

    function draw(now) {
      raf = requestAnimationFrame(draw)
      if (now - last < 32) return // ~30fps is plenty for a slow twinkle
      last = now
      const t = now * 0.06
      ctx.drawImage(sky, 0, 0)
      ctx.fillStyle = '#fff'
      for (const s of stars) {
        ctx.globalAlpha = s.alpha * (0.6 + 0.4 * Math.sin(t * s.twinkleSpeed + s.twinkleOffset))
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    function resize() {
      const w = canvas.width = window.innerWidth
      const h = canvas.height = window.innerHeight
      sky = paintSky(w, h)
      stars = Array.from({ length: 180 }, () => makestar(w, h))
      last = 0
    }

    resize()
    window.addEventListener('resize', resize)
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
  }, [darkMode])

  return (
    <>
      <div className={`${styles.bg} ${darkMode ? styles.bgHidden : ''}`} aria-hidden="true" />
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
    </>
  )
}
