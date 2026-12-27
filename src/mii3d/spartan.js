// Built by scripts/build-spartan.py.
export const SPARTAN_URL = `${import.meta.env.BASE_URL}wii/models/spartan.glb`

// Who leads this visit (walks in first, gives the tour, reacts to channels): a coin flip.
// ?mii=spartan or ?mii=mii forces one.
export function spartanLeads() {
  const forced = new URLSearchParams(window.location.search).get('mii')
  return forced ? forced === 'spartan' : Math.random() < 0.5
}
