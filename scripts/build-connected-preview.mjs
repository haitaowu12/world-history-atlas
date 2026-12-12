// Build a portable reader from the production modules, without fetching data.
import {readFileSync,writeFileSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {loadReaderRecords,readAtlasData} from './lib/atlas-records.mjs';
import {collections,connectedFiles} from '../dist/connected-edition.mjs';
import {mingPlaces} from '../dist/connected-ming.mjs';

const read=file=>readFileSync(new URL('../dist/'+file,import.meta.url),'utf8');
const ids=new Set([...collections.flatMap(c=>c.recordIds),...connectedFiles.flatMap(f=>readAtlasData(f).map(r=>r.id)),...mingPlaces.flatMap(p=>p.recordIds)]);
const records=loadReaderRecords().records.filter(r=>ids.has(r.id)).map(
 ({id,title,shortTitle,start,end,summary,location,dateNote,sources})=>({id,title,shortTitle,start,end,summary,location,dateNote,sources}));
if(records.length!==ids.size)throw Error('Missing a preview record');
const land=JSON.parse(read('assets/land.geojson'));
const detailed=Array.from({length:7},(_,i)=>readAtlasData('contemporary-world-0'+(i+1)+'.geojson').features.map(f=>f.geometry)).flat();
const data=gzipSync(JSON.stringify({records,land,detailed}),{level:9}).toString('base64');
const imports={};
function add(name){
 if(imports['atlas/'+name])return;
 if(!/^[\w-]+\.mjs$/.test(name))throw Error(name);
 const dependencies=[];
 const src=read(name).replace(/(from\s+['"])\.\/([\w-]+\.mjs)(['"])/g,(_,prefix,dep,suffix)=>{
  dependencies.push(dep);return prefix+'atlas/'+dep+suffix;
 });
 imports['atlas/'+name]='data:text/javascript;base64,'+Buffer.from(src).toString('base64');
 dependencies.forEach(add);
}
['connected-reader','connected-ming-map','source-notes','map-geometry'].forEach(s=>add(s+'.mjs'));

async function mount(){
 const load=name=>import('atlas/'+name+'.mjs');
 const [{createConnectedReader},{showMing},{sourceNoteHTML},{normalizeMapCollection},{progressFor,investigationContext,collections},{placeSVG},{formatPeriod}]=await Promise.all(
  ['connected-reader','connected-ming-map','source-notes','map-geometry','connected-edition','connected-map','core'].map(load));
 const bytes=Uint8Array.from(atob(document.querySelector('#payload').textContent),c=>c.charCodeAt(0));
 const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
 const data=await new Response(stream).json();
 const byId=id=>data.records.find(r=>r.id===id);
 const coarse=normalizeMapCollection(data.land,d3.geoArea);
 const detailed=normalizeMapCollection({type:'FeatureCollection',features:data.detailed.map(geometry=>({type:'Feature',geometry}))},d3.geoArea);
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let lang=(location.hash.includes('lang=zh')||(!location.hash&&navigator.language.startsWith('zh')))?'zh':'en';
 const T=(en,zh)=>lang==='zh'?zh:en;
 const host=document.querySelector('#dialog'),overlay=document.querySelector('#overlay'),panel=overlay.querySelector('section');
 const sourceLink=s=>`<a href="${esc(s.url)}" rel="noopener noreferrer" target="_blank">${esc(s.title)} ↗</a> <small>${esc(s.publisher)}</small>${sourceNoteHTML(s,lang,esc)}`;
 const openPanel=html=>{
  panel.innerHTML=html;
  overlay.querySelector('button').textContent=T('← Back to reading','← 返回导读');
  if(!overlay.open)overlay.showModal();overlay.scrollTop=0;
 };
 overlay.querySelector('button').onclick=()=>overlay.close();
 const url=()=>{
  const p=reader.context();if(!p)return;
  const hash='#'+new URLSearchParams({lang,investigation:p.id,chapterIndex:p.stop,lens:p.view,phase:p.frame});
  try{history.replaceState(null,'',hash);}catch{}
  const map=host.querySelector('[data-action=connected-map]');
  if(map)map.textContent=T('Show location','查看位置')+' ↗';
  document.documentElement.lang=lang==='zh'?'zh-CN':'en';
 };
 const reader=createConnectedReader({byId,getLand:()=>({coarse,detailed}),getMedia:()=>({items:()=>[],forRecord:()=>[]}),
  getLanguage:()=>lang,setLanguage:next=>{lang=next;},sourceLink,escape:esc,updateURL:url,beginNavigation:()=>{},
  openDialog:html=>{reader.stop();host.innerHTML='<div class="dialog-inner">'+html+'</div>';host.scrollTop=0;}
 });
 const showLocation=id=>{
  const r=byId(id);if(!r)return;
  const label=String(r.start).replace('-','−');
  openPanel(`<h2>${esc(r.title[lang])}</h2>${placeSVG(d3,coarse,r,{en:label,zh:label},lang)}
    <p>${esc(r.location.labelI18n?.[lang]||r.location.label)} · ${esc(formatPeriod(r,lang))}</p>
    <p>${esc(r.summary[lang])}</p><ol>${r.sources.map(s=>`<li>${sourceLink(s)}</li>`).join('')}</ol>`);
 };
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-action]');if(!b)return;
  const {action,id,index}=b.dataset;
  if(action==='ming-places')showMing({land:coarse,d3,lang,openDialog:openPanel,sourceLink,esc});
  if(action==='connected-map')showLocation(collections.find(c=>c.id===id).recordIds[index]);
  if(action==='open-dialog-story')showLocation(id);
 });
 document.getElementById('journeys-nav').onclick=()=>{
  const next=(collections.findIndex(c=>c.key===reader.context().id)+1)%collections.length;
  reader.show(progressFor(collections[next].key));
 };
 reader.show(investigationContext(location.hash,progressFor('pacific')));
}

const css=['field-guide','connected-reader','connected-ming'].map(f=>read(f+'.css')).join('\n');
const license=read('assets/d3.LICENSE');
const html=`<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="referrer" content="no-referrer">
<title>World History Atlas · The connected world · 相连的世界</title>
<style>
:root{--sans:system-ui,'PingFang SC',sans-serif;--serif:Georgia,'Songti SC',serif;--ink:#15334b;--accent:#9e4228;--muted:#466275;--line:#d7d8d3}
*{box-sizing:border-box}body{margin:0;background:#e5ecee;font:15px/1.55 var(--sans);color:var(--ink)}
button{cursor:pointer;border:0;font:inherit;color:inherit}button:disabled{opacity:.4;cursor:default}a{color:#145178}small{display:block}
dialog{border:0;color:inherit;background:#fcfaf5;padding:0;box-shadow:0 8px 42px #092c4e1a}
#dialog{position:relative;margin:1vh auto;width:min(1216px,98vw)}#dialog:has(#cw-reader){max-height:93dvh}
#cw-reader .cw-bar-top{padding-right:0}#cw-reader h2[tabindex="-1"]:focus{outline:none}
#overlay{width:min(1000px,96vw);padding:18px;max-height:94dvh;overflow:auto}
#overlay::backdrop{background:#1025399c}#overlay>button{border-radius:6px;padding:9px 16px;margin-bottom:14px}
#overlay p{white-space:pre-line}#overlay svg.cw-art{max-width:680px}
#about{text-align:center;font-size:12px;padding:2px 8px 8px}#about:lang(zh) .en,#about:lang(en) .zh{display:none}
${css}
</style><script type="importmap">${JSON.stringify({imports})}</script></head>
<body><dialog open id="dialog">Opening the reader… · 正在打开导读…</dialog>
<dialog id="overlay"><button>←</button><section></section></dialog><button id="journeys-nav" hidden></button>
<div id="about"><span class="en">World History Atlas · Reader preview · Modern coastlines from Natural Earth · </span><span class="zh">普天之下 · 导读预览 · 现代海岸线取自 Natural Earth · </span><a href="https://github.com/haitaowu12/world-history-atlas/tree/review/atlas-world-at-a-glance" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div>
<!-- D3 license
${license}
-->
<script>${read('assets/d3.v7.9.0.min.js')}</script>
<script id="payload" type="application/octet-stream">${data}</script>
<script type="module">(${mount.toString()})().catch(error=>{document.querySelector('#dialog').textContent='Open this downloaded HTML file in a current browser. 请下载后用新版浏览器打开。';console.error(error);});</script>
</body></html>`;
writeFileSync(new URL('../docs/Connected-World.html',import.meta.url),html+'\n');
console.log('Portable reader',records.length,'records,',Buffer.byteLength(html),'bytes');
