// Map graphics may be reused across years. Metadata and click targets always
// come from the current row, including when only its name or date changed.
export function outlineGeometry(feature) {
  return feature.properties?.visualTreatment==='influence-sphere'
    ? feature.properties.openBoundary : feature.geometry;
}

export function createPathWriter() {
  const drawn=new WeakMap();
  return function setOutline(node,feature,revision,project) {
    const geometry=outlineGeometry(feature),previous=drawn.get(node);
    if(previous?.geometry===geometry && previous?.revision===revision)return;
    const d=project(feature);
    if(d)node.setAttribute('d',d);
    else node.removeAttribute('d');
    drawn.set(node,{geometry,revision});
  };
}

export function referenceAreas(features,vintage) {
  return features.map(f=>({...f,properties:{...f.properties,referenceOnly:true,sourceYear:vintage}}));
}

export function mapNames(lang) {
  return lang==='zh'?
    {history:'历史',reference:'2022 地图',pins:'图钉',layers:'图层',view:'边界来源',pinHint:'显示故事图钉',
     fixed:'2022 年地理参照',frozen:'时间轴只改变故事年份，地图采用 2022 年的地理边界。',
     scope:'颜色区分地图单元。浅色陆地表示本图没有适用的轮廓。',empty:'此年暂无可用的疆域图。可切换到 2022 年地图查找地点。',
     partial:'部分轮廓尚未加载。',islands:'岛屿地理参照（2022 年轮廓）',places:'此地的故事'}:
    {history:'History',reference:'2022 map',pins:'Pins',layers:'Layers',view:'Boundary source',pinHint:'Show story pins',
     fixed:'2022 geography',frozen:'Borders stay at their 2022 source date. The timeline changes the stories.',
     scope:'Colours distinguish map units. Pale land has no eligible outline in this view.',empty:'No dated outlines for this year. Use the 2022 map to locate places.',
     partial:'Some outlines have not loaded.',islands:'Island references from 2022',places:'Stories in this area'};
}

export function updateMapControls(stage,layers,lang) {
  const labels=mapNames(lang);
  const toggle=stage.querySelector('.boundary-view');
  toggle.setAttribute('aria-label',labels.view);
  for(const button of toggle.querySelectorAll('button')){
    button.setAttribute('aria-pressed',String(layers.view===button.dataset.id));
    button.textContent=labels[button.dataset.id];
  }
  const pins=stage.querySelector('#map-pins');
  pins.setAttribute('aria-pressed',String(layers.markers));
  pins.setAttribute('aria-label',labels.pinHint);
  pins.title=labels.pinHint;
  pins.querySelector('span').textContent=labels.pins;
  stage.querySelector('#layer-menu-button').textContent=labels.layers;
  stage.dataset.basemap=layers.view;
}

export function fillClass({properties:p},year){
  if(p.referenceOnly)return 'modern-border reference-fill';
  return ['territory',p.contemporary&&'contemporary-territory',
    (p.sourceYear??p.year)!==year&&'context-territory',p.kind==='culture'&&'cultural-territory',
    p.role==='division'&&'dated-division',p.claim&&'historical-claim',p.islandContext&&'island-context',
    ['diffuse-schematic','historical-overlap','influence-sphere'].includes(p.visualTreatment)&&p.visualTreatment,
    p.polityId==='ayutthaya'&&p.statusPhase&&'earlier-outline-reference'].filter(Boolean).join(' ');
}

// Measure in screen pixels because the SVG labels counter-scale with zoom.
// The same outline can have different names as the selected year changes.
export function createLabelMeasure(doc) {
  const widths=new Map(),view=doc.defaultView;
  const ctx=view?.CanvasRenderingContext2D?doc.createElement('canvas').getContext('2d'):null;
  const family=ctx&&view.getComputedStyle(doc.documentElement).getPropertyValue('--serif').trim();
  doc.fonts?.addEventListener?.('loadingdone',()=>widths.clear());
  return (name,size)=>{
    const key=size+' '+name;
    if(widths.has(key))return widths.get(key);
    if(ctx)ctx.font='600 '+size+'px '+(family||'serif');
    const width=ctx?ctx.measureText(name).width:Array.from(name).reduce((sum,c)=>sum+size*(c.codePointAt(0)>255?1:.62),0);
    // Leave room for the light halo around dark names.
    const result=Math.ceil(width)+6;
    if(widths.size>=4096)widths.clear();
    widths.set(key,result);
    return result;
  };
}
