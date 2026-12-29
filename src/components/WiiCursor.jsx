import { useEffect, useRef } from 'react'
import styles from './WiiCursor.module.css'

// Hotspot (pointer tip) as a fraction of the cursor image's rendered size —
// matches the tip position within cursor.webp regardless of clamp()'d size.
const HOTSPOT_X = 20 / 65
const HOTSPOT_Y = 8 / 91

// Tilts with sideways speed, squashes with vertical speed, breathes when still.
// Writes styles straight to the DOM: this runs every frame, so no React state.
export default function WiiCursor() {
  const elRef = useRef(null)
  const imgRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return undefined // hidden by CSS on touch
    const el = elRef.current
    const img = imgRef.current
    let x = -200, y = -200, velX = 0, velY = 0, tilt = 0, sx = 1, sy = 1, idle = 0, seen = false
    let hx = 20, hy = 8, raf

    function measure() {
      const { offsetWidth: w, offsetHeight: h } = el
      hx = w * HOTSPOT_X
      hy = h * HOTSPOT_Y
      el.style.transformOrigin = img.style.transformOrigin = `${hx}px ${hy}px`
    }

    const place = () => { el.style.transform = `translate(${x - hx}px, ${y - hy}px) rotate(${tilt}deg)` }

    function onMove(e) {
      if (seen) { velX = e.clientX - x; velY = e.clientY - y }
      seen = true
      x = e.clientX
      y = e.clientY
      idle = 0
      place() // right away, so the pointer never trails a frame behind
    }

    function frame() {
      tilt += (Math.max(-15, Math.min(15, velX * 1.5)) - tilt) * 0.12
      const speedY = Math.max(-1, Math.min(1, velY * 0.15))
      velX *= 0.85
      velY *= 0.85
      idle += 1
      const wobble = idle > 30 ? Math.sin(idle * 0.05) * 0.015 : 0
      sx += (1 + speedY * 0.06 + wobble - sx) * 0.15
      sy += (1 - speedY * 0.12 - wobble - sy) * 0.15
      place()
      img.style.transform = `scale(${sx}, ${sy})`
      raf = requestAnimationFrame(frame)
    }

    measure()
    window.addEventListener('resize', measure)
    window.addEventListener('mousemove', onMove, { passive: true })
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', measure)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <div ref={elRef} className={styles.cursor} style={{ transform: 'translate(-200px, -200px)' }}>
      <img ref={imgRef} src={`${import.meta.env.BASE_URL}wii/sprites/cursor.webp`} alt="" aria-hidden="true" />
    </div>
  )
}
