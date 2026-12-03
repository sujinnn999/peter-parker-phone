import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

/* Behaviour check: while a long voicemail plays, the live line stays in view;
   after the reader scrolls back, the playback must not yank them forward. */
const root = path.resolve('dist')
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.wav': 'audio/wav', '.woff2': 'font/woff2' }
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0])
  if (p.startsWith('/peter-parker-phone/')) p = p.slice('/peter-parker-phone'.length)
  if (p === '/') p = '/index.html'
  const f = path.join(root, p)
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return }
  res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' })
  fs.createReadStream(f).pipe(res)
})
await new Promise((r) => server.listen(4198, '127.0.0.1', r))
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'] })
const page = await browser.newPage({ viewport: { width: 1180, height: 1100 } })
page.setDefaultTimeout(9000)

const state = async () => {
  const box = await page.$('[role="region"]')
  if (!box) return { error: 'no transcript box', text: (await page.locator('.phone-shadow').innerText()).replace(/\n+/g, ' | ').slice(0, 260) }
  return page.evaluate(() => {
  const box = document.querySelector('[role="region"]')
  const inner = box.children.length === 1 && box.children[0].children.length > 1 ? box.children[0] : box
  const cues = Array.from(inner.children)
  const bb = box.getBoundingClientRect()
  const active = cues.findIndex((c) => c.querySelector('div').style.color && getComputedStyle(c).opacity === '1')
  const r = cues[active]?.getBoundingClientRect()
  return {
    scrollTop: Math.round(box.scrollTop),
    max: Math.round(box.scrollHeight - box.clientHeight),
    activeIndex: active,
    activeVisible: r ? r.top >= bb.top - 2 && r.bottom <= bb.bottom + 2 : null,
  }
  })
}

await page.goto('http://127.0.0.1:4198/peter-parker-phone/', { waitUntil: 'networkidle' })
await page.waitForTimeout(700)
const slide = page.getByRole('button', { name: /unlock|잠금/ }).first()
await slide.waitFor({ timeout: 20000 })
await slide.focus()
await page.keyboard.press('Enter')
await page.waitForTimeout(1000)
await page.getByRole('button', { name: /^(Phone)$/ }).first().click()
await page.waitForTimeout(500)
await page.getByRole('button', { name: /Stop falling over Liz/ }).first().click()
await page.waitForTimeout(2000)
console.log('t=2s ', JSON.stringify(await state()))
await page.waitForTimeout(7000)
console.log('t=9s ', JSON.stringify(await state()))

/* reader scrolls back to the top while it is still playing */
const bb = await page.locator('[role="region"]').boundingBox()
await page.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2)
for (let i = 0; i < 3; i++) { await page.mouse.wheel(0, -500); await page.waitForTimeout(250) }
const afterScroll = await state()
await page.waitForTimeout(3500)
const afterWait = await state()
console.log('after scroll back:', JSON.stringify(afterScroll))
console.log('6s later      :', JSON.stringify(afterWait), '| stayed put:', Math.abs(afterWait.scrollTop - afterScroll.scrollTop) < 12)
await page.screenshot({ path: 'verify-call-after/behaviour-2016-scrolled-back.png' })
await browser.close()
server.close()
