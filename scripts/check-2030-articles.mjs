import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const root = path.resolve('dist')
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.m4a': 'audio/mp4', '.mp4': 'video/mp4' }
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html'
  const file = path.join(root, p)
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end('not found'); return }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' }); fs.createReadStream(file).pipe(res)
})
await new Promise((r) => server.listen(4192, '127.0.0.1', r))
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] })
const page = await browser.newPage({ viewport: { width: 1000, height: 1000 } })
const errors = []; page.on('pageerror', (e) => errors.push(e.message))
await page.goto('http://127.0.0.1:4192/', { waitUntil: 'networkidle' })
await page.waitForTimeout(1200)
await page.locator('header').first().locator('button').first().click()
await page.waitForTimeout(400)
await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find((x) => /^2030/.test(x.textContent.trim())); if (b) b.click() })
await page.waitForTimeout(2500)
for (let i = 0; i < 4; i++) {
  const skip = page.locator('button[aria-label*="Skip the transition"], button[aria-label*="전환 건너뛰기"]').first()
  if (await skip.count()) { await skip.click({ force: true }).catch(() => {}); await page.waitForTimeout(1000) } else break
}
const unlock = page.locator('button[aria-label*="unlock"], button[aria-label*="Tap"]').first()
if (await unlock.count()) { await unlock.click({ force: true }).catch(() => {}); await page.waitForTimeout(2500) }
// open Safari
await page.locator('button[aria-label="Safari"]').first().click()
await page.waitForTimeout(1200)
const listTexts = await page.evaluate(() => [...document.querySelectorAll('button')].map((b) => b.textContent.trim()).filter((t) => t.length > 10).slice(0, 20))
console.log('LIST:', JSON.stringify(listTexts, null, 1))

async function openArticle(match) {
  await page.evaluate((m) => {
    const b = [...document.querySelectorAll('button')].find((x) => x.textContent.includes(m))
    if (b) b.click()
  }, match)
  await page.waitForTimeout(1000)
  return page.evaluate(() => {
    const paras = [...document.querySelectorAll('p')].map((p) => p.textContent.trim())
    const dislike = [...document.querySelectorAll('button[aria-label="싫어요"], button[aria-label="Dislike"]')].map((b) => b.getAttribute('aria-pressed'))
    const peterNote = /피터가 이미 싫어요|already disliked/.test(document.body.innerText)
    const bars = /피터의 폰|Peter’s phone|Peter's phone/.test(document.body.innerText)
    return { paras, dislike, peterNote, bars }
  })
}
const critical = await openArticle('SPIDER-MAN IN CRITICAL CONDITION')
console.log('CRITICAL:', JSON.stringify(critical, null, 1))
await page.locator('button[aria-label*="뒤로"], button[aria-label*="Back"]').first().click()
await page.waitForTimeout(900)
const manf = await openArticle('MANFREDI')
console.log('MANFREDI:', JSON.stringify(manf, null, 1))
await page.locator('button[aria-label*="뒤로"], button[aria-label*="Back"]').first().click()
await page.waitForTimeout(900)
const ao3 = await openArticle('Archive of Our Own')
console.log('AO3:', JSON.stringify(ao3, null, 1))
console.log('errors', errors)
await browser.close(); server.close()
