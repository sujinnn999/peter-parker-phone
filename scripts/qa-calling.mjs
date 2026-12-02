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
await new Promise((r) => server.listen(4192, '127.0.0.1', r))

const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'] })
const page = await browser.newPage({ viewport: { width: 1180, height: 1100 } })
const errors = []
page.on('pageerror', (e) => errors.push(e.message))
page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()) })
const text = () => page.locator('.phone-shadow').innerText()

const unlock = async () => {
  await page.getByRole('button', { name: /Slide to unlock/ }).first().waitFor({ timeout: 15000 })
  await page.getByRole('button', { name: /Slide to unlock/ }).first().focus()
  await page.keyboard.press('Enter')
  await page.waitForTimeout(1100)
}
const boot = async () => {
  await page.goto('http://127.0.0.1:4192/peter-parker-phone/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(600)
  await unlock()
}

/* ---------------- 2016: contacts → Ned ---------------- */
await boot()
await page.getByRole('button', { name: /^(Phone)$/ }).first().click()
await page.waitForTimeout(450)
await page.getByRole('button', { name: /^(Contacts)$/ }).first().click()
await page.waitForTimeout(450)
await page.getByRole('button', { name: /Ned Leeds/ }).first().click()
await page.waitForTimeout(650)
let t = await text()
console.log('2016 Calling shown:', /Calling|연결 중/.test(t), '| End call:', /End call|통화 종료/.test(t), '| No Play button:', !/Voicemail/.test(t))
console.log('2016 calling strip:', t.split('\n').filter((x) => x.trim()).slice(0, 10).join(' / '))
await page.screenshot({ path: 'verify6/qa-calling-2016.png' })
await page.waitForTimeout(2500)
t = await text()
console.log('2016 connected:', /Playing voicemail|Voicemail|음성사서함/.test(t), '| still Calling:', /Calling|연결 중/.test(t))
await page.screenshot({ path: 'verify6/qa-call-connected-2016.png' })
await page.getByRole('button', { name: /End call|통화 종료/ }).first().click().catch(() => {})
await page.waitForTimeout(500)
await page.getByRole('button', { name: /^(Close|닫기)$/ }).first().click().catch(() => {})
await page.waitForTimeout(400)

/* ---------------- 2016: keypad → unknown number ---------------- */
await page.getByRole('button', { name: /^(Keypad)$/ }).first().click()
await page.waitForTimeout(300)
for (const d of ['5', '5', '5', '0', '1', '9', '9']) {
  await page.locator('button').filter({ hasText: new RegExp(`^${d}$`) }).first().click()
}
await page.getByRole('button', { name: /^(Call)$/ }).first().click()
await page.waitForTimeout(650)
t = await text()
console.log('keypad Calling:', /Calling|연결 중/.test(t), '| number:', t.includes('5550199'))
await page.screenshot({ path: 'verify6/qa-keypad-calling.png' })
await page.waitForTimeout(3300)
t = await text()
console.log('keypad no answer:', /No answer|응답 없음/.test(t))
await page.getByRole('button', { name: /^(Close|닫기)$/ }).first().click().catch(() => {})
await page.waitForTimeout(300)

/* ---------------- 2024: same flow ---------------- */
await boot()
await page.getByRole('button', { name: /2016 · Autumn|2016/ }).first().click()
await page.waitForTimeout(300)
await page.getByRole('button', { name: /2024/ }).first().click()
await page.waitForTimeout(2600)
await unlock()
await page.getByRole('button', { name: /^(Phone)$/ }).first().click()
await page.waitForTimeout(450)
await page.getByRole('button', { name: /^(Contacts)$/ }).first().click()
await page.waitForTimeout(450)
await page.getByRole('button', { name: /Ned Leeds/ }).first().click()
await page.waitForTimeout(650)
t = await text()
console.log('2024 Calling shown:', /Calling|연결 중/.test(t))
await page.screenshot({ path: 'verify6/qa-calling-2024.png' })
await page.waitForTimeout(2500)
t = await text()
console.log('2024 connected:', /In call|통화 중|Voicemail|음성사서함|CAPTIONS|자막/.test(t))

/* ---------------- 2030: same flow ---------------- */
await boot()
await page.getByRole('button', { name: /2016 · Autumn|2016/ }).first().click()
await page.waitForTimeout(300)
await page.getByRole('button', { name: /2030/ }).first().click()
await page.waitForTimeout(2600)
await unlock()
await page.getByRole('button', { name: /^(Phone)$/ }).first().click()
await page.waitForTimeout(450)
await page.getByRole('button', { name: /^(Contacts)$/ }).first().click()
await page.waitForTimeout(450)
const firstContact = page.locator('button').filter({ hasNotText: /Contacts|Keypad|Recents/ }).nth(0)
const names = await page.locator('.phone-shadow button').allInnerTexts()
console.log('2030 contact rows sample:', names.filter((n) => /·/.test(n)).slice(0, 3))
await page.locator('.phone-shadow button').filter({ hasText: /·/ }).first().click()
await page.waitForTimeout(650)
t = await text()
console.log('2030 Calling shown:', /Calling|연결 중/.test(t))
await page.screenshot({ path: 'verify6/qa-calling-2030.png' })

console.log('ERRORS', JSON.stringify(errors))
await browser.close()
server.close()
