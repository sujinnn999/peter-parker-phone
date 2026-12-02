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
await new Promise((r) => server.listen(4181, '127.0.0.1', r))
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] })
const errors = []
const page = await browser.newPage({ viewport: { width: 1280, height: 1200 } })
page.on('pageerror', (e) => errors.push(e.message))
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
await page.goto('http://127.0.0.1:4181/', { waitUntil: 'networkidle' }); await page.waitForTimeout(500)
await page.getByText('밀어서 잠금 해제').click()
for (const d of ['0', '8', '1', '0']) await page.getByRole('button', { name: d, exact: true }).click()
await page.waitForTimeout(800)

const apps = [
  ['사진', 'photos'], ['메모', 'notes'], ['캘린더', 'calendar'], ['Safari', 'safari'],
  ['YouTube', 'youtube'], ['계산기', 'calculator'], ['지도', 'maps'], ['음악', 'music'], ['전화', 'phone'],
]
for (const [label, id] of apps) {
  const btn = page.getByRole('button', { name: label, exact: true }).first()
  if (await btn.count()) {
    await btn.click()
    await page.waitForTimeout(600)
    await page.screenshot({ path: `verify-new/app-${id}.png` })
    console.log('shot', id)
    await page.getByRole('button', { name: '홈 버튼' }).first().click().catch(() => {})
    await page.waitForTimeout(500)
  } else {
    console.log('missing', label)
  }
}
console.log('errors', errors)
await browser.close(); server.close()
