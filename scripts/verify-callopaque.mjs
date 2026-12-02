import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const root = path.resolve('dist')
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png' }
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0])
  if (p === '/') p = '/index.html'
  const file = path.join(root, p)
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404); res.end('not found'); return
  }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' })
  fs.createReadStream(file).pipe(res)
})
await new Promise((r) => server.listen(4173, '127.0.0.1', r))

const out = 'verify'
fs.mkdirSync(out, { recursive: true })
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] })
const page = await browser.newPage({ viewport: { width: 1280, height: 1100 }, deviceScaleFactor: 1 })
const errors = []
page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`) })
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))

const deviceShot = async (name) => { await page.locator('.phone-shadow').first().screenshot({ path: `${out}/${name}.png` }); console.log('shot', name) }
const enter = async () => {
  await page.waitForTimeout(500)
  for (const d of ['0', '8', '1', '0']) await page.getByRole('button', { name: d, exact: true }).click()
  await page.waitForTimeout(900)
}

await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' })
await page.waitForTimeout(600)

// jump straight to 2030 via the era tab
await page.getByRole('button', { name: /2030/ }).first().click().catch(() => {})
await page.waitForTimeout(1200)
const locked = await page.getByText('TAP TO DECRYPT').count()
if (locked) { await page.getByText('TAP TO DECRYPT').click(); await enter() }
await page.waitForTimeout(600)
await deviceShot('fix-2030-home')

await page.getByRole('button', { name: '범죄 알림', exact: true }).click()
await page.waitForTimeout(700)
await deviceShot('fix-2030-dispatch')
await page.getByText('건너뛰고 DeWolff 연결', { exact: false }).click()
await page.waitForTimeout(700)
await deviceShot('fix-2030-incoming')
await page.getByText('응답', { exact: true }).click()
await page.waitForTimeout(9000)
await deviceShot('fix-2030-call')
await page.getByText('응답 없음', { exact: false }).count()

console.log('ERRORS', JSON.stringify(errors, null, 2))
await browser.close()
server.close()
