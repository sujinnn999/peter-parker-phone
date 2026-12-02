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
await new Promise((r) => server.listen(4180, '127.0.0.1', r))
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] })
const page = await browser.newPage({ viewport: { width: 1280, height: 1000 } })
const errors = []; page.on('pageerror', (e) => errors.push(e.message))
await page.goto('http://127.0.0.1:4180/', { waitUntil: 'networkidle' })
await page.waitForTimeout(400)
// site-level Korean toggle (top right)
await page.locator('button[title="한국어 번역 보기"]').first().click()
await page.waitForTimeout(400)
await page.locator('header button').first().click(); await page.waitForTimeout(200)
await page.getByRole('button', { name: /^2030/ }).first().click(); await page.waitForTimeout(700)
await page.getByRole('button', { name: /밀어 올려|Swipe up/ }).first().click(); await page.waitForTimeout(900)
const dock = page.locator('button[aria-label*="Safari" i]')
if (await dock.count()) await dock.first().click()
await page.waitForTimeout(800)
await page.getByText(/스파이더맨, 헬스키친|SPIDER-MAN IN CRITICAL/).first().click()
await page.waitForTimeout(800)
await page.screenshot({ path: 'verify10/ko-critical-top.png' })
for (let i = 0; i < 6; i++) { await page.mouse.wheel(0, 420); await page.waitForTimeout(100) }
await page.screenshot({ path: 'verify10/ko-critical-comments.png' })
console.log('댓글 42,819 present:', await page.getByText(/42,819/).count())
await page.getByRole('button', { name: /뒤로|Back/i }).first().click().catch(() => {})
await page.waitForTimeout(600)
await page.getByText(/만프레디/).first().click()
await page.waitForTimeout(800)
await page.screenshot({ path: 'verify10/ko-manfredi-top.png' })
console.log('errors', errors)
await browser.close(); server.close()
