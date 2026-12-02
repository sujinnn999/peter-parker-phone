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
await new Promise((r) => server.listen(4179, '127.0.0.1', r))
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] })
fs.mkdirSync('verify10', { recursive: true })
const page = await browser.newPage({ viewport: { width: 1280, height: 1000 } })
const errors = []; page.on('pageerror', (e) => errors.push(e.message))
const failed = []; page.on('requestfailed', (r) => failed.push(r.url()))
await page.goto('http://127.0.0.1:4179/', { waitUntil: 'networkidle' })
await page.waitForTimeout(400)
await page.locator('header button').first().click(); await page.waitForTimeout(200)
await page.getByRole('button', { name: /^2030/ }).first().click(); await page.waitForTimeout(800)
await page.getByRole('button', { name: /Swipe up to unlock|밀어 올려/ }).first().click(); await page.waitForTimeout(1000)
// open Safari from the dock (compass icon)
const dock = page.locator('button[aria-label*="Safari" i]')
if (await dock.count()) await dock.first().click()
else await page.locator('button:has(svg)').nth(0).click()
await page.waitForTimeout(900)
await page.screenshot({ path: 'verify10/safari-2030-list.png' })
const heads = await page.getByText(/SPIDER-MAN/).count()
console.log('spider headlines on list:', heads)
await page.getByText(/SPIDER-MAN IN CRITICAL CONDITION/).first().click()
await page.waitForTimeout(900)
await page.screenshot({ path: 'verify10/safari-critical-en.png' })
const hasImg = await page.evaluate(() => [...document.images].some((i) => i.src.includes('spidey-critical')))
console.log('critical img loaded:', hasImg)
for (let i = 0; i < 8; i++) { await page.mouse.wheel(0, 420); await page.waitForTimeout(120) }
await page.waitForTimeout(400)
await page.screenshot({ path: 'verify10/safari-critical-comments-en.png' })
const countText = await page.getByText(/42,819/).count()
console.log('42,819 occurrences:', countText)
// open the third reply cluster (snark)
const viewBtns = page.getByRole('button', { name: /View \d+ replies/ })
console.log('reply buttons:', await viewBtns.count())
if (await viewBtns.count()) { await viewBtns.first().click(); await page.waitForTimeout(400); await page.screenshot({ path: 'verify10/safari-critical-replies.png' }) }
// korean
await page.getByRole('button', { name: /한국어|A 가/ }).first().click().catch(() => {})
await page.waitForTimeout(600)
await page.screenshot({ path: 'verify10/safari-critical-ko.png' })
// back to list, open manfredi
await page.getByRole('button', { name: /뒤로|Back/i }).first().click().catch(async () => { await page.goBack() })
await page.waitForTimeout(700)
await page.getByText(/만프레디|MANFREDI/).first().click()
await page.waitForTimeout(800)
await page.screenshot({ path: 'verify10/safari-manfredi-ko.png' })
const hasImg2 = await page.evaluate(() => [...document.images].some((i) => i.src.includes('spidey-manfredi')))
console.log('manfredi img loaded:', hasImg2)
console.log('errors', errors)
console.log('failed', failed.filter((u) => /spidey|assets/.test(u)))
await browser.close(); server.close()
