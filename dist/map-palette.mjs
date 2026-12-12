// The shipped graph is computed across dates. Missing layers, filtered subsets
// and order changes therefore cannot reshuffle the surviving territory colours.
import {assign,connect,distinctFrom,isMainland,isTaiwan,nodesFor} from './map-color-graph.mjs';
import {fillGroups} from './map-color-index.mjs';
export {displayColor,NEIGHBOR_DISTANCE_KM} from './map-color-graph.mjs';

const known=new Map(fillGroups.map(([key,color,ids])=>[key,{color,ids:new Set(ids)}]));
const geometryIds=new WeakMap(),paletteCache=new Map();
let nextGeometryId=1;

function mineralPalette(features){
  const nodes=nodesFor(features);
  // Source IDs are versioned by the geometry manifests. The builder verifies
  // all of them, including aliases used when a shared group's partner is hidden.
  const shipped=nodes.every(n=>{
    const entry=known.get(n.key);
    return entry&&n.features.every(f=>entry.ids.has(f.properties.id)&&
      distinctFrom(f.properties).every(key=>known.get(key)?.color!==entry.color));
  });
  const palette=new Map();
  if(shipped){
    for(const n of nodes)for(const f of n.features)palette.set(f.properties.id,known.get(n.key).color);
    return palette;
  }
  // Unknown rows still receive the full proximity check. Known identities
  // retain their stable shades unless a newly observed adjacency forbids it.
  const key=cacheKey(features);
  if(!paletteCache.has(key)){
    const assigned=assign(connect(nodes),known);
    for(const n of nodes)for(const f of n.features)palette.set(f.properties.id,assigned.get(n.key));
    paletteCache.set(key,palette);
    if(paletteCache.size>64)paletteCache.delete(paletteCache.keys().next().value);
  }
  return new Map(paletteCache.get(key));
}

function cacheKey(features){return features.map(f=>{const g=f.geometry;if(g&&!geometryIds.has(g))geometryIds.set(g,nextGeometryId++);const p=f.properties;return [p.id,p.polityId,p.code,p.parent,p.role,p.gwcode,p.isoCode,p.name?.en,p.color,distinctFrom(p).join(','),geometryIds.get(g)||0].join(':');}).sort().join('|');}
export function neighboringDisplayGroups(features){
 const nodes=connect(nodesFor(features));return nodes.flatMap(n=>[...n.neighbors].filter(other=>n.key<other.key).map(other=>({a:n.features.map(f=>f.properties.id),b:other.features.map(f=>f.properties.id)})));
}

export function mapDisplayPalette(features,{scheme='source'}={}){
  if(scheme==='mineral')return mineralPalette(features);
  const palette=new Map(features.map(f=>[f.properties.id,f.properties.color||'#a5bba5']));
  const mainland=features.find(f=>isMainland(f.properties));
  if(mainland)for(const feature of features)if(isTaiwan(feature.properties))
    palette.set(feature.properties.id,palette.get(mainland.properties.id));
  return palette;
}
