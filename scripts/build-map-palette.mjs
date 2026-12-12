// Run after changing geometry, selection windows or the display palette.
// Display aliases coordinate colours only. They do not merge source units,
// extend a boundary's life, or determine political continuity or sovereignty.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {buildHistoricalLayerIndex} from './build-historical-layer-index.mjs';
import {withIslandContext} from '../dist/island-context.mjs';
import {MIN_YEAR,MAX_YEAR} from '../dist/core.mjs';
import {historicalContextFeatures,contemporaryFeaturesAt} from '../dist/atlas-model.mjs';
import {createChinaContextLoader} from '../dist/china-period-context.mjs';
import {composeHistoricalFeatures} from '../dist/map-composition.mjs';
import {selectCshapesAt,CSHAPES_RANGE} from '../dist/cshapes-history.mjs';
import {composeCountryPeriodContext} from '../dist/regional-country-context.mjs';
import {createAmericasLoader,composeAmericasFeatures} from '../dist/americas-history.mjs';
import {nodesFor,connect,assign,displayColor} from '../dist/map-color-graph.mjs';

const root=new URL('../dist/data/',import.meta.url);
const read=file=>JSON.parse(fs.readFileSync(new URL(file,root),'utf8'));
const historic=buildHistoricalLayerIndex().layers.flatMap(layer=>read(layer.file).features);
const annual=read('cshapes-periods-v7.geojson');
const meta=read('contemporary-world.json');
const modern=meta.layers.filter(l=>l.role==='countries').flatMap(l=>read(l.file).features);
const china=createChinaContextLoader(read('china-context-index-v7.json'),async file=>read(file));
const america=createAmericasLoader(read('americas-history.json'),async file=>read(file));

// Explicit exceptions for spelling differences at the 2019/2020 handoff.
// Guadeloupe, Martinique, French Guiana and Réunion have no standalone
// equivalent in the installed Natural Earth layer and remain distinct.
const spellings={115:'SUR',346:'BIH',360:'ROU',640:'TUR',703:'KGZ',710:'CHN',930:'NCL'};
const aliases=new Map();
const link=(from,to)=>aliases.set(from,to);
let handoff=0;
for(const {properties:p} of selectCshapesAt(annual,CSHAPES_RANGE.end)){
  const match=modern.filter(f=>spellings[p.gwcode]?f.properties.code===spellings[p.gwcode]:f.properties.name.en===p.name.en);
  if(!match.length&&[65,66,120,585].includes(p.gwcode))continue;
  assert.equal(match.length,1,'Reconcile CShapes '+p.gwcode+' with current map');
  link(p.polityId,match[0].properties.code);
  handoff++;
}
for(const [id,code] of Object.entries({
  'parent:USA':'USA','parent:CAN':'CAN','parent:newfoundland':'cshapes-21',
  'russia-modern':'RUS',ukraine:'UKR','display:china-taiwan':'CHN',TWN:'CHN',
  'cshapes-713':'CHN','cshapes-255':'DEU',germany:'DEU',joseon:'cshapes-730',
  ottoman:'TUR',qing:'CHN',russian:'RUS',usa:'USA','france-modern':'FRA',uk:'GBR',
  austriahungary:'cshapes-300','british-india':'IND',japan:'JPN',mexico:'MEX',argentina:'ARG',
  'portugal-medieval':'PRT','great-britain':'GBR',muscovy:'RUS',france:'FRA',
  portugal:'PRT',spain:'ESP','brazil-empire':'BRA',chile:'CHL','peru-republic':'PER',
  bolivia:'BOL',paraguay:'PRY',uruguay:'URY',colombia:'COL',ecuador:'ECU',ethiopia:'ETH',
  belgium:'BEL',italy:'ITA',haiti:'HTI',switzerland:'CHE'
}))link(id,code);
const canonical=key=>aliases.get(key)||key;
const groups=new Map();
let frames=0;
function register(f,key){
  if(!groups.has(key))groups.set(key,{key,ids:new Set()});
  groups.get(key).ids.add(f.properties.id);
  return key;
}
const vertices=new Map(),instances=new Map();
function vertex(key){
  if(!vertices.has(key))vertices.set(key,{key,features:[],neighbors:new Set()});
  return vertices.get(key);
}
function include(features){
  if(!features.length)return;
  const rows=nodesFor(features);
  const keys=rows.map(n=>canonical(n.key));
  assert.equal(new Set(keys).size,keys.length,'Concurrent alias conflict: '+keys.filter((k,i)=>i!==keys.indexOf(k)));
  const frame=frames++;
  for(const row of rows){
    const v=vertex(canonical(row.key));
    for(const f of row.features){
      register(f,row.key);
      const key=row.key==='display:china-taiwan'?register(f,nodesFor([f])[0].key):row.key;
      assert.equal(canonical(key),v.key,'Isolated colour must match the shared display group '+key);
      if(!instances.has(f.geometry)){
        const entry={key:String(instances.size),vertex:v,features:[f],neighbors:new Set(),frames:new Set()};
        instances.set(f.geometry,entry);v.features.push(f);
      }
      const instance=instances.get(f.geometry);
      assert.equal(instance.vertex.key,v.key);
      instance.frames.add(frame);
    }
  }
}
include(modern);
let years=0;
for(let year=MIN_YEAR;year<=MAX_YEAR;year++){
  if(!year)continue;
  years++;
  let selected;
  if(year>=CSHAPES_RANGE.start&&year<=CSHAPES_RANGE.end){
    selected=withIslandContext(composeCountryPeriodContext(selectCshapesAt(annual,year),historic,year),modern,year);
  }else if(year>CSHAPES_RANGE.end){
    selected=contemporaryFeaturesAt(modern,historic,year,meta);
  }else{
    selected=composeHistoricalFeatures(historicalContextFeatures(historic,year),(await china.load(year)).features);
  }
  await america.load(year);
  const expected=[...america.covered(year)],divisions=america.peek(year);
  // Both transport responses can arrive independently. Include every state.
  for(let mask=0;mask<2**expected.length;mask++){
    const covered=new Set(expected.filter((_,i)=>mask&(1<<i)));
    include(composeAmericasFeatures(selected,year,covered,divisions.filter(f=>covered.has(f.properties.country))));
  }
}
function edge(a,b){
  if(a===b)return;
  a.neighbors.add(b);b.neighbors.add(a);
}
// Sample each distinct geometry once. Add edges only between geometries
// actually available together. This avoids a union of unrelated empires.
const shapes=connect([...instances.values()]);
for(const shape of shapes){
  for(const other of shape.neighbors){
    if(shape.vertex===other.vertex||shape.frames.size>other.frames.size)continue;
    for(const frame of shape.frames)if(other.frames.has(frame)){edge(shape.vertex,other.vertex);break;}
  }
  for(const key of shape.features[0].properties.displayDistinctFrom||[]){
    const other=vertices.get(canonical(key));if(other)edge(shape.vertex,other);
  }
}
const nodes=[...vertices.values()];
// Anchor a small number of established hues on both sides of source seams.
// The graph still enforces neighbour separation if an anchor would conflict.
const anchors=['USA','CAN','MEX','RUS','GBR','CHN','FRA','ESP'];
const pinned=new Map(anchors.map(key=>[key,{color:displayColor({code:key})}]));
const palette=assign(nodes,pinned);
// Adding the Ming plate changes the colouring order in East Asia. Preserve
// these existing hues together, then verify every edge against the result.
for(const [key,hue] of Object.entries({ming:'#6b9dcd','cshapes-730':'#b2b967',JPN:'#6ab4a0',KOR:'#d78375',tokugawa:'#d78375','cshapes-7351':'#deaa59'})){
  palette.set(canonical(key),hue);
}
let edges=0;
for(const n of nodes)for(const other of n.neighbors){
  edges++;
  assert.notEqual(palette.get(n.key),palette.get(other.key),n.key+' collides with '+other.key);
}
const sorted=[...groups.keys()].sort();
const entries=sorted.map(key=>[key,palette.get(canonical(key)),[...groups.get(key).ids].sort()]);
const output='// Generated by node scripts/build-map-palette.mjs. Display colours only.\n'+
  'export const fillGroups=[\n'+entries.map(row=>'  '+JSON.stringify(row)).join(',\n')+'\n];\n';
const file=new URL('../dist/map-color-index.mjs',import.meta.url);
if(process.argv.includes('--check')){
  if(fs.readFileSync(file,'utf8')!==output)throw Error('Stale palette. Run node scripts/build-map-palette.mjs');
}else fs.writeFileSync(file,output);
console.log({years,frames,shapes:shapes.length,handoff,groups:groups.size,identities:nodes.length,edges:edges/2,colors:new Set(palette.values()).size,bytes:Buffer.byteLength(output)});
