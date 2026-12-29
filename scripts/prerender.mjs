// Second half of `npm run build`: renders the menu to HTML and puts it, with its CSS, into
// dist/index.html, so the first response is already the menu and JavaScript only wakes it up.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { build } from 'vite'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'

const outDir = 'node_modules/.prerender'
await build({ logLevel: 'warn', build: { ssr: 'src/Root.jsx', outDir, emptyOutDir: true, copyPublicDir: false } })
const { default: Root } = await import(`../${outDir}/Root.js`)
rmSync(outDir, { recursive: true })

// Saved choices the server can't know, applied before first paint. This must leave the DOM as
// React's first client render will want it (see initialDarkMode and DesktopHint).
const saved = `try{localStorage['wii-theme']=='dark'&&document.querySelector('.wii').classList.add('dark')}catch{}` +
  `try{sessionStorage['desktop-hint-dismissed']=='1'&&document.querySelector('[data-desktop-hint]').remove()}catch{}`

let html = readFileSync('dist/index.html', 'utf8')
const swap = (from, to) => {
  if (!html.match(from)) throw new Error(`prerender: ${from} not found in dist/index.html`)
  html = html.replace(from, to)
}
swap(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/, (_, href) => `<style>${readFileSync(`dist${href}`, 'utf8')}</style>`)
swap('<div id="root"></div>', () => `<div id="root">${renderToString(createElement(Root))}</div><script>${saved}</script>`)
writeFileSync('dist/index.html', html)
console.log(`prerendered dist/index.html (${(html.length / 1024).toFixed(1)} KB)`)
