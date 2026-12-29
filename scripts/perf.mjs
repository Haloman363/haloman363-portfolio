// Load-cost check: serves a build the way GitHub Pages does (gzip), loads it on throttled 4G
// and prints first paint, bytes and requests. Fails if the menu needs more than BUDGET_KB to show.
//   npm run build && node scripts/perf.mjs [dir]     (PLAYWRIGHT_CHROMIUM_PATH as in smoke-test)
import { chromium } from 'playwright'
import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'
import { extname, join } from 'node:path'
import { gzipSync } from 'node:zlib'

const dir = process.argv[2] ?? 'dist'
const BUDGET_KB = 40
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary' }
const server = createServer((req, res) => {
  const path = new URL(req.url, 'http://x').pathname
  try {
    const type = TYPES[extname(path === '/' ? '.html' : path)] ?? (path === '/' ? 'text/html' : 'application/octet-stream')
    let body = readFileSync(join(dir, path === '/' ? 'index.html' : path))
    const zip = /html|javascript|css|svg|gltf/.test(type)
    if (zip) body = gzipSync(body)
    res.writeHead(200, { 'content-type': type, 'content-length': body.length, ...(zip && { 'content-encoding': 'gzip' }) }).end(body)
  } catch { res.writeHead(404).end() }
}).listen(0)
const url = `http://localhost:${server.address().port}/`

const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH } : {})
let failed = false
for (const [name, viewport] of [['desktop', { width: 1280, height: 800 }], ['phone', { width: 390, height: 844 }]]) {
  const page = await (await browser.newContext({ viewport, isMobile: name === 'phone', hasTouch: name === 'phone' })).newPage()
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Network.enable')
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 100, downloadThroughput: 1.25e6, uploadThroughput: 5e5 }) // 10 Mbit, 100ms
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
  const urls = new Map(), got = []
  cdp.on('Network.responseReceived', e => urls.set(e.requestId, e.response.url))
  const start = Date.now()
  cdp.on('Network.loadingFinished', e => { if (urls.get(e.requestId)?.startsWith('http')) got.push({ url: urls.get(e.requestId), kb: e.encodedDataLength / 1024, at: Date.now() - start }) })
  await page.addInitScript(() => {
    window.__lcp = 0; window.__cls = 0; window.__long = 0
    new PerformanceObserver(l => { for (const e of l.getEntries()) window.__lcp = e.startTime }).observe({ type: 'largest-contentful-paint', buffered: true })
    new PerformanceObserver(l => { for (const e of l.getEntries()) window.__cls += e.value }).observe({ type: 'layout-shift', buffered: true })
    new PerformanceObserver(l => { for (const e of l.getEntries()) window.__long += Math.max(0, e.duration - 50) }).observe({ type: 'longtask', buffered: true })
  })
  await page.goto(url)
  await page.waitForTimeout(9000)
  const m = await page.evaluate(() => ({ fcp: performance.getEntriesByName('first-contentful-paint')[0]?.startTime, lcp: window.__lcp, cls: window.__cls, tbt: window.__long }))
  const sum = list => list.reduce((n, r) => n + r.kb, 0)
  // Render-blocking: the document plus, when its #root is empty, all the JS and CSS it links to.
  const html = readFileSync(join(dir, 'index.html'), 'utf8')
  const linked = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+\.(?:js|css))"/g)].map(x => x[1])
  const blocking = /<div id="root"><\/div>/.test(html) ? linked : linked.filter(f => f.endsWith('.css'))
  const need = sum(got.filter(r => { const p = new URL(r.url).pathname; return p === '/' || blocking.includes(p) }))
  console.log(`${name}: first paint ${Math.round(m.fcp)}ms, LCP ${Math.round(m.lcp)}ms, CLS ${m.cls.toFixed(3)}, blocked main thread ${Math.round(m.tbt)}ms, needed to show the menu ${need.toFixed(1)}KB, everything ${Math.round(sum(got))}KB in ${got.length} requests`)
  if (process.env.VERBOSE) for (const r of got.sort((a, b) => b.kb - a.kb).slice(0, 45)) console.log(`   ${r.kb.toFixed(1).padStart(7)}KB ${String(r.at).padStart(5)}ms ${r.url.slice(0, 200).replace(/data=[^&]+/, '')}`)
  if (need > BUDGET_KB) { failed = true; console.error(`  over the ${BUDGET_KB}KB budget`) }
  await page.context().close()
}
await browser.close()
server.close()
process.exit(failed ? 1 : 0)
