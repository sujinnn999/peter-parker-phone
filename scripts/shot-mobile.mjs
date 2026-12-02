import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const root = path.resolve('dist')
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.m4a': 'audio/mp4' }
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0])
  if (p === '/') p = '/index.html'
  const file = path.join(root, p)
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end('not found'); return }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' })
  fs.createReadStream(file).pipe(res)
})
await new Promise((r) => server.listen(4175, '127.0.0.1', r))

const out = 'verify-new'
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] })
const errors = []

async function run(name, viewport) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 })
  page.on('pageerror', (e) => errors.push(`${name}: ${e.message}`))
  const shot = async (n) => { await page.screenshot({ path: `${out}/${name}-${n}.png` }); console.log('shot', name, n) }
  const enter = async () => { for (const d of ['0', '8', '1', '0']) await page.getByRole('button', { name: d, exact: true }).click(); await page.waitForTimeout(800) }
  await page.goto('http://127.0.0.1:4175/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(600)
  await shot('lock')
  await page.getByText('밀어서 잠금 해제').click()
  await enter()
  await page.getByRole('button', { name: '메시지', exact: true }).click()
  await page.waitForTimeout(500)
  await shot('list')
  await page.getByText('Happy', { exact: true }).first().click()
  await page.waitForTimeout(2400)
  await shot('thread')
  await page.locator('button').filter({ hasText: 'Messages' }).first().click().catch(() => {})
  await page.waitForTimeout(400)
  // page header year menu
  await page.locator('header button').first().click()
  await page.waitForTimeout(300)
  await shot('yearmenu')
  await page.getByRole('button', { name: /^2024/ }).first().click()
  await page.waitForTimeout(900)
  await page.locator('button').filter({ hasText: 'Messages' }).first().click().catch(() => {})
  await page.waitForTimeout(400)
  await page.getByText('위로 밀어서 잠금 해제').click().catch(() => {})
  await enter()
  await page.getByRole('button', { name: '메시지', exact: true }).click()
  await page.waitForTimeout(500)
  await page.getByText('MJ', { exact: true }).first().click()
  await page.waitForTimeout(700)
  await shot('2024-thread')
  await page.close()
}

await run('mob', { width: 390, height: 844 })
await run('desk', { width: 1280, height: 1200 })
console.log('errors', errors)
await browser.close()
server.close()
