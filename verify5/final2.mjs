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
const back = async () => { await page.locator('button[aria-label="뒤로"], button[aria-label="Back"]').first().click({ timeout: 2000 }).catch(() => {}); await sleep(350) }

await page.goto('http://127.0.0.1:4188/', { waitUntil: 'networkidle' })
await sleep(400)
const knob = page.locator('button[aria-label="Slide to unlock"]').first()
const bb = await knob.boundingBox(); const tb = await (await knob.evaluateHandle((el) => el.parentElement)).boundingBox()
await page.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await page.mouse.down()
await page.mouse.move(bb.x + bb.width / 2 + tb.width - bb.width - 8, bb.y + bb.height / 2, { steps: 12 }); await page.mouse.up()
await sleep(500)

// Safari article
await page.getByRole('button', { name: /^Safari$/ }).first().click(); await sleep(400)
await shot('60-safari-list')
await page.getByText(/IRON MAN & SPIDER-MAN SPOTTED/i).first().click(); await sleep(700)
await shot('61-safari-article-top')
await page.locator('.phone-shadow').first().evaluate((el) => { const sc = el.querySelector('.overflow-y-auto'); if (sc) sc.scrollTop = 9999 })
await sleep(400)
await shot('62-safari-article-comments')
console.log('article comments present', await page.getByText(/new intern/).count())
await back(); await back()

// Ned suit message
await page.getByRole('button', { name: /^(Messages|메시지)$/ }).first().click(); await sleep(400)
await page.getByText('Ned', { exact: true }).first().click(); await sleep(500)
await page.getByText('Can I try on the suit?', { exact: false }).first().click()
await sleep(1500)
console.log('suit audio', JSON.stringify(await page.evaluate(() => { const a = document.querySelector('audio'); return a ? { t: +a.currentTime.toFixed(2), paused: a.paused, src: a.currentSrc.split('/').pop() } : null })))
await shot('63-ned-suit-play')
await page.getByText(/End call|통화 종료/).first().click({ timeout: 3000 }).catch(() => {})
await sleep(400)
await back(); await back()

// Happy contact call (5/6 decline)
await page.getByRole('button', { name: /^(Phone|전화)$/ }).first().click(); await sleep(400)
await page.getByText('Contacts', { exact: true }).first().click(); await sleep(300)
await page.getByText('Happy Hogan', { exact: false }).first().click()
await sleep(4300)
await shot('64-happy-noanswer')
await page.getByText(/End call|통화 종료/).first().click({ timeout: 3000 }).catch(() => {})
await sleep(600)
console.log('banner', await page.getByText(/In a meeting|업무 중이라/).count())
await shot('65-happy-banner')
console.log('banenr text', await page.getByText(/In a meeting|업무 중이라/).first().innerText().catch(() => 'none'))
await browser.close(); server.close()
