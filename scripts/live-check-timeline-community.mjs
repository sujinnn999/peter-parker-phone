/* Live check — 여러분의 커뮤니티가 타임라인별로 나뉘어 보이는지 실제 사이트에서 확인한다.
   읽기만 한다(글쓰기·댓글 없음 → DB에 아무것도 쓰지 않음). 스크린샷은 verify15/에 남긴다.

   Run: node scripts/live-check-timeline-community.mjs
*/
import fs from 'node:fs'
import { chromium } from 'playwright'

const LIVE = 'https://sujinnn999.github.io/peter-parker-phone/?v=timeline'
const out = 'verify15'
fs.mkdirSync(out, { recursive: true })

const results = []
const ok = (name, cond, extra = '') => {
  results.push({ name, pass: !!cond, extra })
  console.log(`${cond ? 'PASS' : 'FAIL'} ${name}${extra ? ` — ${extra}` : ''}`)
}

const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] })
const page = await browser.newPage({ viewport: { width: 1280, height: 1100 }, deviceScaleFactor: 2 })
const phone = page.locator('.phone-shadow').first()
const unlock = async () => {
  await page.waitForTimeout(500)
  const knob = phone.getByRole('button', { name: /Slide to unlock|밀어서 잠금/ }).first()
  if (await knob.count()) {
    const b = await knob.boundingBox()
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2)
    await page.mouse.down()
    await page.mouse.move(b.x + b.width / 2 + 380, b.y + b.height / 2, { steps: 18 })
    await page.mouse.up()
    await page.waitForTimeout(900)
    return
  }
  const tap = phone
    .getByRole('button', { name: /Tap to unlock|Swipe up to unlock|탭해서 잠금 해제|밀어 올려 잠금 해제/ })
    .first()
  if (await tap.count()) {
    await tap.click().catch(() => {})
    await page.waitForTimeout(900)
  }
}
const shot = async (name) => {
  await phone.screenshot({ path: `${out}/${name}.png` })
  console.log('shot', name)
}
const backToSafari = async () => {
  const byTitle = phone.getByRole('button', { name: /^(여러분의 커뮤니티|Your Community)/ })
  if (await byTitle.count()) await byTitle.first().click()
  else await phone.getByRole('button', { name: /^(Back|뒤로)$/ }).first().click()
  await page.waitForTimeout(700)
}
const switchEra = async (target) => {
  await page.locator('header button[aria-haspopup="listbox"]').first().click()
  await page.waitForTimeout(400)
  await page.locator('header').getByRole('button', { name: new RegExp(`^${target}`) }).first().click()
  await page.waitForTimeout(2200)
  await phone
    .getByRole('button', { name: /Slide to unlock|Tap to unlock|Swipe up to unlock|밀어서 잠금|탭해서 잠금 해제|밀어 올려 잠금 해제/ })
    .first()
    .waitFor({ timeout: 30000 })
    .catch(() => {})
  await unlock()
  await page.waitForTimeout(700)
  await page.getByRole('button', { name: 'Safari', exact: true }).first().click()
  await page.waitForTimeout(1000)
}
const openCommunity = async () => {
  await phone.getByRole('button', { name: /여러분의 커뮤니티|Your Community/ }).first().click()
  await page.waitForTimeout(1200)
}

await page.goto(LIVE, { waitUntil: 'networkidle' })
await page.waitForTimeout(1200)

/* 2016 */
await unlock()
await page.getByRole('button', { name: 'Safari', exact: true }).first().click()
await page.waitForTimeout(800)
await openCommunity()
let t = await phone.innerText()
ok('live 2016 English board names the timeline', t.includes('2016 · Sophomore') && t.includes('this timeline only'))
ok('live 2016 English board names its own count', /\d+ posts? in 2016/.test(t), (t.match(/\d+ posts? in 2016/) || [''])[0])
await shot('live-community-2016-en')
await phone.getByRole('button', { name: /A ⇄ 가|가 ⇄ A/ }).first().click()
await page.waitForTimeout(700)
t = await phone.innerText()
ok('live 2016 board shows the 2016 timeline band', t.includes('2016 · 10학년'))
ok('live 2016 board names its own count', /2016 글 \d+개/.test(t), (t.match(/2016 글 \d+개/) || [''])[0])
await shot('live-community-2016-ko')
await backToSafari()

/* 2030 */
await switchEra('2030')
await openCommunity()
t = await phone.innerText()
ok('live 2030 board shows the 2030 timeline band', t.includes('2030 · 스파이디'))
ok('live 2030 board names its own count', /2030 글 \d+개/.test(t), (t.match(/2030 글 \d+개/) || [''])[0])
await shot('live-community-2030-ko')
await backToSafari()

/* 2024 */
await switchEra('2024')
await openCommunity()
t = await phone.innerText()
ok('live 2024 board shows the 2024 timeline band', t.includes('2024 · 블립 이후'))
ok('live 2024 board names its own count', /2024 글 \d+개/.test(t), (t.match(/2024 글 \d+개/) || [''])[0])
await shot('live-community-2024-ko')

await browser.close()

const failed = results.filter((r) => !r.pass)
console.log(`\n${results.length - failed.length}/${results.length} live checks passed`)
if (failed.length) {
  console.log('failed:', failed.map((f) => f.name).join(', '))
  process.exitCode = 1
}
