// Run against the same local server and browser as browser-acceptance.mjs.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdirSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {scenes} from '../dist/field-guide.mjs';
import {fieldCourses} from '../dist/field-edition.mjs';
import {loadReaderRecords} from './lib/atlas-records.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const modulePath=process.env.ATLAS_PLAYWRIGHT_PATH;
const {chromium}=await import(modulePath?pathToFileURL(modulePath).href:'playwright-core');
const opts=process.env.ATLAS_CHROME_EXECUTABLE?{executablePath:process.env.ATLAS_CHROME_EXECUTABLE}:{channel:'chrome'};
const base='http://127.0.0.1:8377/';
const server=spawn('python3',['scripts/serve.py','--port','8377'],{cwd:root,stdio:'ignore'});
const problems=[];
const output=process.env.ATLAS_BROWSER_OUTPUT;
if(output)mkdirSync(output,{recursive:true});
let browser;
try{
 for(let i=0;i<100;i++){
  if(await fetch(base).then(r=>r.ok,()=>false))break;
  await new Promise(resolve=>setTimeout(resolve,100));
 }
 browser=await chromium.launch(opts);
 const page=await browser.newPage({viewport:{width:1440,height:980},reducedMotion:'no-preference'});
 page.setDefaultTimeout(16000);
 page.on('pageerror',error=>problems.push(error.message));
 page.on('response',r=>{if(r.status()>=400)problems.push(r.status()+' '+r.url().slice(0,160));});
 const open=async hash=>{
  await page.goto(base+'#'+hash);
  await page.waitForFunction(()=>window.atlasAPI);
 };
 const click=selector=>page.locator(selector).click();
 const field='#dialog[open] #field-guide',play='[data-field=play]';
 const waitScene=(i,k)=>page.waitForSelector(field+'[data-scene="'+scenes[i].id+'"][data-frame="'+k+'"]');
 const isPlaying=()=>page.locator(field).evaluate(el=>el.classList.contains('field-playing'));
 const animations=()=>page.locator('.field-diagram svg').evaluate(el=>el.getAnimations({subtree:true}).length);
 await open('year=1200&lang=en');
 const {total,biographies,readings,images}=await page.evaluate(()=>window.atlasAPI.contentCoverage());
 assert.deepEqual([total,biographies,readings,images],[2148,290,119,612]);
 await click('#reading-start .field-teaser');
 await waitScene(0,0);
 assert.equal(await isPlaying(),false);
 if(output){
  await page.locator('.field-tile img').evaluateAll(images=>Promise.all(images.map(img=>img.decode())));
  await page.screenshot({path:path.join(output,'history-in-motion.jpg'),quality:93,animations:'disabled'});
 }
 await click(play);
 assert.ok(await animations()>0);
 await waitScene(0,1);
 await click(play);
 assert.equal(await isPlaying(),false);
 assert.equal(await animations(),0);
 await click(play);
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.waitForFunction(()=>document.querySelector('[data-field=play]').textContent==='Next');
 assert.equal(await animations(),0);
 await click(play);
 await waitScene(0,2);
 await page.reload();
 await waitScene(0,2);
 const beforeGallery=await page.evaluate(()=>history.length);
 await click('[data-field=gallery]');
 await click('.field-tile[data-id="'+scenes[1].id+'"]');
 await waitScene(1,0);
 // The atlas commits each navigation after the click task completes.
 await page.waitForFunction(n=>history.length===n+1,beforeGallery);
 await page.goBack();
 await waitScene(0,2);
 assert.ok(await page.locator('#dialog').evaluate(d=>d.scrollTop)>0);
 await page.goForward();
 await waitScene(1,0);
 await click('.field-story');
 await page.waitForSelector('#detail .field-teaser');
 await click('#detail .field-teaser');
 await waitScene(1,0);
 await page.keyboard.press('Escape');
 await page.waitForSelector(field,{state:'hidden'});
 assert.ok(!page.url().includes('illustration='));
 await click('#journeys-nav');
 await click('#reading-catalog .field-teaser');
 await waitScene(0,0);
 console.log('PASS playback, motion change, share, reload, Back/Forward, story return and Escape');

 for(const lang of ['en','zh']){
  const mobile=lang==='zh';
  await page.setViewportSize(mobile?{width:390,height:844}:{width:1366,height:912});
  await open('year=1200&lang='+lang+'&illustration='+scenes[0].id);
  await waitScene(0,0);
  for(const [i,s] of scenes.entries()){
   if(i)await click('.field-tile[data-id="'+s.id+'"]');
   await waitScene(i,0);
   assert.equal(await page.locator(field+' h2').textContent(),s.title[lang]);
   assert.equal(await page.locator('.field-copy li .source-scope').count(),s.sources.length);
   for(const [k,step] of s.steps.entries()){
    if(k)await click('[data-step="'+k+'"]');
    await waitScene(i,k);
    assert.equal(await page.locator('.field-narrative').textContent(),step.text[lang]);
    const errors=await page.locator(field).evaluate(el=>{
     const issues=[];
     for(const box of [el,el.closest('dialog'),...el.querySelectorAll('.field-transport,.field-options,.field-work,.field-copy')]){
      if(box.scrollWidth>box.clientWidth+1)issues.push(box.className||box.id);
     }
     const svg=el.querySelector('.field-diagram svg');
     for(const t of svg.querySelectorAll('text')){
      const rect=t.getBoundingClientRect(),parent=svg.getBoundingClientRect();
      if(rect.left<parent.left-1||rect.right>parent.right+1||rect.bottom>parent.bottom+1||rect.top<parent.top-1)issues.push(t.textContent);
     }
     return issues;
    });
    assert.deepEqual(errors,[],s.id+' '+lang+' step '+k+' clipped '+errors);
   }
   if(output&&mobile&&s.id==='calvert-island-footprints'){
    await page.screenshot({path:path.join(output,'history-in-motion-phone.png')});
   }
   if(i===1){
    for(let k=0;k<7;k++){
     await click('[data-option="'+k+'"]');
     assert.match(await page.locator('.field-result').textContent(),/Hz/);
    }
    assert.match(await page.locator('.field-result').textContent(),/880 Hz/);
   }
   if(s.id==='inka-quipu-recordkeeping'){
    await click('[data-option="1"]');
    assert.match(await page.locator('.field-result').textContent(),/200 \+ 0 \+ 1 = 201/);
    await click('[data-option="2"]');
    assert.match(await page.locator('.field-result').textContent(),/300 \+ 20 \+ 9 = 329/);
   }
  }
  await page.locator('.field-tile img').evaluateAll(images=>Promise.all(images.map(img=>img.decode())));
  for(const width of [320,375,768,1024]){
   await page.setViewportSize({width,height:745});
   assert.ok(await page.locator('#dialog').evaluate(d=>d.scrollWidth<=d.clientWidth+1));
  }
  console.log('PASS '+lang+' 27 illustrated steps and source panels, seven tone controls, knot values and thumbnail decoding');
 }
 const records=new Map(loadReaderRecords().records.map(r=>[r.id,r]));
 let stops=0;
 for(const [index,course] of fieldCourses.entries()){
  const lang=index%2?'zh':'en';
  await open('year=1200&lang='+lang+'&illustration='+scenes[index].id);
  await waitScene(index,0);
  await click('[data-field=readings]');
  await click('.field-course[data-id="'+course.id+'"]');
  await click('#dialog [data-action=start-journey][data-id="'+course.id+'"]');
  for(const [i,id] of course.recordIds.entries()){
   if(i)await click('#journey-strip [data-action=journey-next]');
   await page.waitForFunction(id=>new URLSearchParams(location.hash.slice(1)).get('entry')===id,id);
   const params=new URLSearchParams(new URL(page.url()).hash.slice(1));
   assert.equal(params.get('reading'),course.id);
   assert.equal(Number(params.get('year')),course.mapYears[id],id);
   assert.equal(await page.locator('#detail h2').first().textContent(),records.get(id).title[lang],id);
   stops++;
  }
  console.log('PASS '+course.id+' '+course.recordIds.length+' stops');
 }
 assert.equal(stops,36);
 await open('year=-6400&entry=jiahu-crane-flutes&reading=course-field-memory&lang=en');
 await click('#detail .field-teaser');
 await click('.field-story');
 await page.waitForSelector('#journey-strip');
 assert.equal(new URLSearchParams(new URL(page.url()).hash.slice(1)).get('reading'),'course-field-memory');
 await click('#journey-strip [data-action=journey-next]');
 await page.waitForFunction(()=>location.hash.includes('entry=diamond-sutra-868'));
 console.log('PASS illustration to active reading retains position and next stop');
 assert.deepEqual(problems,[]);
 console.log('PASS all new reading stops on the map with no page or HTTP errors');
}finally{
 await browser?.close();
 server.kill();
}
