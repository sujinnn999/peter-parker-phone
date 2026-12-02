import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const root = path.resolve('dist')
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.mp4': 'video/mp4' }
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html'
  const file = path.join(root, p)
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end('not found'); return }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' }); fs.createReadStream(file).pipe(res)
})
await new Promise((r) => server.listen(4195, '127.0.0.1', r))
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'] })
const page = await browser.newPage({ viewport: { width: 1000, height: 1100 } })
const errors = []; page.on('pageerror', (e) => errors.push(e.message))
await page.goto('http://127.0.0.1:4195/', { waitUntil: 'networkidle' })
await page.waitForTimeout(1500)
async function gotoEra(era) {
  await page.locator('header').first().locator('button').first().click()
  await page.waitForTimeout(400)
  await page.evaluate((e) => { const b = [...document.querySelectorAll('button')].find((x) => new RegExp('^' + e).test(x.textContent.trim())); if (b) b.click() }, era)
  await page.waitForTimeout(2600)
  for (let i = 0; i < 4; i++) {
    const skip = page.locator('button[aria-label*="Skip the transition"], button[aria-label*="전환 건너뛰기"]').first()
    if (await skip.count()) { await skip.click({ force: true }).catch(() => {}); await page.waitForTimeout(1000) } else break
  }
  const slider = page.locator('button[aria-label*="Slide to unlock"], button[aria-label*="밀어서"]').first()
  if (await slider.count()) { await slider.focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(1600) }
  const unlock = page.locator('button[aria-label*="unlock"], button[aria-label*="Tap"], button[aria-label*="잠금"]').first()
  if (await unlock.count()) { await unlock.click({ force: true }).catch(() => {}); await page.waitForTimeout(2200) }
  await page.waitForTimeout(800)
}
// 2030 art crop
await gotoEra('2030')
await page.locator('button[aria-label*="음악"], button[aria-label*="Music"]').first().click({ force: true })
await page.waitForTimeout(1200)
const art = page.locator('div').filter({ hasText: /^NO SIGNAL$/ }).first()
await page.screenshot({ path: 'verify12/art.png', clip: { x: 300, y: 230, width: 420, height: 200 } })
// 2016 regression
await gotoEra('2016')
console.log('buttons:', JSON.stringify(await page.evaluate(() => [...document.querySelectorAll('button')].map((b) => (b.getAttribute('aria-label') || '') + '|' + b.textContent.trim()).filter((x) => x.length > 1).slice(0, 40))))
await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find((x) => /음악|Music|iPod/.test((x.getAttribute('aria-label')||'') + x.textContent)); if (b) b.click() })
await page.waitForTimeout(1200)
await page.waitForTimeout(1000)
const t2016 = await page.evaluate(() => document.body.innerText)
console.log('2016 has Back In Black:', t2016.includes('Back In Black'))
await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find((x) => x.textContent.includes('Back In Black')); if (b) b.click() })
await page.waitForTimeout(2000)
console.log('2016 audio:', JSON.stringify(await page.evaluate(() => { const a = document.querySelector('audio'); return a ? { src: a.getAttribute('src'), t: a.currentTime, dur: a.duration, paused: a.paused } : null })))
await page.screenshot({ path: 'verify12/2016-music.png' })
console.log('errors', errors)
await browser.close(); server.close()
