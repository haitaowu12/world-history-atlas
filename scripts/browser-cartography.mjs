// Uses the same local Chrome / Playwright setup as browser-acceptance.mjs.
// Scale changes are tested on real rendered SVG paths, including computed CSS.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {setTimeout as sleep} from 'node:timers/promises';
const {chromium}=await import(process.env.ATLAS_PLAYWRIGHT_PATH?pathToFileURL(process.env.ATLAS_PLAYWRIGHT_PATH).href:'playwright-core');
const server=spawn('python3',['scripts/serve.py','--port','8368'],{cwd:fileURLToPath(new URL('..',import.meta.url)),stdio:'ignore'});
const base='http://127.0.0.1:8368/',errors=[];
let browser;
const start=async(year,lang='en')=>{
  const page=await browser.newPage({viewport:{width:1360,height:940},reducedMotion:'reduce'});
  page.setDefaultTimeout(15000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('crash',()=>errors.push('renderer crash'));
  const unrelated=[];
  await page.route('**/data/territories-context-06.geojson*',route=>{
    if(year===1942){unrelated.push(route.request().url());return route.abort();}
    return route.continue();
  });
  await page.goto(base+'#year='+year+'&lang='+lang+'&view=history&layers=labels,markers');
  await settled(page,year);
  assert.deepEqual(unrelated,[]);
  return page;
};
async function settled(page,year,view='history'){
  await page.waitForFunction(([year,view])=>window.atlasAPI?.inspect().year===year&&
    document.querySelector('.map-stage').dataset.basemap===view&&document.querySelector('#map-load-status').hidden&&
    (view==='reference'||year<1886||!document.querySelector('.map-load-notice')),[year,view]);
}
async function go(page,year,view='history'){
  await page.evaluate(y=>{
    const input=document.querySelector('#year-input');
    document.querySelector('#era').value=y<0?'bce':'ce';
    document.querySelector("#era").dispatchEvent(new Event("change"));
    input.value=Math.abs(y);input.form.requestSubmit();
  },year);
  await settled(page,year,view);
}
async function inspect(page,year,reference=false){
  const result=await page.evaluate(([year,reference])=>{
    const nodes=[...document.querySelectorAll(reference?'path.reference-fill':'path.territory')];
    const fills={},missing=[];
    for(const el of nodes){
      const p=el.__data__.properties,css=getComputedStyle(el),color=css.fill;
      // A tributary sphere is an open, dashed line. Filling the polygon
      // would wrongly present a sphere of influence as direct administration.
      const painted=p.visualTreatment==='influence-sphere'
        ? color==='none'&&css.stroke!=='none'&&+css.strokeOpacity>0&&parseFloat(css.strokeWidth)>0&&css.strokeDasharray!=='none'
        : color&&color!=='none'&&+css.fillOpacity>0;
      if(!el.getAttribute('d')||!el.checkVisibility({opacityProperty:true,visibilityProperty:true})||
        !painted||+el.dataset.selectedYear!==year)missing.push(p.id);
      if(!p.claim&&p.role!=='division')fills[p.polityId||p.code||p.id]=color;
    }
    return {count:nodes.length,missing,fills};
  },[year,reference]);
  assert.deepEqual(result.missing,[],'unpainted at '+year+' '+result.missing.join(', '));
  assert.ok(result.count>0,'blank at '+year);
  return result;
}
async function switchMap(page,year,view){
  await page.locator('.boundary-view button[data-id="'+view+'"]').click();
  await settled(page,year,view);
  assert.equal(await page.locator('.boundary-view [aria-pressed="true"]').getAttribute('data-id'),view);
}
try{
  for(let i=0;i<100;i++){
    if(await fetch(base).then(r=>r.ok,()=>false))break;
    await sleep(100);
  }
  browser=await chromium.launch(process.env.ATLAS_CHROME_EXECUTABLE?{executablePath:process.env.ATLAS_CHROME_EXECUTABLE}:{channel:'chrome'});
  const page=await start(1942);
  assert.ok((await inspect(page,1942)).count>=200);
  console.log('PASS 1942 paints independently of unrelated historical layers');
  await go(page,2019);
  const greenland='[data-id="contemporary-grl"]';
  const oldFill=await page.locator('path.territory'+greenland).evaluate(el=>getComputedStyle(el).fill);
  assert.equal(await page.locator('path.territory.island-context').count(),44);
  assert.equal((await inspect(page,2019)).count,225);
  await page.locator('path.territory'+greenland).press('Enter');
  assert.match(await page.locator('#dialog[open]').innerText(),/2022/);
  await page.keyboard.press('Escape');await settled(page,2019);
  for(const y of [2020,2022,2026]){
    await go(page,y);
    assert.equal((await inspect(page,y)).count,242);
    assert.equal(await page.locator('path.territory'+greenland).evaluate(el=>getComputedStyle(el).fill),oldFill);
  }
  await switchMap(page,2026,'reference');
  const fixed=await inspect(page,2026,true);
  await page.evaluate(()=>document.fonts.ready);
  const clashes=await page.evaluate(()=>{
    const labels=[...document.querySelectorAll('text.territory-label')];
    const pairs=[];
    labels.forEach((a,i)=>{
      const r=a.getBoundingClientRect();
      for(const b of labels.slice(0,i)){
        const s=b.getBoundingClientRect();
        if(r.right>s.left&&r.left<s.right&&r.bottom>s.top&&r.top<s.bottom)pairs.push([a.textContent,b.textContent]);
      }
    });
    return pairs;
  });
  assert.deepEqual(clashes,[]);
  assert.equal(fixed.count,242);
  const canada=page.locator('path.reference-fill[data-id="contemporary-can"]');
  const shape=await canada.getAttribute('d');
  for(const y of [2020,2019,1200,-8000]){
    await go(page,y,'reference');
    assert.equal(await canada.getAttribute('d'),shape);
    assert.deepEqual(await inspect(page,y,true),fixed);
    assert.equal(await page.locator('path.territory').count(),0);
  }
  await canada.press('Enter');
  assert.match(await page.locator('#dialog[open] h2').innerText(),/Canada/);
  await page.keyboard.press('Escape');await settled(page,-8000,'reference');
  await page.locator('#map-snapshot summary').first().click();
  await page.locator('#map-snapshot [data-action="map-evidence"]').click();
  await page.locator("#dialog[open] .detail-sources a").first().waitFor({state:"attached"});
  assert.ok(await page.locator('#dialog[open] .detail-sources a').count()>0);
  await page.keyboard.press('Escape');
  await switchMap(page,-8000,'history');
  assert.match(await page.locator('#map-snapshot summary').first().innerText(),/No dated outlines/);
  console.log('PASS islands, 2019–2020 handoff, fixed geography, keyboard, source links, empty view');
  await go(page,1579);
  const hue=(await inspect(page,1579)).fills.ming;
  assert.ok(hue);
  for(let year=1580;year<=1617;year++){
    await go(page,year);
    const outline=page.locator('path.territory[data-id="extra-herrmann-1580-ming"]');
    await outline.waitFor({state:'attached'});
    assert.equal(await outline.getAttribute('data-year'),'1580');
    assert.equal((await inspect(page,year)).fills.ming,hue,String(year));
    assert.match(await page.locator('.ming-context').innerText(),/1580/);
    assert.equal(await page.locator('.ming-context [data-action=ming-places]').count(),Number(year===1600));
  }
  await go(page,1618);
  assert.equal(await page.locator('.ming-context').count(),0);
  assert.equal(await page.locator('path.territory[data-id="extra-herrmann-1580-ming"]').count(),0);
  console.log('PASS all 38 Ming context years retain their source year and colour, ending at 1617');
  await go(page,1200);
  assert.equal((await inspect(page,1200)).count,28);
  assert.ok(await page.locator('g.marker').count()>0);
  await page.locator('#map-pins').click();
  assert.equal(await page.locator('g.marker,.pair-pins g').count(),0);
  await page.locator('#territory-legend .legend-heading span').click({force:true});
  assert.ok(await page.locator('#territory-legend .fill-guide').isVisible());
  await page.close();
  for(const lang of ['en','zh']){
    const mobile=await start(1200,lang);
    for(const width of [320,360,375,376,390,550,700,768,901,1024,1440]){
      await mobile.setViewportSize({width,height:844});
      const clipped=await mobile.evaluate(()=>{
        const bounds=document.querySelector('.map-header').getBoundingClientRect();
        const controls=[...document.querySelectorAll('.map-header .year-form,.boundary-view,.map-heading-actions')];
        return [...controls,...document.querySelectorAll('.boundary-view button')].filter((el,i)=>{
          const box=el.getBoundingClientRect();
          return el.scrollWidth>el.clientWidth+1||box.right>bounds.right+1||box.left<bounds.left-1||
            (i>0&&i<3&&box.left<controls[i-1].getBoundingClientRect().right);
        }).map(el=>el.className||el.textContent);
      });
      assert.deepEqual(clipped,[],lang+' at '+width+'px '+clipped.join(','));
    }
    await mobile.setViewportSize({width:390,height:844});
    await switchMap(mobile,1200,'reference');
    await mobile.locator('#layer-menu-button').click();
    assert.ok(await mobile.locator('#layer-menu').isVisible());
    await mobile.close();
  }
  console.log('PASS Pins, legend, bilingual map controls at 11 widths and Layers');
  // Overlap sweeps by one year to check every adjacent pair across the source boundary.
  let comparisons=0,steps=0;
  for(let startYear=1886;startYear<2026;startYear+=20){
    const p=await start(startYear);
    let previous={};
    for(let y=startYear;y<=Math.min(startYear+20,2026);y++){
      if(y>startYear)await go(p,y);
      const {fills}=await inspect(p,y);
      assert.ok(Object.keys(fills).length>50);
      for(const [k,v] of Object.entries(fills))if(previous[k]){
        assert.equal(v,previous[k],y+' '+k);
        comparisons++;
      }
      if(y>startYear)steps++;
      previous=fills;
    }
    console.log('Checked through',Math.min(startYear+20,2026));
    await p.close();
  }
  assert.equal(steps,140);
  assert.deepEqual(errors,[]);
  console.log('PASS',steps,'year transitions,',comparisons,'continuing non-division comparisons in Chrome',browser.version());
}finally{await browser?.close();server.kill();}
