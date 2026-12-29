// Channels that embed one of my own apps or sites (see ArtifactBanner).
export const APPS = {
  'dog-vision': {
    title: 'Dog Vision',
    sub: 'See the world the way a dog does, through your camera or a photo',
    href: 'https://haloman363.github.io/artifacts/dog-vision',
    bg: '#0c4a6e',
    accent: '#7dd3fc',
  },
  'dolos21': {
    title: 'DOLOS://21',
    sub: 'Pixel-art IT-horror card game against a corrupted daemon dealer',
    href: 'https://haloman363.github.io/artifacts/dolos21',
    bg: '#022c22',
    accent: '#34d399',
    titleFont: "'Courier New', monospace",
  },
  'app-manager': {
    title: 'App Manager',
    sub: 'One list of everything installed on your Linux desktop, with a checkbox and a Remove button',
    href: 'https://appmanager.haloman.meme',
    bg: '#1c3f73',
    accent: '#7ab0f0',
    cta: 'Open website ↗',
  },
  'voidside': {
    title: 'Voidside',
    sub: 'Automatically dims your other monitors while you play fullscreen',
    href: 'https://voidside.haloman.meme',
    bg: '#151121',
    accent: '#b9a2ff',
    cta: 'Open website ↗',
  },
  'linux-tv': {
    title: 'Linux TV',
    sub: 'Turns a mini PC into a TV box for streaming, game streaming and emulation (early build)',
    href: 'https://tv.haloman.meme',
    bg: '#10233f',
    accent: '#5ac8e8',
    cta: 'Open website ↗',
  },
  'mixdial': {
    title: 'MixDial',
    sub: 'Makes the SteelSeries Arctis Nova 7 ChatMix dial work on Linux',
    href: 'https://mixdial.haloman.meme',
    bg: '#141621',
    accent: '#2ee6a6',
    cta: 'Open website ↗',
  },
  'service-record': {
    title: 'Halo Service Record',
    sub: 'Your Halo career on one printable poster, filled in by your own AI agent',
    href: 'https://servicerecord.haloman.meme',
    bg: '#0f1c2b',
    accent: '#6fc3ff',
    cta: 'Open website ↗',
  },
  'wallshelf': {
    title: 'Wallshelf',
    sub: 'Sorts your wallpapers by screen shape and resolution, on Linux, Windows or in the browser',
    href: 'https://wallshelf.haloman.meme',
    bg: '#2a1620',
    accent: '#ff6f86',
    cta: 'Open website ↗',
  },
  'navi': {
    title: 'Navi',
    sub: 'Point the way on a friend’s screen while you watch over Moonlight (early preview)',
    href: 'https://haloman363.github.io/navi/',
    bg: '#123a2c',
    accent: '#f2cf63',
    cta: 'Open website ↗',
  },
}

// Loads an app's page in a hidden frame while the pointer is still on its tile, so the channel
// finds everything cached. Without scripts (sandbox), so nothing runs or plays; allow-same-origin
// keeps it in the same browser cache as the real frame.
const warmed = new Set()
let timer
export function warmApp(id, delay = 0) {
  clearTimeout(timer)
  if (!APPS[id] || warmed.has(id) || navigator.connection?.saveData) return
  timer = setTimeout(() => {
    warmed.add(id)
    const frame = document.createElement('iframe')
    frame.setAttribute('sandbox', 'allow-same-origin')
    frame.hidden = true
    frame.src = APPS[id].href
    frame.onload = () => frame.remove()
    document.body.append(frame)
  }, delay)
}
