// WebKit mobile emulation. Run on a host with Playwright WebKit installed.
// A passing result does not certify iOS hardware, the Files preview or Safari.
import {pathToFileURL,fileURLToPath} from 'node:url';
import {mkdirSync} from 'node:fs';
import {spawn} from 'node:child_process';
import assert from 'node:assert/strict';

const {webkit,devices}=await import(process.env.ATLAS_PLAYWRIGHT_PATH?pathToFileURL(process.env.ATLAS_PLAYWRIGHT_PATH).href:'playwright-core');
const out=process.env.ATLAS_BROWSER_OUTPUT;
if(out)mkdirSync(out,{recursive:true});
const root=fileURLToPath(new URL('../',import.meta.url));
const base='http://127.0.0.1:8383/';
const server=spawn('python3',['scripts/serve.py','--port','8383'],{cwd:root,stdio:'ignore'});
const errors=[];
let browser;
try{
 for(let i=0;i<100;i++){
  if(await fetch(base).then(r=>r.ok,()=>false))break;
  await new Promise(resolve=>setTimeout(resolve,100));
 }
 const executablePath=process.env.ATLAS_WEBKIT_EXECUTABLE;
 browser=await webkit.launch(executablePath?{executablePath}:{});
 const shapes=[[375,667],[390,664],[430,932],[844,390]];
 for(const [width,height] of shapes){
  const reducedMotion=width===390?'no-preference':'reduce';
  const page=await browser.newPage({...devices['iPhone 13'],viewport:{width,height},screen:{width,height:width===390?844:height},reducedMotion});
  page.setDefaultTimeout(18000);
  const q=s=>page.locator(s),tap=s=>q(s).first().tap();
  const shot=async name=>out&&page.screenshot({path:out+'/webkit-'+width+'-'+name+'.jpg',quality:88,scale:'css'});
  const fit=async selector=>{
   const overflow=await q(selector).evaluateAll(el=>el.filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+2).map(e=>[e.id||e.className,e.scrollWidth,e.clientWidth]));
   assert.deepEqual(overflow,[],width+' '+selector+' '+JSON.stringify(overflow));
  };
  page.on('pageerror',e=>{errors.push(e.message);console.error(e.message);});
  page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url().slice(0,140));});
  const portable=width===375||width===844;
  const url=portable?new URL('../docs/Connected-World.html',import.meta.url).href:base;
  if(portable){
   await page.route(/^https?:/,r=>r.abort());
   page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push('offline request '+r.url().slice(0,120));});
  }
  console.log('WebKit',browser.version(),width,height,portable?'offline':'atlas');
  await page.goto(url+'#lang=en&year=1600&investigation=pacific&chapterIndex=0&lens=picture&phase=0');
  await q('#cw-reader h2').waitFor();
  await page.evaluate(()=>{window.touched=false;document.addEventListener('touchstart',()=>{window.touched=true;},{once:true});});
  await fit('#dialog,#cw-reader,.cw-tabs,.cw-stage,.cw-controls');
  await tap('[data-cw=play]');
  assert.ok(await page.evaluate(()=>window.touched),'touchstart');
  if(reducedMotion==='reduce'){
   assert.equal(await q('[data-cw=phase][aria-pressed=true]').getAttribute('data-k'),'1');
   assert.equal(await q('.cw-stage').evaluate(e=>e.getAnimations({subtree:true}).length),0);
  }else{
   assert.equal(await q('[data-cw=play]').getAttribute('aria-pressed'),'true');
   await tap('[data-cw=play]');
  }
  await tap('[data-view=objects]');
  await q('.cw-thumbnail img').first().evaluate(e=>e.decode());
  await fit('#dialog,.cw-piece,.cw-objects');
  await shot('pair');
  await tap('.cw-thumbnail');
  await q('.cw-enlarge[open] img').evaluate(e=>e.decode());
  await tap('.cw-enlarge header button');
  assert.ok(await q('.cw-enlarge .expanded').evaluate(e=>e.scrollWidth>e.clientWidth&&e.scrollHeight>e.clientHeight));
  await fit('.cw-enlarge,.cw-enlarge header');
  await shot('zoom');
  await tap('.cw-enlarge header button:last-child');
  await q('.cw-enlarge').waitFor({state:'detached'});
  await tap('[data-cw=language]');
  await q('#cw-reader[lang^=zh]').waitFor();
  await q('[data-series]').selectOption('silver');
  await tap('#cw-reader [data-action=ming-places]');
  await q('.ms-key input').waitFor();
  await tap('.ms-key label');
  assert.equal(await q('.ms-extent').isVisible(),false);
  await tap('.ms-key label');
  await q('.ms-extent').waitFor();
  await tap('[data-place="4"]');
  assert.match(await q('#ms-place h3').textContent(),/景德镇/);
  await fit('#ming-study,.ms-layout,.ms-reader');
  await shot('ming');
  if(portable){
   await tap('#overlay>button');
   await tap('#check-device');
   await q('#device-summary [role=status]').filter({hasText:'35 / 35'}).waitFor();
   assert.match(await q('#metrics').innerText(),/已收到/);
   assert.match(await q('#metrics').innerText(),/宽度合适/);
   await tap('#overlay>button');
   await tap('#chronicle button');
  }else{
   await tap('#dialog .dialog-close');
   await page.goto(base+'#lang=en&year=1600&view=history');
   await q('#map-snapshot .ming-context').waitFor();
   await q('path[data-id=extra-herrmann-1580-ming]').first().waitFor({state:'attached'});
   await shot('atlas');
   await page.goto(base+'#lang=en&year=1618&view=history');
   await q('#map-snapshot .ming-context').waitFor({state:'detached'});
   assert.equal(await q('path[data-id=extra-herrmann-1580-ming]').count(),0);
   await page.goto(base+'#lang=en&year=1200');
   await tap('#reading-start .cr-link');
  }
  await q('#cr-reader').waitFor();
  assert.equal(await q('#cr-reader [data-match] option').count(),837);
  await tap('[data-period=qing]');
  await q('#cr-reader [data-match] option').first().waitFor({state:'attached'});
  const before=await q('#cr-reader h3').innerText();
  await tap('[data-delta="1"]');
  assert.notEqual(await q('#cr-reader h3').innerText(),before);
  await tap('#cr-reader article>details>summary');
  await fit('#cr-reader,#cr-reader article,.cr-filter,.cr-step');
  await shot('chronicle');
  if(!portable){
   const id=await q('#cr-reader [data-match]').inputValue();
   await tap('#cr-reader [data-action=open-dialog-story]');
   await q('#detail h2').waitFor();
   assert.equal(new URLSearchParams(new URL(page.url()).hash.slice(1)).get('entry'),id);
  }
  await page.close();
 }
 assert.deepEqual(errors,[]);
 console.log('PASS WebKit touch, motion, local photos, zoom, language, Ming study, timeline and chronicle at four sizes');
}finally{
 await browser?.close();server.kill();
}
