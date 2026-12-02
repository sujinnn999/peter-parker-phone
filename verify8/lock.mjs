import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'
const root = path.resolve('dist')
const types = { '.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.mp4':'video/mp4','.woff2':'font/woff2' }
const server = http.createServer((req,res)=>{let p=decodeURIComponent(req.url.split('?')[0]); if(p.startsWith('/peter-parker-phone/'))p=p.slice('/peter-parker-phone'.length); if(p==='/')p='/index.html'; const f=path.join(root,p); if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);res.end();return} res.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); fs.createReadStream(f).pipe(res)})
await new Promise(r=>server.listen(4198,'127.0.0.1',r))
const browser = await chromium.launch({args:['--no-sandbox','--disable-dev-shm-usage']})
const page = await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2})
page.setDefaultTimeout(6000)
const errs=[]; page.on('pageerror',e=>errs.push(e.message))
await page.goto('http://127.0.0.1:4198/peter-parker-phone/',{waitUntil:'networkidle'})
await page.waitForTimeout(400)
await page.getByRole('button',{name:/Slide to unlock/}).first().focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(600)
await page.locator('header button[aria-haspopup="listbox"]').first().click(); await page.waitForTimeout(250)
await page.getByRole('button',{name:/^2030/}).first().click(); await page.waitForTimeout(3000)
await page.screenshot({path:'verify8/lock-2030-en.png'})
await page.getByRole('button',{name:/A ⇄ 가/}).first().click(); await page.waitForTimeout(500)
await page.screenshot({path:'verify8/lock-2030-ko.png'})
// calendar entry
await page.getByRole('button',{name:/Swipe up to unlock|밀어 올려/}).first().focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(900)
await page.getByRole('button',{name:/^Calendar$|^캘린더$/}).first().click(); await page.waitForTimeout(700)
const cal = await page.evaluate(()=>{const sc=document.querySelector('.era-2030'); return /꽃 사다/.test(sc.innerText)||/Aunt May/.test(sc.innerText) ? 'FOUND:'+ (sc.innerText.match(/.{0,20}(꽃 사다|Aunt May).{0,20}/)||[''])[0] : 'missing'})
console.log('CALENDAR', cal)
await page.screenshot({path:'verify8/cal-2030.png'})
console.log('ERR', JSON.stringify(errs.slice(0,3)))
await browser.close(); server.close()
