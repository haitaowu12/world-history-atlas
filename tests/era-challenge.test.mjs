import test from 'node:test';
import assert from 'node:assert/strict';
import {loadAtlasRecords,readAtlasData} from '../scripts/lib/atlas-records.mjs';
import {createHistoryMedia} from '../dist/history-media.mjs';
import {createEraChallenge,eraRounds} from '../dist/era-challenge.mjs';

const {manifest,records}=loadAtlasRecords();
const media=createHistoryMedia(readAtlasData(manifest.mediaFile));
const byId=id=>records.find(r=>r.id===id);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');

test('all challenge variants have two single-year events, distinct linked images and bilingual evidence',()=>{
  const first=eraRounds(byId,()=>0), second=eraRounds(byId,()=>0.99,first);
  const all=new Set();
  for(const game of [first,second]){
    assert.equal(game.length,5);
    assert.equal(new Set(game.flatMap(r=>r.events.map(e=>e.id))).size,10);
    for(const {events,en,zh,gap,first} of game){
      assert.ok(en.length>40&&zh.length>15);
      assert.equal(events.length,2);
      assert.ok(events[first].year<events[1-first].year);
      assert.equal(gap,Math.abs(events[0].year-events[1].year));
      assert.ok(gap>0&&gap<=50);
      for(const e of events){
        all.add(e.id);
        const item=media.forRecord(e.id).find(i=>i.id===e.assetId);
        assert.ok(item?.date&&item.rights?.url&&item.sourceUrl,e.assetId);
        assert.ok(byId(e.id).sources.includes(e.source));
        assert.equal(e.year,byId(e.id).start);
        assert.equal(e.year,byId(e.id).end);
        assert.ok(e.en&&e.zh);
        for(const s of [e.en,e.zh,item.alt.en,item.alt.zh]) assert.ok(!s.includes(String(e.year)),s);
      }
    }
  }
  assert.equal(all.size,16);
  assert.deepEqual(first.map(r=>r.gap),[42,35,2,1,1]);
  assert.deepEqual(second.map(r=>r.gap),[10,26,2,1,1]);
});

test('a duplicate year, interval, missing record or missing source cannot be scored',()=>{
  for(const override of [{start:800,end:800},{end:759},{sources:[]},null]){
    const get=id=>id==='china-yan-zhenqing-nephew-758'?override&&{...byId(id),...override}:byId(id);
    assert.throws(()=>eraRounds(get,()=>0),/challenge|evidence/);
  }
});

function fixture(language='en',historyMedia=media){
  let html='';
  const game=createEraChallenge({openDialog:value=>{html=value;},byId,lang:()=>language,historyMedia,esc});
  return {game,content:()=>html};
}

test('five rounds score once, preserve the earlier choice and expose events separately from image dates',()=>{
  const {game,content}=fixture();
  assert.equal(game.handle('open-dialog-story','apollo-11'),false);
  assert.equal(game.handle('era-start'),true);
  let expected=0;
  for(let i=0;i<5;i++){
    const question=content();
    assert.match(question,/Which came first/);
    assert.equal((question.match(/data-action="era-pick"/g)||[]).length,2);
    assert.equal((question.match(/data-history-image/g)||[]).length,2);
    assert.doesNotMatch(question,/class="era-date"|Image date|came first\.|data-action="era-next"/);
    game.handle('era-next',String(i));game.handle('era-pick','junk');
    assert.equal(content(),question);
    game.handle('era-pick',i+'-0');
    const answer=content(),dates=[...answer.matchAll(/class="era-date">(\d+) CE/g)].map(m=>Number(m[1]));
    assert.equal(dates.length,2);
    if(dates[0]<dates[1]){expected++;assert.match(answer,/Correct. A came first/);}
    else assert.match(answer,/You chose A. B came first/);
    assert.equal((answer.match(/Event source/g)||[]).length,2);
    assert.equal((answer.match(/Image date/g)||[]).length,2);
    assert.ok(answer.includes('width:'+Math.abs(dates[0]-dates[1])/50*100+'%'));
    game.handle('era-pick',i+'-1');
    assert.equal(content(),answer);
    game.handle('era-next',String(i));game.handle('era-next',String(i));
  }
  assert.ok(content().includes(expected+' of 5 correct'));
  assert.equal((content().match(/data-action="open-dialog-story"/g)||[]).length,10);
  game.handle('era-replay');
  assert.match(content(),/Round 1 of 5/);
  assert.match(content(),/0 correct/);
});

test('a missing catalogue still leaves five playable rounds and ten cited stories in Chinese',()=>{
  const {game,content}=fixture('zh',createHistoryMedia());
  game.start();
  for(let i=0;i<5;i++){
    assert.match(content(),/哪件事发生得更早/);
    assert.doesNotMatch(content(),/data-history-image|undefined|<details/);
    game.handle('era-pick',i+'-1');
    assert.equal((content().match(/事件来源/g)||[]).length,2);
    assert.doesNotMatch(content(),/undefined|图像年代/);
    game.handle('era-next',String(i));
  }
  assert.match(content(),/共 5 题/);
  assert.match(content(),/再来一轮/);
});
