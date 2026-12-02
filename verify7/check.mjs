import { chromium } from 'playwright'

const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] })
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })
const errors = []
page.on('pageerror', (e) => errors.push(e.message))
page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()) })

await page.goto('https://som9270.github.io/peter-parker-phone/', { waitUntil: 'networkidle', timeout: 60000 })
await page.waitForTimeout(900)
await page.getByRole('button', { name: /Slide to unlock/ }).first().focus()
await page.keyboard.press('Enter')
await page.waitForTimeout(1000)

await page.getByRole('button', { name: /^Safari$/ }).first().click()
await page.waitForTimeout(700)
await page.screenshot({ path: 'verify7/1-safari-banner.png' })
await page.getByRole('button', { name: /Midtown High Community/ }).first().click()
await page.waitForTimeout(700)
await page.screenshot({ path: 'verify7/2-board-list.png' })
await page.getByRole('button', { name: /Penis Parker/ }).first().click()
await page.waitForTimeout(700)
await page.screenshot({ path: 'verify7/3-post-detail.png' })
// open replies on the first comment with replies
const viewBtn = page.getByRole('button', { name: /답글 \d+개 보기|View \d+ replies/ }).first()
if (await viewBtn.count()) { await viewBtn.click(); await page.waitForTimeout(500) }
await page.screenshot({ path: 'verify7/4-comments.png' })

// measure font sizes actually rendered
const sizes = await page.evaluate(() => {
  const out = []
  document.querySelectorAll('.phone-shadow *').forEach((el) => {
    if (!el.children.length && el.textContent.trim().length > 6) {
      const fs = parseFloat(getComputedStyle(el).fontSize)
      const lh = getComputedStyle(el).lineHeight
      out.push({ t: el.textContent.trim().slice(0, 24), fs, lh })
    }
  })
  return out.slice(0, 40)
})
console.log(JSON.stringify(sizes, null, 1))
console.log('ERRORS', JSON.stringify(errors.slice(0, 4)))
await browser.close()
