import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { chromium } from 'playwright'
const root = path.resolve('dist'); const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4' }
const server = http.createServer((req, res) => { let p = decodeURIComponent(req.url.split('?')[0]); if (p.startsWith('/peter-parker-phone/')) p = p.slice('/peter-parker-phone'.length); if (p === '/') p = '/index.html'; const f = path.join(root, p); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return } res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res) })
await new Promise(r => server.listen(4188, '127.0.0.1', r))
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] }); const page = await browser.newPage({ viewport: { width: 1280, height: 1200 } })
const errors = []; page.on('pageerror', e => errors.push(e.message))
const shot = async (n) => { await page.screenshot({ path: `verify3/${n}.png` }); console.log('shot', n) }
const toggles = () => page.getByRole('button', { name: /A ⇄ 가|가 ⇄ A/ }).count()
await page.goto('http://127.0.0.1:4188/peter-parker-phone/', { waitUntil: 'networkidle' }); await page.waitForTimeout(800)
/* to 2024 */
await page.locator('header button').first().click(); await page.waitForTimeout(300)
await page.getByRole('button', { name: /^2024/ }).first().click(); await page.waitForTimeout(900)
await page.getByRole('button', { name: 'Slide to unlock' }).focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(400)
for (const d of ['0', '8', '1', '0']) await page.getByRole('button', { name: d, exact: true }).click()
await page.waitForTimeout(800)
await shot('q-2024-home')
await page.getByRole('button', { name: /^Phone$/ }).first().click(); await page.waitForTimeout(500)
console.log('2024 phone toggles', await toggles())
await shot('q-2024-phone')
await page.getByRole('button', { name: /^(Back|뒤로)$/ }).first().click(); await page.waitForTimeout(500)
await page.getByRole('button', { name: /Safari|Safari/ }).first().click(); await page.waitForTimeout(500)
await shot('q-2024-safari-trending')
await page.getByText('Mysterio', { exact: true }).first().click(); await page.waitForTimeout(500)
await shot('q-2024-safari-results')
await page.getByText('SPIDER-MAN: MURDERER?', { exact: false }).first().click(); await page.waitForTimeout(500)
await page.mouse.wheel(0, 1600); await page.waitForTimeout(400)
await shot('q-2024-article-comments-ko')
/* translate a comment back to english */
const tr1 = page.getByRole('button', { name: /영어로 번역|Translate to English/ }).first()
if (await tr1.count()) { await tr1.click(); await page.waitForTimeout(350); console.log('translate flipped') }
await shot('q-2024-comment-translated')
/* reply flow */
const reply = page.getByRole('button', { name: /^답글$|^Reply$/ }).nth(1)
if (await reply.count()) {
  await reply.click(); await page.waitForTimeout(300)
  await page.getByPlaceholder(/답글 달기|Reply/).first().click()
  await page.keyboard.type('나도 그 말 생각했음')
  await page.getByRole('button', { name: /답글 등록|Send reply/ }).first().click()
  await page.waitForTimeout(400)
  console.log('my reply added')
}
await shot('q-2024-my-reply')
console.log('errors', JSON.stringify(errors))
await browser.close(); server.close()
