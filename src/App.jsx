import { lazy, Suspense, useState, useRef, useCallback, useEffect } from 'react'
import WiiBackground from './components/WiiBackground'
import WiiCursor from './components/WiiCursor'
import WiiFooter from './components/WiiFooter'
import DesktopHint from './components/DesktopHint'
import ChannelGrid from './components/ChannelGrid'
import { TOTAL_PAGES } from './data/channels'
import PageArrows from './components/PageArrows'
import useIsPhone from './hooks/useIsPhone'
import { useWiiAudio } from './hooks/useWiiAudio'
import { useGamepad } from './hooks/useGamepad'
import './App.css'

// The menu shows first; the channels and the 3D characters load once it is up and idle.
const loadChannels = () => import('./components/ChannelScreen')
const ChannelScreen = lazy(loadChannels)
const MenuCast = lazy(() => import('./components/MenuCast'))

const THEME_KEY = 'wii-theme'
const MII_KEY = 'wii-mii'

// Saved choice wins; otherwise light, whatever the device setting.
function initialDarkMode() {
  try {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved) return saved === 'dark'
  } catch { /* storage unavailable */ }
  return false
}

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

export default function App() {
  const [activeChannel, setActiveChannel] = useState(null)
  const [page, setPage] = useState(0)
  // Phones get one continuous scrolling list instead of pages.
  const phone = useIsPhone()
  const totalPages = phone ? 1 : TOTAL_PAGES
  const [darkMode, setDarkMode] = useState(initialDarkMode)
  const [openOrigin, setOpenOrigin] = useState(null)
  const allChannelsRef = useRef([])
  const [settled, setSettled] = useState(false)
  useEffect(() => {
    let id
    const idle = window.requestIdleCallback ?? (cb => setTimeout(cb, 200)) // Safari has no idle callback
    const go = () => { id = idle(() => { 
      loadChannels().catch(() => {})
      // Every weight a channel uses, so opening one doesn't swap fonts.
      for (const w of [400, 600, 700, 800]) document.fonts?.load(`${w} 1em Nunito`).catch(() => {})
      setSettled(true)
    }, { timeout: 2000 }) }
    if (document.readyState === 'complete') go()
    else window.addEventListener('load', go, { once: true })
    return () => { window.removeEventListener('load', go); (window.cancelIdleCallback ?? clearTimeout)(id) }
  }, [])
  const audio = useWiiAudio()
  useGamepad()
  const openerRef = useRef(null)
  const miiRef = useRef(null)
  const [miiOn, setMiiOn] = useState(() => { try { return localStorage.getItem(MII_KEY) !== 'off' } catch { return true } })

  // Hiding sends him off-screen first; showing him again replays the walk-in.
  async function handleMiiToggle() {
    audio.playClick()
    const next = !miiOn
    try { localStorage.setItem(MII_KEY, next ? 'on' : 'off') } catch { /* ignore */ }
    if (!next) await miiRef.current?.leave()
    setMiiOn(next)
  }

  function handleDarkToggle() {
    audio.playClick()
    const next = !darkMode
    setDarkMode(next)
    miiRef.current?.cue(next ? 'dark' : 'light')
    try { localStorage.setItem(THEME_KEY, next ? 'dark' : 'light') } catch { /* ignore */ }
  }

  function handleAudioToggle() {
    miiRef.current?.cue(audio.enabled ? 'soundOff' : 'soundOn')
    audio.toggle()
  }

  // The Mii Channel has its own theme music (when sound is on).
  const { setTheme } = audio
  useEffect(() => { setTheme(activeChannel === 'mii-channel' ? 'mii' : 'menu') }, [activeChannel, setTheme])

  const handleSlotsReady = useCallback((flat) => {
    allChannelsRef.current = flat
  }, [])

  const prevPage = useCallback(() => {
    if (page <= 0) return
    audio.playPageTurn(-1)
    setPage(page - 1)
  }, [audio, page])

  const nextPage = useCallback(() => {
    if (page >= totalPages - 1) return
    audio.playPageTurn(1)
    setPage(page + 1)
  }, [audio, page, totalPages])

  const handleBack = useCallback(() => {
    audio.playClick()
    setActiveChannel(null)
    miiRef.current?.cue('back')
    // The grid is inert while a channel is open; hand focus back to the tile that opened it.
    const opener = openerRef.current
    requestAnimationFrame(() => opener?.isConnected && opener.focus())
  }, [audio])

  // Konami code: a short rainbow shimmer over the whole menu.
  const [party, setParty] = useState(false)
  const konamiProgress = useRef(0)

  const handleChannelNav = useCallback((direction) => {
    const channels = allChannelsRef.current
    const idx = channels.findIndex(c => c.id === activeChannel)
    if (idx === -1) return
    const next = channels[(idx + direction + channels.length) % channels.length]
    if (!next) return
    audio.playClick()
    setActiveChannel(next.id)
  }, [activeChannel, audio])

  useEffect(() => {
    function onKey(e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return

      const expected = KONAMI[konamiProgress.current]
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      if (key === expected) {
        konamiProgress.current += 1
        if (konamiProgress.current === KONAMI.length) {
          konamiProgress.current = 0
          audio.playSelect()
          miiRef.current?.cue('party')
          setParty(true)
          setTimeout(() => setParty(false), 5000)
        }
      } else {
        konamiProgress.current = key === KONAMI[0] ? 1 : 0
      }

      if (e.key === 'Escape' && activeChannel) {
        handleBack()
        return
      }
      if (activeChannel) {
        if (e.key === 'ArrowLeft') handleChannelNav(-1)
        if (e.key === 'ArrowRight') handleChannelNav(1)
      } else if (!e.defaultPrevented) {
        // (the grid already handled it if focus moved between tiles)
        if (e.key === 'ArrowLeft') prevPage()
        if (e.key === 'ArrowRight') nextPage()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [prevPage, nextPage, activeChannel, handleChannelNav, handleBack, audio])

  function handleSelect(id, channelData, origin) {
    audio.playClick()
    miiRef.current?.cue('open')
    openerRef.current = document.activeElement
    setOpenOrigin(origin ?? null)
    setActiveChannel(id)
  }

  return (
    <main className={`wii${darkMode ? ' dark' : ''}${party ? ' party' : ''}`}>
      <WiiBackground darkMode={darkMode} />
      <WiiCursor />
      <DesktopHint />
      <ChannelGrid
        onSelect={handleSelect}
        onHover={el => { audio.playHover(); miiRef.current?.visit(el) }}
        page={page}
        singleList={phone}
        onSlotsReady={handleSlotsReady}
        inert={!!activeChannel}
      />
      {settled && miiOn && <Suspense><MenuCast ref={miiRef} onDismiss={handleMiiToggle} darkMode={darkMode} channelOpen={!!activeChannel} channelId={activeChannel} sfx={audio} /></Suspense>}
      <PageArrows page={page} totalPages={totalPages} onPrev={prevPage} onNext={nextPage} hidden={!!activeChannel} />
      <WiiFooter
        page={page}
        onPrev={prevPage}
        onNext={nextPage}
        totalPages={totalPages}
        audioEnabled={audio.enabled}
        onAudioToggle={handleAudioToggle}
        darkMode={darkMode}
        onDarkToggle={handleDarkToggle}
        miiOn={miiOn}
        onMiiToggle={handleMiiToggle}
        channelOpen={!!activeChannel}
      />
      {(settled || activeChannel) && (
        <Suspense>
          <ChannelScreen
            audio={audio}
            channelId={activeChannel}
            origin={openOrigin}
            onBack={handleBack}
            onPrev={() => handleChannelNav(-1)}
            onNext={() => handleChannelNav(1)}
          />
        </Suspense>
      )}
    </main>
  )
}
