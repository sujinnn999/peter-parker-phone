/* 방명록 + 여러분의 커뮤니티 — local checks against the built dist/.
   Supabase and both translation services are mocked here so the run leaves no
   rows in the real database; the live read is checked separately.

   Run: node scripts/check-guestbook-community.mjs
*/
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const root = path.resolve('dist')
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.mp4': 'video/mp4',
  '.mp3': 'audio/mpeg',
}
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0])
  /* the deploy build is made with VITE_BASE=/peter-parker-phone/ */
  if (p.startsWith('/peter-parker-phone/')) p = p.slice('/peter-parker-phone'.length)
  if (p === '/') p = '/index.html'
  const file = path.join(root, p)
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404)
    res.end('not found')
    return
  }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' })
  fs.createReadStream(file).pipe(res)
})
await new Promise((r) => server.listen(4174, '127.0.0.1', r))

const out = 'verify15'
fs.mkdirSync(out, { recursive: true })

const now = Date.now()
const iso = (min) => new Date(now - min * 60000).toISOString()

const GB = [
  { id: 11, author: '퀸즈주민', message: '방금 퀸즈에서 스파이더맨 지나가는 거 봤는데 진짜 맞냐?', era: '2024', created_at: iso(12) },
  { id: 12, author: 'ned_fan', message: 'The suit voicemail broke me. Best fan phone ever.', era: null, created_at: iso(180) },
]
/* one post per timeline (2030 has two) — the board must show only the active one */
let POSTS = [
  {
    id: 21,
    author: '@webhead',
    title: '스타크 인턴십 합격한 사람 후기 좀',
    body: '면접에서 뭘 물어보는지 궁금함.\n피터 파커도 붙었다던데, 진짜인가?',
    era: '2016',
    created_at: iso(30),
  },
  {
    id: 23,
    author: 'returned_oct',
    title: '5년 만에 돌아왔는데 다들 어디 감?',
    body: '10월에 돌아오니까 반이 반이 모르는 얼굴임. 나만 이상한가.',
    era: '2024',
    created_at: iso(120),
  },
  {
    id: 22,
    author: 'queenslocal',
    title: 'Anyone else see the guy on the 7 train?',
    body: 'He swung over the tracks at 71st. I have video.',
    era: '2030',
    created_at: iso(300),
  },
  {
    id: 24,
    author: 'bugle_reader',
    title: 'Daily Bugle가 또 스파이디 기사 냈네',
    body: '댓글창이 난리남. 이번엔 진짜인가?',
    era: '2030',
    created_at: iso(240),
  },
]
const COMMENTS = [
  { id: 31, post_id: 21, author: 'betty', body: '나도 궁금함 ㅋㅋ 합격하면 알려줘', created_at: iso(20) },
]

let nextId = 900
const sent = []
const json = (route, body, status = 200) =>
  route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) })

const mockSupabase = async (page) => {
  await page.route('https://kplxmmmqnmqgkdvdgqme.supabase.co/**', async (route) => {
    const req = route.request()
    const url = new URL(req.url())
    const table = url.pathname.split('/').pop()
    if (req.method() === 'POST') {
      const body = JSON.parse(req.postData() || '{}')
      sent.push({ table, body })
      nextId += 1
      if (table === 'guestbook') {
        return json(route, [{ id: nextId, ...body, created_at: new Date().toISOString() }], 201)
      }
      if (table === 'community_posts') {
        /* remember the new row so later lists and counts include it, like the real table */
        const row = { id: nextId, ...body, created_at: new Date().toISOString() }
        POSTS = [row, ...POSTS]
        return json(route, [row], 201)
      }
      return json(route, [{ id: nextId, ...body, created_at: new Date().toISOString() }], 201)
    }
    if (table === 'guestbook') return json(route, GB)
    /* count=exact request from the Safari card: answer with the era-filtered number */
    if (table === 'community_posts' && url.searchParams.get('select') === 'id') {
      const eraEq = url.searchParams.get('era') || ''
      const or = url.searchParams.get('or') || ''
      let rows = POSTS
      if (eraEq) rows = POSTS.filter((p) => p.era === eraEq.replace('eq.', ''))
      else if (or) rows = POSTS.filter((p) => (p.era || '2016') === '2016')
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        headers: {
          'content-range': rows.length === 0 ? '*/0' : `0-0/${rows.length}`,
          'access-control-expose-headers': 'content-range',
        },
        body: JSON.stringify(rows.slice(0, 1)),
      })
    }
    if (table === 'community_posts') return json(route, POSTS)
    if (table === 'community_comments') return json(route, COMMENTS)
    return json(route, [])
  })
}

const mockTranslate = async (page) => {
  await page.route('https://translate.googleapis.com/**', async (route) => {
    const q = new URL(route.request().url()).searchParams.get('q') || ''
    /* this one forces the MyMemory fallback */
    if (q.includes('퀸즈')) return route.fulfill({ status: 500, body: 'nope' })
    return json(route, [[[`GOOG:${q}`, q, null, null, 10]], null, 'ko'])
  })
  await page.route('https://api.mymemory.translated.net/**', async (route) => {
    const q = new URL(route.request().url()).searchParams.get('q') || ''
    return json(route, {
      responseStatus: 200,
      responseData: { translatedText: `MYM:${q}`, match: 1 },
    })
  })
}

const results = []
const ok = (name, cond, extra = '') => {
  results.push({ name, pass: !!cond, extra })
  console.log(`${cond ? 'PASS' : 'FAIL'} ${name}${extra ? ` — ${extra}` : ''}`)
}

const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] })
const page = await browser.newPage({ viewport: { width: 1280, height: 1100 }, deviceScaleFactor: 1 })
const consoleErrors = []
page.on('console', (m) => {
  if (m.type() === 'error') consoleErrors.push(m.text())
})
const failedResponses = []
page.on('response', (r) => {
  if (r.status() >= 400) failedResponses.push(`${r.status()} ${r.url()}`)
})
page.on('pageerror', (e) => consoleErrors.push(`pageerror: ${e.message}`))

await mockSupabase(page)
await mockTranslate(page)

const device = () => page.locator('.phone-shadow').first()
const shot = async (name) => {
  await page.screenshot({ path: `${out}/${name}.png` })
  console.log('shot', name)
}
const deviceShot = async (name) => {
  await device().screenshot({ path: `${out}/${name}.png` })
  console.log('shot', name)
}
const unlock = async () => {
  await page.waitForTimeout(400)
  const knob = page.locator('.phone-shadow').getByRole('button', { name: /Slide to unlock|밀어서 잠금/ }).first()
  if (await knob.count()) {
    const b = await knob.boundingBox()
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2)
    await page.mouse.down()
    await page.mouse.move(b.x + b.width / 2 + 380, b.y + b.height / 2, { steps: 18 })
    await page.mouse.up()
    await page.waitForTimeout(800)
    return
  }
  const tap = page
    .locator('.phone-shadow')
    .getByRole('button', { name: /Tap to unlock|Swipe up to unlock|탭해서 잠금 해제|밀어 올려 잠금 해제/ })
    .first()
  if (await tap.count()) {
    await tap.click().catch(() => {})
    await page.waitForTimeout(800)
  }
}

await page.goto('http://127.0.0.1:4174/', { waitUntil: 'networkidle' })
await page.waitForTimeout(700)

/* ------------------------------------------------------------------ guestbook */
const gbButton = page.getByRole('button', { name: /Guestbook|방명록/ }).first()
ok('header guestbook button is visible', await gbButton.isVisible())
await gbButton.click()
await page.waitForTimeout(500)
ok('guestbook lists notes from the DB', await page.getByText('퀸즈주민').first().isVisible())
ok('guestbook form is present', await page.getByRole('button', { name: 'Post note' }).isVisible())
await shot('guestbook-en')

/* switch the drawer to Korean */
await page.locator('[role="dialog"]').getByRole('button', { name: /A ⇄ 가|가 ⇄ A/ }).click()
await page.waitForTimeout(300)
ok('guestbook follows the Korean toggle', await page.getByText('피터의 폰을 구경하고 가는 길에 한마디 남겨 주세요.').isVisible())
await shot('guestbook-ko')

/* validation */
await page.getByRole('button', { name: '등록', exact: true }).click()
await page.waitForTimeout(250)
ok('empty nickname is refused', await page.getByText('닉네임을 적어 주세요.').isVisible())
ok('empty note is refused', await page.getByText('남길 한마디를 적어 주세요.').isVisible())
await shot('guestbook-validation')

/* submit */
await page.getByPlaceholder('닉네임 (최대 30자)').fill('웹헤드')
await page.getByPlaceholder('피터의 폰을 구경한 소감은 어땠나요?').fill('방금 퀸즈에서 스파이더맨 봤어요. 이 폰 진짜 미쳤다…')
await page.getByRole('button', { name: '2024', exact: true }).click()
await page.getByRole('button', { name: '등록', exact: true }).click()
await page.waitForTimeout(600)
ok('submitted note shows thanks', await page.getByText('남겨 주셔서 고마워요! 방명록에 올라갔어요.').isVisible())
ok('submitted note lands at the top', await page.getByText('웹헤드').first().isVisible())
const firstEntryText = await page.locator('[role="dialog"] ul > li').first().innerText()
ok('new note rendered above the older ones', /웹헤드/.test(firstEntryText))
const gbSent = sent.find((x) => x.table === 'guestbook')
ok(
  'guestbook POST carries the right columns',
  !!(gbSent && gbSent.body.author === '웹헤드' && gbSent.body.message && gbSent.body.era === '2024'),
  JSON.stringify(gbSent && gbSent.body),
)

/* translate: Korean → English, google forced down → MyMemory */
await page.locator('[role="dialog"] ul > li').first().getByRole('button', { name: '영어로 번역' }).click()
await page.waitForTimeout(700)
const translated = await page.locator('[role="dialog"] ul > li').first().innerText()
ok('guestbook note translates via the fallback service', translated.includes('MYM:'), translated.split('\n').slice(-2).join(' / '))
await shot('guestbook-posted')

await page.getByRole('button', { name: '닫기' }).first().click()
await page.waitForTimeout(300)

/* mobile sheet */
await page.setViewportSize({ width: 390, height: 844 })
await page.waitForTimeout(500)
await page.getByRole('button', { name: /Guestbook|방명록/ }).first().click()
await page.waitForTimeout(500)
await shot('guestbook-mobile')
const sheetBox = await page.locator('[role="dialog"] > div').last().boundingBox()
ok('mobile drawer sits at the bottom edge', sheetBox && Math.abs(sheetBox.y + sheetBox.height - 844) < 4, JSON.stringify(sheetBox))
await page.getByRole('button', { name: '닫기' }).first().click()
await page.setViewportSize({ width: 1280, height: 1100 })
await page.waitForTimeout(500)

/* --------------------------------------------------------- community: 2016 */
const phone = page.locator('.phone-shadow')
const boardText = () => phone.innerText()
const backToSafari = async () => {
  /* the app bar names its back button by the title on 2016, “Back”/“뒤로” on 2024 and 2030 */
  const byTitle = phone.getByRole('button', { name: /^여러분의 커뮤니티/ })
  if (await byTitle.count()) await byTitle.first().click()
  else await phone.getByRole('button', { name: /^(Back|뒤로)$/ }).first().click()
  await page.waitForTimeout(600)
}
const switchEra = async (target) => {
  await page.locator('header button[aria-haspopup="listbox"]').first().click()
  await page.waitForTimeout(300)
  await page.locator('header').getByRole('button', { name: new RegExp(`^${target}`) }).first().click()
  await page.waitForTimeout(1800)
  await phone
    .getByRole('button', { name: /Slide to unlock|Tap to unlock|Swipe up to unlock|밀어서 잠금|탭해서 잠금 해제|밀어 올려 잠금 해제/ })
    .first()
    .waitFor({ timeout: 25000 })
    .catch(() => {})
  await unlock()
  await page.waitForTimeout(600)
  await page.getByRole('button', { name: 'Safari', exact: true }).first().click()
  await page.waitForTimeout(900)
}
const openCommunity = async () => {
  await phone.getByRole('button', { name: /여러분의 커뮤니티|Your Community/ }).first().click()
  await page.waitForTimeout(900)
}

await unlock()
await page.getByRole('button', { name: 'Safari', exact: true }).first().click()
await page.waitForTimeout(600)

const school = phone.getByRole('button', { name: /미드타운 고교 커뮤니티|Midtown High Community/ }).first()
const community = phone.getByRole('button', { name: /여러분의 커뮤니티|Your Community/ }).first()
ok('school community card exists', await school.isVisible())
ok('community card exists', await community.isVisible())
const sBox = await school.boundingBox()
const cBox = await community.boundingBox()
ok('community card sits right below the school card', cBox && sBox && cBox.y > sBox.y && cBox.y - (sBox.y + sBox.height) < 12)
const badge16 = (await community.locator('span.rounded-full').last().innerText()).trim()
ok('Safari card counts only the 2016 timeline', badge16 === '1', `badge=${badge16}`)
await deviceShot('safari-home-2016')

await openCommunity()
let t = await boardText()
ok('2016 intro names the timeline', t.includes('이 2016년 폰을 구경한 사람들이'))
ok('2016 timeline band is shown', t.includes('2016 · 10학년') && t.includes('이 타임라인 글만'))
ok('2016 post count is this timeline’s', t.includes('2016 글 1개'), t.split('\n').slice(0, 8).join(' | '))
ok('2016 post is listed', t.includes('@webhead'))
ok('2024 post is hidden on the 2016 phone', !t.includes('5년 만에 돌아왔는데'))
ok('2030 posts are hidden on the 2016 phone', !t.includes('7 train') && !t.includes('Daily Bugle가 또 스파이디'))
ok('2016 examples are shown', t.includes('스타크 인턴십 합격한 사람 후기 좀'))
await deviceShot('community-2016-ko')

/* EN copy */
await phone.getByRole('button', { name: /A ⇄ 가|가 ⇄ A/ }).first().click()
await page.waitForTimeout(500)
t = await boardText()
ok('English intro names the timeline', t.includes('peeked at this phone in 2016'))
ok('English count names the timeline', t.includes('1 post in 2016'))
ok('English band says this timeline only', t.includes('2016 · Sophomore') && t.includes('this timeline only'))
ok('English examples stay on the 2016 timeline', t.includes('Anyone hear back from the Stark Internship?'))
ok('other timelines stay hidden in English too', !t.includes('5년 만에 돌아왔는데'))
await deviceShot('community-2016-en')
await phone.getByRole('button', { name: /A ⇄ 가|가 ⇄ A/ }).first().click()
await page.waitForTimeout(400)

/* write from 2016 */
await phone.getByRole('button', { name: '작성하기', exact: true }).click()
await page.waitForTimeout(500)
ok('compose form opens', await page.getByPlaceholder('예) 방금 퀸즈에서 스파이더맨 봤는데').isVisible())
t = await boardText()
ok('compose form pins the active timeline', t.includes('2016 타임라인에 올라가고'))
ok('compose form has no era picker to switch timelines', (await phone.getByRole('button', { name: /^(2016|2024|2030)$/ }).count()) === 0)
await deviceShot('community-2016-write')
await page.getByRole('button', { name: '등록', exact: true }).click()
await page.waitForTimeout(400)
ok('empty post is refused', await page.getByText('제목을 적어 주세요.').isVisible())
await page.getByPlaceholder('예) 퀸즈주민, @webhead').fill('피터팬')
await page.getByPlaceholder('예) 방금 퀸즈에서 스파이더맨 봤는데').fill('스타크 인턴십 면접 수기 남겨요')
await page.getByPlaceholder('세계관 속에서 하고 싶은 말을 적어 주세요. 댓글로 서로 답장할 수 있어요.').fill(
  '면접관이 스파이더맨에 대해 물어봤는데 대답을 못 했어요.\n떨어졌나 봅니다. 그래도 피터 파커는 붙었다고 하더라고요.',
)
await page.getByRole('button', { name: '등록', exact: true }).click()
await page.waitForTimeout(800)
t = await boardText()
ok('composed post appears in the 2016 list', t.includes('스타크 인턴십 면접 수기 남겨요'))
ok('post success note is shown', t.includes('글이 올라갔어요'))
ok('2016 count grew by one post', t.includes('2016 글 2개'))
const pSent = sent.find((x) => x.table === 'community_posts')
ok(
  'post from the 2016 phone is saved with era 2016',
  !!(pSent && pSent.body.author === '피터팬' && pSent.body.title && pSent.body.body && pSent.body.era === '2016'),
  JSON.stringify(pSent && pSent.body),
)
await deviceShot('community-2016-after-post')

/* open + comment */
await phone.getByRole('button', { name: /스타크 인턴십 면접 수기 남겨요/ }).first().click()
await page.waitForTimeout(600)
ok('post body is shown', (await boardText()).includes('대답을 못 했어요.'))
await page.getByPlaceholder('닉네임', { exact: true }).fill('네드')
await page.getByPlaceholder('댓글로 답장해 주세요.').fill('나도 면접 봤는데 완전 어려웠음 ㅠㅠ')
await page.getByRole('button', { name: '댓글 등록' }).click()
await page.waitForTimeout(700)
t = await boardText()
ok('comment is added to the post', t.includes('나도 면접 봤는데 완전 어려웠음'))
ok('comment success note is shown', t.includes('댓글이 올라갔어요.'))
const cSent = sent.find((x) => x.table === 'community_comments')
ok(
  'comment POST carries the right columns',
  !!(cSent && cSent.body.author === '네드' && cSent.body.body && typeof cSent.body.post_id === 'number'),
  JSON.stringify(cSent && cSent.body),
)

/* translation on the post title (google mock) */
await phone.getByRole('button', { name: '영어로 번역' }).first().click()
await page.waitForTimeout(800)
ok('post translates through the first service', (await boardText()).includes('GOOG:스타크 인턴십 면접 수기 남겨요'))
await deviceShot('community-2016-post')

await backToSafari()

/* --------------------------------------------------------- community: 2024 */
await switchEra('2024')
const c24 = phone.getByRole('button', { name: /여러분의 커뮤니티|Your Community/ }).first()
ok('2024 Safari has a community entry', await c24.isVisible())
await c24.click()
await page.waitForTimeout(900)
t = await boardText()
ok('2024 timeline band is shown', t.includes('2024 · 블립 이후') && t.includes('이 타임라인 글만'))
ok('2024 post count is this timeline’s', t.includes('2024 글 1개'), t.split('\n').slice(0, 8).join(' | '))
ok('2024 post is listed', t.includes('5년 만에 돌아왔는데'))
ok('2016 posts are hidden on the 2024 phone', !t.includes('@webhead') && !t.includes('피터팬'))
ok('2030 posts are hidden on the 2024 phone', !t.includes('7 train') && !t.includes('Daily Bugle가 또 스파이디'))
ok('2024 examples are shown', t.includes('블립 때 5년 순간이동한 기분인 사람 나뿐인가'))
await deviceShot('community-2024-list')

/* empty state for a timeline without posts */
POSTS = POSTS.filter((p) => p.id !== 23)
await phone.getByRole('button', { name: '새로고침' }).first().click()
await page.waitForTimeout(900)
t = await boardText()
ok('an empty timeline says so', t.includes('2024 타임라인엔 아직 글이 없어요'), t.split('\n').slice(0, 10).join(' | '))
ok('empty timeline counts zero', t.includes('2024 글 0개'))
ok('empty timeline hides other timelines’ posts', !t.includes('@webhead') && !t.includes('5년 만에 돌아왔는데'))
await deviceShot('community-2024-empty')

/* write from 2024 */
await phone.getByRole('button', { name: '첫 글 쓰기', exact: true }).click()
await page.waitForTimeout(500)
t = await boardText()
ok('2024 compose form pins the 2024 timeline', t.includes('2024 타임라인에 올라가고'))
await page.getByPlaceholder('예) 퀸즈주민, @webhead').fill('돌아온사람')
await page.getByPlaceholder('예) 방금 퀸즈에서 스파이더맨 봤는데').fill('10월에 돌아왔는데 아무도 날 모름')
await page.getByPlaceholder('세계관 속에서 하고 싶은 말을 적어 주세요. 댓글로 서로 답장할 수 있어요.').fill(
  '블립 때 5년이 그냥 사라진 기분. 미드타운에 돌아왔더니 반이 다 바뀌어 있음.',
)
await page.getByRole('button', { name: '등록', exact: true }).click()
await page.waitForTimeout(800)
t = await boardText()
ok('2024 post leaves the empty state', t.includes('10월에 돌아왔는데 아무도 날 모름') && !t.includes('2024 타임라인엔 아직 글이 없어요'))
ok('2024 count grew by one post', t.includes('2024 글 1개'))
const p24 = sent.filter((x) => x.table === 'community_posts').pop()
ok(
  'post from the 2024 phone is saved with era 2024',
  !!(p24 && p24.body.author === '돌아온사람' && p24.body.era === '2024'),
  JSON.stringify(p24 && p24.body),
)
await deviceShot('community-2024-after-post')
await backToSafari()

/* --------------------------------------------------------- community: 2030 */
await switchEra('2030')
const c30 = phone.getByRole('button', { name: /여러분의 커뮤니티|Your Community/ }).first()
ok('2030 Safari has a community entry', await c30.isVisible())
await deviceShot('safari-home-2030')
await c30.click()
await page.waitForTimeout(900)
t = await boardText()
ok('2030 timeline band is shown', t.includes('2030 · 스파이디') && t.includes('이 타임라인 글만'))
ok('2030 post count is this timeline’s', t.includes('2030 글 2개'), t.split('\n').slice(0, 8).join(' | '))
ok('2030 posts are listed', t.includes('7 train') && t.includes('Daily Bugle가 또 스파이디'))
ok('2016 posts are hidden on the 2030 phone', !t.includes('@webhead') && !t.includes('피터팬'))
ok('2024 posts are hidden on the 2030 phone', !t.includes('10월에 돌아왔는데 아무도 날 모름'))
ok('2030 examples are shown', t.includes('스파이디 트래커 새벽 3시에 울려서 잠 깼음'))
await deviceShot('community-2030-list')

/* English toggle still works on 2030 */
await phone.getByRole('button', { name: /A ⇄ 가|가 ⇄ A/ }).first().click()
await page.waitForTimeout(500)
t = await boardText()
ok('2030 English count names the timeline', t.includes('2 posts in 2030'))
ok('2030 English examples are shown', t.includes('Spidey tracker went off at 3 a.m.'))
await deviceShot('community-2030-en')
await phone.getByRole('button', { name: /A ⇄ 가|가 ⇄ A/ }).first().click()
await page.waitForTimeout(400)

/* write from 2030 */
await phone.getByRole('button', { name: '작성하기', exact: true }).click()
await page.waitForTimeout(500)
ok('2030 compose form pins the 2030 timeline', (await boardText()).includes('2030 타임라인에 올라가고'))
await page.getByPlaceholder('예) 퀸즈주민, @webhead').fill('새벽트래커')
await page.getByPlaceholder('예) 방금 퀸즈에서 스파이더맨 봤는데').fill('트래커가 새벽 3시에 울렸는데')
await page.getByPlaceholder('세계관 속에서 하고 싶은 말을 적어 주세요. 댓글로 서로 답장할 수 있어요.').fill(
  '창밖 보니까 진짜 지나가더라. 영상은 흔들려서 못 씀.',
)
await page.getByRole('button', { name: '등록', exact: true }).click()
await page.waitForTimeout(800)
t = await boardText()
ok('2030 post appears in the 2030 list', t.includes('트래커가 새벽 3시에 울렸는데'))
ok('2030 count grew by one post', t.includes('2030 글 3개'))
const p30 = sent.filter((x) => x.table === 'community_posts').pop()
ok(
  'post from the 2030 phone is saved with era 2030',
  !!(p30 && p30.body.author === '새벽트래커' && p30.body.era === '2030'),
  JSON.stringify(p30 && p30.body),
)
await deviceShot('community-2030-after-post')

/* each phone wrote to its own timeline, in order */
const allPosted = sent.filter((x) => x.table === 'community_posts').map((x) => `${x.body.era}:${x.body.author}`)
ok('each timeline wrote to its own era', allPosted.join(',') === '2016:피터팬,2024:돌아온사람,2030:새벽트래커', allPosted.join(','))

const unexpectedErrors = consoleErrors.filter((t) => !/Failed to load resource/.test(t))
ok('no unexpected console errors', unexpectedErrors.length === 0, unexpectedErrors.slice(0, 3).join(' | '))
const unexpectedResponses = failedResponses.filter((u) => !u.includes('translate.googleapis.com'))
ok('only the forced translation failure reached the network', unexpectedResponses.length === 0, unexpectedResponses.slice(0, 3).join(' | '))
await browser.close()
server.close()

const failed = results.filter((r) => !r.pass)
console.log(`\n${results.length - failed.length}/${results.length} checks passed`)
if (failed.length) {
  console.log('failed:', failed.map((f) => f.name).join(', '))
  process.exitCode = 1
}
