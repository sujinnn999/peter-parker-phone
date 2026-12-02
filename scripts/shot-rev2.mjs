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
await new Promise((r) => server.listen(4180, '127.0.0.1', r))
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'] })
const errors = []
async function run(name, viewport) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 })
  page.on('pageerror', (e) => errors.push(`${name}: ${e.message}`))
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`${name}: ${m.text()}`) })
  const shot = async (n) => { await page.screenshot({ path: `verify-new/${name}-${n}.png` }); console.log('shot', name, n) }
  const enter = async () => { for (const d of ['0', '8', '1', '0']) await page.getByRole('button', { name: d, exact: true }).click(); await page.waitForTimeout(700) }
  await page.goto('http://127.0.0.1:4180/', { waitUntil: 'networkidle' }); await page.waitForTimeout(500)
  await shot('lock')
  await page.getByText('밀어서 잠금 해제').click(); await enter()
  await shot('home')
  await page.getByRole('button', { name: '메시지', exact: true }).click(); await page.waitForTimeout(500)
  await shot('list')
  await page.getByText('Happy', { exact: true }).first().click(); await page.waitForTimeout(2200)
  await shot('thread')
  await page.getByRole('button', { name: '홈 버튼' }).first().click().catch(() => {}); await page.waitForTimeout(600)
  await page.getByRole('button', { name: 'YouTube', exact: true }).click().catch(async () => { await page.getByText('YouTube', { exact: true }).first().click() })
  await page.waitForTimeout(700)
  await shot('youtube-list')
  await page.getByText('스파이디 목격담', { exact: false }).first().click(); await page.waitForTimeout(1200)
  await shot('youtube-player')
  const t = await page.evaluate(() => { const v = document.querySelector('video'); return v ? { src: v.getAttribute('src'), t: v.currentTime, paused: v.paused, w: v.videoWidth } : null })
  console.log('video', JSON.stringify(t))
  await page.close()
}
await run('n', { width: 1280, height: 1200 })
await run('nm', { width: 390, height: 844 })
console.log('errors', errors)
await browser.close(); server.close()
