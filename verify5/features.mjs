import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const ROOT = path.resolve('dist')
const OUT = 'verify5'
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp3': 'audio/mpeg', '.mp4': 'video/mp4', '.svg': 'image/svg+xml' }
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html'
  const f = path.join(ROOT, p)
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end('nf'); return }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' })
  fs.createReadStream(f).pipe(res)
})
await new Promise((r) => server.listen(4188, '127.0.0.1', r))
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const browser = await chromium.launch({ args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] })
const page = await browser.newPage({ viewport: { width: 640, height: 1180 }, deviceScaleFactor: 1.3 })
page.on('pageerror', (e) => console.log('PAGE ERROR:', e.message))
const shot = (n) => page.locator('.phone-shadow').first().screenshot({ path: `${OUT}/${n}.png` })
const audioState = () => page.evaluate(() => { const a = document.querySelector('audio'); return a ? { t: +a.currentTime.toFixed(2), paused: a.paused, src: a.currentSrc.split('/').pop() } : null })

await page.goto('http://127.0.0.1:4188/', { waitUntil: 'networkidle' })
await sleep(400)
// unlock 2016
const knob = page.locator('button[aria-label="Slide to unlock"]').first()
const bb = await knob.boundingBox(); const tb = await (await knob.evaluateHandle((el) => el.parentElement)).boundingBox()
await page.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await page.mouse.down()
await page.mouse.move(bb.x + bb.width / 2 + tb.width - bb.width - 8, bb.y + bb.height / 2, { steps: 12 }); await page.mouse.up()
await sleep(600)

// Ned suit message -> voicemail autoplay
await page.getByRole('button', { name: /^(Messages|메시지)$/ }).first().click(); await sleep(500)
await page.getByText('Ned', { exact: true }).first().click(); await sleep(600)
const suit = page.getByText('Can I try on the suit?', { exact: false }).first()
console.log('suit msg count', await suit.count())
await suit.click(); await sleep(1500)
console.log('suit call audio', JSON.stringify(await audioState()))
await shot('50-ned-suit-voicemail')
await page.getByText(/End call|통화 종료/).first().click().catch(() => {})
await sleep(300)
await page.locator('button[aria-label="뒤로"], button[aria-label="Back"]').first().click().catch(() => {})
await sleep(300)
await page.locator('button[aria-label="Home"]').first().click({ force: true }).catch(() => {})
await sleep(300)

// Happy call from contacts (should decline + SMS)
await page.getByRole('button', { name: /^(Phone|전화)$/ }).first().click(); await sleep(500)
await page.getByText('Contacts', { exact: true }).first().click(); await sleep(300)
await page.getByText('Happy Hogan', { exact: false }).first().click()
await sleep(4200)
await shot('51-happy-declined')
console.log('happy screen has noanswer', await page.getByText(/No answer|응답 없음/).count())
await page.getByText(/End call|통화 종료/).first().click().catch(() => {})
await sleep(700)
await shot('52-happy-sms-banner')
const banner = await page.getByText(/In a meeting|업무 중이라/).count()
console.log('banner', banner)
// open Happy chat and check the extra message
await page.getByText(/^Recents$/).first().click().catch(() => {})
await sleep(200)
await page.locator('button[aria-label="Home"]').first().click({ force: true }).catch(() => {})
await sleep(300)
await page.getByRole('button', { name: /^(Messages|메시지)$/ }).first().click(); await sleep(400)
await page.getByText('Happy', { exact: true }).first().click(); await sleep(700)
console.log('happy chat has meeting msg', await page.getByText(/In a meeting|업무 중이라/).count())
await shot('53-happy-chat-extra')
await browser.close(); server.close()
