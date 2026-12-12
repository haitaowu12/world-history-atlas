import {objects} from '../dist/connected-objects.mjs';
import {photos} from '../dist/connected-photos.mjs';
import {pathToFileURL} from 'node:url';
import {mkdirSync} from 'node:fs';
import assert from 'node:assert/strict';
import {collections} from '../dist/connected-edition.mjs';
const {chromium}=await import(process.env.ATLAS_PLAYWRIGHT_PATH?pathToFileURL(process.env.ATLAS_PLAYWRIGHT_PATH).href:'playwright-core');
const b=await chromium.launch(process.env.ATLAS_CHROME_EXECUTABLE?{executablePath:process.env.ATLAS_CHROME_EXECUTABLE}:{channel:'chrome'});
try{
 const p=await b.newPage({viewport:{width:1280,height:960},offline:true});
 p.setDefaultTimeout(18000);
 const errors=[],external=[];
 p.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text().slice(0,220));});
 p.on('pageerror',e=>errors.push(e.message.slice(0,215)));
 p.on('request',r=>{if(r.url().startsWith('http'))external.push(r.url().slice(0,160))});
 await p.goto(new URL('../docs/Connected-World.html',import.meta.url).href);
 await p.waitForSelector('#cw-reader');
 const q=sel=>p.locator(sel);
 const click=sel=>q(sel).first().click();
 const out=process.env.ATLAS_BROWSER_OUTPUT;
 if(out)mkdirSync(out,{recursive:true});
 const shot=async name=>out&&p.screenshot({path:out+'/portable-'+name+'.jpg',quality:88});
 await shot('start');
 await click('#chronicle .cr-link');
 const chron=q('#cr-reader');
 assert.equal(await chron.locator('[data-match] option').count(),837);
 assert.equal(await chron.locator('[data-period]').count(),18);
 await click('[data-period=tang]');
 assert.equal(await chron.locator('[data-match] option').count(),113);
 await chron.locator('input').fill('怛罗斯');
 assert.ok(await chron.locator('[data-match] option').count()>0);
 await click('#cr-reader article>details>summary');
 assert.ok(await chron.locator('article a').count()>=2);
 await shot('chronicle');
 await chron.locator('input').fill('zz-no-such-match');
 await click('[data-clear]');
 assert.equal(await chron.locator('[data-match] option').count(),837);
 await chron.locator('input').fill('Three powerful houses');
 assert.equal(await chron.locator('[data-match]').inputValue(),'china-event-zhanguo-001');
 await click('#overlay>button');
 await click('[data-cw=next]');await click('[data-cw=phase][data-k="1"]');
 await click('[data-action=connected-map]');await p.waitForSelector('#overlay[open] svg');await p.keyboard.press('Escape');
 await click('[data-view=objects]');assert.equal(await q('.cw-piece').count(),2);
 await click('[data-view=map]');await click('[data-network-pin="0"] circle');
 await click('[data-view=evidence]');await click('[data-cw=answer]');await click('[data-cw=inspect]');
 await click('[data-cw=language]');await q('#cw-reader[lang^=zh]').waitFor();
 await p.setViewportSize({width:390,height:844});
 for(const c of collections){
  await q('[data-series]').selectOption(c.key);
  await q('#cw-reader[data-key='+c.key+']').waitFor();
  assert.equal(await q('.cw-rail button').count(),c.recordIds.length);
  if(c.key==='silver'){
   await click('[data-action=ming-places]');await p.waitForSelector('#ming-study');await click('[data-place="4"]');await click('#ms-place [data-id=pacific-kiln]');await p.waitForSelector('#overlay[open] svg.cw-art');await p.keyboard.press('Escape');
   await click('.cw-rail [data-k="6"]');await shot('silver');
  }
  if(c.key==='ideas')await shot('print');
  await click('[data-view=map]');assert.ok(await q('.cw-stage path').count());
  assert.ok(await q('body').evaluate(e=>e.scrollWidth<=innerWidth+1));
 }
 const decoded=new Set(),symbols=new Set();
 for(const [key,rows] of Object.entries(objects)){
  await q('[data-series]').selectOption(key);await click('[data-view=objects]');
  for(const [i,item] of rows.entries()){
   const id=item.url.split('/').at(-1);
   const side=await q('[data-piece="1"]').inputValue()===String(i)?1:0;
   await q('[data-piece="'+side+'"]').selectOption(String(i));
   const block=q('.cw-piece').nth(side);
   if(!item.photo){
    assert.equal(await block.locator('.cw-symbol').count(),1);
    assert.equal(await block.locator('img').count(),0);
    symbols.add(id);
    continue;
   }
   assert.deepEqual(await block.locator('img').evaluate(async image=>{
    await image.decode();
    return [image.naturalWidth,image.naturalHeight];
   }),[photos[id].width,photos[id].height]);
   decoded.add(id);
   if(i===0){
    await block.locator('.cw-thumbnail').click();
    await q('.cw-enlarge[open] img').evaluate(e=>e.decode());
    await click('.cw-enlarge header button');
    assert.ok(await q('.cw-enlarge .expanded').evaluate(e=>e.scrollWidth>e.clientWidth&&e.scrollHeight>e.clientHeight));
    await shot(key+'-zoom');
    await p.keyboard.press('Escape');await q('.cw-enlarge').waitFor({state:'detached'});
    assert.equal(await q('#cw-reader').count(),1);
   }
  }
 }
 assert.equal(decoded.size,35);assert.equal(symbols.size,7);
 await q('[data-series]').selectOption('planet');
 await click('[data-cw=stop][data-k="5"]');
 await click('[data-view=evidence]');
 await p.reload();
 await p.waitForSelector('#cw-reader[data-key=planet][lang^=zh]');
 assert.equal(await q('[data-cw=stop][aria-current=step]').getAttribute('data-k'),'5');
 assert.equal(await q('[data-view=evidence]').getAttribute('aria-pressed'),'true');
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
 console.log('PASS eight readings offline, 35 images decoded, 7 symbols, 3 zoom tests, no network requests');
}finally{await b.close();}
