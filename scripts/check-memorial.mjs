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
await new Promise((r) => server.listen(4181, '127.0.0.1', r))
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] })
const page = await browser.newPage({ viewport: { width: 1280, height: 1000 } })
const errors = []; page.on('pageerror', (e) => errors.push(e.message))
const openMemorial = async () => {
  await page.goto('http://127.0.0.1:4181/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(300)
  await page.locator('header button').first().click(); await page.waitForTimeout(200)
  await page.getByRole('button', { name: /^2024/ }).first().click(); await page.waitForTimeout(700)
  await page.getByText('밀어서 잠금 해제').click(); await page.waitForTimeout(300)
  for (const d of ['0','8','1','0']) await page.getByRole('button', { name: d, exact: true }).click()
  await page.waitForTimeout(800)
  await page.getByRole('button', { name: 'Safari', exact: true }).click()
  await page.waitForTimeout(800)
  await page.getByText(/EIGHT MONTHS LATER|8개월이 지난 지금도/).first().click()
  await page.waitForTimeout(800)
}
await openMemorial()
await page.screenshot({ path: 'verify10/memorial-en-top.png' })
for (let i = 0; i < 4; i++) { await page.mouse.wheel(0, 420); await page.waitForTimeout(120) }
await page.screenshot({ path: 'verify10/memorial-en-mid.png' })
// korean
await page.locator('button[title="한국어 번역 보기"]').first().click()
await page.waitForTimeout(500)
await page.screenshot({ path: 'verify10/memorial-ko-mid.png' })
console.log('errors', errors)
await browser.close(); server.close()
