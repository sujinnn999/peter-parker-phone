import fs from 'node:fs'
import { chromium } from 'playwright'

const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'] })
fs.mkdirSync('verify12', { recursive: true })
const page = await browser.newPage({ viewport: { width: 1000, height: 1100 } })
const errors = []; page.on('pageerror', (e) => errors.push(e.message))
const fails = []
page.on('response', (r) => { if (r.url().includes('loser') || r.url().includes('.mp3')) console.log('net', r.status(), r.url()) })
page.on('requestfailed', (r) => fails.push(r.url() + ' ' + (r.failure() || {}).errorText))
await page.goto('https://sujinnn999.github.io/peter-parker-phone/', { waitUntil: 'networkidle' })
await page.waitForTimeout(2000)
async function gotoEra(era) {
  await page.locator('header').first().locator('button').first().click()
  await page.waitForTimeout(500)
  await page.evaluate((e) => { const b = [...document.querySelectorAll('button')].find((x) => new RegExp('^' + e).test(x.textContent.trim())); if (b) b.click() }, era)
  await page.waitForTimeout(2800)
  for (let i = 0; i < 4; i++) {
    const skip = page.locator('button[aria-label*="Skip the transition"], button[aria-label*="전환 건너뛰기"]').first()
    if (await skip.count()) { await skip.click({ force: true }).catch(() => {}); await page.waitForTimeout(1000) } else break
  }
  const slider = page.locator('button[aria-label*="Slide to unlock"], button[aria-label*="밀어서"]').first()
  if (await slider.count()) { await slider.focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(1600) }
  const unlock = page.locator('button[aria-label*="unlock"], button[aria-label*="Tap"], button[aria-label*="잠금"]').first()
  if (await unlock.count()) { await unlock.click({ force: true }).catch(() => {}); await page.waitForTimeout(2200) }
  await page.waitForTimeout(800)
}
await gotoEra('2030')
await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find((x) => /음악|Music/.test((x.getAttribute('aria-label') || '') + x.textContent)); if (b) b.click() })
await page.waitForTimeout(1200)
const txt = await page.evaluate(() => document.body.innerText)
console.log('has Loser:', txt.includes('Loser'), '| Tame Impala:', txt.includes('Tame Impala'))
await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find((x) => x.textContent.includes('Loser')); if (b) b.click() })
await page.waitForTimeout(4000)
console.log('audio:', JSON.stringify(await page.evaluate(() => { const a = document.querySelector('audio'); return a ? { src: a.currentSrc, t: +a.currentTime.toFixed(2), dur: +a.duration.toFixed(2), paused: a.paused, readyState: a.readyState } : null })))
await page.screenshot({ path: 'verify12/live-2030-music.png' })
console.log('request fails:', fails)
console.log('errors', errors)
await browser.close()
