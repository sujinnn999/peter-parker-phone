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
const page = await browser.newPage({ viewport: { width: 640, height: 1180 }, deviceScaleFactor: 1.5 })
page.on('pageerror', (e) => console.log('PAGE ERROR:', e.message))
const shot = (n) => page.locator('.phone-shadow').first().screenshot({ path: `${OUT}/${n}.png` })

async function goYear(y) {
  await page.locator('header button').first().click(); await sleep(250)
  await page.getByRole('button', { name: new RegExp(`^${y}`) }).first().click(); await sleep(700)
}
async function unlock30() { await page.getByRole('button', { name: /Swipe up to unlock|밀어 올려 잠금 해제/ }).first().click(); await sleep(600) }
async function home() { await page.locator('button[aria-label="Home"]').first().click({ force: true }).catch(() => {}); await sleep(400) }

await page.goto('http://127.0.0.1:4188/', { waitUntil: 'networkidle' })
await sleep(400)
await goYear('2030')
await shot('40-2030-lock')
await unlock30()
await shot('41-2030-home')
await page.getByRole('button', { name: /^(Phone|전화)$/ }).first().click(); await sleep(500)
await shot('42-2030-phone')
await page.getByText('Contacts', { exact: true }).first().click(); await sleep(400)
await shot('43-2030-contacts')
await home()

// 2016 music playing + background
await goYear('2016'); await sleep(500)
const knob = page.locator('button[aria-label="Slide to unlock"]').first()
const bb = await knob.boundingBox(); const tb = await (await knob.evaluateHandle((el) => el.parentElement)).boundingBox()
await page.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await page.mouse.down()
await page.mouse.move(bb.x + bb.width / 2 + tb.width - bb.width - 8, bb.y + bb.height / 2, { steps: 12 }); await page.mouse.up()
await sleep(600)
await page.getByRole('button', { name: /^(iPod|Music|음악)$/ }).first().click(); await sleep(600)
await page.getByRole('button', { name: /^(Play|재생)$/ }).first().click(); await sleep(1200)
await shot('44-2016-music-playing')
await page.locator('button[aria-label="뒤로"], button[aria-label="Back"]').first().click().catch(() => {})
await sleep(600)
const bg = await page.evaluate(() => { const a = document.querySelector('audio'); return a ? { t: a.currentTime, paused: a.paused } : null })
console.log('music after leaving app', JSON.stringify(bg))
await shot('45-2016-home-miniplayer')

// 2024 voicemail portrait
await goYear('2024'); await sleep(500)
const k2 = page.locator('button[aria-label="Slide to unlock"]').first()
const b2 = await k2.boundingBox(); const t2 = await (await k2.evaluateHandle((el) => el.parentElement)).boundingBox()
await page.mouse.move(b2.x + b2.width / 2, b2.y + b2.height / 2); await page.mouse.down()
await page.mouse.move(b2.x + b2.width / 2 + t2.width - b2.width - 8, b2.y + b2.height / 2, { steps: 12 }); await page.mouse.up()
await sleep(600)
await page.getByRole('button', { name: /^(Phone|전화)$/ }).first().click(); await sleep(500)
await page.locator('button', { hasText: 'Pick up for Fury' }).first().click(); await sleep(1800)
await shot('46-2024-voicemail-happy')
await browser.close(); server.close()
