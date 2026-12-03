import fs from 'node:fs'
import { chromium } from 'playwright'

const BASE = process.env.BASE || 'http://127.0.0.1:4180/'
fs.mkdirSync('verify13', { recursive: true })

const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] })
const ctx = await browser.newContext({ viewport: { width: 1000, height: 1100 } })
const page = await ctx.newPage()

const abacusHits = []
const errors = []
page.on('pageerror', (e) => errors.push(e.message))
/* mock abacus so the local test never touches the real counters */
await page.route('**/abacus.jasoncameron.dev/**', async (route) => {
  const u = route.request().url()
  if (u.includes('/hit/')) abacusHits.push(u)
  const value = u.includes('unique') ? 567 : 1234
  await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ value }) })
})

await page.goto(BASE, { waitUntil: 'networkidle' })
await page.waitForTimeout(1500)
const body = await page.evaluate(() => document.body.innerText)
console.log('1) plain load — overlay absent:', !/VISITS|방문 기록|총 방문/.test(body))
console.log('   hit calls:', abacusHits.length, JSON.stringify(abacusHits))
await page.screenshot({ path: 'verify13/plain.png' })

/* reload in the same tab: sessionStorage must stop the visit hit */
await page.reload({ waitUntil: 'networkidle' })
await page.waitForTimeout(1200)
console.log('2) after reload — hit calls total:', abacusHits.length)

/* ?stats=1 overlay */
await page.goto(BASE + '?stats=1', { waitUntil: 'networkidle' })
await page.waitForTimeout(2000)
const statsText = await page.evaluate(() => {
  const el = [...document.querySelectorAll('div')].find((d) => /총 방문|total visits/.test(d.innerText) && d.offsetWidth > 100 && d.offsetWidth < 400)
  return el ? el.innerText : '(not found)'
})
console.log('3) stats text:\n' + statsText)
await page.screenshot({ path: 'verify13/stats.png' })

/* fresh browser profile = new visitor; unique hit should fire again */
const ctx2 = await browser.newContext({ viewport: { width: 1000, height: 1100 } })
const page2 = await ctx2.newPage()
const hits2 = []
await page2.route('**/abacus.jasoncameron.dev/**', async (route) => {
  const u = route.request().url()
  if (u.includes('/hit/')) hits2.push(u.replace('https://abacus.jasoncameron.dev', ''))
  await route.fulfill({ status: 200, contentType: 'application/json', body: '{"value":1}' })
})
await page2.goto(BASE, { waitUntil: 'networkidle' })
await page2.waitForTimeout(1200)
console.log('4) fresh profile hits:', JSON.stringify(hits2))

/* failed counter requests must not break the app */
const ctx3 = await browser.newContext({ viewport: { width: 1000, height: 1100 } })
const page3 = await ctx3.newPage()
const errs3 = []
page3.on('pageerror', (e) => errs3.push(e.message))
await page3.route('**/abacus.jasoncameron.dev/**', (route) => route.abort('failed'))
await page3.goto(BASE + '?stats=1', { waitUntil: 'networkidle' })
await page3.waitForTimeout(2200)
const body3 = await page3.evaluate(() => document.body.innerText)
console.log('5) abacus down — app still renders:', body3.includes('PETER PARKER'), '| page errors:', errs3)
await page3.screenshot({ path: 'verify13/offline.png' })

console.log('page errors (main):', errors)
await browser.close()
