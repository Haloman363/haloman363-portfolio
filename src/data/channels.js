import { PHOTOS } from './photos'

export const GITHUB_USER = 'Haloman363'
export const FEATURED_REPO = 'rune-claude'

export const LANG_COLORS = {
  Python: '#3572A5',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  PowerShell: '#012456',
  Rust: '#dea584',
  HTML: '#e34c26',
  CSS: '#563d7c',
}

const base = import.meta.env.BASE_URL

export const EXCLUDED_REPOS = ['haloman363-portfolio', 'ctt']

export const SLOTS_PER_PAGE = 12

export const NAMED_CHANNELS = [
  { id: 'mii-channel',   label: 'Mii Channel',       sprite: `${base}wii/sprites/channel-mii.svg`,        blinkSprite: `${base}wii/sprites/channel-mii-blink.svg`, page: 0, slot: 0 },
  { id: 'resume',        label: 'Resume',              sprite: `${base}wii/sprites/channel-resume.svg`,     page: 0, slot: 1 },
  { id: 'wii-shop',      label: 'Referrals',           sprite: `${base}wii/sprites/channel-referrals.svg`,  page: 0, slot: 8 },
  { id: 'check-mii-out', label: 'Check Mii Out',      sprite: `${base}wii/sprites/channel-makerworld.svg`, page: 0, slot: 9 },
  { id: 'github',        label: 'GitHub',              sprite: `${base}wii/sprites/channel-github.svg`,    page: 0, slot: 10 },
  { id: 'linkedin',      label: 'LinkedIn',            sprite: `${base}wii/sprites/channel-linkedin.svg`,   page: 0, slot: 11 },
  { id: 'venmo',         label: 'Venmo',               sprite: `${base}wii/sprites/channel-venmo.svg`,      page: 0, slot: 12 },
  { id: 'cool-jaymes-games', label: 'Cool Jaymes Games', sprite: `${base}wii/sprites/channel-coolgames.svg`, page: 0, slot: 13 },
  { id: 'dog-vision',     label: 'Dog Vision',        sprite: `${base}wii/sprites/channel-dogvision.svg`,  page: 0, slot: 14 },
  { id: 'forecast',       label: 'Forecast',          sprite: `${base}wii/sprites/channel-forecast.svg`,   page: 0, slot: 16 },
  { id: 'news',           label: 'News',              sprite: `${base}wii/sprites/channel-news.svg`,       page: 0, slot: 17 },
  { id: 'dolos21',        label: 'Dolos://21',        sprite: `${base}wii/sprites/channel-dolos21.svg`,    page: 0, slot: 15 },
  { id: 'app-manager',   label: 'App Manager',       sprite: `${base}wii/sprites/channel-appmanager.svg`, page: 0, slot: 16 },
  { id: 'voidside',      label: 'Voidside',          sprite: `${base}wii/sprites/channel-voidside.svg`,   page: 0, slot: 16 },
  { id: 'linux-tv',      label: 'Linux TV',          sprite: `${base}wii/sprites/channel-linuxtv.svg`,    page: 0, slot: 16 },
  { id: 'mixdial',       label: 'MixDial',           sprite: `${base}wii/sprites/channel-mixdial.svg`,    page: 0, slot: 16 },
  { id: 'service-record', label: 'Service Record',    sprite: `${base}wii/sprites/channel-servicerecord.svg`, page: 0, slot: 16 },
  { id: 'wallshelf',     label: 'Wallshelf',         sprite: `${base}wii/sprites/channel-wallshelf.svg`, page: 0, slot: 16 },
  { id: 'navi',          label: 'Navi',              sprite: `${base}wii/sprites/channel-navi.svg`, page: 0, slot: 16 },
]

// Dormant until there's at least one image in src/photos/.
if (PHOTOS.length > 0) {
  NAMED_CHANNELS.push({ id: 'photo-channel', label: 'Photos', sprite: `${base}wii/sprites/channel-photo.svg`, page: 0, slot: 18 })
}

export const TOTAL_PAGES = Math.max(1, Math.ceil(NAMED_CHANNELS.length / SLOTS_PER_PAGE))

export const REFERRAL_LINKS = [
  { name: 'Ally Bank', desc: '$100 welcome bonus referral', href: 'https://ally.com/referral?code=7C9J9N9V9B', accent: '#c9a84c' },
  { name: 'Discover', desc: 'Cashback card referral', href: 'https://refer.discover.com/s/jaymesbunce6', accent: '#f97316' },
  { name: 'Capital One', desc: 'Card referral with bonus benefits', href: 'https://i.capitalone.com/GCvRtodqH', accent: '#a855f7' },
  { name: 'Amazon Prime Visa', desc: 'Prime Visa card referral', href: 'https://www.amazon.com/dp/BT00LN946S?externalReferenceId=7707afa3-9fb6-48a4-aec7-c36c6fcdf8bb', accent: '#00a8e1' },
  { name: 'Venmo', desc: 'Sign up for Venmo with my invite', href: 'https://get.venmo.com/3HrXU3Q5A6b', accent: '#3d95ce' },
  { name: 'PayPal', desc: 'Sign up for PayPal with my referral', href: 'https://py.pl/3NGu1', accent: '#0070e0' },
  { name: 'US Mobile', desc: 'Mobile plan referral', href: 'https://www.usmobile.com/referrals?referrer=A8A7E8FF&name=Jaymes&utm_campaign=referrals_2026', accent: '#22c55e' },
]
