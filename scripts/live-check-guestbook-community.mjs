/* Live check for the 방명록 · 여러분의 커뮤니티 build on GitHub Pages.
   Reads only — nothing is written to the real database. Screenshots land in
   verify14/.  Run: node scripts/live-check-guestbook-community.mjs
*/
import { chromium } from 'playwright'
import fs from 'node:fs'

const LIVE = 'https://sujinnn999.github.io/peter-parker-phone/'
const out = 'verify14'
fs.mkdirSync(out, { recursive: true })

const results = []
const ok = (name, cond, extra = '') => {
  results.push({ name, pass: !!cond })
  console.log(`${cond ? 'PASS' : 'FAIL'} ${name}${extra ? ` — ${extra}` : ''}`)
}

const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] })
const page = await browser.newPage({ viewport: { width: 1280, height: 1100 } })
const bad = []
page.on('response', (r) => {
  if (r.status() >= 400) bad.push(`${r.status()} ${r.url()}`)
})

const res = await page.goto(LIVE, { waitUntil: 'networkidle', timeout: 60000 })
ok('live page answers 200', res && res.status() === 200, String(res && res.status()))
await page.waitForTimeout(800)

const gb = page.getByRole('button', { name: /Guestbook|방명록/ }).first()
ok('guestbook button on the live page', await gb.isVisible())
await gb.click()
await page.waitForTimeout(1500)
const dialogText = await page.locator('[role="dialog"]').innerText()
ok('guestbook loads against the real DB', !/Couldn’t reach the board|not answering/.test(dialogText))
ok('guestbook starts empty or shows earlier notes', /No notes yet|첫 번째 손님|Guestbook|방명록/.test(dialogText))
await page.screenshot({ path: `${out}/live-guestbook.png` })
await page.getByRole('button', { name: /Close|닫기/ }).first().click()
await page.waitForTimeout(400)

/* unlock 2016 and open Safari */
const knob = page.locator('.phone-shadow').getByRole('button', { name: /Slide to unlock|밀어서 잠금/ }).first()
if (await knob.count()) {
  const b = await knob.boundingBox()
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2)
  await page.mouse.down()
  await page.mouse.move(b.x + b.width / 2 + 380, b.y + b.height / 2, { steps: 18 })
  await page.mouse.up()
  await page.waitForTimeout(800)
}
await page.getByRole('button', { name: /^(Safari)$/ }).first().click()
await page.waitForTimeout(1200)

const school = page.locator('.phone-shadow').getByRole('button', { name: /미드타운 고교 커뮤니티|Midtown High Community/ }).first()
const community = page.locator('.phone-shadow').getByRole('button', { name: /여러분의 커뮤니티|Your Community/ }).first()
ok('community card is live', await community.isVisible())
const sBox = await school.boundingBox()
const cBox = await community.boundingBox()
ok('community card sits under the school card', !!(sBox && cBox && cBox.y > sBox.y && cBox.y - (sBox.y + sBox.height) < 12))
await page.locator('.phone-shadow').screenshot({ path: `${out}/live-safari-home.png` })

await community.click()
await page.waitForTimeout(1500)
const boardText = await page.locator('.phone-shadow').innerText()
ok('live board shows the intro', /피터의 세계 속에서|posted as if they live/.test(boardText))
ok('live board shows the examples', /스파이더맨 지나가는 거|Spider-Man swinging past Queens/.test(boardText))
ok('live board reads the real DB', !/최신 글을 불러오지 못했어요|Couldn’t reach the board/.test(boardText))
await page.locator('.phone-shadow').screenshot({ path: `${out}/live-community.png` })

/* the translate endpoints are reachable from the live origin */
const tr = await page.evaluate(async () => {
  try {
    const r = await fetch(
      'https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=ko&dt=t&q=' + encodeURIComponent('hello world'),
    )
    if (!r.ok) return { ok: false, status: r.status }
    const d = await r.json()
    return { ok: true, text: d[0][0][0] }
  } catch (e) {
    return { ok: false, error: String(e) }
  }
})
ok('translation endpoint answers from the live site', tr.ok, JSON.stringify(tr))

const unexpected = bad.filter((u) => !u.includes('translate.googleapis.com'))
ok('no failed requests', unexpected.length === 0, unexpected.slice(0, 4).join(' | '))

await browser.close()
const failed = results.filter((r) => !r.pass)
console.log(`\n${results.length - failed.length}/${results.length} live checks passed`)
if (failed.length) process.exitCode = 1
