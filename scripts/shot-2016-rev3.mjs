import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const root = path.resolve('dist')
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.mp4': 'video/mp4' }
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html'
  const f = path.join(root, p)
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return }
  res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res)
})
await new Promise((r) => server.listen(4187, '127.0.0.1', r))
const out = 'verify-new'
fs.mkdirSync(out, { recursive: true })
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] })
const page = await browser.newPage({ viewport: { width: 1280, height: 1100 } })
const errors = []
page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`) })
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))
const shot = async (name) => { await page.locator('.phone-shadow').first().screenshot({ path: `${out}/${name}.png` }); console.log('shot', name) }
const enter = async () => { await page.waitForTimeout(400); for (const d of ['0', '8', '1', '0']) await page.getByRole('button', { name: d, exact: true }).click(); await page.waitForTimeout(800) }

await page.goto('http://127.0.0.1:4187/', { waitUntil: 'networkidle' })
await page.waitForTimeout(700)

await shot('r3-lock-2016')
await page.getByRole('button', { name: /밀어서 잠금해제/ }).click()
await enter()
await page.waitForTimeout(400)
await shot('r3-home-2016')

// messages → Ned thread → tap the trigger bubble → incoming call
await page.getByRole('button', { name: '메시지', exact: true }).first().click()
await page.waitForTimeout(600)
await page.getByText('Ned', { exact: true }).first().click()
await page.waitForTimeout(600)
const bubble = page.getByText(/killed a spider this morning/i).first()
await bubble.scrollIntoViewIfNeeded()
await bubble.click()
await page.waitForTimeout(500)
await shot('r3-incoming-ned')
await page.getByRole('button', { name: /Accept/ }).click()
await page.waitForTimeout(2500)
await shot('r3-active-ned')

console.log('ERRORS', JSON.stringify(errors, null, 2))
await browser.close(); server.close()
