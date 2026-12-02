import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const root = path.resolve('dist')
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.m4a': 'audio/mp4' }
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html'
  const file = path.join(root, p)
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end('not found'); return }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' }); fs.createReadStream(file).pipe(res)
})
await new Promise((r) => server.listen(4178, '127.0.0.1', r))
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] })
fs.mkdirSync('verify10', { recursive: true })
const errors = []
for (const [era, width, height] of [['2030', 1280, 1000], ['2030', 390, 844], ['2024', 1280, 1000]]) {
  const page = await browser.newPage({ viewport: { width, height } })
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('http://127.0.0.1:4178/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(400)
  await page.locator('header button').first().click(); await page.waitForTimeout(200)
  await page.getByRole('button', { name: new RegExp(`^${era}`) }).first().click(); await page.waitForTimeout(900)
  if (era === '2030') await page.getByRole('button', { name: /Swipe up to unlock|밀어 올려/ }).first().click()
  else await page.getByRole('button', { name: /Swipe up to unlock|밀어 올려/ }).first().click().catch(() => {})
  await page.waitForTimeout(1200)
  await page.screenshot({ path: `verify10/${era}-${width}x${height}-home.png` })
  // crop of the fold region
  const box = await page.evaluate(() => {
    const els = [...document.querySelectorAll('div')]
    const screen = els.find((d) => { const r = d.getBoundingClientRect(); return Math.round(r.width) === 387 || Math.round(r.width) === 407 })
    if (!screen) return null
    const r = screen.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }
  })
  if (box) await page.screenshot({ path: `verify10/${era}-${width}x${height}-fold.png`, clip: { x: box.x - 6, y: box.y + box.h / 2 - 40, width: box.w + 12, height: 80 } })
  console.log(era, width, 'box', JSON.stringify(box))
  await page.close()
}
console.log('errors', errors)
await browser.close(); server.close()
