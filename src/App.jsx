import { useState, useRef, useCallback, useEffect } from 'react'
import WiiBackground from './components/WiiBackground'
import WiiCursor from './components/WiiCursor'
import WiiFooter from './components/WiiFooter'
import DesktopHint from './components/DesktopHint'
import ChannelGrid from './components/ChannelGrid'
import ChannelBanner from './components/ChannelBanner'
import AboutBanner from './banners/AboutBanner'
import ResumeBanner from './banners/ResumeBanner'
import PhotoBanner from './banners/PhotoBanner'
import ShopBanner from './banners/ShopBanner'
import MakerWorldBanner from './banners/MakerWorldBanner'
import GitHubBanner from './banners/GitHubBanner'
import LinkedInBanner from './banners/LinkedInBanner'
import VenmoBanner from './banners/VenmoBanner'
import CoolGamesBanner from './banners/CoolGamesBanner'
import ArtifactBanner from './banners/ArtifactBanner'
import ForecastBanner from './banners/ForecastBanner'
import NewsBanner from './banners/NewsBanner'
import { TOTAL_PAGES } from './data/channels'
import MenuCast from './components/MenuCast'
import PageArrows from './components/PageArrows'
import useIsPhone from './hooks/useIsPhone'
import { useWiiAudio } from './hooks/useWiiAudio'
import { useGamepad } from './hooks/useGamepad'
import './App.css'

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

  function renderBannerContent(channelId) {
    if (!channelId) return null
    if (channelId === 'mii-channel') return <AboutBanner />
    if (channelId === 'resume') return <ResumeBanner />
    if (channelId === 'photo-channel') return <PhotoBanner sfx={audio} />
    if (channelId === 'wii-shop') return <ShopBanner />
    if (channelId === 'check-mii-out') return <MakerWorldBanner />
    if (channelId === 'github') return <GitHubBanner />
    if (channelId === 'linkedin') return <LinkedInBanner sfx={audio} />
    if (channelId === 'venmo') return <VenmoBanner sfx={audio} />
    if (channelId === 'cool-jaymes-games') return <CoolGamesBanner sfx={audio} />
    if (channelId === 'news') return <NewsBanner sfx={audio} />
    if (channelId === 'forecast') return <ForecastBanner sfx={audio} />
    if (channelId === 'dog-vision') return (
      <ArtifactBanner
        title="Dog Vision"
        sub="See the world the way a dog does, through your camera or a photo"
        href="https://haloman363.github.io/artifacts/dog-vision"
        bg="#0c4a6e"
        accent="#7dd3fc"
      />
    )
    if (channelId === 'dolos21') return (
      <ArtifactBanner
        title="DOLOS://21"
        sub="Pixel-art IT-horror card game against a corrupted daemon dealer"
        href="https://haloman363.github.io/artifacts/dolos21"
        bg="#022c22"
        accent="#34d399"
        titleFont="'Courier New', monospace"
      />
    )
    if (channelId === 'app-manager') return (
      <ArtifactBanner
        title="App Manager"
        sub="One list of everything installed on your Linux desktop, with a checkbox and a Remove button"
        href="https://appmanager.haloman.meme"
        bg="#1c3f73"
        accent="#7ab0f0"
        cta="Open website ↗"
      />
    )
    if (channelId === 'voidside') return (
      <ArtifactBanner
        title="Voidside"
        sub="Automatically dims your other monitors while you play fullscreen"
        href="https://voidside.haloman.meme"
        bg="#151121"
        accent="#b9a2ff"
        cta="Open website ↗"
      />
    )
    if (channelId === 'linux-tv') return (
      <ArtifactBanner
        title="Linux TV"
        sub="Turns a mini PC into a TV box for streaming, game streaming and emulation (early build)"
        href="https://tv.haloman.meme"
        bg="#10233f"
        accent="#5ac8e8"
        cta="Open website ↗"
      />
    )
    if (channelId === 'mixdial') return (
      <ArtifactBanner
        title="MixDial"
        sub="Makes the SteelSeries Arctis Nova 7 ChatMix dial work on Linux"
        href="https://mixdial.haloman.meme"
        bg="#141621"
        accent="#2ee6a6"
        cta="Open website ↗"
      />
    )
    if (channelId === 'service-record') return (
      <ArtifactBanner
        title="Halo Service Record"
        sub="Your Halo career on one printable poster, filled in by your own AI agent"
        href="https://servicerecord.haloman.meme"
        bg="#0f1c2b"
        accent="#6fc3ff"
        cta="Open website ↗"
      />
    )
    if (channelId === 'wallshelf') return (
      <ArtifactBanner
        title="Wallshelf"
        sub="Sorts your wallpapers by screen shape and resolution, on Linux, Windows or in the browser"
        href="https://wallshelf.haloman.meme"
        bg="#2a1620"
        accent="#ff6f86"
        cta="Open website ↗"
      />
    )
    if (channelId === 'navi') return (
      <ArtifactBanner
        title="Navi"
        sub="Point the way on a friend’s screen while you watch over Moonlight (early preview)"
        href="https://haloman363.github.io/navi/"
        bg="#123a2c"
        accent="#f2cf63"
        cta="Open website ↗"
      />
    )
    return null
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
      {miiOn && <MenuCast ref={miiRef} onDismiss={handleMiiToggle} darkMode={darkMode} channelOpen={!!activeChannel} channelId={activeChannel} sfx={audio} />}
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
      <ChannelBanner
        channelId={activeChannel}
        origin={openOrigin}
        onBack={handleBack}
        onPrev={() => handleChannelNav(-1)}
        onNext={() => handleChannelNav(1)}
      >
        {renderBannerContent(activeChannel)}
      </ChannelBanner>
    </main>
  )
}
