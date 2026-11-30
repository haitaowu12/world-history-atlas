import test from 'node:test';
import assert from 'node:assert/strict';
import {installSearchInteractions} from '../dist/search-interactions.mjs';

function setup(){
 const input=new EventTarget(),submit=new EventTarget(),queries=[],opens=[];
 input.value='';
 const controller=installSearchInteractions({input,submit,onQuery:value=>queries.push(value),onBrowse:()=>opens.push(input.value)});
 const send=(type,props={})=>{const event=new Event(type,{cancelable:true});Object.assign(event,props);input.dispatchEvent(event);return event;};
 return {input,submit,queries,opens,controller,send};
}
test('English typing updates results without opening or moving the search field; Enter opens once',()=>{
 const s=setup();s.input.value='water';s.send('input');
 assert.deepEqual(s.queries,['water']);assert.deepEqual(s.opens,[]);
 assert.equal(s.send('keydown',{key:'Enter'}).defaultPrevented,true);
 assert.deepEqual(s.opens,['water']);
});
test('Chinese candidate confirmation does not become a result-sheet submission',()=>{
 const s=setup();s.send('compositionstart');s.input.value='bei';s.send('input',{isComposing:true});
 assert.equal(s.controller.isComposing,true);assert.deepEqual(s.queries,[]);
 assert.equal(s.send('keydown',{key:'Enter',isComposing:true}).defaultPrevented,false);
 assert.deepEqual(s.opens,[]);
 s.input.value='北京';s.send('compositionend');assert.deepEqual(s.queries,['北京']);
 // Some IME confirmation sequences report keyCode 229 after compositionend.
 assert.equal(s.send('keydown',{key:'Enter',keyCode:229}).defaultPrevented,false);
 assert.deepEqual(s.opens,[]);
 s.send('keydown',{key:'Enter'});assert.deepEqual(s.opens,['北京']);
});
test('explicit button and native clear preserve the complete query and can recover to all results',()=>{
 const s=setup();s.input.value='Māori';s.submit.dispatchEvent(new Event('click'));
 assert.deepEqual(s.opens,['Māori']);s.input.value='';s.send('input');assert.equal(s.queries.at(-1),'');
 s.submit.dispatchEvent(new Event('click'));assert.deepEqual(s.opens,['Māori','']);
});
test('detaching search handlers cannot leave duplicate submit listeners',()=>{
 const s=setup();s.controller.destroy();s.send('keydown',{key:'Enter'});s.submit.dispatchEvent(new Event('click'));
 assert.deepEqual(s.opens,[]);assert.deepEqual(s.queries,[]);
});
