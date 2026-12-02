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
await new Promise((r) => server.listen(4176, '127.0.0.1', r))
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] })
const page = await browser.newPage({ viewport: { width: 1280, height: 1200 } })
const errors = []; page.on('pageerror', (e) => errors.push(e.message))
const shot = async (n) => { await page.screenshot({ path: `verify-new/${n}.png` }); console.log('shot', n) }
await page.goto('http://127.0.0.1:4176/', { waitUntil: 'networkidle' })
await page.waitForTimeout(500)
await page.locator('header button').first().click(); await page.waitForTimeout(250)
await page.getByRole('button', { name: /^2030/ }).first().click(); await page.waitForTimeout(900)
await page.getByText('TAP TO DECRYPT').click().catch(() => {})
for (const d of ['0', '8', '1', '0']) await page.getByRole('button', { name: d, exact: true }).click()
await page.waitForTimeout(800)
await page.getByRole('button', { name: '범죄 알림', exact: true }).click().catch(async () => { await page.getByText('범죄 알림').first().click() })
await page.waitForTimeout(700)
await shot('2030-dispatch')
const connect = page.getByText('DeWolff 연결', { exact: false }).first()
if (await connect.count()) { await connect.click(); await page.waitForTimeout(1000); await shot('2030-call-incoming'); await page.getByText('응답', { exact: true }).first().click(); await page.waitForTimeout(3500); await shot('2030-call-active') }
console.log('errors', errors)
await browser.close(); server.close()
