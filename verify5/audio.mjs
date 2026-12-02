import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const ROOT = path.resolve('dist')
const OUT = 'verify5'
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp3': 'audio/mpeg', '.mp4': 'video/mp4', '.svg': 'image/svg+xml' }
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html'
  const f = path.join(ROOT, p)
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end('nf'); return }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' })
  fs.createReadStream(f).pipe(res)
})
await new Promise((r) => server.listen(4188, '127.0.0.1', r))
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const browser = await chromium.launch({ args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] })
const page = await browser.newPage({ viewport: { width: 640, height: 1100 } })
page.on('pageerror', (e) => console.log('PAGE ERROR:', e.message))
const shot = (n) => page.locator('.phone-shadow').first().screenshot({ path: `${OUT}/${n}.png` })

await page.goto('http://127.0.0.1:4188/', { waitUntil: 'networkidle' })
await sleep(500)
// 2016 -> 2024 via header year menu
await page.locator('header button').first().click(); await sleep(300)
await page.getByRole('button', { name: /^2024/ }).first().click(); await sleep(800)
await shot('20-2024-lock')
// unlock by dragging the compact knob
const knob = page.locator('button[aria-label="Slide to unlock"]').first()
const b = await knob.boundingBox(); const tb = await (await knob.evaluateHandle((el) => el.parentElement)).boundingBox()
await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down()
await page.mouse.move(b.x + b.width / 2 + tb.width - b.width - 8, b.y + b.height / 2, { steps: 12 }); await page.mouse.up()
await sleep(700)
await shot('21-2024-home')
await page.getByRole('button', { name: /^(Phone|전화)$/ }).first().click(); await sleep(600)
await page.getByText(/Voicemail|음성사서함/).nth(2).click(); await sleep(600)
await shot('22-2024-vm-ready')
await page.getByRole('button', { name: /Play voicemail|음성사서함 재생/ }).first().click()
await sleep(2200)
const info = await page.evaluate(async () => {
  const el = document.querySelector('audio')
  if (!el) return { no: 'audio element' }
  const out = { src: el.currentSrc, paused: el.paused, t: el.currentTime, dur: el.duration, ready: el.readyState, err: el.error && el.error.code, vol: el.volume, muted: el.muted }
  try {
    const AC = window.AudioContext || window.webkitAudioContext
    const ctx = new AC()
    const src = ctx.createMediaElementSource(el)
    const an = ctx.createAnalyser(); an.fftSize = 2048
    src.connect(an); an.connect(ctx.destination)
    await ctx.resume()
    const buf = new Float32Array(an.fftSize)
    let peak = 0
    for (let i = 0; i < 12; i++) { await new Promise((r) => setTimeout(r, 100)); an.getFloatTimeDomainData(buf); for (const v of buf) peak = Math.max(peak, Math.abs(v)) }
    out.rmsPeak = peak
  } catch (e) { out.analysisErr = String(e) }
  return out
})
console.log('AUDIO', JSON.stringify(info))
await sleep(1200)
console.log('t2', await page.evaluate(() => { const el = document.querySelector('audio'); return el ? { t: el.currentTime, paused: el.paused } : null }))
await shot('23-2024-vm-playing')
await browser.close(); server.close()
