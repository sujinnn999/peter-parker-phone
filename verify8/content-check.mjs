import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const root = path.resolve('dist')
const types = { '.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.mp4':'video/mp4','.woff2':'font/woff2' }
const server = http.createServer((req,res)=>{let p=decodeURIComponent(req.url.split('?')[0]); if(p.startsWith('/peter-parker-phone/'))p=p.slice('/peter-parker-phone'.length); if(p==='/')p='/index.html'; const f=path.join(root,p); if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);res.end();return} res.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); fs.createReadStream(f).pipe(res)})
await new Promise(r=>server.listen(4196,'127.0.0.1',r))
const browser = await chromium.launch({args:['--no-sandbox','--disable-dev-shm-usage']})
const page = await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2})
page.setDefaultTimeout(5000)
const errors = []
page.on('pageerror',e=>errors.push(e.message))
page.on('console',m=>{ if(m.type()==='error') errors.push('console: '+m.text()) })
await page.goto('http://127.0.0.1:4196/peter-parker-phone/',{waitUntil:'networkidle'})
await page.waitForTimeout(400)
await page.getByRole('button',{name:/Slide to unlock/}).first().focus()
await page.keyboard.press('Enter'); await page.waitForTimeout(700)

/* 2030 AO3 */
await page.locator('header button[aria-haspopup="listbox"]').first().click()
await page.waitForTimeout(250)
await page.getByRole('button',{name:/^2030/}).first().click()
await page.waitForTimeout(3000)
const up = page.getByRole('button',{name:/Swipe up to unlock/})
if (await up.count()) { await up.first().focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(900) }
await page.getByRole('button',{name:/^Safari$/}).first().click()
await page.waitForTimeout(600)
await page.getByRole('button',{name:/Spider-Man and the Ten Mysterios/}).first().click()
await page.waitForTimeout(700)
await page.evaluate(()=>{const el=[...document.querySelectorAll('div')].find(d=>/thin-scroll/.test(d.className)); if(el) el.scrollTop = el.scrollHeight*0.55})
await page.waitForTimeout(300)
await page.screenshot({path:'verify8/2030-ao3-comments.png'})
const ao3 = await page.evaluate(()=>{
  const sc=document.querySelector('.era-2030'); const txt = sc ? sc.innerText : ''
  return { hasPeter:/PETER PARKER|Peter Parker/.test(txt), has16:/\b16\b|teenager/i.test(txt), commentUsers:(txt.match(/^\d+[K.]?\s*$/gm)||[]).length }
})
console.log('AO3', JSON.stringify(ao3))

/* back, English toggle check of tags */
await page.getByRole('button',{name:/Back|뒤로/}).first().click().catch(()=>{})
await page.waitForTimeout(400)

/* 2016 midtown board */
await page.locator('button[aria-label="Home"], button[aria-label="Home button"]').first().click().catch(()=>{})
await page.waitForTimeout(300)
await page.locator('header button[aria-haspopup="listbox"]').first().click()
await page.waitForTimeout(250)
await page.getByRole('button',{name:/^2016/}).first().click()
await page.waitForTimeout(2600)
const slide = page.getByRole('button',{name:/Slide to unlock/})
if (await slide.count()) { await slide.first().focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(900) }
await page.getByRole('button',{name:/^Safari$/}).first().click()
await page.waitForTimeout(600)
await page.getByRole('button',{name:/Midtown High Community/}).first().click()
await page.waitForTimeout(600)
await page.getByRole('button',{name:/Penis Parker/}).first().click()
await page.waitForTimeout(600)
await page.evaluate(()=>{const el=[...document.querySelectorAll('div')].find(d=>/thin-scroll/.test(d.className)); if(el) el.scrollTop = el.scrollHeight*0.6})
await page.waitForTimeout(300)
await page.screenshot({path:'verify8/2016-board-comments.png'})
console.log('ERRORS', JSON.stringify(errors.slice(0,5)))
await browser.close(); server.close()
