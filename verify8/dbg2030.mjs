import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'
const root = path.resolve('dist')
const types = { '.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.mp4':'video/mp4','.woff2':'font/woff2' }
const server = http.createServer((req,res)=>{let p=decodeURIComponent(req.url.split('?')[0]); if(p.startsWith('/peter-parker-phone/'))p=p.slice('/peter-parker-phone'.length); if(p==='/')p='/index.html'; const f=path.join(root,p); if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);res.end();return} res.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'}); fs.createReadStream(f).pipe(res)})
await new Promise(r=>server.listen(4195,'127.0.0.1',r))
const browser = await chromium.launch({args:['--no-sandbox','--disable-dev-shm-usage']})
const page = await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2})
page.setDefaultTimeout(4000)
await page.goto('http://127.0.0.1:4195/peter-parker-phone/',{waitUntil:'networkidle'})
await page.waitForTimeout(400)
await page.getByRole('button',{name:/Slide to unlock/}).first().focus()
await page.keyboard.press('Enter'); await page.waitForTimeout(700)
await page.locator('header button[aria-haspopup="listbox"]').first().click(); await page.waitForTimeout(300)
await page.screenshot({path:'verify8/dbg-menu.png'})
await page.getByRole('button',{name:/^2030/}).first().click(); await page.waitForTimeout(1200)
await page.screenshot({path:'verify8/dbg-2030-mid.png'})
await page.waitForTimeout(2600)
await page.screenshot({path:'verify8/dbg-2030-after.png'})
console.log('slide count', await page.getByRole('button',{name:/Slide to unlock/}).count())
console.log('unlock buttons', await page.getByRole('button',{name:/unlock|Unlock/}).count())
const names = await page.evaluate(()=>[...document.querySelectorAll('button[aria-label]')].map(b=>b.getAttribute('aria-label')).slice(0,40))
console.log(JSON.stringify(names))
await browser.close(); server.close()
