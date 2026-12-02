import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const root = path.resolve('dist')
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.mp4': 'video/mp4' }
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html'
  const f = path.join(root, p)
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return }
  res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res)
})
await new Promise((r) => server.listen(4194, '127.0.0.1', r))
const out = 'verify4'
fs.mkdirSync(out, { recursive: true })
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'] })
const page = await browser.newPage({ viewport: { width: 1280, height: 1100 } })
const errors = []
const bad = []
page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`) })
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))
page.on('response', (r) => { if (r.status() >= 400) bad.push(`${r.status()} ${r.url()}`) })
const shot = async (name) => { await page.locator('.phone-shadow').first().screenshot({ path: `${out}/${name}.png` }); console.log('shot', name) }
const enter = async () => { await page.waitForTimeout(300); for (const d of ['0', '8', '1', '0']) await page.getByRole('button', { name: d, exact: true }).click(); await page.waitForTimeout(800) }
async function unlockIfLocked() {
  const knob = page.getByRole('button', { name: /Slide to unlock|밀어서 잠금해제|Swipe up/ }).first()
  if (await knob.count()) {
    const b = await knob.boundingBox()
    if (b) {
      await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2)
      await page.mouse.down()
      await page.mouse.move(b.x + b.width / 2 + 330, b.y + b.height / 2, { steps: 14 })
      await page.mouse.up()
      await page.waitForTimeout(800)
    }
  }
  if (await page.getByRole('button', { name: '5', exact: true }).count()) await enter()
}
async function fresh(y) {
  await page.goto('http://127.0.0.1:4194/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(500)
  if (y !== '2016') {
    await page.locator('header button[aria-haspopup="listbox"]').click()
    await page.waitForTimeout(300)
    await page.locator('header').getByText(y, { exact: true }).click()
    await page.waitForTimeout(1000)
  }
  await unlockIfLocked()
  await page.waitForTimeout(500)
}
const openApp = async (re) => { await page.getByRole('button', { name: re }).first().click(); await page.waitForTimeout(800) }

// ---------- 2016
await fresh('2016')
await openApp(/^(Photos|사진)$/)
await shot('2016-photos-grid')
console.log('2016 gallery imgs', await page.locator('img[src*="gallery2016"]').count())
await page.locator('button.aspect-square').first().click()
await page.waitForTimeout(1500)
console.log('video', JSON.stringify(await page.evaluate(() => { const el = document.querySelector('video'); return el ? { src: el.currentSrc, dur: el.duration, w: el.videoWidth, err: el.error && el.error.code } : null })))
await shot('2016-photos-video')

await fresh('2016')
await openApp(/^(Phone|전화)$/)
await shot('2016-phone-recents')
console.log('2016 recents count', await page.getByText(/Voicemail|음성사서함/).count())
await page.getByRole('button', { name: /^(Contacts|연락처)$/ }).click()
await page.waitForTimeout(400)
console.log('2016 dewolff in contacts:', await page.getByText('DeWolff').count())
await shot('2016-contacts')
await page.getByRole('button', { name: /^(Recents|최근 통화)$/ }).click()
await page.waitForTimeout(400)
const row = page.getByText(/ferry|페리/i).first()
console.log('ferry row:', await row.count())
if (await row.count()) {
  await row.click()
  await page.waitForTimeout(600)
  await page.getByRole('button', { name: /^(Play|재생)$/ }).first().click().catch(() => {})
  await page.waitForTimeout(3000)
  console.log('call audio', JSON.stringify(await page.evaluate(() => { const el = document.querySelector('audio'); return el ? { src: el.currentSrc, t: el.currentTime, dur: el.duration, paused: el.paused } : null })))
  await shot('2016-voicemail-new')
}

// ---------- 2024
await fresh('2024')
await openApp(/^(Photos|사진)$/)
await shot('2024-photos-grid')
console.log('2024 gallery imgs', await page.locator('img[src*="gallery2024"]').count())
await page.locator('button.aspect-square').first().click()
await page.waitForTimeout(600)
await shot('2024-photos-detail')
await fresh('2024')
await openApp(/^(Phone|전화)$/)
await page.getByRole('button', { name: /^(Contacts|연락처)$/ }).click()
await page.waitForTimeout(400)
console.log('2024 dewolff in contacts:', await page.getByText('DeWolff').count())
await shot('2024-contacts')

// ---------- 2030
await fresh('2030')
await openApp(/^(Phone|전화)$/)
await page.getByRole('button', { name: /^(Contacts|연락처)$/ }).click()
await page.waitForTimeout(400)
console.log('2030 dewolff in contacts:', await page.getByText('DeWolff').count())
await shot('2030-contacts')

// ---------- music
await fresh('2016')
await openApp(/^(Music|음악)$/)
await page.getByText('Back In Black', { exact: false }).first().click()
await page.waitForTimeout(2500)
console.log('track audio', JSON.stringify(await page.evaluate(() => { const el = document.querySelector('audio'); return el ? { src: el.currentSrc, t: el.currentTime, dur: el.duration, paused: el.paused } : null })))
await shot('2016-music-backinblack')
await page.waitForTimeout(2500)
console.log('track audio2', JSON.stringify(await page.evaluate(() => { const el = document.querySelector('audio'); return el ? { t: el.currentTime, paused: el.paused } : null })))

console.log('ERRORS', JSON.stringify(errors, null, 2))
console.log('BAD', JSON.stringify([...new Set(bad)], null, 2))
await browser.close(); server.close()
