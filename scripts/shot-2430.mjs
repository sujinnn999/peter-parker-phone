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
await new Promise((r) => server.listen(4190, '127.0.0.1', r))
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] })
const page = await browser.newPage({ viewport: { width: 1280, height: 1150 } })
const errors = []
page.on('pageerror', (e) => errors.push(e.message))
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
const shot = async (name) => { await page.locator('.phone-shadow').first().screenshot({ path: `verify-new/t-${name}.png` }); console.log('shot', name) }
const enter = async () => { await page.waitForTimeout(500); for (const d of ['0', '8', '1', '0']) await page.getByRole('button', { name: d, exact: true }).click(); await page.waitForTimeout(900) }
const goYear = async (y) => {
  await page.getByRole('button', { name: /20(16|24|30) ·/ }).first().click()
  await page.waitForTimeout(300)
  await page.locator('button').filter({ hasText: new RegExp('^' + y) }).first().click()
  await page.waitForTimeout(1400)
}
const home = async () => { await page.getByRole('button', { name: '홈 버튼' }).first().click().catch(() => {}); await page.waitForTimeout(400) }

await page.goto('http://127.0.0.1:4190/', { waitUntil: 'networkidle' })
await page.waitForTimeout(600)

await goYear('2024')
await page.getByRole('button', { name: /위로 밀어서/ }).click().catch(() => {})
await enter()
await page.waitForTimeout(400)
await shot('home-2024')

await page.getByRole('button', { name: 'Messages' }).first().click()
await page.waitForTimeout(600)
await shot('list-2024')
await page.locator('button').filter({ hasText: /Ned|MJ|May/ }).first().click().catch(() => {})
await page.waitForTimeout(700)
await shot('thread-2024')
await home()

await page.getByRole('button', { name: 'Notes' }).first().click()
await page.waitForTimeout(600)
await shot('notes-2024')
await page.locator('button').first().click().catch(() => {})
await page.waitForTimeout(500)
await shot('note-detail-2024')
await home()

await page.getByRole('button', { name: 'Safari' }).first().click()
await page.waitForTimeout(600)
await shot('safari-2024')
await home()

await page.getByRole('button', { name: 'Phone' }).first().click()
await page.waitForTimeout(600)
await shot('phone-2024')
await home()

await goYear('2030')
await page.getByText('TAP TO DECRYPT').click().catch(() => {})
await enter()
await page.waitForTimeout(400)
await shot('home-2030')
await page.getByRole('button', { name: 'Messages' }).first().click()
await page.waitForTimeout(600)
await shot('list-2030')
await page.locator('button').filter({ hasText: /Ned|MJ|May|Betty/ }).first().click().catch(() => {})
await page.waitForTimeout(700)
await shot('thread-2030')
await home()
await page.getByRole('button', { name: 'Notes' }).first().click()
await page.waitForTimeout(600)
await shot('notes-2030')
await home()
await page.getByRole('button', { name: 'Tracker' }).first().click().catch(() => {})
await page.waitForTimeout(700)
await shot('tracker-2030')

console.log('ERRORS', JSON.stringify(errors, null, 2))
await browser.close(); server.close()
