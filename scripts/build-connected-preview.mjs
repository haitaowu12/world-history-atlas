import {chronicleRows} from '../dist/chronicle-reader.mjs';
import {photos} from '../dist/connected-photos.mjs';
// Build a portable reader from the production modules, without fetching data.
import {readFileSync,writeFileSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {loadReaderRecords,readAtlasData} from './lib/atlas-records.mjs';
import {collections,connectedFiles} from '../dist/connected-edition.mjs';
import {mingPlaces} from '../dist/connected-ming.mjs';

const read=file=>readFileSync(new URL('../dist/'+file,import.meta.url),'utf8');
const ids=new Set([...collections.flatMap(c=>c.recordIds),...connectedFiles.flatMap(f=>readAtlasData(f).map(r=>r.id)),...mingPlaces.flatMap(p=>p.recordIds)]);
const all=loadReaderRecords().records;
const chronicle=chronicleRows(all).map(({id,title,start,end,summary,sources,provenance,location,aliases,dateNote})=>({
 id,title,start,end,summary,sources,location,aliases,dateNote,
 provenance:{periodId:provenance.periodId,originalText:provenance.originalText}
}));
const records=all.filter(r=>ids.has(r.id)).map(
 ({id,title,shortTitle,start,end,summary,location,dateNote,sources})=>({id,title,shortTitle,start,end,summary,location,dateNote,sources}));
if(records.length!==ids.size)throw Error('Missing a preview record');
const land=JSON.parse(read('assets/land.geojson'));
const detailed=Array.from({length:7},(_,i)=>readAtlasData('contemporary-world-0'+(i+1)+'.geojson').features.map(f=>f.geometry)).flat();
const ming=readAtlasData('china-open-ming-1580.geojson');
const images=Object.fromEntries(Object.keys(photos).map(id=>[id,readFileSync(new URL('../dist/assets/objects/'+id+'.jpg',import.meta.url)).toString('base64')]));
const data=gzipSync(JSON.stringify({records,land,detailed,images,ming,chronicle}),{level:9}).toString('base64');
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
['chronicle-reader','connected-reader','connected-ming-map','source-notes','map-geometry'].forEach(s=>add(s+'.mjs'));

async function mount(){
 const load=name=>import('atlas/'+name+'.mjs');
 const [{showChronicle,chronicleLink},{createConnectedReader},{showMing},{sourceNoteHTML},{normalizeMapCollection},{progressFor,investigationContext,collections},{placeSVG},{formatPeriod}]=await Promise.all(
  ['chronicle-reader','connected-reader','connected-ming-map','source-notes','map-geometry','connected-edition','connected-map','core'].map(load));
 const bytes=Uint8Array.from(atob(document.querySelector('#payload').textContent),c=>c.charCodeAt(0));
 const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
 const data=await new Response(stream).json();
 const photoURLs=new Map();
 function getPhotoURL(item){
  const id=item.url.split('/').at(-1);
  if(!data.images[id])return '';
  if(!photoURLs.has(id)){
   const bytes=Uint8Array.from(atob(data.images[id]),c=>c.charCodeAt(0));
   photoURLs.set(id,URL.createObjectURL(new Blob([bytes],{type:'image/jpeg'})));
  }
  return photoURLs.get(id);
 }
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
  const entry=document.querySelector('#chronicle');
  if(entry.lang!==lang){entry.innerHTML=chronicleLink(lang);entry.lang=lang;}
  document.documentElement.lang=lang==='zh'?'zh-CN':'en';
 };
 const reader=createConnectedReader({byId,getPhotoURL,getLand:()=>({coarse,detailed}),getMedia:()=>({items:()=>[],forRecord:()=>[]}),
  getLanguage:()=>lang,setLanguage:next=>{lang=next;},sourceLink,escape:esc,updateURL:url,beginNavigation:()=>{},
  openDialog:html=>{reader.stop();host.innerHTML='<div class="dialog-inner">'+html+'</div>';host.scrollTop=0;}
 });
 // Deliberately opt-in. Reports only this running copy and keeps no log.
 const check=document.querySelector('#check-device');
 let touched=false;
 document.addEventListener('touchstart',()=>{touched=true;},{once:true,passive:true});
 check.onclick=async()=>{
  openPanel(`<section id="device-summary"><h2>${T('Check this device','检查本机阅读体验')}</h2>
   <p>${T('This check stays on your device. Rotate the screen to check the current view in both directions.','检查只在本机运行。转动屏幕可检查横竖屏布局。')}</p>
   <div id="metrics"></div>
   <p role="status">${T('Opening the photographs…','正在读取照片…')}</p>
   <small>${T('Results apply to the open view and this copy of the reader.','结果只适用于当前界面和这一份导读。')}</small></section>`);
  const report=document.querySelector('#device-summary');
  function measure(){
   const fits=[...host.querySelectorAll('#cw-reader,.cw-scene,.cw-main,.cw-body,.cw-piece,.cw-bottom')].every(e=>e.scrollWidth<=e.clientWidth+2);
   const lines=[
    [T('Viewport','视口'),innerWidth+' × '+innerHeight],
    [T('Reading columns','阅读栏'),fits?T('Fit','宽度合适'):T('Overflow','内容超宽')],
    [T('Touch input','触控'),touched?T('Received','已收到'):T('No touch yet','尚未触控')],
    [T('Motion','动态效果'),matchMedia('(prefers-reduced-motion:reduce)').matches?T('Reduced','已减弱'):T('Standard','标准')],
    [T('Chronicle entries','编年记录'),data.chronicle.length]
   ];
   report.querySelector('#metrics').innerHTML=lines.map(([name,value])=>`<div><span>${name}</span><b>${value}</b></div>`).join('');
  }
  measure();
  const controller=new AbortController();
  overlay.addEventListener('close',()=>controller.abort(),{once:true});
  window.addEventListener('resize',measure,{signal:controller.signal});
  document.addEventListener('touchend',measure,{signal:controller.signal});
  let count=0;
  for(const id of Object.keys(data.images)){
   if(!report.isConnected||controller.signal.aborted)return;
   const img=new Image();
   img.src=getPhotoURL({url:id});
   try{await img.decode();if(img.naturalWidth&&img.naturalHeight)count++;}catch{}
  }
  report.querySelector('[role=status]').textContent=T('Photographs decoded','已解码照片')+' · '+count+' / '+Object.keys(data.images).length;
 };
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
  if(action==='chronicle')showChronicle({rows:data.chronicle,lang,openDialog:openPanel,sourceLink,esc});
  if(action==='ming-places')showMing({land:coarse,getOutline:()=>data.ming,d3,lang,openDialog:openPanel,sourceLink,esc});
  if(action==='connected-map')showLocation(collections.find(c=>c.id===id).recordIds[index]);
  if(action==='open-dialog-story')showLocation(id);
 });
 document.getElementById('journeys-nav').onclick=()=>{
  const next=(collections.findIndex(c=>c.key===reader.context().id)+1)%collections.length;
  reader.show(progressFor(collections[next].key));
 };
 reader.show(investigationContext(location.hash,progressFor('pacific')));
}

const css=['field-guide','connected-reader','connected-ming','chronicle-reader'].map(f=>read(f+'.css')).join('\n');
const license=read('assets/d3.LICENSE');
const html=`<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="referrer" content="no-referrer">
<title>World History Atlas · The connected world · 相连的世界</title>
<style>
:root{--sans:system-ui,'PingFang SC',sans-serif;--serif:Georgia,'Songti SC',serif;--navy:#163c56;--ink:#15334b;--accent:#9e4228;--muted:#466275;--line:#d7d8d3}
*{box-sizing:border-box}body{margin:0;background:#e5ecee;font:15px/1.55 var(--sans);color:var(--ink)}
button{cursor:pointer;border:0;font:inherit;color:inherit}button:disabled{opacity:.4;cursor:default}a{color:#145178}small{display:block}
dialog{border:0;color:inherit;background:#fcfaf5;padding:0;box-shadow:0 8px 42px #092c4e1a}
#dialog{position:relative;margin:1vh auto;width:min(1216px,98vw)}#dialog:has(#cw-reader){max-height:calc(96dvh - 52px)}
#chronicle{margin:0 auto;width:min(1216px,96vw)}#chronicle button{margin:0;padding:3px 12px;border:0;background:transparent}
#cw-reader .cw-bar-top{padding-right:0}#cw-reader h2[tabindex="-1"]:focus{outline:none}
#overlay{width:min(1000px,96vw);padding:18px;max-height:94dvh;overflow:auto}
#overlay::backdrop{background:#1025399c}#overlay>button{position:sticky;top:0;z-index:4;background:#edf2f4;color:#17364f;border-radius:6px;padding:9px 16px;margin-bottom:14px}
#overlay p{white-space:pre-line}#overlay svg.cw-art{max-width:680px}
#check-device{background:transparent;color:#145178;min-height:40px;padding:4px 8px}
#metrics>div{display:flex;justify-content:space-between;border-bottom:1px solid #d7d8d3;padding:9px 0}
#about{text-align:center;font-size:12px;padding:2px 8px 8px}#about:lang(zh) .en,#about:lang(en) .zh{display:none}
${css}
</style><script type="importmap">${JSON.stringify({imports})}</script></head>
<body><div id="chronicle"></div><dialog open id="dialog">Opening the reader… · 正在打开导读…</dialog>
<dialog id="overlay"><button>←</button><section></section></dialog><button id="journeys-nav" hidden></button>
<div id="about"><button type="button" id="check-device"><span class="en">Check this device</span><span class="zh">检查本机</span></button> · <span class="en">World History Atlas · Reader preview · Modern coastlines from Natural Earth · </span><span class="zh">普天之下 · 导读预览 · 现代海岸线取自 Natural Earth · </span><a href="https://github.com/haitaowu12/world-history-atlas/tree/review/atlas-world-at-a-glance" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div>
<!-- D3 license
${license}
-->
<script>${read('assets/d3.v7.9.0.min.js')}</script>
<script id="payload" type="application/octet-stream">${data}</script>
<script type="module">(${mount.toString()})().catch(error=>{document.querySelector('#dialog').textContent='Open this downloaded HTML file in a current browser. 请下载后用新版浏览器打开。';console.error(error);});</script>
</body></html>`;
writeFileSync(new URL('../docs/Connected-World.html',import.meta.url),html+'\n');
console.log('Portable reader',records.length,'investigation records,',chronicle.length,'chronicle records,',Buffer.byteLength(html),'bytes');
