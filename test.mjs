import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {globSync} from 'node:fs'
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']})
try{
const page=await browser.newPage({reducedMotion:'reduce'})
const errors=[]
page.on('pageerror',e=>errors.push(e.message))
page.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
page.setDefaultTimeout(3500)
for(const width of [360,1366]){
 await page.setViewportSize({width,height:850})
 for(const path of globSync('dist/**/index.html').map(p=>p.slice(4,-10))){
 await page.goto('http://localhost:4173'+path)
 await page.waitForSelector('h1')
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),path)
 if(width===360 && path.startsWith('/services/') && path!=='/services/'){
   const name=(await page.innerText('h1')).replace(/ repair$/, '')
   await page.click('.actions button')
   assert.equal(await page.inputValue('[name=Appliance]'),name,path)
   await page.click('.close')
 }
 if(path==='/')await page.screenshot({path:'/tmp/home'+width+'.png'})
 }
}
await page.setViewportSize({width:360,height:760})
await page.goto('http://localhost:4173/')
await page.locator('.location button').click()
await page.getByRole('option',{name:'Chennai'}).click()
await page.waitForSelector('.toast')
await page.locator('.actions button').click()
assert.equal(await page.inputValue('[name=Appliance]'),'')
await page.locator('form .picker button').first().click()
await page.screenshot({path:'/tmp/picker.png'})
await page.getByRole('option',{name:'Refrigerator'}).click()
await page.fill('[name=Brand]','Example')
await page.fill('textarea','Leak')
await page.click('form .btn')
await page.fill('[name=Name]','Test')
await page.fill('[name=Area]','Central')
await page.fill('[name=Time]','Tomorrow')
await page.click('form .btn')
assert.match(await page.innerText('pre'),/Chennai/)
assert.match(await page.innerText('pre'),/Refrigerator/)
await page.context().grantPermissions(['clipboard-write'])
await page.click('form .btn')
await page.waitForSelector('.finish')
await page.screenshot({path:'/tmp/thanks.png'})
await page.setViewportSize({width:1366,height:850})
await page.goto('http://localhost:4173/')
await page.waitForSelector('[aria-label=Play]')
await page.emulateMedia({reducedMotion:'no-preference'})
await page.reload()
await page.waitForTimeout(1650)
await page.screenshot({path:'/tmp/logu.png'})
await page.waitForSelector('img.current[src="/04e7.webp"]',{timeout:6500})
await page.click('[aria-label=Pause]')
await page.waitForTimeout(5200)
assert.equal(await page.locator('.current').getAttribute('src'),'/04e7.webp')
await page.click('[aria-label="Next repair"]')
await page.waitForSelector('img.current[src="/bc3a.webp"]')
assert.deepEqual(errors,[])
console.log('Passed')
}finally{await browser.close()}
