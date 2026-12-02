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
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404); res.end('not found'); return
  }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' })
  fs.createReadStream(file).pipe(res)
})
await new Promise((r) => server.listen(4174, '127.0.0.1', r))

const out = 'verify-new'
fs.mkdirSync(out, { recursive: true })
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'] })
const page = await browser.newPage({ viewport: { width: 1280, height: 1200 }, deviceScaleFactor: 1 })
const errors = []
page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`) })
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))

const shot = async (name) => { await page.screenshot({ path: `${out}/${name}.png` }); console.log('shot', name) }
const dev = async (name) => { await page.locator('.phone-shadow').first().screenshot({ path: `${out}/${name}.png` }); console.log('shot', name) }
const enter = async () => {
  await page.waitForTimeout(400)
  for (const d of ['0', '8', '1', '0']) await page.getByRole('button', { name: d, exact: true }).click()
  await page.waitForTimeout(900)
}
const backToList = async () => {
  const b = page.locator('button').filter({ hasText: 'Messages' }).first()
  if (await b.count()) await b.click().catch(() => {})
  await page.waitForTimeout(450)
}
const setYear = async (y) => {
  await page.locator('header button').first().click()
  await page.waitForTimeout(250)
  await page.getByRole('button', { name: new RegExp(`^${y}`) }).first().click()
  await page.waitForTimeout(900)
}

await page.goto('http://127.0.0.1:4174/', { waitUntil: 'networkidle' })
await page.waitForTimeout(700)
await shot('a-page-2016-lock')
await dev('a-device-lock')

await page.getByText('밀어서 잠금 해제').click()
await enter()
await shot('b-page-2016-home')

await page.getByRole('button', { name: '메시지', exact: true }).click()
await page.waitForTimeout(600)
await shot('c-page-2016-list')
await dev('c-device-list')

await page.getByText('Happy', { exact: true }).first().click()
await page.waitForTimeout(2600)
await shot('d-page-2016-happy')
await dev('d-device-happy')

// outgoing call from Happy thread
const retry = page.getByText('다시 걸기', { exact: true }).first()
if (await retry.count()) {
  await retry.click()
  await page.waitForTimeout(1200)
  await shot('d2-page-2016-outgoing')
  await page.waitForTimeout(3500)
  await shot('d3-page-2016-noanswer')
  await page.getByText('닫기', { exact: true }).first().click().catch(() => {})
  await page.waitForTimeout(400)
}

await backToList()
await page.getByText('Ned', { exact: true }).first().click()
await page.waitForTimeout(800)
await shot('e-page-2016-ned')
await dev('e-device-ned')
const oct3 = page.getByText('Oct 3, 2016', { exact: false }).first()
if (await oct3.count()) { await oct3.scrollIntoViewIfNeeded().catch(() => {}); await page.waitForTimeout(400); await shot('e2-page-2016-ned-oct') }

const bold = page.getByText('i...killed a spider this morning', { exact: false }).first()
if (await bold.count()) {
  await bold.scrollIntoViewIfNeeded().catch(() => {})
  await bold.click()
  await page.waitForTimeout(900)
  await shot('f-page-2016-incoming')
  const accept = page.getByText('Accept', { exact: true }).first()
  if (await accept.count()) {
    await accept.click()
    await page.waitForTimeout(4200)
    await shot('g-page-2016-call')
    await page.getByText('End call', { exact: true }).first().click().catch(() => {})
    await page.waitForTimeout(700)
    await shot('h-page-2016-call-end')
    await page.getByText('닫기', { exact: true }).first().click().catch(() => {})
    await page.waitForTimeout(400)
  }
}

await backToList()
await page.getByText('MJ', { exact: true }).first().click()
await page.waitForTimeout(900)
await shot('i-page-2016-mj')
const vm = page.locator('button').filter({ hasText: '음성사서함' }).first()
if (await vm.count()) {
  await vm.scrollIntoViewIfNeeded().catch(() => {})
  await vm.click()
  await page.waitForTimeout(700)
  await shot('j-page-2016-voicemail-ready')
  const play = page.getByRole('button', { name: '음성사서함 재생' }).first()
  if (await play.count()) {
    await play.click()
    await page.waitForTimeout(4200)
    await shot('k-page-2016-voicemail-play')
  }
}

// 2024
await page.getByText('닫기', { exact: true }).first().click().catch(() => {})
await page.waitForTimeout(400)
await setYear('2024')
await page.getByText('위로 밀어서 잠금 해제').click().catch(() => {})
await enter()
await shot('l-page-2024-home')
await page.getByRole('button', { name: '메시지', exact: true }).click()
await page.waitForTimeout(600)
await shot('m-page-2024-list')

// 2030
await setYear('2030')
await page.getByText('TAP TO DECRYPT').click().catch(() => {})
await enter()
await page.waitForTimeout(600)
await shot('n-page-2030-home')

console.log('errors:', errors)
await browser.close()
server.close()
