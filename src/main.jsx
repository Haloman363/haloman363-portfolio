import { hydrateRoot, createRoot } from 'react-dom/client'
import Root from './Root.jsx'

const el = document.getElementById('root')
// The build prerenders the menu into #root (scripts/prerender.mjs); the dev server doesn't.
if (el.firstElementChild) hydrateRoot(el, <Root />)
else createRoot(el).render(<Root />)
