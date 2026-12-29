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
import { APPS } from '../data/apps'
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
  if (APPS[channelId]) return <ArtifactBanner {...APPS[channelId]} />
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
