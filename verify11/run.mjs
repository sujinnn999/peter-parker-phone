import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const ROOT = path.resolve('dist')
const OUT = 'verify11'
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp3': 'audio/mpeg', '.mp4': 'video/mp4', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' }
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0])
  if (p === '/') p = '/index.html'
  const f = path.join(ROOT, p)
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end('nf'); return }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' })
  fs.createReadStream(f).pipe(res)
})
await new Promise((r) => server.listen(4191, '127.0.0.1', r))
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const browser = await chromium.launch({ args: ['--no-sandbox'] })
const page = await browser.newPage({ viewport: { width: 620, height: 1080 }, deviceScaleFactor: 2 })
page.on('pageerror', (e) => console.log('PAGE ERROR:', e.message))
page.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE:', m.text()) })
const shot = (n) => page.locator('.phone-shadow').first().screenshot({ path: `${OUT}/${n}.png` })
async function goYear(y) {
  await page.locator('header button').first().click(); await sleep(350)
  await page.getByRole('button', { name: new RegExp(`^${y}`) }).first().click(); await sleep(1100)
  const skip = page.getByText(/^Skip$/).first()
  if (await skip.count()) { await skip.click({ force: true }).catch(() => {}); await sleep(900) }
  await sleep(500)
}
async function unlockTap() {
  const b = page.getByRole('button', { name: /Tap to unlock|탭해서 잠금 해제|Swipe up to unlock|밀어 올려 잠금 해제/ }).first()
  await b.click({ position: { x: 10, y: 10 } }); await sleep(700)
}
await page.goto('http://127.0.0.1:4191/', { waitUntil: 'networkidle' })
await sleep(900)
const skip = page.getByRole('button', { name: /Skip|건너뛰기/ }).first()
if (await skip.count()) { await skip.click(); await sleep(900) }
await sleep(400)
await goYear('2024'); await sleep(500)
await shot('01-2024-lock')
await unlockTap()
await shot('02-2024-home')
await goYear('2030'); await sleep(500)
await shot('03-2030-lock')
await unlockTap()
await sleep(400)
await shot('04-2030-home')
// 2024 icons closer
await goYear('2024'); await sleep(300)
await shot('05-2024-lock2')
console.log('done')
await browser.close(); server.close()
