import { chromium } from 'playwright'

const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] })
const page = await browser.newPage({ viewport: { width: 460, height: 980 } })
const errors = []
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message))
page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()) })
const out = 'verify9'

await page.goto('https://sujinnn999.github.io/peter-parker-phone/', { waitUntil: 'networkidle' })
await page.waitForTimeout(900)
const unlock = async () => {
  await page.getByRole('button', { name: /slide|unlock|잠금|슬라이드|밀어/i }).first().focus()
  await page.keyboard.press('Enter')
  await page.waitForTimeout(700)
}
const pickYear = async (y) => {
  await page.locator('[aria-haspopup="listbox"]').first().click()
  await page.waitForTimeout(250)
  await page.getByRole('button', { name: new RegExp('^' + y) }).first().click()
}
const deviceShot = async (n) => { await page.locator('.phone-shadow, .era-2016, .era-2024, .era-2030').first().screenshot({ path: `${out}/${n}.png` }).catch(async () => { await page.screenshot({ path: `${out}/${n}.png` }) }); }

await unlock()
// --- 2024 board
await pickYear('2024')
await page.waitForTimeout(900)
await page.getByRole('button', { name: /Skip|건너뛰기/ }).first().click({ timeout: 8000 }).catch(() => {})
await page.waitForTimeout(900)
await unlock()
await page.getByRole('button', { name: 'Safari' }).first().click()
await page.waitForTimeout(800)
await page.getByText('Midtown High Community').first().click()
await page.waitForTimeout(800)
await page.screenshot({ path: `${out}/live-board-2024.png` })
console.log('BOARD >>>', (await page.locator('.era-2024').first().innerText()).replace(/\n+/g, ' | ').slice(0, 500))
await page.getByText(/PETER PARKER FROM CHEM/i).first().click()
await page.waitForTimeout(700)
await page.screenshot({ path: `${out}/live-post-2024.png` })
console.log('POST >>>', (await page.locator('.era-2024').first().innerText()).replace(/\n+/g, ' | ').slice(0, 400))

// --- 2030 contacts + Frank
await page.goto('https://sujinnn999.github.io/peter-parker-phone/', { waitUntil: 'networkidle' })
await page.waitForTimeout(700)
await unlock()
await pickYear('2030')
await page.waitForTimeout(1200)
await unlock()
await page.getByRole('button', { name: /전화|Phone/ }).first().click()
await page.waitForTimeout(700)
await page.getByRole('button', { name: /Contacts|연락처/ }).first().click()
await page.waitForTimeout(500)
await page.screenshot({ path: `${out}/live-contacts-2030.png` })
console.log('CONTACTS >>>', (await page.locator('.era-2030').first().innerText()).replace(/\n+/g, ' | ').slice(0, 400))
await page.getByText('Frank Castle').first().click()
await page.waitForTimeout(1200)
await page.screenshot({ path: `${out}/live-calling-frank.png` })
console.log('CALL >>>', (await page.locator('.era-2030').first().innerText()).replace(/\n+/g, ' | ').slice(0, 300))

console.log('ERRORS', errors.length ? errors.join('\n') : 'none')
await browser.close()
