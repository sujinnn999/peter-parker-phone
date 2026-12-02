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
await new Promise((r) => server.listen(4193, '127.0.0.1', r))
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] })
fs.mkdirSync('verify11', { recursive: true })
const page = await browser.newPage({ viewport: { width: 1000, height: 1000 } })
const errors = []; page.on('pageerror', (e) => errors.push(e.message))
await page.goto('http://127.0.0.1:4193/', { waitUntil: 'networkidle' })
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
  const unlock = page.locator('button[aria-label*="unlock"], button[aria-label*="Tap"], button[aria-label*="잠금"]').first()
  if (await unlock.count()) { await unlock.click({ force: true }).catch(() => {}); await page.waitForTimeout(2200) }
  await page.waitForTimeout(800)
}

await gotoEra('2016')
await page.screenshot({ path: 'verify11/home-2016-check.png' })
await gotoEra('2030')
await page.screenshot({ path: 'verify11/home-2030-check.png' })
console.log('errors', errors)
await browser.close(); server.close()
