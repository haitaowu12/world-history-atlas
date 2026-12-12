// Called by browser-acceptance.mjs on the locally served Atlas.
import assert from 'node:assert/strict';
import path from 'node:path';
import {WORLD_PAIRS} from '../dist/world-pairs.mjs';
import {earlySettlements} from '../dist/journeys.mjs';

export async function checkPerspective({page,goto,mark,output}) {
  const at=selector=>page.locator(selector).first();
  const click=selector=>at(selector).click({timeout:7000});
  const close=async()=>{await page.keyboard.press('Escape');await at('#dialog').waitFor({state:'hidden'});};
  const fit=async()=>{
    const overflow=await page.evaluate(()=>[document.documentElement,...document.querySelectorAll('dialog[open], .pair-feature')].filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+2).map(e=>[e.tagName,e.className,e.clientWidth,e.scrollWidth]));
    assert.deepEqual(overflow,[]);
  };
  const shot=async name=>{
    await page.evaluate(()=>Promise.all([...document.images].filter(i=>i.getBoundingClientRect().height&&i.getBoundingClientRect().top<innerHeight).map(i=>i.decode())));
    await page.screenshot({path:path.join(output,name+'.png')});
  };
  const pins=page.locator('.map-pair-pin');
  const viewport=(width,height=844)=>page.setViewportSize({width,height});
  await viewport(1440,950);await goto('#year=1200&lang=en');
  await page.evaluate(()=>scrollTo(0,0));await fit();await shot('01-world');
  assert.equal(await pins.count(),2);
  assert.equal(await at('.pair-feature h1').innerText(),'Who fed the city?');
  await at('.pair-side').focus();assert.equal(await at('.map-pair-pin.is-linked').getAttribute('data-side'),'0');
  await click('.pair-open');await fit();await shot('02-comparison');
  assert.match(await at('.period-chart h3').innerText(),/960 CE.*1279 CE/);
  const probe=at('#compare-year');
  await probe.press('Home');assert.match(await probe.getAttribute('aria-valuetext'),/800 CE.*B only/);
  await click('[data-action="compare-year"]');
  assert.equal(await pins.count(),1);
  assert.equal(await pins.first().getAttribute('data-side'),'1');
  assert.match(page.url(),/compareMap=1/);
  await page.reload();await at('[data-action="review-comparison"]').waitFor({state:'visible'});
  assert.equal(await pins.count(),1);
  await click('[data-action="review-comparison"]');
  assert.match(await probe.getAttribute('aria-valuetext'),/800 CE.*B only/);
  await click('[data-action="compare-remove-dialog"]');
  const picker=at('#compare-search');
  await picker.fill('China');
  await click('.more-matches');
  assert.equal(await page.locator('.compare-results button').count(),24);
  assert.equal(await page.locator('.compare-results button:nth-of-type(13):focus').count(),1);
  await picker.fill('zzzyx-no-match');assert.equal(await page.locator('.compare-results button').count(),0);
  await picker.fill('查塔姆');await click('[data-action="compare-pick"][data-id="person-mary-ann-shadd"]');
  assert.match(await at('.period-chart h3').innerText(),/422 full years/);
  await click('[data-action="compare-remove-dialog"]');
  await picker.fill('Weilie');
  await click('[data-action="compare-pick"][data-id="china-event-zhanguo-001"]');
  assert.match(await at('.compare-provenance').innerText(),/review|source|verified/i);
  await probe.press('Home');await click('[data-action="compare-year"]');
  assert.equal(await page.locator('.pair-art .reading-map').count(),1);
  assert.match(await page.locator('.pair-place').last().innerText(),/Luoyang/);
  assert.equal(await pins.count(),1);await fit();
  mark('The comparison timeline, dated pins, reload and bilingual replacement agree across shared and separate periods');

  await goto('#year=1200&lang=en');await click('.pair-index');
  assert.equal(await page.locator('.pair-list button').count(),WORLD_PAIRS.length);
  await click('[data-action="visit-pair"][data-id="-3200"]');
  for(const pair of WORLD_PAIRS){
    assert.equal(await at('#reading-start h1').innerText(),pair.question.en);
    assert.equal(await pins.count(),2);
    assert.equal(await at('#year-input').inputValue(),String(Math.abs(pair.year)));
    assert.equal(await at('#era').inputValue(),pair.year<0?'bce':'ce');
    assert.equal(await page.locator('.pair-side img').count(),2);
    await fit();
    if(pair.year===1854)await shot('03-biographies');
    const next=at('.pair-nav [data-direction="1"]');
    await next.press('Enter');
    assert.equal(await at(':focus').getAttribute('data-direction'),'1');
  }
  assert.equal(await at('#reading-start h1').innerText(),WORLD_PAIRS[0].question.en);
  await page.goBack();await page.getByRole('heading',{name:WORLD_PAIRS.at(-1).question.en,exact:true}).waitFor({timeout:7000});
  await page.goForward();await page.getByRole('heading',{name:WORLD_PAIRS[0].question.en,exact:true}).waitFor({timeout:7000});
  mark('All 14 pairings open from the collection with keyboard focus, wraparound and Back/Forward');

  await goto('#year=-9000&lang=zh');
  await click('.origins-link');
  for(const [i,id] of earlySettlements.stops.entries()){
    if(i)await click('#journey-strip [data-action="journey-next"]');
    assert.equal(await at('#detail [data-action="save"]').getAttribute('data-id'),id);
    assert.equal(await at('#year-input').inputValue(),String(Math.abs(earlySettlements.mapYears[id])));
    assert.equal(await at('#era').inputValue(),'bce');
  }
  await goto('#year=608&lang=en&entry=china-event-sui-006');
  assert.match(await at('#detail h2').innerText(),/orders the Yongji Canal/);
  await goto('#year=832&lang=zh&entry=china-landmark-375');
  assert.match(await at('#detail h2').innerText(),/香山寺/);
  await goto('#year=1642&lang=zh&entry=china-landmark-467');
  assert.match(await at('#detail .detail-body').innerText(),/锦州/);
  mark('Seven early reading stops and three corrected chronicle entries render through the reader');

  await goto('#year=1200&lang=zh');
  for(const width of [1024,768,700,550,390,320]){
    await viewport(width);
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
    await fit();
    if(width===390){
      await page.evaluate(()=>scrollTo(0,0));
      assert.ok(await at('.pair-open').evaluate(b=>b.getBoundingClientRect().bottom<=innerHeight));
      await shot('04-phone');
      await at('.pair-feature').screenshot({path:path.join(output,'07-phone-reading.png')});
    }
    const overlap=await page.evaluate(()=>{
      const a=document.querySelector('#map-snapshot').getBoundingClientRect(),b=document.querySelector('.map-bottomline').getBoundingClientRect();
      return a.left<b.right&&b.left<a.right&&a.top<b.bottom&&b.top<a.bottom;
    });
    assert.equal(overlap,false,'map source controls at '+width);
  }
  await viewport(390);await click('.pair-open');await fit();await shot('05-phone-compare');await close();
  await click('#challenge-nav');await click('[data-action="era-start"]');
  for(let i=0;i<5;i++){
    assert.equal(await page.locator('.era-option').count(),2);
    await at('.era-option').press('Enter');
    assert.equal(await page.locator('.era-result').count(),2);await fit();
    if(i===0)await shot('06-quiz');
    await click('[data-action="era-next"]');
  }
  assert.equal(await page.locator('.era-recap').count(),1);
  await click('[data-action="era-replay"]');assert.equal(await page.locator('.era-option').count(),2);
  await close();
  mark('Chinese phone comparison, source controls at six widths, five challenge rounds, results and replay');

  await viewport(1280,875);await goto('#year=1200&lang=en');
  assert.equal(await page.locator('.map-pair-pin').evaluateAll(ns=>ns.flatMap(n=>n.getAnimations({subtree:true})).length),0);
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.evaluate(()=>{
    window.atlasAnimations=[];
    document.addEventListener('animationstart',e=>window.atlasAnimations.push(e.animationName));
  });
  await click('.pair-nav [data-direction="1"]');
  await page.waitForFunction(()=>window.atlasAnimations.includes('pin-arrival'),null,{timeout:4000});
  await click('.pair-open');
  await page.waitForFunction(()=>window.atlasAnimations.includes('read-span'),null,{timeout:4000});
  await close();await click('#play');
  assert.equal(await at('#play').getAttribute('aria-pressed'),'true');
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.waitForFunction(()=>document.querySelector('#play').getAttribute('aria-pressed')==='false');
  await goto('#year=1200&lang=en');await at('.map-pair-pin[data-side="1"]').press('Enter');
  assert.equal(await at('#detail [data-action="save"]').getAttribute('data-id'),'cahokia');
  await click('[data-action="read-entry-sources"]');assert.equal(await at(':focus').getAttribute('id'),'entry-sources');
  await click('[data-action="close-detail"]');assert.equal(await pins.count(),2);
  mark('Pin and chart motion, live reduced-motion cancellation, keyboard map entry and evidence return');
}
