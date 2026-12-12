import {pathToFileURL} from 'node:url';
import {mkdirSync} from 'node:fs';
import assert from 'node:assert/strict';
import {collections} from '../dist/connected-edition.mjs';
const {chromium}=await import(process.env.ATLAS_PLAYWRIGHT_PATH?pathToFileURL(process.env.ATLAS_PLAYWRIGHT_PATH).href:'playwright-core');
const b=await chromium.launch(process.env.ATLAS_CHROME_EXECUTABLE?{executablePath:process.env.ATLAS_CHROME_EXECUTABLE}:{channel:'chrome'});
try{
 const p=await b.newPage({viewport:{width:1280,height:960},offline:true});
 p.setDefaultTimeout(7000);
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
 await shot('start');await click('[data-cw=next]');await click('[data-cw=phase][data-k="1"]');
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
 await click('[data-cw=stop][data-k="5"]');
 await click('[data-view=evidence]');
 await p.reload();
 await p.waitForSelector('#cw-reader[data-key=planet][lang^=zh]');
 assert.equal(await q('[data-cw=stop][aria-current=step]').getAttribute('data-k'),'5');
 assert.equal(await q('[data-view=evidence]').getAttribute('aria-pressed'),'true');
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
 console.log('PASS eight readings offline');
}finally{await b.close();}
