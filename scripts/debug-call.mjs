import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { chromium } from 'playwright'
const root=path.resolve('dist'); const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css'}
const server=http.createServer((req,res)=>{let p=req.url.split('?')[0]; if(p==='/')p='/index.html'; const f=path.join(root,p); if(!fs.existsSync(f)){res.writeHead(404);res.end();return} res.writeHead(200,{'content-type':types[path.extname(f)]||'text/plain'}); fs.createReadStream(f).pipe(res)})
await new Promise(r=>server.listen(4173,'127.0.0.1',r))
const b=await chromium.launch({args:['--no-sandbox']}); const page=await b.newPage({viewport:{width:1280,height:1100}})
await page.goto('http://127.0.0.1:4173/',{waitUntil:'networkidle'})
// jump to 2030 via chips? must unlock 2016 first
await page.getByText('밀어서 잠금 해제').click(); await page.waitForTimeout(300)
for (const d of ['0','8','1','0']) await page.getByRole('button',{name:d,exact:true}).click()
await page.waitForTimeout(600)
await page.getByRole('button',{name:'2030',exact:false}).click()
await page.waitForTimeout(1000)
await page.getByText('TAP TO DECRYPT').click(); await page.waitForTimeout(300)
for (const d of ['0','8','1','0']) await page.getByRole('button',{name:d,exact:true}).click()
await page.waitForTimeout(800)
await page.getByRole('button',{name:'범죄 알림',exact:true}).click(); await page.waitForTimeout(500)
await page.getByText('SCAN POLICE BAND').click(); await page.waitForTimeout(3500)
await page.getByText('DEWOLFF 경위 연결').click(); await page.waitForTimeout(600)
await page.getByText('응답',{exact:true}).click(); await page.waitForTimeout(2000)
const info=await page.evaluate(()=>{
  const names=(x,y)=>document.elementsFromPoint(x,y).slice(0,12).map(e=>`${e.tagName}.${(e.className||'').toString().slice(0,28)}[z${getComputedStyle(e).zIndex}]`);
  const hit=document.elementsFromPoint(600,400).slice(0,8).map(e=>({tag:e.tagName,cls:(e.className||'').toString().slice(0,50),z:getComputedStyle(e).zIndex,bg:getComputedStyle(e).backgroundColor}))
  const live=[...document.querySelectorAll('*')].find(n=>n.children.length===0 && n.textContent.includes('LIVE SCANNER'))
  let chain=[]; let n=live; while(n && n!==document.body){chain.push({tag:n.tagName,cls:(n.className||'').toString().slice(0,40),z:getComputedStyle(n).zIndex,pos:getComputedStyle(n).position,bg:getComputedStyle(n).backgroundColor}); n=n.parentElement}
  const rootEl=[...document.querySelectorAll('div')].find(n=>n.textContent.includes('SYNCED CAPTIONS') && n.className.includes('z-[80]'))
  const appRoot=[...document.querySelectorAll('div')].find(n=>n.className.includes('absolute inset-0 flex flex-col overflow-hidden') && n.textContent.includes('POLICE SCANNER'))
  const rr=rootEl?rootEl.getBoundingClientRect():null
  const ar=appRoot?appRoot.getBoundingClientRect():null
  const hit2=document.elementsFromPoint(600,470).slice(0,5).map(e=>({tag:e.tagName,cls:(e.className||'').toString().slice(0,40)}))
  return {names400:names(600,400), names450:names(600,450), hit, hit2, callRect: rr?{x:rr.x,y:rr.y,w:rr.width,h:rr.height}:null, appRect: ar?{x:ar.x,y:ar.y,w:ar.width,h:ar.height}:null, sameParent: rootEl&&appRoot?rootEl.parentElement===appRoot.parentElement:null, parentCls: rootEl?rootEl.parentElement.className:null, callRoot: rootEl?{z:getComputedStyle(rootEl).zIndex}:null}
})
console.log(JSON.stringify(info,null,2))
await b.close(); server.close()
