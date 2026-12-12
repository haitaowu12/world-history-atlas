import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {validYear,toOrdinal} from '../dist/core.mjs';
import {featureSourceYear,historicalContextFeatures,reviewedIntervalContains} from '../dist/atlas-model.mjs';
import {CSHAPES_RANGE} from '../dist/cshapes-history.mjs';
import {reviewedRegionalFeature} from '../dist/regional-chronology.mjs';

const ROOT=fileURLToPath(new URL('../',import.meta.url));
const sha=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
const mergeIntervals=intervals=>{
  const result=[];
  for(const [start,end]of [...intervals].sort((a,b)=>a[0]-b[0]||a[1]-b[1])){
    const last=result.at(-1);
    if(last&&toOrdinal(start)<=toOrdinal(last[1])+1)last[1]=Math.max(last[1],end);
    else result.push([start,end]);
  }
  return result;
};

export function historicalFeatureInterval(original){
  const feature=reviewedRegionalFeature(original),sourceYear=featureSourceYear(feature);
  if(!validYear(sourceYear))return null;
  const interval=feature.properties?.contextValidity;
  if(!reviewedIntervalContains(interval,interval?.start))return [sourceYear,sourceYear];
  const start=interval.backwardReviewed===true?interval.start:Math.max(interval.start,sourceYear);
  return start<=interval.end?[start,interval.end]:null;
}

export function buildHistoricalLayerIndex(root=ROOT){
  const dataDir=path.join(root,'dist/data'),manifestBytes=fs.readFileSync(path.join(dataDir,'map-snapshots.json'));
  const manifest=JSON.parse(manifestBytes),sourceURLs=new Set(),featureIds=new Set(),allFeatures=[];
  // Keep the released manifest reproducible. Supplemental source plates are
  // independent, additive collections with the same feature contract.
  const supplements=fs.readdirSync(dataDir).filter(name=>/^(early|medieval|later)-fills(-[0-9]+)?\.geojson$/.test(name)).sort().map(file=>{
    const bytes=fs.readFileSync(path.join(dataDir,file)),collection=JSON.parse(bytes);
    if(bytes.length>450000||!collection.features?.length||collection.sourceCommit!==manifest.sourceCommit||
       collection.license!=='GPL-3.0-only')throw Error('Check supplemental source and licence: '+file);
    for(const f of collection.features){
      const p=f.properties;
      if(!p.id.startsWith('extra-')||!p.name?.en||!p.name.zh||!p.contextValidity||
         !historicalFeatureInterval(f)||p.contextValidity.end>=CSHAPES_RANGE.start||
         !p.sources?.length||!['MultiPolygon','Polygon'].includes(f.geometry?.type))
        throw Error('Invalid supplementary outline: '+p.id);
    }
    return {file,featureCount:collection.features.length,supplement:true};
  });
  supplements.push({file:'china-open-ming-1580.geojson',featureCount:1,supplement:true,licenseFile:'china-open-ming-1580.LICENSE.md'});
  const layers=[...manifest.layers,...supplements].map(layer=>{
    const raw=fs.readFileSync(path.join(dataDir,layer.file)),digest=sha(raw),collection=JSON.parse(raw);
    if(layer.outputSha256&&layer.outputSha256!==digest)throw Error('Source layer hash differs from the existing map manifest: '+layer.file);
    if(collection.type!=='FeatureCollection'||!Array.isArray(collection.features)||collection.features.length!==layer.featureCount)
      throw Error('Source layer does not match its declared feature count: '+layer.file);
    allFeatures.push(...collection.features);
    const intervals=[],annualSupplements=[],snapshotYears=new Set();
    for(const feature of collection.features){
      const id=feature.properties?.id;
      if(!id||featureIds.has(id))throw Error('Missing or duplicate historical feature ID: '+id);
      featureIds.add(id);
      const interval=historicalFeatureInterval(feature);
      if(interval){
        intervals.push(interval);
        if(feature.properties.countryPeriodSupplement)annualSupplements.push(interval);
        const year=feature.properties.year;
        if(validYear(year)&&year>=interval[0]&&year<=interval[1])snapshotYears.add(year);
      }
      for(const source of feature.properties.sources||[]){const url=new URL(source.url);url.hash='';sourceURLs.add(url.href);}
    }
    return {file:layer.file,bytes:raw.length,sha256:digest,featureCount:collection.features.length,
      ...(layer.supplement&&layer.licenseFile?{supplement:true,sourceSha256:collection.sourceSha256,licenseFile:layer.licenseFile}:layer.supplement?{supplement:true,sourceCommit:manifest.sourceCommit,licenseFile:"territories.LICENSE"}:{}),
      annualSupplements:mergeIntervals(annualSupplements),intervals:mergeIntervals(intervals),snapshotYears:[...snapshotYears].sort((a,b)=>a-b),
      featureIds:collection.features.map(feature=>feature.properties.id)};
  });
  return {
    schemaVersion:1,
    purpose:'Transport index for the original manifest and dated regional supplements. Each row retains its source and eligibility dates.',
    sourceManifest:'map-snapshots.json',sourceManifestSha256:sha(manifestBytes),
    selectorInputs:Object.fromEntries(['dist/atlas-model.mjs','dist/regional-chronology.mjs','dist/core.mjs'].map(file=>[file,sha(fs.readFileSync(path.join(root,file)))])),
    layers,
    snapshots:manifest.snapshots.map(snapshot=>({year:snapshot.year,featureCount:historicalContextFeatures(allFeatures.filter(feature=>feature.properties.year===snapshot.year),snapshot.year).length})),
    sourceURLs:[...sourceURLs].sort()
  };
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const output=JSON.stringify(buildHistoricalLayerIndex(),null,2)+'\n',target=path.join(ROOT,'dist/data/historical-layer-index.json');
  if(process.argv.includes('--check')){
    if(!fs.existsSync(target)||fs.readFileSync(target,'utf8')!==output)throw Error('Historical layer index is stale; run node scripts/build-historical-layer-index.mjs.');
    console.log('Historical layer index matches the source manifest, geometry files and eligibility selectors.');
  }else{
    fs.writeFileSync(target,output);
    console.log('Wrote dist/data/historical-layer-index.json.');
  }
}
