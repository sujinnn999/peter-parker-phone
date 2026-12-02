import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const BASE = '/peter-parker-phone/'
const root = path.resolve('dist')
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png' }

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0])
  if (!p.startsWith(BASE)) { res.writeHead(404); res.end('outside base'); return }
  p = p.slice(BASE.length - 1)
  if (p === '/' || p === '') p = '/index.html'
  let file = path.join(root, p)
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(root, '404.html')
  if (!fs.existsSync(file)) { res.writeHead(404); res.end('not found'); return }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' })
  fs.createReadStream(file).pipe(res)
})
await new Promise((r) => server.listen(4174, '127.0.0.1', r))

const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] })
const page = await browser.newPage({ viewport: { width: 1280, height: 1100 } })
const errors = []
page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`) })
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))
page.on('requestfailed', (r) => errors.push(`requestfailed: ${r.url()}`))

const url = `http://127.0.0.1:4174${BASE}`
await page.goto(url, { waitUntil: 'networkidle' })
await page.waitForTimeout(800)
await page.screenshot({ path: 'verify/deploy-root.png' })
console.log('title:', await page.title())
console.log('has lock text:', await page.getByText('밀어서 잠금 해제').count())

// deep link that does not exist → should serve 404.html which boots the SPA
await page.goto(`${url}deeplink/does-not-exist`, { waitUntil: 'networkidle' })
await page.waitForTimeout(800)
console.log('deep link boots app:', await page.getByText('밀어서 잠금 해제').count())
console.log('ERRORS', JSON.stringify(errors, null, 2))
await browser.close()
server.close()
