import {photoPath} from './connected-photos.mjs';
import {objects} from './connected-objects.mjs';
const dims={H:['Height','高度'],D:['Diameter','直径'],A:['Long side','长边'],W:['Weft','纬向'],L:['Warp','经向'],S:['Spout height','至壶嘴高度']};
// Generic type symbols. Only the common-axis measurement bars are scaled.
const types={
 disc:'M40 6a34 34 0 1 0 .1 0 M40 17l7 16 17 7-17 7-7 16-7-16-17-7 17-7Z',
 tile:'M10 10h60v60H10Z M16 16h48v48H16Z M40 21l18 19-18 19-18-19Z M21 40h38 M40 21v38',
 dish:'M40 5a35 35 0 1 0 .1 0 M40 13a27 27 0 1 0 .1 0 M40 22q25 3 0 36-25-3 0-36 M22 40q3-25 36 0-3 25-36 0',
 bowl:'M6 26Q12 55 30 62V68H50V62Q68 55 74 26Q40 17 6 26ZM6 26Q40 36 74 26M13 43Q40 53 67 43',
 jar:'M25 8H55L53 18C89 43 53 56 57 70H23C27 56-9 43 27 18ZM27 18H53M16 33Q40 39 64 33M20 52Q40 58 60 52',
 ewer:'M30 11H47L45 35Q64 41 57 54Q73 53 70 38Q66 30 52 41L49 35Q76 17 76 45Q76 60 55 60L53 69H24L21 60L5 31L23 46L32 34Z M26 42L49 43M24 58L55 58',
 coin:'M40 5a35 35 0 1 0 .1 0 M40 12a28 28 0 1 0 .1 0 M40 21v38M21 40h38 M26 26L54 54M54 26L26 54'
};
export function gallery(key,pair,lang,esc,getPhotoURL=photoPath){
 const rows=objects[key],zh=lang==='zh',T=(en,cn)=>zh?cn:en;
 const [a,b]=pair.map(k=>rows[k]),scale=Math.max(a.cm,b.cm);
 const marks=[a,b].map((item,i)=>{
  const axis=T(...dims[item.axis]),letter=i?'B':'A';
  const src=getPhotoURL(item);
  const visual=src?`<button class="cw-thumbnail" type="button" data-cw="photo" data-k="${i}" aria-label="${T('Enlarge photograph','放大照片')} · ${esc(item.title[lang])}"><img alt="" src="${esc(src)}"><span aria-hidden="true">＋</span></button>`:
   `<div class="cw-symbol"><svg viewBox="0 0 80 80" aria-hidden="true"><path d="${types[item.shape]}" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round"/></svg><small>${T('Symbol','示意图')}</small></div>`;
  return `<div class="cw-piece"><label><span>${letter}</span><select data-piece="${i}" aria-label="${T('Museum object','馆藏')} ${letter}">${rows.map((r,k)=>`<option value="${k}" ${pair[i]===k?'selected':''} ${pair[1-i]===k?'disabled':''}>${esc(r.title[lang])} · ${esc(r.code)}</option>`).join('')}</select></label>
   <div>${visual}
    <div><strong>${esc(item.title[lang])}</strong><small>${esc(item.place[lang])} · ${esc(item.date[lang])}</small>
    <a href="${item.url}" target="_blank" rel="noopener noreferrer">The Met · ${esc(item.code)} ↗</a>
    ${item.photo?`<a class="cw-photo" href="${esc(item.photo)}" target="_blank" rel="noopener noreferrer">${T('Original image','图像原件')} ↗</a>`:''}</div></div>
    <span class="cw-bar"><i style="width:${100*item.cm/scale}%"></i></span>
    <span class="cw-axis">${axis} · <b>${item.cm} cm</b></span>
    <details><summary>${T('Museum credit','馆藏来源')}</summary><small>The Metropolitan Museum of Art · ${esc(item.credit)}${item.photo?T(' · Public domain image',' · 公有领域图像'):''}</small></details></div>`;
 }).join('');
 const difference=Number(Math.abs(a.cm-b.cm).toFixed(2));
 const note=a.axis!==b.axis?T('Different dimensions selected. Compare lengths only, not overall size.','所选量度的方向不同，只能比较标示的长度。'):
  difference?T(`${a.cm>b.cm?'A':'B'} exceeds ${a.cm>b.cm?'B':'A'} by ${difference} cm on this measure.`,`按此量度，${a.cm>b.cm?'A':'B'} 比 ${a.cm>b.cm?'B':'A'} 多 ${difference} 厘米。`):
  T('Equal measurements can belong to different objects. Compare the accession numbers.','尺寸相同也可能是不同器物，请核对藏品编号。');
 return `<div class="cw-objects">${marks}<p aria-live="polite">${note}</p><small>${T('Tap a photograph to magnify it. Only the bars share a scale. A symbol stands in where a photograph is unavailable for reuse.','点按照片可放大。只有横条采用同一比例，无法收录照片的器物用示意图标出。')}</small></div>`;
}
