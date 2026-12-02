import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { chromium } from 'playwright'
const root=path.resolve('dist')
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.mp3':'audio/mpeg','.mp4':'video/mp4'}
const server=http.createServer((req,res)=>{let p=decodeURIComponent(req.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(root,p);if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);res.end();return}res.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res)})
await new Promise(r=>server.listen(4197,'127.0.0.1',r))
const browser=await chromium.launch({args:['--no-sandbox','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required']})
const page=await browser.newPage({viewport:{width:1280,height:1100}})
const errs=[],bad=[]
page.on('pageerror',e=>errs.push(e.message)); page.on('console',m=>{if(m.type()==='error')errs.push(m.text())})
page.on('response',r=>{if(r.status()>=400)bad.push(r.status()+' '+r.url())})
const unlock=async()=>{const k=page.getByRole('button',{name:/Slide to unlock/}).first();const b=await k.boundingBox();await page.mouse.move(b.x+b.width/2,b.y+b.height/2);await page.mouse.down();await page.mouse.move(b.x+b.width/2+330,b.y+b.height/2,{steps:12});await page.mouse.up();await page.waitForTimeout(800);for(const d of ['0','8','1','0']) await page.getByRole('button',{name:d,exact:true}).click();await page.waitForTimeout(700)}
await page.goto('http://127.0.0.1:4197/',{waitUntil:'networkidle'});await page.waitForTimeout(500);await unlock()
await page.getByRole('button',{name:/^(Photos|사진)$/}).first().click();await page.waitForTimeout(800)
console.log('2016 items',await page.getByText(/items · 2016/).innerText())
await page.getByRole('button',{name:/^(Back|뒤로)/}).first().click().catch(async()=>{await page.goto('http://127.0.0.1:4197/');await page.waitForTimeout(400);await unlock()})
await page.waitForTimeout(500)
await page.getByRole('button',{name:/^(iPod|음악)$/}).first().click();await page.waitForTimeout(600)
await page.getByText('Back In Black',{exact:false}).first().click();await page.waitForTimeout(2200)
console.log('music',JSON.stringify(await page.evaluate(()=>{const el=document.querySelector('audio');return el?{src:el.currentSrc.split('/').pop(),t:+el.currentTime.toFixed(1),dur:+el.duration.toFixed(1),paused:el.paused}:null})))
console.log('ERRORS',errs.length,errs.slice(0,3));console.log('BAD',[...new Set(bad)])
await browser.close();server.close()
