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
await new Promise((r) => server.listen(4190, '127.0.0.1', r))

const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'] })
const page = await browser.newPage({ viewport: { width: 1180, height: 1100 } })
const errors = []
page.on('pageerror', (e) => errors.push(e.message))
page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()) })

await page.goto('http://127.0.0.1:4190/peter-parker-phone/', { waitUntil: 'networkidle' })
await page.waitForTimeout(700)

await page.getByRole('button', { name: /Slide to unlock/ }).first().waitFor()
await page.getByRole('button', { name: /Slide to unlock/ }).first().focus()
await page.keyboard.press('Enter')
await page.waitForTimeout(1200)

await page.getByRole('button', { name: /^YouTube$/ }).first().click()
await page.waitForTimeout(700)
await page.locator('button').filter({ hasText: /views|조회수/ }).first().click().catch(async () => {
  await page.getByText(/views/).first().click()
})
await page.waitForTimeout(1200)

const box = page.getByPlaceholder(/Add a comment|댓글 추가/).first()
await box.click()
await page.keyboard.type('this is the best thing I have seen all week')
await page.getByRole('button', { name: /^Comment$|^등록$/ }).first().click()

// during the heart trickle
await page.waitForTimeout(1800)
await page.screenshot({ path: 'verify6/qa-hearts.png' })

// the reply + banner land between 2.5s and 4.0s
await page.waitForTimeout(3200)
const body = await page.innerText('.phone-shadow')
const banner = body.includes('replied to your comment') || body.includes('내 댓글에 답글')
const autoLines = ['W take lol', 'literally what I was thinking', 'facts tbh', 'bro cooked', 'real']
const autoHit = autoLines.some((l) => body.includes(l))
const likesShown = await page.evaluate(() => {
  const rows = [...document.querySelectorAll('.phone-shadow .tab, .phone-shadow span')]
  return rows.map((r) => r.textContent || '').filter((t) => /^\d+$/.test(t.trim())).slice(0, 20)
})
console.log('BANNER', banner)
console.log('AUTO_REPLY_TEXT', autoHit)
console.log('LIKES', JSON.stringify(likesShown))
console.log('BANNER_TEXT', await page.locator('div').filter({ hasText: /replied to your comment|내 댓글에 답글/ }).last().innerText().catch(() => 'n/a'))
await page.screenshot({ path: 'verify6/qa-reply-banner.png' })

// translate toggle on the stranger reply
const trBtn = page.getByRole('button', { name: '한국어로 번역' }).last()
if (await trBtn.count()) { await trBtn.click(); await page.waitForTimeout(400) }
const body2 = await page.innerText('.phone-shadow')
console.log('KO_TEXTS', ['개추 ㅋㅋㅋ', 'ㄹㅇ 내가 하려던 말 ㅋㅋ', '이건 진짜 맞말이지', '폼 미쳤다 ㅋㅋ', 'ㅇㅈㅋㅋㅋ'].filter((t) => body2.includes(t)))
await page.screenshot({ path: 'verify6/qa-translated.png' })

console.log('ERRORS', JSON.stringify(errors))
await browser.close()
server.close()
