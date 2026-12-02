import { chromium } from 'playwright'
const browser=await chromium.launch({args:['--no-sandbox','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required']})
const page=await browser.newPage({viewport:{width:1280,height:1100}})
const bad=[];page.on('response',r=>{if(r.status()>=400)bad.push(r.status()+' '+r.url())})
await page.goto('https://som9270.github.io/peter-parker-phone/',{waitUntil:'networkidle',timeout:60000});await page.waitForTimeout(700)
const k=page.getByRole('button',{name:/Slide to unlock/}).first();const b=await k.boundingBox();await page.mouse.move(b.x+b.width/2,b.y+b.height/2);await page.mouse.down();await page.mouse.move(b.x+b.width/2+330,b.y+b.height/2,{steps:12});await page.mouse.up();await page.waitForTimeout(800)
for(const d of ['0','8','1','0']) await page.getByRole('button',{name:d,exact:true}).click();await page.waitForTimeout(700)
// 2024 photos
await page.locator('header button[aria-haspopup="listbox"]').click();await page.waitForTimeout(300)
await page.locator('header').getByText('2024',{exact:true}).click();await page.waitForTimeout(1000)
const k2=page.getByRole('button',{name:/Slide to unlock/}).first(); if(await k2.count()){const b2=await k2.boundingBox();await page.mouse.move(b2.x+b2.width/2,b2.y+b2.height/2);await page.mouse.down();await page.mouse.move(b2.x+b2.width/2+330,b2.y+b2.height/2,{steps:12});await page.mouse.up();await page.waitForTimeout(800)}
if(await page.getByRole('button',{name:'5',exact:true}).count()){for(const d of ['0','8','1','0']) await page.getByRole('button',{name:d,exact:true}).click();await page.waitForTimeout(700)}
await page.getByRole('button',{name:/^(Photos|사진)$/}).first().click();await page.waitForTimeout(1000)
console.log('live 2024',await page.getByText(/items · 2024/).innerText())
console.log('BAD',[...new Set(bad)].slice(0,5))
await browser.close()
