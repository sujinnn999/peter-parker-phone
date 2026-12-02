import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const root = path.resolve('dist')
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4' }
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0])
  if (p === '/') p = '/index.html'
  const file = path.join(root, p)
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end('not found'); return }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' })
  fs.createReadStream(file).pipe(res)
})
await new Promise((r) => server.listen(4173, '127.0.0.1', r))

const out = 'verify9'
fs.mkdirSync(out, { recursive: true })
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'] })
const page = await browser.newPage({ viewport: { width: 460, height: 980 }, deviceScaleFactor: 1 })
const errors = []
page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`) })
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))

await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' })
await page.waitForTimeout(600)
const body = page.locator('body')
const shot = async (n) => { await body.screenshot({ path: `${out}/${n}.png` }); console.log('shot', n) }
const unlock = async () => {
  const knob = page.getByRole('button', { name: /slide|unlock|잠금|슬라이드|밀어/i }).first()
  await knob.focus()
  await page.keyboard.press('Enter')
  await page.waitForTimeout(700)
}
const probe = async (label) => {
  const info = await page.evaluate(() => [...document.querySelectorAll('video')].map((v) => ({ file: v.currentSrc.split('/').pop(), paused: v.paused, muted: v.muted, t: Math.round(v.currentTime * 10) / 10, size: `${v.videoWidth}x${v.videoHeight}`, ready: v.readyState })))
  console.log('VIDEO', label, JSON.stringify(info))
}
const pickYear = async (y) => {
  await page.locator('[aria-haspopup="listbox"]').first().click()
  await page.waitForTimeout(250)
  await page.getByRole('button', { name: new RegExp('^' + y) }).first().click()
}

await shot('01-lock-2016')
await unlock()

await pickYear('2024')
await page.waitForTimeout(1400)
await shot('02-blip-1.4s')
await probe('t1.4')
await page.waitForTimeout(7700)
await shot('03-blip-10s')
await probe('t10')
await page.waitForTimeout(11000)
await shot('04-blip-21s')
await probe('t21')
const skip = page.getByRole('button', { name: /Skip|건너뛰기/ }).first()
console.log('skip visible:', await skip.isVisible().catch(() => false))
await skip.click()
await page.waitForTimeout(1000)
await shot('05-after-skip')
console.log('header after skip:', (await page.locator('header').first().innerText()).replace(/\s+/g, ' '))

// 2024 midtown board
await unlock()
const safari = page.getByRole('button', { name: 'Safari' }).first()
if (await safari.count()) { await safari.click(); await page.waitForTimeout(700) }
const boardBtn = page.getByText('Midtown High Community').first()
if (await boardBtn.count()) { await boardBtn.click(); await page.waitForTimeout(800) } else console.log('no board button')
await shot('06-board-2024')
console.log('BOARD >>>', (await page.locator('.era-2024').first().innerText()).replace(/\n+/g, ' | ').slice(0, 700))
const ko = page.getByRole('button', { name: /A ⇄ 가/ }).first()
if (await ko.count()) { await ko.click(); await page.waitForTimeout(500); await shot('07-board-ko') }
const post = page.getByText(/PETER PARKER FROM CHEM|화학 같이 듣던 피터 파커/i).first()
if (await post.count()) { await post.click(); await page.waitForTimeout(700); await shot('08-post-2024'); console.log('POST >>>', (await page.locator('.era-2024').first().innerText()).replace(/\n+/g, ' | ').slice(0, 600)) }

// 2030 phone book + Frank
await page.getByRole('button', { name: /뒤로|Back/i }).first().click().catch(() => {})
await page.waitForTimeout(300)
await pickYear('2030')
await page.waitForTimeout(1200)
await unlock()
await page.waitForTimeout(400)
const phone = page.getByRole('button', { name: '전화' }).first()
if (await phone.count()) { await phone.click() } else { console.log('phone icon by name failed'); }
await page.waitForTimeout(700)
await page.getByRole('button', { name: /Contacts|연락처/ }).first().click().catch(() => {})
await page.waitForTimeout(500)
await shot('09-contacts-2030')
console.log('CONTACTS >>>', (await page.locator('.era-2030').first().innerText()).replace(/\n+/g, ' | ').slice(0, 400))
const frank = page.getByText('Frank Castle').first()
console.log('frank rows:', await frank.count())
if (await frank.count()) { await frank.click(); await page.waitForTimeout(1100); await shot('10-calling-frank') }

console.log('ERRORS', errors.length ? errors.join('\n') : 'none')
await browser.close()
server.close()
