import { webgl } from './webgl'

// Built by scripts/build-spartan.py.
const URL = `${import.meta.env.BASE_URL}wii/models/spartan.glb`

// Coin flip per visit; ?mii=spartan or ?mii=mii forces one.
export function rollSpartan() {
  if (!webgl) return null
  const forced = new URLSearchParams(window.location.search).get('mii')
  return (forced ? forced === 'spartan' : Math.random() < 0.5) ? URL : null
}
