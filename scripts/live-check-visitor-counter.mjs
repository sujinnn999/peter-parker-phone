import { chromium } from 'playwright'

const LIVE = 'https://sujinnn999.github.io/peter-parker-phone/'
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] })
const ctx = await browser.newContext({ viewport: { width: 1000, height: 1100 } })
const page = await ctx.newPage()

const hits = []
const responses = []
page.on('pageerror', (e) => console.log('pageerror:', e.message))
page.on('response', (r) => {
  if (r.url().includes('abacus.jasoncameron.dev')) {
    responses.push(`${r.status()} ${r.url().replace('https://abacus.jasoncameron.dev', '')}`)
    if (r.url().includes('/hit/')) hits.push(r.url())
  }
})

await page.goto(LIVE, { waitUntil: 'networkidle' })
await page.waitForTimeout(2500)
const body = await page.evaluate(() => document.body.innerText)
console.log('1) live plain — overlay absent:', !/VISITS|총 방문/.test(body))
console.log('   abacus:', JSON.stringify(responses, null, 0))

await page.reload({ waitUntil: 'networkidle' })
await page.waitForTimeout(2000)
console.log('2) after reload — hit count still:', hits.length)

await page.goto(LIVE + '?stats=1', { waitUntil: 'networkidle' })
await page.waitForTimeout(2500)
const statsText = await page.evaluate(() => {
  const el = [...document.querySelectorAll('div')].find((d) => /총 방문|total visits/.test(d.innerText) && d.offsetWidth > 100 && d.offsetWidth < 400)
  return el ? el.innerText : '(not found)'
})
console.log('3) live stats overlay:\n' + statsText)
console.log('   hit count total:', hits.length)
await page.screenshot({ path: 'verify13/live-stats.png' })
await browser.close()
