import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const ROOT = path.resolve('dist')
const OUT = 'verify5'
fs.mkdirSync(OUT, { recursive: true })
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp3': 'audio/mpeg', '.mp4': 'video/mp4', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' }
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0])
  if (p === '/') p = '/index.html'
  const f = path.join(ROOT, p)
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) {
    res.writeHead(404); res.end('nf'); return
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' })
  fs.createReadStream(f).pipe(res)
})
await new Promise((r) => server.listen(4188, '127.0.0.1', r))

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const browser = await chromium.launch({ args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] })
const page = await browser.newPage({ viewport: { width: 620, height: 1080 }, deviceScaleFactor: 2 })
page.on('pageerror', (e) => console.log('PAGE ERROR:', e.message))
page.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE:', m.text()) })
const shot = (n) => page.locator('.phone-shadow').first().screenshot({ path: `${OUT}/${n}.png` })

async function dragUnlock() {
  const knob = page.locator('button[aria-label="Slide to unlock"], button[aria-label="밀어서 잠금해제"], button[aria-label="밀어서 잠금 해제"]').first()
  const b = await knob.boundingBox()
  const track = await knob.evaluateHandle((el) => el.parentElement)
  const tb = await track.boundingBox()
  const x = b.x + b.width / 2, y = b.y + b.height / 2
  await page.mouse.move(x, y); await page.mouse.down()
  await page.mouse.move(x + tb.width - b.width - 8, y, { steps: 14 })
  await page.mouse.up(); await sleep(700)
}
async function unlock2030() {
  await page.getByRole('button', { name: /Swipe up to unlock|밀어 올려 잠금 해제/ }).first().click()
  await sleep(600)
}
async function goYear(y) {
  await page.locator('header button').first().click()
  await sleep(300)
  await page.getByRole('button', { name: new RegExp(`^${y}`) }).first().click()
  await sleep(900)
}
async function home() {
  // tap gesture/home indicator area? use browser back is not available; click header? no. Use app back buttons.
  const back = page.locator('button[aria-label="뒤로"], button[aria-label="Back"]').first()
  if (await back.count()) { await back.click(); await sleep(400) }
}

await page.goto('http://127.0.0.1:4188/', { waitUntil: 'networkidle' })
await sleep(600)
await shot('01-2016-lock')
await dragUnlock()
await shot('02-2016-home')
console.log('unlocked 2016 ->', await page.getByText('Music', { exact: false }).count())

// Music 2016
await page.getByRole('button', { name: /^(Music|음악)$/ }).first().click()
await sleep(800)
await shot('03-2016-music')
console.log('2016 playlist:', await page.getByText(/Playlist ·|재생 목록 ·/).first().innerText().catch(() => 'n/a'))
await goYear('2024')
await dragUnlock()
await page.getByRole('button', { name: /^(Music|음악)$/ }).first().click()
await sleep(800)
await shot('04-2024-music-empty')
console.log('2024 empty:', await page.getByText(/No tracks with audio|저장된 음악 없음/).count())
await goYear('2030')
await unlock2030()
await shot('05-2030-lock-after')
await page.getByRole('button', { name: /^(Music|음악)$/ }).first().click()
await sleep(800)
await shot('06-2030-music-empty')
console.log('2030 empty:', await page.getByText(/No tracks with audio|저장된 음악 없음/).count())

// 2030 home fresh
await goYear('2016'); await dragUnlock(); await sleep(500)
// 2016 phone recents
await page.getByRole('button', { name: /^(Phone|전화)$/ }).first().click()
await sleep(700)
await shot('07-2016-phone-recents')
// open a voicemail row and play
await page.getByText(/음성사서함|Voicemail/).nth(1).click()
await sleep(700)
await shot('08-2016-voicemail-ready')
await page.getByRole('button', { name: /Play voicemail|음성사서함 재생/ }).first().click()
await sleep(2600)
await shot('09-2016-voicemail-playing')

await goYear('2024'); await dragUnlock(); await sleep(400)
await page.getByRole('button', { name: /^(Phone|전화)$/ }).first().click()
await sleep(600)
await shot('10-2024-phone-recents')
await page.getByText(/음성사서함|Voicemail/).nth(2).click()
await sleep(700)
await shot('11-2024-voicemail-ready')
await page.getByRole('button', { name: /Play voicemail|음성사서함 재생/ }).first().click().catch(() => {})
await sleep(2600)
await shot('12-2024-voicemail-playing')

console.log('done')
await browser.close()
server.close()
