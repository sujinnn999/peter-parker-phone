import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'
const root = path.resolve('dist')
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css' }
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html'
  const f = path.join(root, p); if (!fs.existsSync(f)) { res.writeHead(404); res.end(); return }
  res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res)
})
await new Promise((r) => server.listen(4173, '127.0.0.1', r))
const browser = await chromium.launch({ args: ['--no-sandbox'] })
const page = await browser.newPage({ viewport: { width: 1280, height: 1100 } })
await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' })
await page.getByText('밀어서 잠금 해제').click(); await page.waitForTimeout(400)
for (const d of ['0','8','1','0']) await page.getByRole('button', { name: d, exact: true }).click()
await page.waitForTimeout(700)
await page.getByRole('button', { name: '캘린더', exact: true }).click()
await page.waitForTimeout(400)
await page.locator('button').filter({ hasText: 'TIMESLIP' }).first().click()
await page.waitForTimeout(2000)
const info = await page.evaluate(() => {
  const q = [...document.querySelectorAll('div')].filter((n) => n.textContent.includes('Mr. Stark, I don’t feel') && n.children.length === 0).pop()
  const svg = [...document.querySelectorAll('svg')].filter((s) => s.getAttribute('viewBox') === '0 0 404 824')
  const canvas = document.querySelector('canvas')
  const r = q ? q.getBoundingClientRect() : null
  return {
    quoteFound: !!q,
    quoteOpacity: q ? getComputedStyle(q).opacity : null,
    quoteColor: q ? getComputedStyle(q).color : null, quoteZ: q ? getComputedStyle(q).zIndex : null, quoteParentZ: q && q.parentElement ? getComputedStyle(q.parentElement).zIndex : null,
    quoteRect: r ? { x: r.x, y: r.y, w: r.width, h: r.height } : null,
    svgCount: svg.length,
    svgOpacity: svg.map((s) => getComputedStyle(s).opacity),
    canvasRect: canvas ? (() => { const c = canvas.getBoundingClientRect(); return { x: c.x, y: c.y, w: c.width, h: c.height } })() : null,
    bodyText: document.body.innerText.slice(0, 120), topEl: q ? (() => { const r=q.getBoundingClientRect(); const e=document.elementFromPoint(r.x+r.width/2, r.y+r.height/2); return e ? e.className + '|' + (e.textContent||'').slice(0,40) : null })() : null,
  }
})
console.log(JSON.stringify(info, null, 2))
await page.locator('.phone-shadow').first().screenshot({ path: 'verify/debug-ash-device.png' })
await page.screenshot({ path: 'verify/debug-ash.png' })
await browser.close(); server.close()
