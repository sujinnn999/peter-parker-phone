import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const root = path.resolve('dist')
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.m4a': 'audio/mp4', '.mp4': 'video/mp4' }
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html'
  const file = path.join(root, p)
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end('not found'); return }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' }); fs.createReadStream(file).pipe(res)
})
await new Promise((r) => server.listen(4191, '127.0.0.1', r))
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] })
const page = await browser.newPage({ viewport: { width: 1000, height: 1000 } })
await page.goto('http://127.0.0.1:4191/', { waitUntil: 'networkidle' })
await page.waitForTimeout(1200)
await page.locator('header').first().locator('button').first().click()
await page.waitForTimeout(400)
await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find((x) => /^2024/.test(x.textContent.trim())); if (b) b.click() })
await page.waitForTimeout(2500)
for (let i = 0; i < 3; i++) {
  const skip = page.locator('button[aria-label*="Skip the transition"], button[aria-label*="전환 건너뛰기"]').first()
  if (await skip.count()) { await skip.click({ force: true }).catch(() => {}); await page.waitForTimeout(1000) } else break
}
const unlock = page.locator('button[aria-label*="unlock"], button[aria-label*="Tap"]').first()
if (await unlock.count()) { await unlock.click({ force: true }).catch(() => {}); await page.waitForTimeout(3000) }
await page.waitForTimeout(1500)
await page.screenshot({ path: 'verify11/home-2024-check.png' })
await browser.close(); server.close()
