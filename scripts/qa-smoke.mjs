import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const root = path.resolve('dist')
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.woff2': 'font/woff2' }
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0])
  if (p.startsWith('/peter-parker-phone/')) p = p.slice('/peter-parker-phone'.length)
  if (p === '/') p = '/index.html'
  const f = path.join(root, p)
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return }
  res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' })
  fs.createReadStream(f).pipe(res)
})
await new Promise((r) => server.listen(4195, '127.0.0.1', r))

const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'] })
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })
const errors = []
page.on('pageerror', (e) => errors.push(e.message))
page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()) })
const text = () => page.locator('.phone-shadow').innerText()

const load = async (eraTarget) => {
  await page.goto('http://127.0.0.1:4195/peter-parker-phone/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(500)
  if (eraTarget !== '2016') {
    await page.getByRole('button', { name: /2016 · Autumn|2016/ }).first().click()
    await page.waitForTimeout(250)
    await page.getByRole('button', { name: new RegExp(eraTarget) }).first().click()
    await page.waitForTimeout(2500)
  }
  await page.getByRole('button', { name: /Slide to unlock/ }).first().focus()
  await page.keyboard.press('Enter')
  await page.waitForTimeout(1000)
}

await load('2016')
await page.getByRole('button', { name: /^Safari$/ }).first().click()
await page.waitForTimeout(500)
await page.getByRole('button', { name: /STARK CALLS PRESS|SOKOVIA/i }).first().click().catch(async () => {
  await page.locator('.phone-shadow button').filter({ hasText: /STARK CALLS|THREE MONTHS|SPIDER-MAN: THREAT/ }).nth(1).click()
})
await page.waitForTimeout(500)
const byline = await text()
console.log('byline visible:', /By (BETTY BRANT|ROBBIE ROBERTSON|EDDIE BROCK|J\. JONAH JAMESON)/.exec(byline)?.[0])
await page.screenshot({ path: 'verify6/qa-article-byline.png' })

for (const eraTarget of ['2016', '2024', '2030']) {
  await load(eraTarget)
  const t0 = await text()
  const apps = ['Phone', 'Messages', 'Photos', 'Notes', 'Calendar', 'Safari', 'YouTube', 'Calculator', 'Maps', 'Music']
  let opened = 0
  for (const a of apps) {
    const btn = page.getByRole('button', { name: new RegExp(`^${a}$`) }).first()
    if (await btn.count()) {
      await btn.click()
      await page.waitForTimeout(160)
      opened += 1
      // go home via the frame's home control when present
      const home = page.getByRole('button', { name: /^Home$|^Home button$/ }).first()
      if (await home.count()) await home.click()
      else await page.getByRole('button', { name: /^Back$|뒤로/ }).first().click().catch(() => {})
      await page.waitForTimeout(160)
    }
  }
  console.log(eraTarget, 'apps opened:', opened, 'errors so far:', errors.length)
}

console.log('ERRORS', JSON.stringify(errors.slice(0, 5)))
await browser.close()
server.close()
