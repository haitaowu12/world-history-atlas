import test from 'node:test';
import assert from 'node:assert/strict';
import {createPathWriter,outlineGeometry,fillClass,referenceAreas} from '../dist/cartography.mjs';

test('outline reuse follows the actual geometry and projection, independent of the selected year',()=>{
  const write=createPathWriter(),shape={geometry:{},properties:{year:1917}},writes=[];
  const node={setAttribute:(attr,value)=>writes.push([attr,value]),removeAttribute:attr=>writes.push([attr])};
  let runs=0;
  const paint=()=>String(++runs);
  write(node,shape,1,paint);
  write(node,{...shape,properties:{year:1918}},1,paint);
  assert.deepEqual(writes,[['d','1']]);
  write(node,shape,2,paint);
  const changed={...shape,geometry:{}};
  write(node,changed,2,paint);
  const open={...changed,properties:{visualTreatment:'influence-sphere',openBoundary:[]}};
  assert.equal(outlineGeometry(open),open.properties.openBoundary);
  write(node,open,2,()=>null);
  assert.deepEqual(writes,[['d','1'],['d','2'],['d','3'],['d']]);
});

test('fixed geography shares shapes without changing the identity or year of a history feature',()=>{
  const row={geometry:{},properties:{year:2011,id:'test',contemporary:true}};
  const [ref]=referenceAreas([row],2022);
  assert.equal(ref.geometry,row.geometry);
  assert.equal(ref.properties.sourceYear,2022);
  assert.equal(ref.properties.id,row.properties.id);
  assert.equal(fillClass(ref,1000),'modern-border reference-fill');
  assert.equal(row.properties.sourceYear,undefined);
  assert.equal(fillClass(row,2011),'territory contemporary-territory');
  assert.match(fillClass({...row,properties:{...row.properties,islandContext:true}},2019),/context-territory island-context/);
});
