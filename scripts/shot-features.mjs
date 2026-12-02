import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const root = path.resolve('dist')
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.m4a': 'audio/mp4', '.mp3': 'audio/mpeg', '.mp4': 'video/mp4' }
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0])
  if (p.startsWith('/peter-parker-phone/')) p = p.slice('/peter-parker-phone'.length)
  if (p === '/') p = '/index.html'
  const file = path.join(root, p)
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end('not found'); return }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' }); fs.createReadStream(file).pipe(res)
})
await new Promise((r) => server.listen(4185, '127.0.0.1', r))
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] })
const page = await browser.newPage({ viewport: { width: 1280, height: 1200 } })
const errors = []
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message))
page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()) })
const shot = async (n) => { await page.screenshot({ path: `verify3/${n}.png` }); console.log('shot', n) }
const toggles = () => page.getByRole('button', { name: /A ⇄ 가|가 ⇄ A/ }).count()
const home = async () => { await page.getByRole('button', { name: 'Home button' }).first().click(); await page.waitForTimeout(500) }

await page.goto('http://127.0.0.1:4185/peter-parker-phone/', { waitUntil: 'networkidle' })
await page.waitForTimeout(600)
await page.getByRole('button', { name: 'Slide to unlock' }).focus()
await page.keyboard.press('Enter')
await page.waitForTimeout(400)
for (const d of ['0', '8', '1', '0']) await page.getByRole('button', { name: d, exact: true }).click()
await page.waitForTimeout(700)

/* ---------- Phone app ---------- */
await page.getByRole('button', { name: /^Phone$/ }).first().click()
await page.waitForTimeout(500)
console.log('phone toggles', await toggles())
await shot('p-phone-en')
await page.getByRole('button', { name: /A ⇄ 가/ }).first().click()
await page.waitForTimeout(400)
console.log('korean tab visible', await page.getByText('최근 통화').count())
await shot('p-phone-ko')
await page.getByRole('button', { name: /가 ⇄ A/ }).first().click()
await page.waitForTimeout(300)

/* voicemail call screen */
await page.getByText('Ned', { exact: false }).first().click()
await page.waitForTimeout(600)
console.log('call toggles', await toggles())
await shot('p-call-ready')
await page.getByRole('button', { name: /A ⇄ 가/ }).last().click()
await page.waitForTimeout(300)
await shot('p-call-ready-ko')
await page.getByRole('button', { name: /Play voicemail|음성사서함 재생/ }).first().click()
await page.waitForTimeout(2500)
console.log('caption ko visible', await page.getByText('피트', { exact: false }).count())
await shot('p-call-playing-ko')
await page.getByRole('button', { name: /가 ⇄ A/ }).last().click()
await page.waitForTimeout(250)
await page.getByRole('button', { name: 'Home button' }).first().click()
await page.waitForTimeout(600)

/* ---------- Safari: trending ---------- */
await page.getByRole('button', { name: /^Safari$/ }).first().click()
await page.waitForTimeout(500)
console.log('trending visible', await page.getByText('실시간 검색어').count(), 'rows', await page.getByRole('button', { name: /Spider-Boy Queens|Stark Internship|Midtown Decathlon|Homecoming Dance|Best Pizza/ }).count())
await shot('p-safari-trending')
await page.getByText('Spider-Boy Queens', { exact: false }).first().click()
await page.waitForTimeout(500)
await shot('p-safari-results')
await page.getByText('THREAT OR MENACE', { exact: false }).first().click()
await page.waitForTimeout(500)
await page.mouse.wheel(0, 1500)
await page.waitForTimeout(400)
console.log('article comments', await page.getByText(/Reader comments|독자 댓글/).count())
await shot('p-safari-article-comments')
const replyBtn = page.getByRole('button', { name: /답글 .*개 보기|View .* replies/ }).first()
if (await replyBtn.count()) { await replyBtn.click(); await page.waitForTimeout(400); console.log('safari replies opened') }
const likeBtn = page.getByRole('button', { name: /^좋아요$|^Like$/ }).first()
if (await likeBtn.count()) { await likeBtn.click(); await page.waitForTimeout(250) }
await shot('p-safari-replies-open')
const box = page.getByPlaceholder(/댓글 추가|Add a comment/).first()
await box.click(); await page.keyboard.type('이 기사 쓰느라 밤샜겠다')
await page.getByRole('button', { name: /^등록$|^Comment$/ }).first().click()
await page.waitForTimeout(400)
await shot('p-safari-my-comment')

/* ---------- YouTube ---------- */
await home()
await page.getByRole('button', { name: /^YouTube$/ }).first().click()
await page.waitForTimeout(500)
console.log('y1 gone', (await page.getByText('Fake Spider Webs', { exact: false }).count()) === 0)
await page.getByText('SPIDEY SIGHTING??', { exact: false }).first().click()
await page.waitForTimeout(900)
await page.mouse.wheel(0, 1000)
await page.waitForTimeout(500)
await shot('p-youtube-comments')
const yReply = page.getByRole('button', { name: /답글 .*개 보기|View .* replies/ }).first()
if (await yReply.count()) { await yReply.click(); await page.waitForTimeout(400); console.log('youtube replies opened') }
const yLike = page.getByRole('button', { name: /^좋아요$|^Like$/ }).first()
if (await yLike.count()) { await yLike.click(); await page.waitForTimeout(250) }
await shot('p-youtube-replies-open')
const yBox = page.getByPlaceholder(/댓글 추가|Add a comment/).first()
await yBox.click(); await page.keyboard.type('우리 동네임')
await page.getByRole('button', { name: /^등록$|^Comment$/ }).first().click()
await page.waitForTimeout(400)
await shot('p-youtube-my-comment')

/* ---------- Photos / Maps / Music ---------- */
await home()
for (const app of ['Photos', 'Maps', 'Music|iPod']) {
  await page.getByRole('button', { name: new RegExp(`^(${app})$`) }).first().click()
  await page.waitForTimeout(450)
  console.log(app, 'toggles', await toggles())
  await home()
}

/* ---------- 2030 ---------- */
await page.locator('header button').first().click()
await page.waitForTimeout(300)
await page.getByRole('button', { name: /^2030/ }).first().click()
await page.waitForTimeout(900)
await page.getByText('TAP TO DECRYPT').first().click()
await page.waitForTimeout(900)
for (const d of ['0', '8', '1', '0']) await page.getByRole('button', { name: d, exact: true }).click()
await page.waitForTimeout(1200)
await page.screenshot({ path: 'verify3/p-2030-home.png' })
await page.getByRole('button', { name: /^Tracker$/ }).first().click()
await page.waitForTimeout(1600)
console.log('2030 tracker toggles', await toggles())
await shot('p-2030-tracker')
await page.getByRole('button', { name: /^Home$|홈으로/ }).first().click()
await page.waitForTimeout(700)
await page.getByRole('button', { name: /^Dispatch$|범죄 알림/ }).first().click()
await page.waitForTimeout(800)
console.log('2030 dispatch toggles', await toggles())
await shot('p-2030-dispatch')
await page.getByRole('button', { name: /A ⇄ 가/ }).first().click()
await page.waitForTimeout(300)
await shot('p-2030-dispatch-ko')

console.log('errors', JSON.stringify(errors))
await browser.close(); server.close()
