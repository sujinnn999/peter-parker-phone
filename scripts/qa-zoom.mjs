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
await new Promise((r) => server.listen(4193, '127.0.0.1', r))

const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'] })
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })
const errors = []
page.on('pageerror', (e) => errors.push(e.message))
page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()) })

await page.goto('http://127.0.0.1:4193/peter-parker-phone/', { waitUntil: 'networkidle' })
await page.waitForTimeout(600)
await page.getByRole('button', { name: /Slide to unlock/ }).first().focus()
await page.keyboard.press('Enter')
await page.waitForTimeout(900)

/* open youtube, then zoom */
await page.getByRole('button', { name: /^YouTube$/ }).first().click()
await page.waitForTimeout(700)
await page.getByRole('button', { name: /Zoom in/ }).first().click()
await page.waitForTimeout(700)
await page.screenshot({ path: 'verify6/qa-zoom-2016-youtube.png' })
console.log('main fixed:', await page.evaluate(() => getComputedStyle(document.querySelector('main')).position))
console.log('body overflow:', await page.evaluate(() => document.body.style.overflow))
console.log('still in youtube:', /YouTube/.test(await page.locator('main').innerText()))
console.log('fit button:', await page.getByRole('button', { name: /Fit to screen/ }).count())

/* fit back */
await page.getByRole('button', { name: /Fit to screen/ }).first().click()
await page.waitForTimeout(600)
console.log('back to framed:', await page.evaluate(() => getComputedStyle(document.querySelector('main')).position))
console.log('youtube still open:', /YouTube/.test(await page.locator('main').innerText()))
await page.screenshot({ path: 'verify6/qa-zoom-back.png' })

/* 2024 zoom */
await page.getByRole('button', { name: /2016 · Autumn|2016/ }).first().click()
await page.waitForTimeout(300)
await page.getByRole('button', { name: /2024/ }).first().click()
await page.waitForTimeout(2600)
await page.getByRole('button', { name: /Slide to unlock/ }).first().focus()
await page.keyboard.press('Enter')
await page.waitForTimeout(900)
await page.getByRole('button', { name: /Zoom in/ }).first().click()
await page.waitForTimeout(700)
await page.screenshot({ path: 'verify6/qa-zoom-2024.png' })

/* era chip from inside zoom */
await page.getByRole('button', { name: '2030', exact: true }).first().click()
await page.waitForTimeout(2600)
await page.getByRole('button', { name: /Slide to unlock/ }).first().focus().catch(() => {})
if (await page.getByRole('button', { name: /Slide to unlock/ }).count()) {
  await page.getByRole('button', { name: /Slide to unlock/ }).first().focus()
  await page.keyboard.press('Enter')
}
await page.waitForTimeout(900)
await page.screenshot({ path: 'verify6/qa-zoom-2030.png' })
console.log('2030 zoom ok:', await page.evaluate(() => getComputedStyle(document.querySelector('main')).position))

console.log('ERRORS', JSON.stringify(errors))
await browser.close()
server.close()
