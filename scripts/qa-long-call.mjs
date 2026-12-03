import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

/* Verifies that a long call script is fully readable and scrollable in every
   era (2016 / 2024 / 2030), in the fitted and the zoomed-up view, with a real
   wheel scroll like a reader would do.
   usage: node scripts/qa-long-call.mjs [outdir] */

const root = path.resolve('dist')
const out = path.resolve(process.argv[2] || 'verify-call-long')
fs.mkdirSync(out, { recursive: true })

const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.mp4': 'video/mp4', '.wav': 'audio/wav', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' }
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0])
  if (p.startsWith('/peter-parker-phone/')) p = p.slice('/peter-parker-phone'.length)
  if (p === '/') p = '/index.html'
  const f = path.join(root, p)
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return }
  res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' })
  fs.createReadStream(f).pipe(res)
})
await new Promise((r) => server.listen(4197, '127.0.0.1', r))

const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'] })
const errors = []
const results = []

async function boot(page) {
  await page.goto('http://127.0.0.1:4197/peter-parker-phone/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(700)
  const slide = page.getByRole('button', { name: /unlock|잠금/ }).first()
  await slide.waitFor({ timeout: 20000 })
  await slide.focus()
  await page.keyboard.press('Enter')
  await page.waitForTimeout(1100)
}

async function era(page, y) {
  if (y === '2016') return
  await page.getByRole('button', { name: /2016 · Autumn|2016/ }).first().click()
  await page.waitForTimeout(400)
  await page.getByRole('button', { name: new RegExp('^' + y) }).first().click()
  await page.waitForTimeout(1200)
  await page.getByRole('button', { name: /Skip|건너뛰기/ }).first().click({ timeout: 6000 }).catch(() => {})
  const slide = page.getByRole('button', { name: /unlock|잠금/ }).first()
  await slide.waitFor({ timeout: 30000 })
  await page.waitForTimeout(600)
  await slide.focus()
  await page.keyboard.press('Enter')
  await page.waitForTimeout(1400)
}

const probe = (page) => page.evaluate(() => {
  const screen = document.querySelector('.era-2016, .era-2024, .era-2030')
  const sb = screen && screen.getBoundingClientRect()
  const box = document.querySelector('[role="region"]')
  const bb = box && box.getBoundingClientRect()
  const inner = box && box.children.length === 1 && box.children[0].children.length > 1 ? box.children[0] : box
  const cues = inner ? Array.from(inner.children) : []
  const clipped = cues.filter((c) => c.scrollHeight > c.clientHeight + 1).length
  const endCall = Array.from(document.querySelectorAll('button')).find((b) => /End call|통화 종료/.test(b.getAttribute('aria-label') || b.textContent || ''))
  const eb = endCall && endCall.getBoundingClientRect()
  const visible = cues.filter((c) => {
    const r = c.getBoundingClientRect()
    return r.bottom > bb.top + 2 && r.top < bb.bottom - 2
  })
  return {
    screen: sb && { top: Math.round(sb.top), bottom: Math.round(sb.bottom), h: Math.round(sb.height) },
    box: bb && {
      top: Math.round(bb.top),
      bottom: Math.round(bb.bottom),
      h: Math.round(bb.height),
      clientH: box.clientHeight,
      scrollH: box.scrollHeight,
      scrollTop: Math.round(box.scrollTop),
      overflowY: getComputedStyle(box).overflowY,
    },
    cueCount: cues.length,
    cuesClipped: clipped,
    firstCueTop: cues.length ? Math.round(cues[0].getBoundingClientRect().top) : null,
    lastCueBottom: cues.length ? Math.round(cues[cues.length - 1].getBoundingClientRect().bottom) : null,
    visibleCues: visible.map((c) => c.innerText.split('\n').slice(0, 2).join(' / ')).slice(0, 4),
    endCall: eb && { top: Math.round(eb.top), bottom: Math.round(eb.bottom) },
  }
})

const cases = [
  { era: '2016', entry: /Stop falling over Liz/, label: '2016-stop-liz-8cues' },
  { era: '2016', entry: /Turning into a spider/, label: '2016-ned-spider-118char' },
  { era: '2024', entry: /Two churros for info/, label: '2024-churros-6cues' },
  { era: '2030', entry: /44th pursuit|DeWolff|Radio/, label: '2030-dewolff-9cues' },
]

async function wheelToBottom(page) {
  const box = page.locator('[role="region"]')
  const bb = await box.boundingBox()
  if (!bb) return null
  await page.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2)
  for (let i = 0; i < 4; i++) {
    await page.mouse.wheel(0, 700)
    await page.waitForTimeout(320)
  }
  await page.waitForTimeout(500)
  return page.evaluate(() => {
    const b = document.querySelector('[role="region"]')
    return { scrollTop: Math.round(b.scrollTop), max: Math.round(b.scrollHeight - b.clientHeight) }
  })
}

for (const zoom of [false, true]) {
  for (const c of cases) {
    const tag = `${c.label}-${zoom ? 'zoom' : 'fit'}${process.env.QA_LANG === 'ko' ? '-ko' : ''}`
    const page = await browser.newPage({ viewport: zoom ? { width: 480, height: 1000 } : { width: 1180, height: 1100 } })
    page.setDefaultTimeout(9000)
    page.on('pageerror', (e) => errors.push(`${tag}: ${e.message}`))
    try {
      await boot(page)
      await era(page, c.era)
      await page.getByRole('button', { name: /^(Phone)$/ }).first().click()
      await page.waitForTimeout(500)
      await page.getByRole('button', { name: c.entry }).first().click()
      await page.waitForTimeout(3200)
      if (process.env.QA_LANG === 'ko') {
        const t = page.locator('button[aria-pressed]').last()
        if ((await t.getAttribute('aria-pressed')) !== 'true') { await t.click(); await page.waitForTimeout(600) }
      }
      if (zoom) {
        await page.getByRole('button', { name: /Zoom in|기기 크게 보기/ }).first().click({ timeout: 5000 }).catch(() => {})
        await page.waitForTimeout(1000)
      }
      const top = await probe(page)
      await page.screenshot({ path: path.join(out, `${tag}-1-top.png`) })
      const moved = await wheelToBottom(page)
      const bottom = await probe(page)
      await page.screenshot({ path: path.join(out, `${tag}-2-bottom.png`) })
      results.push({
        tag,
        top,
        bottom,
        scrolled: moved,
        ok: {
          cueCount: top.cueCount,
          hasBox: !!top.box,
          scrollable: (moved?.max || 0) > 0 ? moved.scrollTop === moved.max : true,
          reachedBottom: bottom.lastCueBottom == null ? null : bottom.lastCueBottom <= bottom.box.bottom + 2,
          noClippedCue: top.cuesClipped === 0 && bottom.cuesClipped === 0,
          endCallOnScreen: bottom.endCall ? bottom.endCall.bottom <= bottom.screen.bottom + 1 : null,
        },
      })
    } catch (e) {
      results.push({ tag, error: String(e).slice(0, 400) })
      await page.screenshot({ path: path.join(out, `${tag}-error.png`) }).catch(() => {})
    } finally {
      await page.close()
    }
  }
}

await browser.close()
server.close()
console.log(JSON.stringify({ results, errors }, null, 2))
