import {CSHAPES_RANGE} from './cshapes-history.mjs';
import {validYear} from './core.mjs';
import {exactSnapshot,previousSnapshot} from './atlas-model.mjs';

// Selection metadata is generated from the existing, reviewed source windows.
// This module decides which files to fetch; atlas-model still decides which
// features can be shown. It never extends a boundary's temporal validity.
export function requiredHistoricalLayers(index,snapshots,year,{includeGhost=false,display=false}={}){
  if(!validYear(year))return [];
  const previous=includeGhost?previousSnapshot(snapshots,exactSnapshot(snapshots,year)):null;
  // Annual geometry is resident. Never wait on unrelated historical plates
  // while a CShapes date is selected. The full source query stays available
  // to offline audits and previous-snapshot requests.
  const annual=display&&year>=CSHAPES_RANGE.start&&year<=CSHAPES_RANGE.end;
  return index.layers.filter(layer=>
    (annual?layer.annualSupplements??layer.intervals:layer.intervals).some(([start,end])=>year>=start&&year<=end)||
    (previous&&layer.snapshotYears.includes(previous.year))
  );
}

export function createHistoricalLayerLoader(index,snapshots,loadCollection,{display=false,onLayer}={}){
  if(index?.schemaVersion!==1||!Array.isArray(index.layers)||typeof loadCollection!=='function')
    throw new TypeError('Unsupported historical layer index or loader.');
  const seen=new Set();
  for(const layer of index.layers){
    if(!layer?.file||seen.has(layer.file)||!Array.isArray(layer.intervals)||!Array.isArray(layer.snapshotYears)||!Array.isArray(layer.featureIds))
      throw new TypeError('Invalid historical layer descriptor.');
    seen.add(layer.file);
  }
  const loaded=new Map(),pending=new Map(),failures=new Map();
  let request=0;
  const required=(year,options)=>requiredHistoricalLayers(index,snapshots,year,{...options,display});
  const featuresFor=layers=>layers.flatMap(layer=>loaded.get(layer.file)?.features||[]);
  const readLayer=layer=>{
    if(loaded.has(layer.file))return Promise.resolve(loaded.get(layer.file));
    if(pending.has(layer.file))return pending.get(layer.file);
    failures.delete(layer.file);
    const promise=Promise.resolve().then(()=>loadCollection(layer.file)).then(collection=>{
      if(collection?.type!=='FeatureCollection'||!Array.isArray(collection.features)||
        collection.features.length!==layer.featureIds.length||
        collection.features.some((feature,i)=>feature?.properties?.id!==layer.featureIds[i]))
        throw new Error('Historical layer contents do not match the index: '+layer.file);
      loaded.set(layer.file,collection);
      onLayer?.(layer.file);
      failures.delete(layer.file);
      return collection;
    }).catch(error=>{
      failures.set(layer.file,error instanceof Error?error.message:String(error));
      throw error;
    }).finally(()=>pending.delete(layer.file));
    pending.set(layer.file,promise);
    return promise;
  };
  return {
    required,
    ready:(year,options)=>validYear(year)&&required(year,options).every(layer=>loaded.has(layer.file)),
    peek:(year,options)=>featuresFor(required(year,options)),
    // Preserve the original manifest order even when network responses arrive
    // out of order: tied source choices must retain their prior winner.
    loadedFeatures:()=>featuresFor(index.layers),
    status(year,options){
      const layers=required(year,options);
      return {
        ready:validYear(year)&&layers.every(layer=>loaded.has(layer.file)),
        files:layers.map(layer=>layer.file),
        loading:layers.filter(layer=>pending.has(layer.file)).map(layer=>layer.file),
        missing:layers.filter(layer=>!loaded.has(layer.file)).map(layer=>layer.file),
        failed:layers.filter(layer=>failures.has(layer.file)).map(layer=>({file:layer.file,message:failures.get(layer.file)}))
      };
    },
    async load(year,options){
      if(!validYear(year))throw new RangeError('Historical layers need a supported civil year; there is no year zero.');
      // A read-only API inspection can warm the cache without superseding the
      // reader's active map request.
      const ticket=options?.passive===true?null:++request,layers=required(year,options);
      // A fast failure must not hide other eligible files on first paint.
      const results=await Promise.allSettled(layers.map(readLayer));
      const failure=results.find(result=>result.status==='rejected');
      if(failure)throw failure.reason;
      return {year,files:layers.map(layer=>layer.file),features:featuresFor(layers),current:ticket!==null&&ticket===request};
    },
    // A view change can supersede a request without discarding useful files.
    cancel(){request++;}
  };
}
