import {mingPlaces} from '../dist/connected-ming.mjs';
// Run with the Playwright and Chromium settings used by browser-field.mjs.
// Keep one tab open throughout. A changed viewport should preserve reader state.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdirSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {collections} from '../dist/connected-edition.mjs';
import {flows} from '../dist/connected-map.mjs';
import {objects} from '../dist/connected-objects.mjs';
import {evidence} from '../dist/connected-evidence.mjs';
import {plates} from '../dist/connected-reader.mjs';
import {scenes} from '../dist/field-guide.mjs';
import {loadReaderRecords} from './lib/atlas-records.mjs';

const field=new Map(scenes.map(s=>[s.id,s]));
const artFor=id=>plates[id]||field.get(id);
const records=new Map(loadReaderRecords().records.map(row=>[row.id,row]));
const root=fileURLToPath(new URL('../',import.meta.url));
const modulePath=process.env.ATLAS_PLAYWRIGHT_PATH,output=process.env.ATLAS_BROWSER_OUTPUT;
const {chromium}=await import(modulePath?pathToFileURL(modulePath).href:'playwright-core');
const opts=process.env.ATLAS_CHROME_EXECUTABLE?{executablePath:process.env.ATLAS_CHROME_EXECUTABLE}:{channel:'chrome'};
if(output)mkdirSync(output,{recursive:true});
const port='8379',base='http://127.0.0.1:'+port+'/';
const server=spawn('python3',['scripts/serve.py','--port',port],{cwd:root,stdio:'ignore'});
let browser,page;
const problems=[];
try{
 for(let i=0;i<100;i++){
  if(await fetch(base).then(r=>r.ok,()=>false))break;
  await new Promise(resolve=>setTimeout(resolve,100));
 }
 browser=await chromium.launch(opts);
 const desktop={width:1366,height:912},phone={width:390,height:844};
 page=await browser.newPage({viewport:desktop,reducedMotion:'no-preference'});
 page.setDefaultTimeout(16000);
 page.on('pageerror',e=>problems.push(e.message));
 page.on('response',r=>{if(r.status()>=400)problems.push(r.status()+' '+r.url().slice(0,160));});
 const reader=page.locator('#dialog[open] #cw-reader');
 const get=s=>reader.locator(s);
 const control=(name,i)=>get('[data-cw="'+name+'"]'+(i===undefined?'':'[data-k="'+i+'"]'));
 const click=(name,i)=>control(name,i).click();
 const view=name=>get('[data-cw=view][data-view="'+name+'"]').click();
 const scene=get('.cw-scene');
 const screenshot=async name=>{
  if(!output)return;
  await page.locator('#dialog').evaluate(el=>el.scrollTop=0);
  await page.screenshot({path:path.join(output,'connected-'+name+'.jpg'),quality:90,animations:'disabled'});
 };
 const hash=fields=>page.waitForFunction(expected=>{
  const values=new URLSearchParams(location.hash.slice(1));
  return Object.entries(expected).every(([k,v])=>(values.get(k)??(['chapterIndex','phase'].includes(k)?'0':null))===String(v));
 },fields);
 const chapter=async (book,index,lang)=>{
  const id=book.recordIds[index],row=records.get(id);
  await get('[data-cw=stop][data-k="'+index+'"][aria-current=step]').waitFor();
  await hash({lang,investigation:book.key,chapterIndex:index});
  await page.locator('#cw-reader[lang^="'+lang+'"][data-key="'+book.key+'"]').waitFor();
  assert.equal(await get('h2').textContent(),book.title[lang],book.key);
  assert.equal(await get('.cw-read h3').textContent(),row.title[lang],id);
  assert.equal(await get('.cw-body').textContent(),row.summary[lang].replace(/\n/g,''),id);
  assert.equal(await get('.cw-sources li').count(),row.sources.length+(artFor(id)?.sources.length||0),id);
 };
 const checkLayout=async tag=>{
  const issues=await reader.evaluate(root=>{
   const issues=[];
   // The chapter rail deliberately scrolls. Its surrounding panel must still fit.
   const panels='.cw-bar-top,.cw-main,.cw-left,.cw-tabs,.cw-scene,.cw-read,.cw-body,.cw-bottom,.cw-objects,.cw-piece,.cw-sources[open],.cw-stage,.cw-answer,.cw-note,.cw-controls,.cw-lab,.cw-response,.cw-pins';
   for(const box of [root.closest('dialog'),root,...root.querySelectorAll(panels)]){
    if(box.scrollWidth>box.clientWidth+1)issues.push((box.className||box.id)+' '+box.scrollWidth+' > '+box.clientWidth);
   }
   for(const svg of root.querySelectorAll('.cw-scene svg[viewBox]')){
    const frame=svg.getBoundingClientRect();
    for(const t of svg.querySelectorAll('text')){
     const r=t.getBoundingClientRect();
     if(r.width&&(r.left<frame.left-1||r.right>frame.right+1||r.top<frame.top-1||r.bottom>frame.bottom+1))issues.push(t.textContent);
    }
   }
   return issues;
  });
  if(issues.length)problems.push(tag+' clipped '+issues.join(', '));
 };
 const phoneFit=async tag=>{
  await page.setViewportSize({width:320,height:700});
  await checkLayout(tag+' 320px');
  await page.setViewportSize(phone);
 };
 const animations=()=>scene.evaluate(el=>el.getAnimations({subtree:true}).filter(a=>a.effect?.target?.closest('svg')).length);
 assert.equal(collections.length,8);
 const first=collections[0];
 await page.goto(base+'#year=1200&lang=en&investigation=pacific&chapterIndex=0&lens=picture&phase=0');
 await chapter(first,0,'en');
 await screenshot('opening');
 for(const width of [320,375,768,1024]){
  await page.setViewportSize({width,height:745});
  await checkLayout('opening '+width);
 }
 await page.setViewportSize(desktop);
 assert.equal(await animations(),0);
 await click('play');
 assert.equal(await control('play').getAttribute('aria-pressed'),'true');
 assert.ok(await animations()>0);
 await hash({phase:1});
 await click('play');
 assert.equal(await animations(),0);
 await click('play');
 await page.emulateMedia({reducedMotion:'reduce'});
 await get('[data-cw=play][aria-pressed=false]').waitFor();
 assert.equal(await animations(),0);
 await click('play');
 await hash({phase:2});
 assert.equal(await animations(),0);
 await page.reload();
 await chapter(first,0,'en');
 assert.ok((await scene.textContent()).includes(plates[first.recordIds[0]].steps[2].caption.en));
 await click('language');
 await chapter(first,0,'zh');
 assert.ok((await scene.textContent()).includes(plates[first.recordIds[0]].steps[2].caption.zh));
 await click('language');
 await chapter(first,0,'en');
 const previousLength=await page.evaluate(()=>history.length);
 await click('next');
 await chapter(first,1,'en');
 await page.waitForFunction(n=>history.length===n+1,previousLength);
 await page.goBack();
 await chapter(first,0,'en');
 await hash({phase:2});
 await page.goForward();
 await chapter(first,1,'en');
 await click('previous');
 await chapter(first,0,'en');
 await click('in');
 await get('.cw-stage.zoomed').waitFor();
 const stage=get('.cw-stage svg');
 const zoom=await stage.evaluate(el=>el.style.transform);
 await get('.cw-stage').press('ArrowRight');
 assert.notEqual(await stage.evaluate(el=>el.style.transform),zoom);
 await click('reset');
 assert.ok(await control('out').isDisabled());
 await click('rotate');
 assert.match(await stage.locator('[data-fragment]').first().getAttribute('transform'),/45/);
 await click('reset');
 await click('phase',0);
 console.log('PASS playback and motion change, reload, language, Back/Forward, zoom, keyboard pan and rotation');

 for(const lang of ['en','zh']){
  const mobile=lang==='zh',size=mobile?'phone':'desktop';
  if(mobile){
   await page.setViewportSize(phone);
   await click('language');
   await get('[data-series]').selectOption(first.key);
  }
  let stops=0,drawings=0,maps=0,comparisons=0,questions=0;
  for(const book of collections){
   const {key,recordIds:ids}=book;
   if(await get('[data-series]').inputValue()!==key)await get('[data-series]').selectOption(key);
   await get('[data-cw=stop][aria-current=step]').waitFor();
   assert.equal(await control('stop').count(),ids.length,key);
   for(const [index,id] of ids.entries()){
    if(await control('stop',index).getAttribute('aria-current')!=='step')await click('stop',index);
    await chapter(book,index,lang);
    const tag=lang+' '+id;
    if(!index){
     await get('.cw-sources summary').first().click();
     await checkLayout(tag+' sources');
     await get('.cw-sources summary').first().click();
    }
    if(await get('.cw-archive').count()){
     const details=get('.cw-archive');
     await details.locator('summary').first().click();
     const images=details.locator('img');
     assert.ok(await images.count());
     await images.evaluateAll(items=>Promise.all(items.map(i=>i.decode())));
     await checkLayout(tag+' historical images');
     await details.locator('summary').first().click();
    }
    const art=artFor(id);
    if(art){
     if(await get('[data-view=picture]').getAttribute('aria-pressed')!=='true')await view('picture');
     assert.equal(await control('phase').count(),3);
     const drawingsHere=new Set();
     for(const [k,step] of art.steps.entries()){
      if(await control('phase',k).getAttribute('aria-pressed')!=='true')await click('phase',k);
      await hash({lens:'picture',phase:k});
      assert.equal(await get('.cw-note p').textContent(),(step.caption||step.text)[lang],tag);
      assert.equal(await animations(),0,tag+' reduced motion');
      const svg=await stage.innerHTML();
      assert.doesNotMatch(svg,/NaN|undefined/);
      drawingsHere.add(svg);
      await checkLayout(tag+' illustration '+k);
     }
     assert.equal(drawingsHere.size,3,tag);
     if(plates[id])drawings++;
     if(id==='silver-water'||id==='aral-water-diversion')await screenshot(size+'-'+id);
    }
    if(!flows[key]){
     await view('map');
     assert.equal(await stage.locator('text').textContent(),book.labels[index][lang]);
     assert.equal(await stage.locator('.cw-current').count(),0);
    }
    await checkLayout(tag);
    stops++;
   }

   if(flows[key]){
    await view('map');
    for(const [i,net] of flows[key].entries()){
     await click('phase',i);
     await hash({lens:'map',phase:i});
     assert.equal(await get('.cw-note p').textContent(),net.caption[lang]);
     assert.equal(await stage.locator('.cw-current').count(),net.arcs.length);
     assert.equal(await control('pin').count(),net.pins.length);
     assert.equal(await animations(),0);
     assert.ok(await scene.locator('details a').count());
     await checkLayout(lang+' '+key+' route '+i);
     if(i===0)await screenshot(size+'-'+key+'-route');
     if(mobile)await phoneFit(key+' route '+i);
     for(const [j,pin] of net.pins.entries()){
      assert.equal(await control('pin',j).textContent(),pin.name[lang]);
      if(j===0)await stage.locator('[data-network-pin="0"] circle').click();
      else await click('pin',j);
      assert.equal(await get('.cw-place p').textContent(),records.get(pin.record).summary[lang]);
     }
     maps++;
    }
   }
   if(objects[key]){
    await view('objects');
    await hash({lens:'objects'});
    const rows=objects[key];
    for(const [i,item] of rows.entries()){
     const preferred=i%2;
     const other=await get('[data-piece="'+(1-preferred)+'"]').inputValue();
     const side=Number(other)===i?1-preferred:preferred;
     await get('[data-piece="'+side+'"]').selectOption(String(i));
     const [a,b]=await get('.cw-piece').evaluateAll(all=>all.map(box=>({
      i:Number(box.querySelector('select').value),title:box.querySelector('strong').textContent,
      photo:box.querySelector('.cw-photo')?.href,href:box.querySelector('a').href,cm:box.querySelector('.cw-axis b').textContent,
      width:parseFloat(box.querySelector('.cw-bar i').style.width),
      disabled:Array.from(box.querySelectorAll('option:disabled'),opt=>Number(opt.value))
     })));
     const selected=[a,b][side];
     assert.notEqual(a.i,b.i);
     assert.equal(selected.i,i);
     assert.equal(selected.title,item.title[lang]);
     assert.equal(selected.href,item.url);
     assert.equal(selected.photo,item.photo);
     assert.equal(selected.cm,item.cm+' cm');
     assert.deepEqual(a.disabled,[b.i]);
     assert.deepEqual(b.disabled,[a.i]);
     assert.ok(Math.abs(a.width/b.width*rows[b.i].cm/rows[a.i].cm-1)<.0001);
     assert.equal(Math.max(a.width,b.width),100);
     if(!i)await screenshot(size+'-'+key+'-objects');
     if(!i&&mobile)await phoneFit(key+' objects');
     await checkLayout(lang+' '+key+' object '+i);
     comparisons++;
    }
   }

   await view('evidence');
   for(const [i,test] of evidence[key].entries()){
    await get('.cw-tests [data-k="'+i+'"]').click();
    await hash({lens:'evidence',phase:i});
    assert.equal(await get('.cw-lab h3').textContent(),test.question[lang]);
    const wrong=test.choices.find(k=>k!==test.correct);
    await click('answer',wrong);
    assert.equal(await control('answer',wrong).getAttribute('aria-pressed'),'true');
    assert.notEqual(await get('.cw-response p').textContent(),test.why[lang]);
    await click('answer',test.correct);
    assert.equal(await get('.cw-response p').textContent(),test.why[lang]);
    assert.equal(await control('inspect',test.correct).count(),1);
    await checkLayout(lang+' '+key+' question '+i);
    questions++;
   }
   assert.equal(await get('.cw-recap p').textContent(),book.activity[lang]);
   if(mobile)await phoneFit(key+' answers');
   if(key==='pacific'){
    await screenshot(size+'-questions');
    await click('inspect',3);
    await chapter(book,3,lang);
    await get('[data-action=connected-map]').click();
    const entry=ids[3];
    await hash({entry,year:book.mapYears[entry]});
    assert.equal(await page.locator('#detail h2').first().textContent(),records.get(entry).title[lang]);
    await page.locator('#detail [data-action=open-investigation]').click();
    await chapter(book,3,lang);
    await view('evidence');
    assert.equal(await get('.cw-recap p').textContent(),book.activity[lang]);
   }
   console.log('PASS '+lang+' '+key+' '+ids.length+' chapters');
  }
  assert.deepEqual([stops,drawings,maps,comparisons,questions],[52,17,10,42,14]);
  // Finish the last question, then resume it via the illustrated index.
  await click('next');
  const index=page.locator('#dialog[open] .cw-index');
  await index.waitFor();
  if(!(await index.evaluate(e=>e.open)))await index.locator('summary').click();
  const cards=index.locator('[data-action=open-investigation]');
  assert.equal(await cards.count(),8);
  await cards.locator('img').evaluateAll(images=>Promise.all(images.map(img=>img.decode())));
  assert.ok(await index.evaluate(e=>e.scrollWidth<=e.clientWidth+1));
  await screenshot(size+'-index');
  const last=collections.at(-1),lastStop=last.recordIds.length-1;
  const resume=index.locator('[data-id="'+last.key+'"]');
  assert.equal(await resume.getAttribute('data-index'),String(lastStop));
  await resume.click();
  await chapter(last,lastStop,lang);
  await hash({lens:'evidence'});
  assert.equal(await get('.cw-recap p').textContent(),last.activity[lang]);
  console.log('PASS '+size+' all chapters, 51 new illustration states, 10 route maps, 42 objects, 14 questions, atlas return, index and resume');
 }
 await page.keyboard.press('Escape');
 await reader.waitFor({state:'hidden'});
 await page.waitForFunction(()=>!new URLSearchParams(location.hash.slice(1)).has('investigation'));
 await page.goto(base+'#year=1600&lang=en');
 const extent=page.locator('path.territory[data-id="extra-herrmann-1580-ming"]');
 await extent.waitFor({state:'attached'});
 assert.equal(await extent.getAttribute('data-year'),'1580');
 await page.locator('#map-snapshot [data-action=ming-places]').click();
 const key=page.locator('#ming-study .ms-key');
 await key.waitFor();
 assert.equal(await key.locator('li').count(),3);
 await key.locator('label').click();
 assert.equal(await page.locator('#ming-study .ms-extent').isVisible(),false);
 await key.locator('label').click();
 const pins=page.locator('#ming-study [data-place]');
 assert.equal(await pins.count(),7);
 await pins.first().focus();
 for(const [index,p] of mingPlaces.entries()){
  if(index)await page.keyboard.press('ArrowRight');
  assert.equal(await pins.nth(index).getAttribute('aria-pressed'),'true');
  assert.equal(await page.locator('#ms-place h3').textContent(),p.name.en);
  assert.equal(await page.locator('.ms-source a').first().getAttribute('href'),p.source.url);
 }
 await page.keyboard.press('ArrowRight');
 assert.equal(await pins.first().getAttribute('aria-pressed'),'true');
 await page.keyboard.press('Escape');
 await page.goto(base+'#year=1600&lang=en&investigation=silver&chapterIndex=6&lens=map&phase=3');
 await chapter(collections[1],6,'en');
 assert.equal(await control('phase',3).getAttribute('aria-pressed'),'true');
 await get('[data-action=ming-places]').click();
 await pins.nth(4).click();
 await page.locator('#ms-place [data-id=pacific-kiln]').click();
 await hash({entry:'pacific-kiln'});
 await page.locator('#reading-start .cw-launch[data-id=silver]').waitFor({state:'attached'});
 console.log('PASS Ming map, keyboard wrap, individual sources, side story and silver map deep link');
 assert.deepEqual(problems,[]);
 console.log('PASS Escape, no clipped text, page errors or HTTP failures');
}catch(error){
 console.error('Connected reader failed at '+page?.url(),problems);
 throw error;
}finally{
 await browser?.close();
 server.kill();
}
