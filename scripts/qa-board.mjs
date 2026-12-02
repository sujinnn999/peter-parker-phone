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
await new Promise((r) => server.listen(4194, '127.0.0.1', r))

const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'] })
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })
const errors = []
page.on('pageerror', (e) => errors.push(e.message))
page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()) })
const text = () => page.locator('.phone-shadow').innerText()

await page.goto('http://127.0.0.1:4194/peter-parker-phone/', { waitUntil: 'networkidle' })
await page.waitForTimeout(600)
await page.getByRole('button', { name: /Slide to unlock/ }).first().focus()
await page.keyboard.press('Enter')
await page.waitForTimeout(1000)
await page.getByRole('button', { name: /^Safari$/ }).first().click()
await page.waitForTimeout(600)
console.log('banner:', /Midtown High Community/.test(await text()))
await page.screenshot({ path: 'verify6/qa-board-banner.png' })

await page.getByRole('button', { name: /Midtown High Community/ }).first().click()
await page.waitForTimeout(600)
let t = await text()
console.log('board open:', /TODAY ON THE BOARD/.test(t), '| flash:', /Penis Parker/.test(t), '| MJ:', /Washington Monument/.test(t), '| FMK:', /FMK/.test(t))
await page.screenshot({ path: 'verify6/qa-board-list.png' })

/* open the FMK post */
await page.getByRole('button', { name: /FMK/ }).first().click()
await page.waitForTimeout(600)
t = await text()
console.log('FMK post:', /I actually like Spider-Man tbh/.test(t), '| comments:', /Comments/.test(t))
await page.screenshot({ path: 'verify6/qa-board-post.png' })

/* post a new comment → hearts + random reply + banner */
await page.getByPlaceholder(/Add a comment|댓글 추가/).first().click()
await page.keyboard.type('thor wins this and it is not close')
await page.getByRole('button', { name: /^Comment$|^등록$/ }).first().click()
await page.waitForTimeout(4200)
t = await text()
console.log('my comment:', /thor wins this/.test(t), '| auto reply:', /W take lol|literally what I was thinking|facts tbh|bro cooked|real/.test(t))
console.log('banner:', /replied to your comment|내 댓글에 답글/.test(t))
await page.screenshot({ path: 'verify6/qa-board-reply.png' })

/* korean */
await page.getByRole('button', { name: /^A ⇄ 가$|^가 ⇄ A$/ }).first().click()
await page.waitForTimeout(600)
t = await text()
console.log('ko board:', /메리퍽/.test(t), '| ko reply:', /개추|맞말|폼 미쳤다|ㅇㅈ|ㄹㅇ/.test(t))
await page.screenshot({ path: 'verify6/qa-board-ko.png' })

/* 2024 access */
await page.goto('http://127.0.0.1:4194/peter-parker-phone/', { waitUntil: 'networkidle' })
await page.waitForTimeout(500)
await page.getByRole('button', { name: /2016 · Autumn|2016/ }).first().click()
await page.waitForTimeout(300)
await page.getByRole('button', { name: /2024/ }).first().click()
await page.waitForTimeout(2500)
await page.getByRole('button', { name: /Slide to unlock/ }).first().focus()
await page.keyboard.press('Enter')
await page.waitForTimeout(1000)
await page.getByRole('button', { name: /^Safari$/ }).first().click()
await page.waitForTimeout(600)
console.log('2024 banner:', /Midtown High Community/.test(await text()))
await page.getByRole('button', { name: /Midtown High Community/ }).first().click()
await page.waitForTimeout(600)
console.log('2024 board:', /TODAY ON THE BOARD/.test(await text()))
await page.screenshot({ path: 'verify6/qa-board-2024.png' })

/* zoom on 2016 check */
await page.goto('http://127.0.0.1:4194/peter-parker-phone/', { waitUntil: 'networkidle' })
await page.waitForTimeout(500)
await page.getByRole('button', { name: /Slide to unlock/ }).first().focus()
await page.keyboard.press('Enter')
await page.waitForTimeout(900)
await page.getByRole('button', { name: /Zoom in/ }).first().click()
await page.waitForTimeout(700)
await page.screenshot({ path: 'verify6/qa-zoom-2016-fixed.png' })

console.log('ERRORS', JSON.stringify(errors))
await browser.close()
server.close()
