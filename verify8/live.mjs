import { chromium } from 'playwright'

const URL_ = 'https://sujinnn999.github.io/peter-parker-phone/'
const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] })
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })
page.setDefaultTimeout(15000)
const errors = []
page.on('pageerror', (e) => errors.push(e.message))

await page.goto(URL_, { waitUntil: 'networkidle', timeout: 60000 })
await page.waitForTimeout(800)
await page.getByRole('button', { name: /Slide to unlock/ }).first().focus()
await page.keyboard.press('Enter')
await page.waitForTimeout(900)

/* 2030 */
await page.locator('header button[aria-haspopup="listbox"]').first().click()
await page.waitForTimeout(300)
await page.getByRole('button', { name: /^2030/ }).first().click()
await page.waitForTimeout(3200)
const up = page.getByRole('button', { name: /Swipe up to unlock/ })
if (await up.count()) { await up.first().focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(900) }

/* open Safari, zoom, measure */
await page.getByRole('button', { name: /^Safari$/ }).first().click()
await page.waitForTimeout(800)
await page.getByRole('button', { name: /Zoom in/ }).first().click()
await page.waitForTimeout(800)
const z = await page.evaluate(() => {
  const screen = document.querySelector('.era-2030')
  const sr = screen.getBoundingClientRect()
  const fit = [...document.querySelectorAll('button')].find((b) => /Fit to screen/.test(b.textContent || ''))
  const strip = fit.parentElement.getBoundingClientRect()
  const toggle = [...document.querySelectorAll('.era-2030 button')].find((b) => /⇄/.test(b.textContent || ''))
  const r = toggle.getBoundingClientRect()
  const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)
  return {
    screenTop: Math.round(sr.top),
    stripBottom: Math.round(strip.bottom),
    toggleY: Math.round(r.top),
    toggleVisible: !!hit && (hit === toggle || toggle.contains(hit)),
    trending: screen.innerText.split('\n').filter((l) => /Fire|Kingpin|Vigilante|Grateful|MHZ/.test(l)).slice(0, 6),
  }
})
console.log('ZOOM2030', JSON.stringify(z))
await page.screenshot({ path: 'verify8/live-2030-safari-zoom.png' })

/* AO3 article: identity strings + article list */
await page.getByRole('button', { name: /Fit to screen/ }).first().click()
await page.waitForTimeout(500)
await page.getByRole('button', { name: /Spider-Man and the Ten Mysterios/ }).first().click()
await page.waitForTimeout(800)
const ao3 = await page.evaluate(() => {
  const sc = document.querySelector('.era-2030')
  const txt = sc.innerText
  return {
    hasPeter: /Peter Parker|PETER PARKER|피터 파커/.test(txt),
    hasAge: /\b16\b|teenager|high schooler|십 대/.test(txt),
    hasOldArticle: /Man No One Remembers|기억하지 못하는 남자/.test(txt),
    tags: (txt.match(/Spider-Man\/[^\n]+/g) || []).slice(0, 3),
    comments: (txt.match(/한국어로 번역/g) || []).length,
  }
})
console.log('AO3', JSON.stringify(ao3))
await page.evaluate(() => { const el = document.querySelector('.era-2030 .thin-scroll'); if (el) el.scrollTop = el.scrollHeight * 0.5 })
await page.waitForTimeout(400)
await page.screenshot({ path: 'verify8/live-2030-ao3.png' })

console.log('ERRORS', JSON.stringify(errors.slice(0, 4)))
await browser.close()
