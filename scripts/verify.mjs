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

const shot = async (name) => { await page.screenshot({ path: `${out}/${name}.png` }); console.log('shot', name) }
const deviceShot = async (name) => { await page.locator('.phone-shadow').first().screenshot({ path: `${out}/${name}.png` }); console.log('shot', name) }
const enter = async () => {
  await page.waitForTimeout(500)
  for (const d of ['0', '8', '1', '0']) await page.getByRole('button', { name: d, exact: true }).click()
  await page.waitForTimeout(900)
}
const home = async () => { const b = page.getByRole('button', { name: '뒤로' }).first(); if (await b.count()) await b.click().catch(() => {}); await page.waitForTimeout(350) }
const exitApp = async () => {
  const b = page.getByRole('button', { name: '뒤로' }).first()
  if (await b.count()) { await b.click().catch(() => {}) } else {
    const h = page.getByRole('button', { name: '홈으로' }).first()
    if (await h.count()) await h.click().catch(() => {})
  }
  await page.waitForTimeout(400)
}

await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' })
await page.waitForTimeout(600)
await shot('2016-01-lock')
await deviceShot('2016-01-lock-device')

// ---------- 2016
await page.getByText('밀어서 잠금 해제').click()
await enter()
await shot('2016-02-home')
await deviceShot('2016-02-home-device')

await page.getByRole('button', { name: '메시지', exact: true }).click()
await page.waitForTimeout(500)
await shot('2016-03-messages')
await page.getByText('Ned', { exact: true }).first().click()
await page.waitForTimeout(700)
await shot('2016-04-ned-thread')
// heart reaction
await page.getByText('조금도 안 돼', { exact: false }).dblclick().catch(() => {})
await page.waitForTimeout(400)
await shot('2016-05-heart')
console.log('heart-count', await page.getByText('❤️').count())
// bold message -> incoming call
const bold = page.getByText('거미 한 마리 죽였어', { exact: false }).first()
await bold.scrollIntoViewIfNeeded().catch(() => {})
await page.waitForTimeout(500)
await bold.click()
await page.waitForTimeout(900)
await shot('2016-06-incoming')
await page.getByText('응답', { exact: true }).click()
await page.waitForTimeout(5000)
await shot('2016-07-call-captions')
await page.getByText('통화 종료', { exact: true }).click()
await page.waitForTimeout(700)
await page.getByText('닫기', { exact: true }).click()
await page.waitForTimeout(400)
await home()
// MJ choice
await page.getByText('MJ', { exact: true }).first().click()
await page.waitForTimeout(700)
await page.getByText('Can’t make decathlon practice', { exact: false }).click().catch(() => {})
await page.waitForTimeout(1200)
await shot('2016-08-mj-choice')
await page.getByRole('button', { name: '뒤로' }).first().click()
await page.waitForTimeout(300)
await page.getByRole('button', { name: '뒤로' }).first().click()
await page.waitForTimeout(400)

// calendar & ash
await page.getByRole('button', { name: '캘린더', exact: true }).click()
await page.waitForTimeout(600)
await shot('2016-09-calendar')
await page.locator('button').filter({ hasText: 'TIMESLIP' }).first().click()
await page.waitForTimeout(1800)
await shot('2016-10-ash-1')
await page.waitForTimeout(1400)
await shot('2016-11-ash-2')
await page.waitForTimeout(2100)
await shot('2024-01-lock')

// ---------- 2024
await page.getByText('위로 밀어서 잠금 해제').click()
await enter()
await shot('2024-02-home')
await deviceShot('2024-02-home-device')
await page.getByRole('button', { name: '메시지', exact: true }).click()
await page.waitForTimeout(500)
await shot('2024-03-messages')
await page.getByText('Ned', { exact: true }).first().click()
await page.waitForTimeout(600)
await page.getByText('5년의 공백').scrollIntoViewIfNeeded().catch(() => {})
await page.waitForTimeout(700)
await shot('2024-04-blip')
await home()
await home()
await page.getByRole('button', { name: '캘린더', exact: true }).click()
await page.waitForTimeout(500)
await shot('2024-05-calendar')
await page.locator('button').filter({ hasText: 'TIMESLIP' }).first().click()
await page.waitForTimeout(1600)
await shot('2024-06-spell-1')
await page.waitForTimeout(1500)
await shot('2024-07-spell-2')
await page.waitForTimeout(2600)
await shot('2030-01-lock')

// ---------- 2030
await page.getByText('TAP TO DECRYPT').click()
await enter()
await shot('2030-02-home')
await deviceShot('2030-02-home-device')
await page.getByRole('button', { name: '트래커', exact: true }).click()
await page.waitForTimeout(3000)
await shot('2030-03-tracker')
await page.getByText('로컬 HUD로 보기', { exact: false }).click().catch(() => {})
await page.waitForTimeout(800)
await shot('2030-04-tracker-hud')
await exitApp()

await page.getByRole('button', { name: '범죄 알림', exact: true }).click()
await page.waitForTimeout(700)
await shot('2030-05-dispatch')
await page.getByText('SCAN POLICE BAND', { exact: false }).click()
await page.waitForTimeout(4200)
await shot('2030-06-scanner')
await page.getByText('DEWOLFF 경위 연결', { exact: false }).click()
await page.waitForTimeout(700)
await shot('2030-07-incoming')
await page.getByText('응답', { exact: true }).click()
await page.waitForTimeout(6000)
await shot('2030-08-call')
await page.getByText('통화 종료', { exact: true }).click()
await page.waitForTimeout(700)
await page.getByText('닫기', { exact: true }).click()
await page.waitForTimeout(300)
await home()

await page.getByRole('button', { name: '메시지', exact: true }).click()
await page.waitForTimeout(500)
await shot('2030-09-messages')
await home()
await page.getByRole('button', { name: 'Instagram', exact: true }).click()
await page.waitForTimeout(700)
await shot('2030-10-instagram')
await page.getByRole('button', { name: '뒤로' }).first().click()
await page.waitForTimeout(300)

console.log('ERRORS', JSON.stringify(errors, null, 2))
await browser.close()
server.close()
