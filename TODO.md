# TODO

Running list for the portfolio. Check items off as they land. Items marked **(needs decision)** are blocked on a choice from Jaymes. `[~]` = decided not to do.

## Mii roadmap (2026-10-29)

Already in: open/close, dark mode and sound reactions, time-of-day greeting, Konami dance, hidden-tab render pause.

- [x] Hover a channel tile: Mii walks under it and looks at it
- [x] Click Mii 5 times: dizzy
- [x] Throw physics: bounce off screen edges, squish on landing
- [x] Chatter pulls real portfolio facts
- [x] Guided tour: press T on the menu (Mii walks tile to tile)
- [x] Dismiss the Mii: settings Hide/Show Mii plus a hover x on him; remembered in localStorage
- [ ] Footstep and voice blips tied to the sound toggle **(needs sound assets)**
- [x] Shirt colour follows theme
- [x] Verify dance, jack and spin in motion (frame strips 2026-10-29: all read well; jack arms only reach horizontal because raised arms hide behind the head)
- [ ] Self-host the body glb if MiiJS terms matter
- [x] Cert-dusting gag rebuilt on the 3D Mii (2026-10-29, reworked: he offers in his own bubble, climbs to each badge, winds up and shoves it, cards spring/wobble, then he drops back to the floor; `mii:certs-tab` handle from the banner, `src/data/certMess.js`)

## Mii + Spartan ideas (2026-12-27)

- [x] Duo: Mii and Spartan on the menu together, with short scenes (`src/data/skits.js`, `MenuCast.jsx`)
- [x] Real Halo animations: arms crossed, guard stance, cheer
- [x] Teabag when poked five times
- [ ] Shields: blue flicker and recharge when thrown **(needs original sounds)**
- [ ] Armor colors follow the theme (darker set in dark mode)
- [ ] Rare variants: 1 in 50 gold Spartan or flaming Hayabusa
- [ ] Katana gag on the Certifications tab: he slices badges, then puts them back
- [ ] Channel props: umbrella for rain, controller in Games, tiny TV for Linux TV
- [ ] Konami code drop pod that shakes the tiles
- [ ] Medal popups (open five channels, find a secret)
- [ ] Oddball/Grifball: throw a ball and they chase it
- [ ] Longer idle conversations between the two, about the projects
- [ ] Visitor's own Mii walks in from pasted Mii data

## Ideas / next up

- [ ] **Refine the empty space in the channels:** several channels leave a lot of unused room; tighten layouts or fill it with something useful. (Certifications tab done; the rest still to review.)
- [x] **Make Mii more interactive and fun across pages:** the site Mii has a greeting per channel and extra chatter (`src/data/miiLines.js`); Forecast and News make him react to loaded data (`mii:react` event, `miiReact()`). More data-driven reactions (GitHub, MakerWorld, Games) still possible.
- [x] **Playful interactivity (rebuilt 2026-10-29 on the 3D Mii):** on the Certifications tab the Mii offers to dust the badges, knocks them askew, and each "help" makes it worse (3 levels) until "Put it all back". Built in `CertMii.jsx`; the Mii physically walks to each badge it knocks (up to 5, the rest get a chain reaction), idles with a breathing bob and blinks, hops when clicked, and walks home after. Not yet verified: the Mii's `surprise`/`sorrow` expressions against the live renderer (sandbox can't reach it; falls back to the sprite if the image fails). More gags could go on other tabs/channels.
- [x] **Keep LinkedIn, the React resume and the PDF in sync:** resume content now lives in `src/data/resume.js`; the Resume channel reads it and `npm run resume:pdf` regenerates the PDF from it. Still manual: copying changes from LinkedIn into that file.
- [x] **Add logo icons/badges for certificates:** issuer logo tiles (Anthropic and Google use the simple-icons marks; TestOut still a "T" placeholder, since testout.com now serves CompTIA branding, so it needs a proper logo file in `src/assets/issuers/`) on the Certifications tab, which is now a grid; Anthropic certs link to their verify pages. Google/TestOut have no verify URL yet.
- [ ] **Show off artifacts:** show off my Claude artifacts somewhere on the site.

## Needs verification / follow-up

- [ ] **MakerWorld data-branch pipeline is untested.** Every manual scrape run on 2026-10-06 was blocked by Cloudflare ("Just a moment..."), so the "Commit snapshot to `makerworld-data` branch" step has never actually run. Check the next scheduled run (daily 13:00 UTC): a `makerworld-data` branch should appear and trigger a deploy. If MakerWorld keeps blocking GitHub's runners, options are (a) accept stale stats, (b) run the scraper from a home machine and push to `makerworld-data`, (c) try a less detectable browser mode (judgment call).
- [ ] **Old bot commits in `master`.** 45 of ~55 commits are "chore: update MakerWorld stats snapshot". New ones now go to `makerworld-data`. Cleaning up the old ones means a force-push to `master` (auto-deploys), so only do it deliberately. **(needs decision)**
- [ ] Delete the leftover `claude/beautiful-dijkstra-b0sayl` branch once nothing else needs it.

## Quick wins

- [~] ~~**Contact channel**~~ Decided against (2026-10-06): not building one.
- [~] ~~**Startup splash**~~ Decided against (2026-10-06): no click-through gate on first load.
- [x] **Keyboard + gamepad navigation:** arrow keys move between tiles, Enter/Space opens, Escape goes back. Standard-layout gamepads work too (D-pad/left stick = arrows, A = open, B = back, bumpers = prev/next channel). The tile grid is `inert` while a channel is open and focus returns to the opener on close. Gamepad tested only with a mocked controller; try a real one.
- [x] **Easter eggs:** Konami code (rainbow shimmer), clicking the date to show the time, and clicking the Mii on the About channel makes it hop and smile.

## Medium

- [x] **Forecast Channel:** shipped. Finds the visitor's approximate location from their IP (GeoJS, no prompt), with "Use my exact location" (browser GPS + BigDataCloud reverse geocode), city search (Open-Meteo geocoding), °F/°C toggle (defaults by locale), current conditions + 5-day outlook. Only tested with mocked APIs because the build sandbox can't reach them, so **verify once against the live site** (check the browser console for CORS/rate-limit errors from geojs.io / open-meteo.com / bigdatacloud.net). GeoJS/BigDataCloud are free tiers with no SLA. 2026-10-06: the live channel showed "couldn't guess your location" (GeoJS likely blocked by a blocker/network), so IP lookup now falls back through ipwho.is, BigDataCloud and ipapi.co in order, logging each failure with `[forecast]` in the console. If every lookup fails, the channel now shows a random spot from a curated list of ~40 cities worldwide (with a note and a "Show me somewhere else" shuffle) instead of a dead end.
- [x] **News Channel:** shipped. Live feed of public GitHub activity (pushes, new repos, stars, PRs, issues, releases) from `/users/Haloman363/events/public`, cached 10 min per session (unauthenticated API = 60 req/hr/IP, and the GitHub channel uses 2 more), plus latest MakerWorld prints from the snapshot. Hides repos in `EXCLUDED_REPOS`. Tested only against mocked API responses: **verify once on the live site** that real events render sensibly (GitHub has been trimming the `commits` array from push events; the code falls back to a commit count).
- [x] **Photo channel (built, dormant):** thumbnail grid + lightbox (keyboard, swipe, captions/alt text). Hidden until at least one image exists in `src/photos/` (see `src/photos/README.md`).
- [ ] **Add photos:** drop images (≈1600px long edge, <400 KB each) into `src/photos/`, optionally caption them in `src/photos/captions.json`, and the Photos tile appears on a new second home-screen page. **(needs photos from Jaymes)**
- [ ] **Mii Plaza visitor wall:** wandering Miis on the home screen, one per recent visitor. Needs a tiny backend, which the spec currently rules out. **(needs decision)**
- [~] ~~**Settings channel**~~ Decided against (2026-10-06).
- [~] ~~**Projects channel**~~ Decided against (2026-10-06).

## Polish and housekeeping

- [x] **Home grid pagination:** the grid now paginates (12 tiles/page, page count derived from `NAMED_CHANNELS`), so adding a 13th channel creates page 2 automatically. Phones hide empty filler tiles and show the page dots inside the footer.
- [x] **Footer buttons on phones:** sound/settings buttons render ~28px; enlarge the tap target to 44px without changing the look.
- [x] **Tablet grid:** tiles keep their native shape and are sized from the tighter of available width/height (container query units), centered as one group. Also fixes a clipping bug from the earlier aspect-ratio change where the last row ran under the footer on short landscape tablets (e.g. 1000x700).
- [x] **Open-channel zoom on phones:** `zoomVariants` in `ChannelBanner.jsx` assumes an 80% viewport height, phones use 75%, so the zoom origin is slightly off.
- [x] **Accessibility pass:** focus rings, tile names announced once, OS reduced-motion honored for all framer-motion animations. (Still worth a screen-reader/contrast audit.)
- [x] **Share image:** `public/og-image.png` (1200x630) wired into OG/Twitter tags, rendered with the real Nunito. A copy lives in the profile repo (`Haloman363/haloman363`, `assets/portfolio-banner.png`); re-copy it there if you change this one.
- [ ] Test on real iOS Safari / Android Chrome (all mobile testing so far was headless Chromium emulation).

## Done

- [x] SEO/no-JS: JSON-LD `Person` data, canonical + theme-color, robots.txt, sitemap.xml, and a `<noscript>` fallback with your key links.
- [x] Nunito self-hosted via @fontsource (4 weights, Latin, ~65 KB) and preloaded; Google Fonts links removed. NB: earlier screenshots in this project used a fallback font because Google Fonts was unreachable from the build sandbox.
- [x] `npm audit fix`: vite 8.0.3 -> 8.3.3, 0 known vulnerabilities (all were dev-server issues, not the shipped site).
- [x] CI: lint gate before every deploy + `ci.yml` (lint, build, browser smoke test on every push/PR). Smoke test is report-only for now; once it has run reliably on GitHub, make `deploy.yml` depend on it.
- [x] Error boundary per channel + whole app.
- [x] Dark mode and sound remembered; dark follows the device setting by default.
- [x] Mii Channel theme music (crossfades, loads on demand).
- [x] Vector channel frame (smooth, soft falloff) and ScrollRail scrollbar beside the content.
- [x] Spritesheet 1.3 MB -> 260 KB WebP.
- [x] Themed scrollbars (cyan Wii pill, cooler blue in dark mode; Firefox via scrollbar-color) on all 13 scrollable areas; right nav arrow sits clear of the scrollbar on desktop.
- [x] Photo channel + home-grid pagination (see above).
- [x] News Channel (see above).
- [x] Forecast Channel (see above).
- [x] Keyboard nav, focus rings, 44px phone tap targets, reduced motion, share image, easter eggs (see ticked items above).

- [x] Real README; removed unused Vite template assets; plan docs marked implemented.
- [x] ESLint clean (`npm run lint` passes).
- [x] Tablet/phone tile sprites keep their aspect ratio so labels aren't cropped.
- [x] "Best viewed on a desktop" banner on phone/tablet (dismissible, dark-mode aware).
- [x] Swipe between channels; `dvh` heights; touch polish.
- [x] US Mobile added to Referrals.
- [x] MakerWorld snapshots go to a `makerworld-data` branch instead of `master`; scraper retries and no longer fails the run when blocked by the bot-check.
