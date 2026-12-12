// Reviewed against every December 31 CShapes selection from 2011 through
// 2019. These 2022 Natural Earth outlines are separate reference context.
// Their existing per-feature windows permit backward use from 2011.
// tests/island-context.test.mjs checks all polygon components for conflicts.
const sourceCommit='ca96624a56bd078437bca8184e78163e5039ad19';
const islands=new Set([
  'GRL','FRO','GGY','IMN','JEY','SPM','BMU','SHN','STP', // Atlantic
  'ABW','AIA','ATG','BLM','CUW','CYM','DMA','GRD','KNA','LCA',
  'MAF','MSR','SXM','TCA','VGB','VIR', // Caribbean
  'SYC','IOA', // Indian Ocean
  'ASM','COK','FSM','GUM','KIR','MHL','MNP','NFK','NIU','NRU',
  'PCN','PLW','TON','TUV','VUT','WLF','WSM' // Pacific
]);

export function withIslandContext(annual,contemporaryFeatures,year){
  if(!Number.isInteger(year)||year<2011||year>2019||
     !annual.some(f=>f.properties.sourceDataset==='cshapes-2.0'&&
       f.properties.selectedDate===year+'-12-31'))return annual;
  const represented=new Set(annual.flatMap(({properties:p})=>[p.id,p.code,p.isoCode,p.name?.en]));
  const context=[];
  for(const feature of contemporaryFeatures){
    const p=feature.properties,window=p.contextValidity;
    if(!islands.has(p.code)||p.category==='disputed'||p.claim||
       p.sourceDataset!=='natural-earth-50m'||p.sourceCommit!==sourceCommit||
       p.sourceYear!==2022||p.geometryVintage!==2022||
       window?.backwardReviewed!==true||!Number.isInteger(window.start)||
       !Number.isInteger(window.end)||year<window.start||year>window.end||
       represented.has(p.id)||represented.has(p.code)||represented.has(p.name?.en))continue;
    represented.add(p.code);
    context.push({...feature,properties:{...p,contemporary:true,islandContext:true,countryPeriodSupplement:true}});
  }
  return context.length?[...context,...annual]:annual;
}
