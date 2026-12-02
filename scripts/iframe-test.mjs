import { chromium } from 'playwright'
const b = await chromium.launch({ args: ['--no-sandbox'] })
const p = await b.newPage({ viewport: { width: 500, height: 900 } })
const errs=[]; p.on('console',m=>{if(m.type()==='error')errs.push(m.text())})
await p.setContent('<style>html,body{margin:0}iframe{width:480px;height:880px;border:0}</style><iframe id="f" src="https://spideytracker.net/intl/kr/"></iframe>')
await p.waitForTimeout(5000)
const r = await p.evaluate(() => {
  const f = document.getElementById('f')
  const o = { contentDocument: !!f.contentDocument, cw: null, href: null, len: null, err: null }
  try { o.cw = !!f.contentWindow } catch (e) { o.err = e.message }
  try { o.href = f.contentWindow.location.href } catch (e) { o.href = 'THROW: ' + e.message }
  try { o.len = f.contentWindow.length } catch (e) { o.len = 'THROW: ' + e.message }
  return o
})
console.log(JSON.stringify(r, null, 2)); console.log('console errors:', errs)
await p.screenshot({ path: 'verify/iframe-direct.png' })
await b.close()
