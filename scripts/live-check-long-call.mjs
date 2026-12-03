import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

/* Checks the deployed site: the long 2016 voicemail transcript must scroll to
   its last line with the End call bar still on screen. */
const url = 'https://sujinnn999.github.io/peter-parker-phone/'
const out = path.resolve('verify-live-call')
fs.mkdirSync(out, { recursive: true })
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'] })
const page = await browser.newPage({ viewport: { width: 1180, height: 1100 } })
page.setDefaultTimeout(15000)
const errors = []
page.on('pageerror', (e) => errors.push(e.message))

const res = await page.goto(url, { waitUntil: 'networkidle' })
console.log('status', res.status())
const slide = page.getByRole('button', { name: /unlock|잠금/ }).first()
await slide.waitFor({ timeout: 30000 })
await slide.focus()
await page.keyboard.press('Enter')
await page.waitForTimeout(1200)
await page.getByRole('button', { name: /^(Phone)$/ }).first().click()
await page.waitForTimeout(600)
await page.getByRole('button', { name: /Stop falling over Liz/ }).first().click()
await page.waitForTimeout(3200)
const probe = () => page.evaluate(() => {
  const b = document.querySelector('[role="region"]')
  if (!b) return null
  const cues = Array.from(b.children)
  const last = cues[cues.length - 1].getBoundingClientRect()
  const bb = b.getBoundingClientRect()
  const end = Array.from(document.querySelectorAll('button')).find((x) => /End call|통화 종료/.test(x.textContent || ''))
  const eb = end && end.getBoundingClientRect()
  const screen = document.querySelector('.era-2016').getBoundingClientRect()
  return {
    cues: cues.length,
    scrollH: b.scrollHeight,
    clientH: b.clientHeight,
    scrollTop: Math.round(b.scrollTop),
    lastLineVisible: last.bottom <= bb.bottom + 2,
    endCallBottom: eb && Math.round(eb.bottom),
    screenBottom: Math.round(screen.bottom),
  }
})
const top = await probe()
console.log('top   ', JSON.stringify(top))
await page.screenshot({ path: path.join(out, 'live-2016-top.png') })
const bb2 = await page.locator('[role="region"]').boundingBox()
await page.mouse.move(bb2.x + bb2.width / 2, bb2.y + bb2.height / 2)
for (let i = 0; i < 5; i++) { await page.mouse.wheel(0, 800); await page.waitForTimeout(300) }
const bottom = await probe()
console.log('bottom', JSON.stringify(bottom))
await page.screenshot({ path: path.join(out, 'live-2016-bottom.png') })
console.log('errors', errors)
await browser.close()
