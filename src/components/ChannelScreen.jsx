import { MotionConfig } from 'framer-motion'
import ChannelBanner from './ChannelBanner'
import AboutBanner from '../banners/AboutBanner'
import ResumeBanner from '../banners/ResumeBanner'
import PhotoBanner from '../banners/PhotoBanner'
import ShopBanner from '../banners/ShopBanner'
import MakerWorldBanner from '../banners/MakerWorldBanner'
import GitHubBanner from '../banners/GitHubBanner'
import LinkedInBanner from '../banners/LinkedInBanner'
import VenmoBanner from '../banners/VenmoBanner'
import CoolGamesBanner from '../banners/CoolGamesBanner'
import ArtifactBanner from '../banners/ArtifactBanner'
import ForecastBanner from '../banners/ForecastBanner'
import NewsBanner from '../banners/NewsBanner'

function renderBannerContent(channelId, audio) {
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

// The open channel: banner frame, transitions and every channel's content. Loaded on demand
// (see App.jsx) so none of it, framer-motion included, delays the menu.
export default function ChannelScreen({ audio, ...props }) {
  return (
    <MotionConfig reducedMotion="user">
      <ChannelBanner {...props}>{renderBannerContent(props.channelId, audio)}</ChannelBanner>
    </MotionConfig>
  )
}
