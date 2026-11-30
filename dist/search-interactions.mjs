// Keep typing in place. Opening the result sheet is a deliberate action.
export function installSearchInteractions({input,submit,onQuery,onBrowse}) {
 let composing=false;
 const commit=()=>onQuery(input.value);
 const start=()=>{composing=true;};
 const end=()=>{composing=false;commit();};
 const change=event=>{if(!composing&&!event.isComposing)commit();};
 const browse=()=>{if(composing)return;commit();onBrowse();};
 const key=event=>{
  if(event.key!=='Enter'||composing||event.isComposing||event.keyCode===229)return;
  event.preventDefault();browse();
 };
 input.addEventListener('compositionstart',start);
 input.addEventListener('compositionend',end);
 input.addEventListener('input',change);
 input.addEventListener('keydown',key);
 submit.addEventListener('click',browse);
 return {
  get isComposing(){return composing;},
  destroy(){
   input.removeEventListener('compositionstart',start);
   input.removeEventListener('compositionend',end);
   input.removeEventListener('input',change);
   input.removeEventListener('keydown',key);
   submit.removeEventListener('click',browse);
  }
 };
}
