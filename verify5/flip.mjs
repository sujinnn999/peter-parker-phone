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
page.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE:', m.text()) })
const shot = (n) => page.locator('.phone-shadow').first().screenshot({ path: `${OUT}/${n}.png` })

async function goYear(y) {
  await page.locator('header button').first().click(); await sleep(250)
  await page.getByRole('button', { name: new RegExp(`^${y}`) }).first().click(); await sleep(700)
}
async function unlock30() { await page.getByRole('button', { name: /Swipe up to unlock|밀어 올려 잠금 해제/ }).first().click(); await sleep(700) }

await page.goto('http://127.0.0.1:4188/', { waitUntil: 'networkidle' })
await sleep(500)
await goYear('2030')
await shot('30-2030-lock')
await unlock30()
await shot('31-2030-home')
// music (empty)
await page.getByRole('button', { name: /^(Music|음악)$/ }).first().click(); await sleep(600)
await shot('32-2030-music-empty')
await page.locator('button[aria-label="뒤로"]').first().click().catch(() => {})
await sleep(400)
// phone
await page.getByRole('button', { name: /^(Phone|전화)$/ }).first().click().catch(() => {})
await sleep(600)
await shot('33-2030-phone')
console.log('phone title', await page.locator('.phone-shadow').innerText().then(t => t.slice(0, 120).replace(/\n/g, ' | ')))
await browser.close(); server.close()
