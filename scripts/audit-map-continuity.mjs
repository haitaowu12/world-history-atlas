// Compare the same source features with both palettes. Pass an exported copy
// of the earlier standalone map-palette.mjs to include a baseline.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {mapDisplayPalette} from '../dist/map-palette.mjs';
import {historicalContextFeatures,contemporaryFeaturesAt} from '../dist/atlas-model.mjs';
import {selectCshapesAt} from '../dist/cshapes-history.mjs';
import {createAmericasLoader,composeAmericasFeatures} from '../dist/americas-history.mjs';
import {composeCountryPeriodContext} from '../dist/regional-country-context.mjs';
import {withIslandContext} from '../dist/island-context.mjs';
import {buildHistoricalLayerIndex} from './build-historical-layer-index.mjs';

const baseline=process.argv[2]?(await import(pathToFileURL(process.argv[2]))).mapDisplayPalette:null;
const read=file=>JSON.parse(readFileSync(new URL('../dist/data/'+file,import.meta.url),'utf8'));
const cs=read('cshapes-periods-v7.geojson'),meta=read('contemporary-world.json');
const modern=meta.layers.filter(l=>l.role==='countries').flatMap(l=>read(l.file).features);
const america=createAmericasLoader(read('americas-history.json'),async file=>read(file));
const history=buildHistoricalLayerIndex().layers.flatMap(l=>read(l.file).features);
const windows=[[1199,1201],[1500,1501],[1799,1801],[1852,1854],[1866,1868],[1884,1887],
  [1913,1915],[1938,1948],[1989,1993],[1999,2004],[2010,2012],[2018,2026]];
const totals={transitions:0,matched:0,changes:0,baselineChanges:baseline?0:null};
for(const [first,last] of windows){
  let previous;
  for(let y=first;y<=last;y++){
    const features=y<1886?historicalContextFeatures(history,y):
      y>2019?contemporaryFeaturesAt(modern,history,y,meta):
      withIslandContext(composeCountryPeriodContext(selectCshapesAt(cs,y),history,y),modern,y);
    await america.load(y);
    const rows=composeAmericasFeatures(features,y,america.covered(y),america.peek(y));
    const now=mapDisplayPalette(rows,{scheme:'mineral'}),old=baseline?.(rows,{scheme:'mineral'});
    if(previous){
      totals.transitions++;
      for(const [id,color] of now)if(previous.now.has(id)){
        totals.matched++;
        if(color!==previous.now.get(id))totals.changes++;
        if(old&&old.get(id)!==previous.old.get(id))totals.baselineChanges++;
      }
    }
    previous={now,old};
  }
}
console.log(totals);
assert.ok(totals.matched>0);
assert.equal(totals.changes,0);
