import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {plates} from '../dist/connected-reader.mjs';
import {collections,progressFor,phaseCount,investigationContext} from '../dist/connected-edition.mjs';
import {flows,initialFlow,networkSVG,placeSVG} from '../dist/connected-map.mjs';
import {objects} from '../dist/connected-objects.mjs';
import {evidence,checkChoices} from '../dist/connected-evidence.mjs';
import {gallery} from '../dist/connected-gallery.mjs';
import {mingPlaces} from '../dist/connected-ming.mjs';
import {navigationContext} from '../dist/navigation-state.mjs';
import {loadReaderRecords,readAtlasData} from '../scripts/lib/atlas-records.mjs';
import {normalizeMapCollection} from '../dist/map-geometry.mjs';

const rows=new Map(loadReaderRecords().records.map(r=>[r.id,r]));
const dual=v=>{assert.ok(v.en?.trim());assert.match(v.zh,/\p{Script=Han}/u);};
const langs=['en','zh'];
const asset=path=>readFileSync(new URL('../dist/assets/'+path,import.meta.url),'utf8');

test('every new illustration is reachable and renders three self-contained states in both languages',()=>{
 const ids=collections.flatMap(c=>c.recordIds);
 assert.equal(Object.keys(plates).length,17);
 for(const [id,plate] of Object.entries(plates)){
  assert.ok(ids.includes(id),id);
  assert.ok(rows.has(id),id);
  assert.equal(plate.steps.length,3);
  for(const step of plate.steps){dual(step.label);dual(step.caption);}
  assert.ok(plate.sources.length);
  for(const s of plate.sources){
   assert.match(s.url,/^https:\/\//);
   dual({en:s.evidenceNote,zh:s.evidenceNoteZh});
  }
  for(const lang of langs){
   const states=new Set();
   for(let k=0;k<3;k++){
    const body=plate.draw(k,'review',lang);
    assert.doesNotMatch(body,/NaN|undefined|Infinity|<script|<foreignObject|href="(?!#)/,id);
    const ids=Array.from(body.matchAll(/\bid="([^"]+)"/g),m=>m[1]);
    assert.equal(new Set(ids).size,ids.length,id);
    for(const [,name] of body.matchAll(/(?:href="#|url\(#)([^")]+)/g))assert.ok(ids.includes(name),id+' '+name);
    states.add(body);
   }
   assert.equal(states.size,3,id);
  }
 }
});

test('ten map views maintain local pin bounds, cited endpoints and continuity across 180 degrees',()=>{
 const ctx={};
 vm.runInNewContext(asset('d3.v7.9.0.min.js'),ctx);
 const {d3}=ctx;
 const norm=c=>normalizeMapCollection(c,d3.geoArea);
 const land={coarse:norm(JSON.parse(asset('land.geojson'))),detailed:norm({type:'FeatureCollection',
  features:Array.from({length:7},(_,i)=>readAtlasData('contemporary-world-0'+(i+1)+'.geojson').features).flat()})};
 assert.equal(Object.values(flows).flat().length,10);
 for(const book of collections){
  const key=book.key;
  if(!flows[key]){
   for(const [i,id] of book.recordIds.entries()){
    const text=placeSVG(d3,land,rows.get(id),book.labels[i],'en');
    assert.doesNotMatch(text,/NaN|undefined|data-network-pin|cw-current/);
   }
   continue;
  }
  assert.equal(phaseCount(key,'map'),flows[key].length);
  for(const i of book.recordIds.keys())assert.ok(flows[key][initialFlow(key,i)]);
  for(const net of flows[key]){
   assert.ok(rows.get(net.story).sources.length);dual(net.caption);dual(net.name);
   for(const pin of net.pins){dual(pin.name);assert.ok(rows.get(pin.record).sources.length);}
   for(const [a,b] of net.arcs)assert.ok(net.pins[a]&&net.pins[b]&&a!==b);
   for(const lang of langs){
    const svg=networkSVG(d3,land,net,lang);
    assert.doesNotMatch(svg,/undefined|NaN|Infinity/);
    const marks=[...svg.matchAll(/<circle cx="([^"]+)" cy="([^"]+)"/g)];
    assert.equal(marks.length,net.pins.length);
    for(const [,x,y] of marks)assert.ok(x>=12&&x<=708&&y>=12&&y<=408,net.name.en);
    if(key==='pacific'){
     const path=svg.match(/<path d="([^"]+)" class="cw-current"/)[1];
     const east=net.pins[0].name.en==='Manila';
     const xs=Array.from(path.matchAll(/([\d.-]+),[\d.-]+/g),m=>Number(m[1]));
     assert.ok(xs.length>10);
     for(let i=1;i<xs.length;i++)assert.ok(Math.abs(xs[i]-xs[i-1])<155,path);
     assert.equal(xs.at(-1)>xs[0],east);
    }
   }
  }
 }
});

test('questions cite three distinct chapters, keep valid responses and discard unrecognised choices',()=>{
 assert.equal(Object.values(evidence).flat().length,14);
 for(const {key,recordIds} of collections){
  const tests=evidence[key];
  for(const t of tests){
   dual(t.question);dual(t.why);
   assert.equal(new Set(t.choices).size,3);
   assert.ok(t.choices.includes(t.correct));
   for(const i of t.choices)assert.ok(rows.get(recordIds[i]).sources[0].url);
  }
  assert.ok(checkChoices(key,[99,'constructor',{}]).every(x=>x===null));
  const valid=tests.map(t=>t.correct);
  assert.deepEqual(checkChoices(key,valid),valid);
 }
});

test('museum links attach to the specified object and comparison bars share one scale',()=>{
 const photos=new Set();
 for(const [key,pieces] of Object.entries(objects)){
  for(const [i,o] of pieces.entries()){
   assert.ok(o.credit);
   if(o.photo){
    const id=o.url.split('/').at(-1);
    assert.ok(o.photo.startsWith('https://collectionapi.metmuseum.org/api/collection/v1/iiif/'+id+'/'));
    assert.match(o.photo,/\/\d+\/main-image$/);
    photos.add(o.photo);
   }
   for(const lang of langs){
    const j=(i+1)%pieces.length;
    const html=gallery(key,[i,j],lang,s=>s);
    assert.doesNotMatch(html,/undefined|NaN/);
    if(o.photo)assert.ok(html.includes(o.photo));
    const widths=Array.from(html.matchAll(/style="width:([\d.]+)%"/g),m=>Number(m[1]));
    assert.equal(Math.max(...widths),100);
    assert.ok(Math.abs(widths[0]/widths[1]-o.cm/pieces[j].cm)<1e-5);
   }
  }
 }
 assert.equal(photos.size,34);
});

test('reader URLs and restored state contain no answers, object pairs or arbitrary fields',()=>{
 const fallback={panel:'atlas'};
 const context=investigationContext('#investigation=silver&chapterIndex=6&lens=map&phase=3&answers=1',fallback);
 assert.deepEqual(context,{panel:'investigation',id:'silver',stop:6,view:'map',frame:3});
 assert.deepEqual(navigationContext({...context,answers:[1],pair:[1,2]}),{...context,scroll:0});
 assert.equal(progressFor('silver',{view:'picture',frame:3}).frame,0);
 assert.equal(progressFor('cotton',null).stop,0);
 assert.equal(progressFor('cotton',{stop:'1e1',frame:-1,view:'bad'}).view,'picture');
 assert.equal(investigationContext('#investigation=constructor',fallback),fallback);
 assert.equal(navigationContext({panel:'investigation',id:'__proto__'}).panel,'atlas');
 assert.equal(investigationContext('#investigation=silver&chapterIndex=6&lens=map&phase=3',{...context,scroll:68}).scroll,68);
});

test('seven Ming places are individually sourced and do not introduce a territorial polygon',()=>{
 assert.equal(mingPlaces.length,7);
 assert.equal(new Set(mingPlaces.map(p=>p.id)).size,7);
 for(const p of mingPlaces){
  assert.equal(p.start,1600);assert.equal(p.end,1600);
  assert.equal(p.geometry,undefined);
  dual(p.name);dual(p.detail);dual({en:p.source.evidenceNote,zh:p.source.evidenceNoteZh});
  assert.ok(p.recordIds.every(id=>rows.has(id)),p.id);
 }
});
