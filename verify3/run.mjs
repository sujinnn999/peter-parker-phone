import { chromium } from 'playwright'

const URL = 'http://127.0.0.1:4199/'
const OUT = 'verify3'

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function dragUnlock(page) {
  await page.waitForSelector('button[aria-label="Slide to unlock"]', { timeout: 15000 })
  const knob = page.locator('button[aria-label="Slide to unlock"]').first()
  const box = await knob.boundingBox()
  if (!box) throw new Error('no knob box')
  const x0 = box.x + box.width / 2
  const y0 = box.y + box.height / 2
  // width of the track (parent)
  const track = await knob.evaluateHandle((el) => el.parentElement)
  const tb = await track.boundingBox()
  const span = tb.width - box.width - 12
  await page.mouse.move(x0, y0)
  await page.mouse.down()
  for (let i = 1; i <= 12; i += 1) {
    await page.mouse.move(x0 + (span * i) / 12, y0, { steps: 2 })
  }
  await page.mouse.up()
  await sleep(700)
}

async function passcode(page) {
  await page.waitForSelector('text=ENTER PASSCODE', { timeout: 8000 })
  for (const k of ['0', '8', '1', '0']) {
    await page.keyboard.press(k)
    await sleep(120)
  }
  await sleep(900)
}

async function run() {
  const browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 520, height: 1000 }, deviceScaleFactor: 2 })
  page.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE ERROR:', m.text()) })
  page.on('pageerror', (e) => console.log('PAGE ERROR:', e.message))
  await page.goto(URL, { waitUntil: 'networkidle' })
  await sleep(600)

  await page.screenshot({ path: `${OUT}/01-lock-2016.png` })
  // partial drag then release -> should spring back
  const knob = page.locator('button[aria-label="Slide to unlock"]').first()
  const b = await knob.boundingBox()
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2)
  await page.mouse.down()
  await page.mouse.move(b.x + b.width / 2 + 60, b.y + b.height / 2, { steps: 6 })
  await page.screenshot({ path: `${OUT}/02-lock-dragging.png` })
  await page.mouse.up()
  await sleep(500)
  const stillLocked = await page.locator('text=DRAG TO UNLOCK').count()
  console.log('after partial drag still locked:', stillLocked > 0)
  await page.screenshot({ path: `${OUT}/03-lock-springback.png` })

  await dragUnlock(page)
  await page.screenshot({ path: `${OUT}/04-keypad.png` })
  await passcode(page)
  await page.screenshot({ path: `${OUT}/05-home-2016.png` })

  // Notes
  await page.getByText('Notes', { exact: true }).first().click()
  await sleep(500)
  await page.screenshot({ path: `${OUT}/06-notes-list.png` })
  await page.getByText('WEB FLUID — v3', { exact: false }).first().click()
  await sleep(400)
  await page.screenshot({ path: `${OUT}/07-note-body.png` })
  await page.getByText('Notes', { exact: true }).first().click()
  await sleep(300)

  // back home then calendar
  await page.locator('button', { hasText: 'Notes' }).first().click().catch(() => {})
  await sleep(300)

  // use header year menu to go to 2024 later; first calendar 2016
  await page.getByText('Calendar', { exact: true }).first().click()
  await sleep(500)
  await page.screenshot({ path: `${OUT}/08-calendar-2016.png` })
  await page.locator('button', { hasText: 'Calendar' }).first().click()
  await sleep(400)

  // YouTube
  await page.getByText('YouTube', { exact: true }).first().click()
  await sleep(600)
  await page.locator('button:has-text("SPIDEY SIGHTING")').first().click()
  await sleep(900)
  await page.screenshot({ path: `${OUT}/09-youtube-player.png` })
  await page.locator('button', { hasText: 'YouTube' }).first().click()
  await sleep(400)

  // phone app
  await page.getByText('Phone', { exact: true }).first().click()
  await sleep(500)
  await page.screenshot({ path: `${OUT}/10-phone-recents.png` })
  await page.locator('button', { hasText: 'Phone' }).first().click()
  await sleep(400)

  // ---- 2024
  await page.getByText('2016', { exact: true }).first().click()
  await sleep(300)
  await page.getByText('2024', { exact: true }).first().click()
  await sleep(1400)
  await page.screenshot({ path: `${OUT}/11-lock-2024.png` })
  await dragUnlock(page)
  await passcode(page)
  await page.screenshot({ path: `${OUT}/12-home-2024.png` })

  await page.getByText('Messages', { exact: true }).first().click()
  await sleep(700)
  await page.screenshot({ path: `${OUT}/13-messages-list-2024.png` })
  await page.locator('button:has-text("Happy")').first().click()
  await sleep(900)
  await page.screenshot({ path: `${OUT}/14-messages-thread-2024.png` })
  await page.locator('button', { hasText: 'Messages' }).first().click()
  await sleep(400)
  await page.locator('button', { hasText: 'Messages' }).first().click()
  await sleep(400)

  // calendar 2024
  await page.getByText('Calendar', { exact: true }).first().click()
  await sleep(600)
  await page.screenshot({ path: `${OUT}/15-calendar-2024.png` })
  await page.locator('button', { hasText: 'Calendar' }).first().click()
  await sleep(400)

  // Korean toggle check on calendar
  await page.getByText('Calendar', { exact: true }).first().click()
  await sleep(400)
  await page.getByText('A ⇄ 가').first().click()
  await sleep(500)
  await page.screenshot({ path: `${OUT}/16-calendar-2024-ko.png` })
  await page.getByText('가 ⇄ A').first().click()
  await sleep(400)
  await page.locator('button', { hasText: 'Calendar' }).first().click()
  await sleep(400)

  // ---- 2030 notes + dispatch
  await page.getByText('2024', { exact: true }).first().click()
  await sleep(300)
  await page.getByText('2030', { exact: true }).first().click()
  await sleep(1500)
  await page.screenshot({ path: `${OUT}/17-lock-2030.png` })
  // fingerprint tap
  const fp = page.locator('button:has-text("TAP TO DECRYPT")').first()
  await fp.click()
  await sleep(600)
  await passcode(page)
  await page.screenshot({ path: `${OUT}/18-home-2030.png` })
  await page.getByText('Notes', { exact: true }).first().click()
  await sleep(600)
  await page.screenshot({ path: `${OUT}/19-notes-2030.png` })
  await page.getByText("DON'T FORGET", { exact: false }).first().click()
  await sleep(400)
  await page.screenshot({ path: `${OUT}/20-note-2030-body.png` })
  await page.locator('button', { hasText: 'Notes' }).first().click()
  await sleep(300)
  await page.locator('button', { hasText: 'Notes' }).first().click()
  await sleep(400)

  await page.getByText('Dispatch', { exact: true }).first().click()
  await sleep(700)
  await page.screenshot({ path: `${OUT}/21-dispatch-2030.png` })

  await browser.close()
  console.log('done')
}

run().catch((e) => {
  console.error('FAILED', e)
  process.exit(1)
})
