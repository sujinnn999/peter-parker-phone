import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const root = path.resolve('dist')
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.mp4': 'video/mp4' }
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html'
  const file = path.join(root, p)
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end('not found'); return }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' }); fs.createReadStream(file).pipe(res)
})
await new Promise((r) => server.listen(4194, '127.0.0.1', r))
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'] })
fs.mkdirSync('verify12', { recursive: true })
const page = await browser.newPage({ viewport: { width: 1000, height: 1100 } })
const errors = []; page.on('pageerror', (e) => errors.push(e.message))
page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()) })
await page.goto('http://127.0.0.1:4194/', { waitUntil: 'networkidle' })
await page.waitForTimeout(1500)

async function gotoEra(era) {
  await page.locator('header').first().locator('button').first().click()
  await page.waitForTimeout(400)
  await page.evaluate((e) => { const b = [...document.querySelectorAll('button')].find((x) => new RegExp('^' + e).test(x.textContent.trim())); if (b) b.click() }, era)
  await page.waitForTimeout(2600)
  for (let i = 0; i < 4; i++) {
    const skip = page.locator('button[aria-label*="Skip the transition"], button[aria-label*="전환 건너뛰기"]').first()
    if (await skip.count()) { await skip.click({ force: true }).catch(() => {}); await page.waitForTimeout(1000) } else break
  }
  const unlock = page.locator('button[aria-label*="unlock"], button[aria-label*="Tap"], button[aria-label*="잠금"]').first()
  if (await unlock.count()) { await unlock.click({ force: true }).catch(() => {}); await page.waitForTimeout(2200) }
  await page.waitForTimeout(800)
}

await gotoEra('2030')
const appBtn = page.locator('button[aria-label*="음악"], button[aria-label*="Music"]').first()
if (!(await appBtn.count())) { console.log('no music app button'); }
await appBtn.click({ force: true })
await page.waitForTimeout(1200)
await page.screenshot({ path: 'verify12/2030-music.png' })

const bodyText = await page.evaluate(() => document.body.innerText)
console.log('has Loser:', bodyText.includes('Loser'), '| has Tame Impala:', bodyText.includes('Tame Impala'))
console.log('has empty state:', bodyText.includes('저장된 음악 없음') || bodyText.includes('No tracks with audio'))

// click the track row then the play button
await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find((x) => x.textContent.includes('Loser')); if (b) b.click() })
await page.waitForTimeout(2500)
const state = await page.evaluate(() => {
  const a = document.querySelector('audio')
  return a ? { src: a.getAttribute('src'), currentTime: a.currentTime, duration: a.duration, paused: a.paused, readyState: a.readyState, networkState: a.networkState, err: a.error && a.error.code } : null
})
console.log('audio element:', JSON.stringify(state))
await page.screenshot({ path: 'verify12/2030-music-playing.png' })
await page.waitForTimeout(3000)
const state2 = await page.evaluate(() => { const a = document.querySelector('audio'); return a ? { currentTime: a.currentTime, paused: a.paused } : null })
console.log('after 3s:', JSON.stringify(state2))

// 2016 track still fine?
await gotoEra('2016')
console.log('errors', errors)
await browser.close(); server.close()
