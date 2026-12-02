/* zoom-mode top-strip check: every app, every era.
   Verifies that the phone's own header A ⇄ 가 button is not covered by the
   floating fit/year strip and that the strip ends above the phone display.
   usage: node verify8/check.mjs [width] [height] */
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const W = Number(process.argv[2] || 390)
const H = Number(process.argv[3] || 844)

const root = path.resolve('dist')
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.woff2': 'font/woff2' }
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0])
  if (p.startsWith('/peter-parker-phone/')) p = p.slice('/peter-parker-phone'.length)
  if (p === '/') p = '/index.html'
  const f = path.join(root, p)
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return }
  res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' })
  fs.createReadStream(f).pipe(res)
})
await new Promise((r) => server.listen(4194, '127.0.0.1', r))

const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'] })
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 })
page.setDefaultTimeout(4000)
const errors = []
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))
page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()) })

await page.goto('http://127.0.0.1:4194/peter-parker-phone/', { waitUntil: 'networkidle' })
await page.waitForTimeout(400)
await page.getByRole('button', { name: /Slide to unlock|Swipe up to unlock/ }).first().focus()
await page.keyboard.press('Enter')
await page.waitForTimeout(600)

const eras = process.argv[4] ? [process.argv[4]] : ['2016', '2024', '2030']
const apps = {
  '2016': ['Messages', 'Phone', 'Photos', 'Notes', 'Calendar', 'Safari', 'YouTube', 'Calculator', 'Maps', 'iPod'],
  '2024': ['Messages', 'Phone', 'Photos', 'Notes', 'Calendar', 'Safari', 'YouTube', 'Calculator', 'Maps', 'Music'],
  '2030': ['Messages', 'Phone', 'Photos', 'Notes', 'Calendar', 'Safari', 'YouTube', 'Calculator', 'Maps', 'Music', 'Tracker', 'Instagram', 'Dispatch'],
}
const results = []

async function unlockIfNeeded() {
  const slide = page.getByRole('button', { name: /Slide to unlock|Swipe up to unlock/ })
  if (await slide.count()) { await slide.first().focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(700) }
}

for (const era of eras) {
  if (era !== '2016') {
    await page.locator('header button[aria-haspopup="listbox"]').first().click({ timeout: 3000 })
    await page.waitForTimeout(200)
    await page.getByRole('button', { name: new RegExp(`^${era}`) }).first().click({ timeout: 3000 })
    await page.waitForTimeout(2400)
    await unlockIfNeeded()
  }

  for (const appLabel of apps[era]) {
    const icon = page.getByRole('button', { name: new RegExp(`^${appLabel}$`) }).first()
    if (!(await icon.count())) { results.push({ era, app: appLabel, note: 'icon not found' }); continue }
    await icon.click({ timeout: 3000 })
    await page.waitForTimeout(450)
    const zoomBtn = page.getByRole('button', { name: /Zoom in/ })
    if (!(await zoomBtn.count())) { results.push({ era, app: appLabel, note: 'no zoom button' }); continue }
    await zoomBtn.first().click({ timeout: 3000 })
    await page.waitForTimeout(450)

    const probe = await page.evaluate((eraSel) => {
      const screen = document.querySelector(`.era-${eraSel}`)
      const sr = screen ? screen.getBoundingClientRect() : null
      const fitBtn = [...document.querySelectorAll('button')].find((b) => /Fit to screen/.test(b.textContent || ''))
      const strip = fitBtn ? fitBtn.parentElement : null
      const st = strip ? strip.getBoundingClientRect() : null
      const toggle = [...document.querySelectorAll('button')].find((b) => /⇄/.test(b.textContent || '') && b.closest(`.era-${eraSel}`))
      let tog = null
      if (toggle) {
        const r = toggle.getBoundingClientRect()
        const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)
        tog = {
          y: Math.round(r.top), x: Math.round(r.left),
          w: Math.round(r.width), h: Math.round(r.height),
          hitSelf: !!hit && (hit === toggle || toggle.contains(hit)),
          hit: hit ? hit.tagName + (typeof hit.className === 'string' && hit.className ? '.' + hit.className.split(' ')[0] : '') : null,
        }
      }
      return {
        screenTop: sr ? Math.round(sr.top) : null,
        screenBottom: sr ? Math.round(sr.bottom) : null,
        stripBottom: st ? Math.round(st.bottom) : null,
        toggle: tog,
      }
    }, era)

    results.push({ era, app: appLabel, ...probe })
    if ((era === '2030' && appLabel === 'Safari') || (era === '2016' && appLabel === 'YouTube') || (era === '2024' && appLabel === 'Safari') || (era === '2030' && appLabel === 'Messages')) {
      await page.screenshot({ path: `verify8/${W}-zoom-${era}-${appLabel}.png` })
    }

    /* home first (the floating strip keeps a Home button in every era), then fit */
    const stripHome = page.locator('button[aria-label="Home"]').first()
    if (await stripHome.count()) { await stripHome.click({ timeout: 3000 }).catch(() => {}) }
    await page.waitForTimeout(350)
    await page.getByRole('button', { name: /Fit to screen/ }).first().click({ timeout: 3000 })
    await page.waitForTimeout(350)
    await unlockIfNeeded()
  }
}

console.log(JSON.stringify(results, null, 1))
console.log('ERRORS', JSON.stringify(errors.slice(0, 8)))
const bad = results.filter((r) => r.toggle && (!r.toggle.hitSelf || r.toggle.y < (r.stripBottom ?? 0)))
console.log('COVERED_TOGGLES', bad.length, JSON.stringify(bad))
const overlap = results.filter((r) => r.screenTop !== null && r.stripBottom !== null && r.screenTop < r.stripBottom)
console.log('STRIP_SCREEN_OVERLAP', overlap.length)
await browser.close()
server.close()
