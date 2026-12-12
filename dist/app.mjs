import {showChronicle,chronicleLink,chronicleRows} from './chronicle-reader.mjs';
import {chronicleFiles,applyChronicle} from './chronicle.mjs';
import {collections,connectedFiles,applyDepth,depthFile,investigationContext} from './connected-edition.mjs';
import {createConnectedReader,invitation,connectedIndex} from './connected-reader.mjs';
import {showMing} from './connected-ming-map.mjs';
let connectedReader;
import {fieldFiles,fieldCourses,addFieldMedia,fieldMediaFile,fieldEdition} from './field-edition.mjs';
import {createFieldGuide,fieldTeaser,fieldContext} from './field-guide.mjs';
let fieldGuide;
import {withIslandContext} from './island-context.mjs';
import {createLabelMeasure,mapNames,updateMapControls,outlineGeometry,createPathWriter,referenceAreas,fillClass} from './cartography.mjs';
import {locationCaption} from './pair-locations.mjs';
import {applyReaderCorrections} from './jiangshan-corrections.mjs';
import {createEraChallenge} from './era-challenge.mjs';
let eraChallenge;
import {WORLD_PAIRS} from './world-pairs.mjs';
import {pairAt,readingChoices} from './perspective.mjs';
import {pairedReading,pairLibrary,placeBadges,comparisonMap} from './paired-reading.mjs';
import {createComparison} from './compare.mjs';
import {installSearchInteractions} from './search-interactions.mjs';
import {appendSharedMapState,readSharedMapState,boundedIndex,createNavigationHistory,navigationContext} from './navigation-state.mjs?v=4';
import {uiIcon} from './ui-icons.mjs';
import {renderKnowledgeGraphic} from './knowledge-graphics.mjs?v=1';
import {readerDateNote,readerFactLines,readerSourceListHTML,readerReviewLimit} from './reader-copy.mjs?v=1';
import {createVisualLibrary} from './visual-library.mjs?v=26';
import {entryMediaFigures,createHistoryMedia,mediaFigures,mediaThumbnail,handleHistoryImageError} from './history-media.mjs?v=7';
import {applyPlaceLabelTranslations} from './place-labels.mjs';
import {civilizationOverlaps} from './civilization-tracks.mjs';
import {periodTracks,chinaTransitions,chinaTransitionSource,chinaCourtSequences} from './period-tracks.mjs?v=2';
import {warYears,warMapFollowup} from './war-map.mjs';
import {compactPoliticalTimeline} from './compact-timeline.mjs?v=3';
import {createAtlasMotion} from './ui-motion.mjs?v=2';
import {timelineStep,playbackDelay} from './timeline-playback.mjs?v=1';
import {buildReadingCatalog,readingRange} from './reading-catalog.mjs?v=2';
import {createReadingBrowser} from './reading-browser.mjs?v=3';
import {traceForHash,traceFromHash,sharedMilestone,milestoneFromHash} from './share-context.mjs?v=1';
import {installSourceNoteTranslations,sourceNoteHTML} from './source-notes.mjs?v=1';
import {createAmericasLoader,composeAmericasFeatures,readingStepYear,americasParentLabels} from './americas-history.mjs?v=2';
import {DEFAULT_LAYERS,selectMapView,restoreMapLayers} from './map-views.mjs?v=2';
import {applySearchUpdate,applyReviewedUpdate} from './upstream-intake.mjs?v=2';
import {createRegionalExplorer} from './regional-explorer.mjs?v=29';
import {CONTENT_MANIFEST,partitionExpansion,expansionCoverage,applyEvidenceReviews,applySummaryEdits,applyChronologyEdits} from './content-expansion.mjs?v=38';
import {waterFeatures,corridorFeatures,hydroVisible} from './inherited-geography.mjs';
import {normalizeMapCollection} from './map-geometry.mjs';
import {createHistoricalLayerLoader} from './historical-layer-loader.mjs?v=2';
import {featureLabelAnchor} from './map-labels.mjs?v=1';
import {wartimeContextsAt,wartimeCountryReferences,wartimePlaces,wartimeForCountry,applyWartimeFollowup} from './wartime-context.mjs?v=3';
import {mapDisplayPalette} from './map-palette.mjs?v=33';
import {selectCshapesAt,cshapesReadout,CSHAPES_RANGE} from './cshapes-history.mjs?v=37';
import {composeCountryPeriodContext} from './regional-country-context.mjs?v=31';
import {nearbyTurningPoints} from './nearby-context.mjs';
import {createChinaContextLoader,chinaPhaseAt,activePeriodPlaces} from './china-period-context.mjs';
import {composeHistoricalFeatures,outlineCaption,reviewSchematicName} from './map-composition.mjs?v=21';
import {politicalTimelineRecords,politicalTimelineLanes,politicalTimelineLabel} from './political-timeline.mjs?v=2';
import {recordSearchText,relatedRecords} from './core.mjs';
import {chinaRoutes} from './china-library.mjs?v=1';
import {createDiscovery} from './discovery.mjs?v=32';
import {createHistoryReferences} from './history-reference.mjs?v=34';
import {applyChinaReviews,linkChinaContext} from './china-review.mjs?v=2';
import {MIN_YEAR,MAX_YEAR,REGIONS,THEMES,TIME_ANCHORS,normalizeYear,validYear,addYears,formatYear,formatPeriod,yearFromSlider,sliderFromYear,activeAt,filterRecords,contemporaries,stateFromHash,hashFromState,defaultState,validateRecords,validateNotebook,mergeNotebooks,toOrdinal,fromOrdinal} from './core.mjs';
import {REGIONAL,KINDS,ERAS,eraAt,midpoint,representativeYear,inferKind,relatedPolityRecords,rankRecords,exactSnapshot,mapCoverage,historicalContextFeatures,featureSourceYear,featureNameAt as nameAtYear,featureCategoryAt,contemporaryFeaturesAt as selectContemporaryFeatures,reviewedIntervalContains,createFrameQueue,previousSnapshot,yearDistance,timeWindow,timelineLanes,eventsNear,greatCircleKm,nearbyHistories,quizScore,safeMapState} from './atlas-model.mjs?v=33';
import {translations} from './i18n.mjs';
import {journeys,earlySettlements} from './journeys.mjs?v=2';
import {addMapLanguage} from './map-language.mjs';
let searchInteraction,comparison,featuredPair,showPairs,compareOnMap=false;
const $=s=>document.querySelector(s),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const viewHistory=createNavigationHistory({history,location});
const initialNavigationContext=investigationContext(location.hash,fieldContext(location.hash,viewHistory.current())),directorySnapshots={person:null,place:null};
let suppressDialogClose=0,restoreSerial=0,activeRestorationKey='',lastRestorationKey='',pendingHistoricalCountry=null;
Object.assign(translations.en,{explore:'Atlas',chronology:'Timeline',people:'People',challenge:'Challenge',share:'Share ↗',explorer:'EXPLORE THE PAST',allTime:'All history',reset:'Reset',worldView:'◎ World view',layers:'▧ Map layers',mapNote:'Map & sources ↗',mapHint:'Drag to pan · Scroll to zoom · Double-click to trace a place',parallel:'▤ Compare regional timelines',compare:'Compare entries',search:'Places, people, empires…',all:'All',kind:'Type',records:'entries',stories:'entries',story:'entry',allRegions:'All regions',allThemes:'All themes',savedFilter:'Show saved entries',physical:'Physical geography · representative places',territories:'Historical territories',modern:'Modern country outlines',rivers:'Major rivers',labels:'Place & territory labels',ghost:'Previous snapshot outlines',snapshot:'Territory snapshot',snapshotBefore:'before the selected year',territoryMethod:'Selected approximate territories. Each map shows one dated source snapshot; borders do not interpolate between years.',modernMethod:'Modern geography is for orientation, not a historical border claim.',noSnapshot:'No reviewed territory snapshot for this date.',legend:'Selected territories',neutralLand:'Uncolored land is not uninhabited or ungoverned.',nearby:'Nearby turning points',tracePlace:'History near this place',traceIntro:'Explore records with representative points within 400 km. Proximity does not establish continuous settlement or political succession.',throughTime:'Through time',keyFacts:'What to notice',life:'Life milestones',followLife:'Follow this life',routeIntro:'Follow documented journeys and explore historical networks. Lines connect cited locations schematically; they do not reconstruct exact paths.',routesTab:'Journeys & networks',readingTab:'Guided reading',routeTitle:'History moves across the map.',routeCaution:'Schematic connections, not exact travel tracks.',network:'Historical network',documentedJourney:'Historical journey',biography:'Biographical milestones',stops:'places',readSequence:'Guided reading',open:'Explore →',routeEvidence:'Route evidence & dating',chronologyTitle:'Many histories. A shared timeline.',chronologyIntro:'Compare the recorded spans of societies, states, places, and people across regions. Select any bar to open its story on the map.',chronologyNote:'Bars show each entry’s focus period, not continuous control. Short events have a minimum visible width. Empty lanes mean no matching entries in this collection.',chronologyWindow:'Time window',wholeTimeline:'Entire timeline',years:'years',notShown:'more overlapping entries not drawn',atMoment:'AT THIS MOMENT',traceEmpty:'There are no other entries within this radius yet.',challengeTitle:'How well do you know the historical world?',challengeIntro:'Five places, one world map. Read a clue and place a pin. Your score reflects the distance to the representative site, not a historical border.',startChallenge:'Start map challenge',round:'Round',score:'Score',yourGuess:'Your guess',target:'Historical place',distance:'from the representative point',nextRound:'Next place →',finishChallenge:'See results',challengeComplete:'Your journey in perspective.',challengeHint:'Select a point on the map.',keyboardGuess:'Enter coordinates instead',latitude:'Latitude',longitude:'Longitude',submitGuess:'Place pin',playAgain:'Play again',studyPlace:'Explore this place',challengeApprox:'Locations are representative. This is a learning exercise, not a precision survey.',viewSource:'Read the source ↗',peopleTitle:'History, through human lives.',peopleIntro:'Follow scholars, navigators, writers, organizers, and rulers through dated milestones. Each biography links its evidence and distinguishes uncertainty.',sourceChecked:'Source checks are recorded per entry',coverage:'A growing, sourced atlas. Coverage is selective, with dates and uncertainty visible.',aboutTitle:'A world atlas for learning history.',aboutIntro:'An independent global companion inspired by Jiangshan Map: historical territory snapshots, regional chronologies, biographies, journeys, and source-backed stories.',bordersHeading:'Historical territories and uncertainty',bordersMethod:'The territory layer combines curated historical-basemaps snapshots, the Ancient World Mapping Center’s 200 CE Roman outline, and three attributed Jiangshan schematics. Names and broad chronology were checked against cited historical sources, and known anachronisms were excluded. The border lines have not been independently reconstructed. Each snapshot retains its actual year; no border interpolation is claimed. Uncolored land does not imply absence of people or political organization.',scopeHeading:'Coverage and interpretation',scopeMethod:'The collection combines states and events with archaeological places, social and intellectual history, and individual lives. It remains selective. Date ranges are editorial focus periods where indicated; the end of an entry does not mean a people or culture disappeared.',mapMethod:'Physical land and rivers use Natural Earth reference geometry. Historical territories are approximate source polygons, explicitly dated. Modern boundaries are optional orientation only. Location markers are representative points. Nearby markers cluster; use the entry list when places overlap.',copyright:'Original code: MIT. Original narratives: CC BY 4.0. Map datasets retain separate GPL-3.0, ODbL-1.0, and upstream Jiangshan notices. Natural Earth: public domain. D3: ISC. External source pages retain their rights.'});
Object.assign(translations.zh,{explore:'地图',chronology:'时间线',people:'人物',challenge:'挑战',share:'分享 ↗',explorer:'探索世界的过去',allTime:'所有时期',reset:'重置',worldView:'◎ 世界视角',layers:'▧ 地图图层',mapNote:'地图与来源 ↗',mapHint:'拖动平移 · 滚动缩放 · 双击追溯地点',parallel:'▤ 对照各地时间线',compare:'对照条目',search:'搜索地点、人物、帝国……',all:'全部',kind:'类型',records:'条记录',stories:'条记录',story:'条记录',allRegions:'所有地区',allThemes:'所有主题',savedFilter:'仅看收藏',physical:'地理参照 · 代表地点',territories:'历史疆域',modern:'当代国家轮廓',rivers:'主要河流',labels:'地点与政权名称',ghost:'上一快照的边界',snapshot:'疆域快照',snapshotBefore:'早于所选年份',territoryMethod:'精选的近似疆域。每幅图采用有明确年份的资料快照，不在年份之间推算边界。',modernMethod:'当代地理仅用于定位，不表示历史疆界。',noSnapshot:'此时尚无经过筛选的疆域快照。',legend:'精选历史疆域',neutralLand:'未着色地区不代表无人居住或没有政治组织。',nearby:'附近的历史转折',tracePlace:'追溯此地附近历史',traceIntro:'查看代表点位于400公里内的条目。地理相近不表示连续定居或政治继承。',throughTime:'历时探索',keyFacts:'值得留意',life:'生平节点',followLife:'沿地图阅读生平',routeIntro:'跟随有据可查的旅行，探索历史网络。线条仅示意所引地点之间的联系，不复原精确行程。',routesTab:'旅程与网络',readingTab:'主题阅读',routeTitle:'历史，在地图上展开。',routeCaution:'连接线仅为示意，并非精确行走路线。',network:'历史网络',documentedJourney:'历史旅程',biography:'生平节点',stops:'处地点',readSequence:'主题阅读',open:'开始探索 →',routeEvidence:'路线依据与年代',chronologyTitle:'多地历史，同一时间线。',chronologyIntro:'把各地区的社会、国家、地点与人物放在一起比较。点击任意条带，在地图上阅读。',chronologyNote:'条带表示条目的关注时段，不表示始终拥有政治控制。短时事件使用最小可见宽度。空白表示本资料集中尚无符合条件的条目。',chronologyWindow:'时间范围',wholeTimeline:'整个时间轴',years:'年',notShown:'条重叠记录未绘出',atMoment:'此时此刻',traceEmpty:'此范围内暂时没有其他条目。',challengeTitle:'你对历史世界了解多少？',challengeIntro:'五个地点，一张世界地图。阅读线索并落下图钉，得分取决于距代表遗址的距离。',startChallenge:'开始地图挑战',round:'第',score:'得分',yourGuess:'你的落点',target:'历史地点',distance:'距代表地点',nextRound:'下一个地点 →',finishChallenge:'查看成绩',challengeComplete:'回顾你的地图探索。',challengeHint:'点击地图，选择一个位置。',keyboardGuess:'也可输入经纬度',latitude:'纬度',longitude:'经度',submitGuess:'落下图钉',playAgain:'再试一次',studyPlace:'了解这个地点',challengeApprox:'使用的是代表地点，这是学习练习，并非精密测绘。',viewSource:'阅读来源 ↗',peopleTitle:'通过人生，走进历史。',peopleIntro:'沿着有年代依据的节点，认识学者、航海者、作家、组织者与统治者。每篇人物记录都链接证据，并说明年代的不确定性。',sourceChecked:'来源查阅记录见各条目',coverage:'持续扩充、有来源的历史地图；清楚展示年代与不确定性。',aboutTitle:'一张用来学习历史的世界地图。',aboutIntro:'受「江山时序」启发而独立开发的世界历史地图，结合疆域快照、区域年表、人物生平、旅程与有来源的叙事。',bordersHeading:'历史疆域与不确定性',bordersMethod:'疆域图层结合经过筛选的 historical-basemaps 快照、古代世界制图中心的公元200年罗马轮廓，以及三幅注明出处的江山时序示意图。名称与大致历史年代经过所引资料核对，已排除发现的时代错置。边界线本身未经独立重建。每幅图保留实际快照年份，不在年份之间推算疆界。未着色地区不代表无人居住或没有政治组织。',scopeHeading:'覆盖范围与解释',scopeMethod:'资料结合国家与事件、考古地点、社会和思想史以及人物生平，仍属精选内容。注明的年代范围可能只是编辑选取的关注时期。条目结束并不表示相关民族或文化消失。',mapMethod:'陆地与河流采用 Natural Earth 地理参照。历史疆域是明确标注年代的近似数据。当代国家轮廓只在开启时用作定位。标记表示代表地点，相近标记会合并；也可通过列表选择。',copyright:'原创代码：MIT；原创叙事：CC BY 4.0；历史地图数据分别保留 GPL-3.0、ODbL-1.0 与江山时序原始声明；Natural Earth：公有领域；D3：ISC。外部页面保留各自权利。'});
Object.assign(translations.en,{places:'Places',periodGuides:'Period guides',calendars:'Calendars',corridors:'Roads & waterways',sourceProvenance:'Source provenance & review',imported:'Jiangshan Map · source record',importedReview:'Inherited text · independent review pending',moreEntries:'Show more entries',historicalChronicle:'Historical chronicle'});
Object.assign(translations.zh,{places:'地点',periodGuides:'时期导览',calendars:'历法与纪年',corridors:'道路与水道',sourceProvenance:'出处与核查说明',imported:'江山时序 · 来源记录',importedReview:'沿用原资料 · 尚待独立核查',moreEntries:'显示更多条目',historicalChronicle:'历史纪事'});
const POLITY_READINGS={roman:['rome-imperial-city'],carthage:['carthaginian-power'],kush:['meroe-kush'],byzantine:['eastern-roman-empire'],song:['northern-song'],khmer:['angkor'],ilkhanate:['ilkhanid-iran'],aztec:['mexica-triple-alliance'],inca:['inca-imperial-expansion'],ghana:['ghana-wagadu'],'southern-song':['southern-song'],mali:['mali-empire'],ming:['ming-dynasty']};
addMapLanguage(translations);
Object.assign(translations.en,{administrative:'Regional divisions on zoom',territoryMethod:'Historical maps use dated source outlines and explicitly bounded reference stages. China boundaries use separately sourced approximate references; some historical years remain unmapped. The 1886–2019 world layer samples CShapes at 31 December; later maps use a dated Natural Earth reference.',bordersMethod:'Premodern world outlines are selected approximations. China uses selected, separately licensed dated outlines; its earlier Jiangshan political and administrative polygons were removed pending rights clearance. From 1886 through 2019, CShapes supplies source-coded de jure states and dependencies at 31 December, rather than wartime control. From 2020 the shared Natural Earth reference retains its geometry vintage. Neither this layer nor the country directory adjudicates sovereignty. Sources and licenses are attached to each map unit.',copyright:'Code MIT; original narratives CC BY 4.0. CShapes geometry CC BY-NC-SA 4.0. Other map data retain GPL-3.0, ODbL-1.0, CC0 and Jiangshan source notices. Natural Earth public domain; D3 ISC.'});
Object.assign(translations.zh,{administrative:'放大显示历史行政区',territoryMethod:'历史地图使用有日期的来源轮廓和明确限定的参考阶段。中国边界采用另有出处的概略参照，部分历史年份尚无轮廓。1886—2019年世界图按年末选择CShapes边界；之后使用保留数据版本年份的Natural Earth参照。',bordersMethod:'前现代世界轮廓是经过筛选的近似资料。中国部分采用另有许可和日期的精选近似轮廓；较早的江山时序政治及行政多边形因权限未明而移除。1886—2019年按12月31日选择CShapes的法理国家与属地单元，不代表战争实际控制线。2020年以后使用保留版本年份的Natural Earth参照。本图及国家目录不裁定主权；每个地图单元附来源及许可。',copyright:'代码MIT；原创叙事CC BY 4.0；CShapes几何CC BY-NC-SA 4.0；其他地图数据保留GPL-3.0、ODbL-1.0、CC0及江山时序原始声明；Natural Earth公有领域；D3 ISC。'});
const themes={cities:['Cities & daily life','城市与生活'],states:['States & power','国家与权力'],exchange:['Trade & connections','贸易与交流'],knowledge:['Knowledge & invention','知识与发明'],culture:['Art & living cultures','艺术与文化']};
const colors={cities:'#ad6846',states:'#65828e',exchange:'#588a77',knowledge:'#ae9554',culture:'#9e7188'},glyphs={polity:'♜',event:'◆',place:'⌂',culture:'◈',idea:'✧',person:'♙'};
let regionalExplorer,discovery,historyReferences,directorySelection=null,chinaManifest={},chinaData={},chinaSettlements=[],chinaEvents=[],recordIndex=new Map(),listLimit=80,listKey='';
let americasLoader,americasIndex,americasPending=new Set(),americasFailures=new Map();
const writeOutline=createPathWriter(),labelWidth=createLabelMeasure(document);
let referencePlate=[],referencePalette,paintedFeatures=[],partialFrame;
let historicalLoader,historicalLayerIndex={layers:[],snapshots:[],sourceURLs:[]};
const historicalPending=new Map(),historicalFailures=new Map();
let cshapesData,chinaContextIndex,chinaContextLoader,chinaPhaseCache=new Map(),chinaAdminCache=new Map(),chinaAdminPending=new Set(),settlementLayer,administrativeLayer,chinaPlaceLabelBoxes=[];
let mediaCatalog={version:1,items:[]},historyMedia=createHistoryMedia(),mediaLoadFailed=false,visualLibrary=null;
let expansionManifest={},expansionRecords=[],chinaWaterways={rivers:[],lakes:[],labels:[]};
let earlyChinaGuide=null,wartimeData={records:[],sources:{},scope:{}},occupationAreaLayer,occupationPointLayer,warFocusActive=false,warMapActive=false;
let records=[],people=[],routes=[],courses=[],land,countries,rivers,territories,contemporary={features:[]},contemporaryData={},disputedLines={features:[]},disputedAreas={features:[]},snapshotData={snapshots:[]},state=defaultState(),kind='all',notebook={version:1,saved:[],notes:{}},storageOK=true,visible=[],selected=null;
let map,root,projection,path,zoom,width=900,height=600,transform,markerLayer,labelsLayer,territoryLayer,territoryLabelLayer,routeLayer,quizLayer,timer=null,toastTimer=null,journey=null,journeyIndex=0,route=null,routeIndex=0,personIndex=0,territorySelection=null,placeSelection=null,challenge=null,chronologySpan=0,chronologyRegion='all',chronologyScope='key',compactRegion='across',compactFocus='',compactSpan=600,storyBrowserSelection=false;
let readingCatalog=[],readingBrowser,journeyChapter='';
let layers={...DEFAULT_LAYERS};
let projectionRevision=0,hoveredTerritoryId='',territoryLabelBoxes=[],markerLabelBoxes=[],markerObstacles=[];
const coverageCache=new Map(),modernFeatureCache=new Map(),geometryMetrics=new WeakMap(),projectedPaths=new WeakMap();
const yearFrames=createFrameQueue(year=>setYear(year),callback=>requestAnimationFrame(callback),id=>cancelAnimationFrame(id));
const compactViewportQuery=matchMedia('(max-width:900px)');compactViewportQuery.addEventListener('change',()=>{positionReadingControls();if(records.length)renderCompactChronology();});
const motionPreference=matchMedia('(prefers-reduced-motion:reduce)');
let reducedMotion=motionPreference.matches;
motionPreference.addEventListener('change',event=>{reducedMotion=event.matches;if(reducedMotion){stopPlayback();map?.interrupt();}});
const uiMotion=createAtlasMotion(motionPreference);
const t=key=>translations[state.lang][key]||translations.en[key]||key,localized=v=>typeof v==='string'?v:v?.[state.lang]||v?.en||'',regionName=id=>localized(REGIONAL[id]?.name)||id,themeName=id=>themes[id]?.[state.lang==='zh'?1:0]||id,byId=id=>recordIndex.get(id),colorFor=r=>REGIONAL[r.region]?.color||colors[r.theme]||'#6e856e';
const sourceLink=s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)} ↗</a><small>${esc(s.publisher||'')}</small>${sourceNoteHTML(s,state.lang,esc)}`;
const milestoneDate=m=>localized(m.dateLabel)||(m.approximate?(state.lang==='zh'?'约':'c. '):'')+formatYear(m.year,state.lang);
const shortTitle=r=>localized(r.name||r.title).split(/[:：]/)[0];
function evidenceHTML(record){
 const p=record.provenance;if(p?.dataset!=='jiangshan')return '';
 return `<details class="entry-provenance"><summary>${t('sourceProvenance')}</summary><strong class="evidence-badge inherited">${t('imported')}</strong><p>${p.status==='contextualized'?esc(sourceReviewLabel(record)):p.status==='reviewed'?(state.lang==='zh'?'已对所述要点作独立来源核对；保留原始出处。':'The stated points have been checked against independent sources; original provenance is retained.') :t('importedReview')}</p>${p.note?`<p>${esc(localized(p.note))}</p>`:''}${(p.reviewIssues||[]).map(issue=>`<p class="review-issue">${esc(localized(issue.note||issue.reason||issue))}</p>`).join('')}${p.originalText?`<details><summary>${state.lang==='zh'?'原资料措辞':'Original source wording'}</summary><p>${esc(localized(p.originalText.title||p.originalText))}</p>${p.originalText.summary&&localized(p.originalText.summary)!==localized(p.originalText.title)?`<p>${esc(localized(p.originalText.summary))}</p>`:''}</details>`:''}<button class="text-button" data-action="reference-sources">${state.lang==='zh'?'资料来源与核查记录':'Sources and review record'} ↗</button></details>`;
}
function sourceReviewLabel(record){
 if(record.provenance?.status==='contextualized'){
  const zh=state.lang==='zh';
  return zh?'新增解读的依据见各条来源说明。地图点位与时间轴年份沿用原记录。':'The source notes explain what supports this reading. The timeline year and map point come from the earlier record.';
 }
 if(record.provenance?.dataset==='jiangshan')return record.provenance.status==='reviewed'?(state.lang==='zh'?'所述要点已核对；范围见来源说明':'Stated points reviewed; see source notes for scope'):t('importedReview');
 const dates=(record.sources||[]).map(s=>s.checkedAt).filter(date=>/^\d{4}-\d{2}-\d{2}$/.test(date||'')).sort();
 return dates.length?(state.lang==='zh'?'最近记录的来源查阅日期 · ':'Latest documented source check · ')+dates.at(-1):(state.lang==='zh'?'请参阅各条来源与年代说明。':'See the individual sources and dating notes.');
}
function chronicleReviewHTML(stop){const r=stop.review;if(!r)return '';return `<aside class="chronicle-review"><strong>${state.lang==='zh'?'年代与出处说明':'Dating & source context'}</strong><p>${esc(localized(r.note))}</p><details><summary>${state.lang==='zh'?'查看核查依据与原文':'Review evidence & original text'}</summary><ol class="detail-sources">${(r.sources||[]).map(s=>`<li>${sourceLink(s)}</li>`).join('')}</ol><p class="location-caption">${state.lang==='zh'?'原资料篇章':'Original source chapter'} · ${formatYear(r.original.year,state.lang)}</p><p>${esc(localized(r.original.description))}</p></details></aside>`;}
function toast(message){$('#toast').textContent=message;$('#toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').hidden=true,4800);}
function persist(){try{localStorage.setItem('world-history-atlas-notebook-v1',JSON.stringify(notebook));storageOK=true;}catch{storageOK=false;}return storageOK;}
function currentViewContext(){
 const dialog=$('#dialog');if(!dialog?.open)return navigationContext({panel:'atlas'});
 const connected=connectedReader?.context();if(connected)return navigationContext({...connected,scroll:dialog.scrollTop});
 const guide=$('#field-guide');
 if(guide)return navigationContext({panel:'illustration',id:guide.dataset.scene,frame:guide.dataset.frame,scroll:dialog.scrollTop});
 if($('#discovery-results')){
  const entity=$('#people-nav').classList.contains('active')?'person':'place';
  const context=navigationContext({panel:entity==='person'?'people':'places',query:$('#discovery-search')?.value,region:$('#discovery-region')?.value,sort:$('#discovery-sort')?.value,year:$('.discovery-time-filter [data-action="discovery-time"]')?.getAttribute('aria-pressed')==='true'?state.year:null,limit:document.querySelectorAll('#discovery-results .discovery-card').length,scroll:dialog.scrollTop});
  directorySnapshots[entity]=context;return context;
 }
 if(directorySelection){const saved=directorySnapshots[directorySelection.kind];return navigationContext({...saved,panel:directorySelection.kind==='person'?'people':'places',scroll:dialog.scrollTop,directoryScroll:saved?.scroll});}
 if($('#dialog .comparison, #dialog .compare-picker'))return navigationContext({panel:'compare',scroll:dialog.scrollTop});
 if($('#dialog .pair-list'))return navigationContext({panel:'pairs',scroll:dialog.scrollTop});
 if($('#reading-catalog'))return navigationContext({panel:'readings',query:$('#reading-query')?.value,region:$('#reading-region')?.value,theme:$('#reading-theme')?.value,minutes:$('#reading-minutes')?.value,scroll:dialog.scrollTop});
 if($('#chronology-region'))return navigationContext({panel:'timeline',region:chronologyRegion,span:chronologySpan,scope:chronologyScope,scroll:dialog.scrollTop});
 const course=$('#dialog [data-action="start-journey"]');
 if(course)return navigationContext({panel:'course',id:course.dataset.id,scroll:dialog.scrollTop});
 return navigationContext({panel:'atlas'});
}
function beginNavigation(){restoreSerial++;activeRestorationKey='';lastRestorationKey='';regionalExplorer?.cancelRestore?.();viewHistory.begin(currentViewContext());}
function captureNavigationClick(event){
 const target=event.target.closest?.('[data-action],button,[role="button"],#brand-home');if(!target||target.disabled)return;
 const actions=new Set(['open-investigation','chronicle','connected-map','ming-places','field-scene','review-comparison','leave-comparison','visit-pair','compare-pair','pair-library','compare-year','select','open-dialog-story','compact-story','discovery-person','discovery-place','discovery-locate','discovery-people','discovery-places','discovery-back','browse-people','browse-places','start-journey','course-chapter','start-reading-chapter','open-route','open-person-milestones','open-course','reading-library','map-territory','territory','territory-story','trace','trace-coordinates','close-detail','close-dialog']);
 const navs=new Set(['compare-button','explore-nav','people-nav','places-nav','journeys-nav','chronology-nav','chronology-open','brand-home']);
 if(actions.has(target.dataset?.action)||navs.has(target.id)||target.matches('.marker,.territory,.map-pair-pin'))beginNavigation();
}
function applySharedMapState(hash=location.hash){
 const shared=readSharedMapState(hash,layers,{year:state.year,warYears,focusIds:periodTracks.map(track=>track.id),warFocusAvailable:wartimeContextsAt(wartimeData,state.year).length>0});
 ({layers,warMapActive,warFocusActive,compactRegion,compactFocus,compactSpan}=shared);
 if(compactFocus&&compactRegion!=='across'&&!periodTracks.some(track=>track.id===compactFocus&&track.region===compactRegion))compactFocus='';
}
function updateURL(){const p=new URLSearchParams(hashFromState(state).slice(1));if(kind!=='all')p.set('kind',kind);if(route){p.set('route',route.id);if(routeIndex)p.set('stop',routeIndex);}if(journey){p.set('reading',journey.id);if(journeyIndex)p.set('step',journeyIndex);if(journeyChapter)p.set('chapter',journeyChapter);}if(territorySelection?.properties.contemporary)p.set('country',territorySelection.properties.code);if(territorySelection?.properties.sourceDataset==='cshapes-2.0')p.set('unit',territorySelection.properties.code);if(territorySelection?.properties.role==='division')p.set('division',territorySelection.properties.id);if(directorySelection)p.set(directorySelection.kind,directorySelection.id);if(regionalExplorer?.selection()&&!placeSelection)p.set('regions',regionalExplorer.selection());const trace=traceForHash(placeSelection);if(trace&&!route&&!journey&&!state.entry&&!territorySelection&&!directorySelection)p.set('trace',trace);const milestone=!route&&!journey?sharedMilestone(byId(state.entry),personIndex,state.year):'';if(milestone)p.set('milestone',milestone);appendSharedMapState(p,{layers,warMapActive,warFocusActive,compactRegion,compactFocus,compactSpan});
 if(compareOnMap&&state.compare.length===2)p.set('compareMap','1');
 if(pendingHistoricalCountry?.year===state.year)p.set('country',pendingHistoricalCountry.code);
 const context=currentViewContext();
 if(context.panel==='investigation'){p.set('investigation',context.id);p.set('chapterIndex',context.stop);p.set('lens',context.view);p.set('phase',context.frame);}
 if(context.panel==='illustration'){p.set('illustration',context.id);if(context.frame)p.set('frame',context.frame);}
 const hash='#'+p.toString();
 // A later normal write makes an earlier restoration eligible again; an
 // unchanged render must still coalesce its popstate/hashchange pair.
 if(hash!==location.hash||JSON.stringify(context)!==JSON.stringify(viewHistory.current()))lastRestorationKey='';
 viewHistory.write(hash,context);
}
function setActiveNav(id){document.querySelectorAll('.nav-button').forEach(el=>{el.classList.toggle('active',el.id===id);if(el.id===id)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');});}
function openDialog(html,{wide=false,nav=''}={}){
 fieldGuide?.stop();connectedReader?.stop();
 stopPlayback();directorySelection=null;const dialog=$('#dialog');
 dialog.classList.toggle('chronology-dialog',wide);
 $('#dialog-content').innerHTML=`<div class="dialog-inner"><button class="dialog-close" aria-label="${t('close')}" data-action="close-dialog">×</button>${html}</div>`;
 const heading=$('#dialog-content h2');if(heading){heading.id='dialog-title';heading.tabIndex=-1;dialog.setAttribute('aria-labelledby','dialog-title');}else dialog.removeAttribute('aria-labelledby');
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
 (heading||$('#dialog-content .dialog-close'))?.focus({preventScroll:true});
 uiMotion.reveal($('#dialog-content'),'dialog');
 if(nav)setActiveNav(nav);
 updateURL();
}
function dismissDialogWithoutUpdate(){fieldGuide?.stop();connectedReader?.stop();if($('#dialog').open){suppressDialogClose++;$('#dialog').close();}}
function handleDialogCancel(){fieldGuide?.stop();connectedReader?.stop();regionalExplorer?.cancelRestore?.();}
function closeDialog(){handleDialogCancel();directorySelection=null;dismissDialogWithoutUpdate();setActiveNav('explore-nav');updateURL();}
// ESC can be followed immediately by a new deep link. Commit the dismissal now
// and consume its queued close event, as for the explicit close button.
function cancelDialog(event){
 if(!event.cancelable){handleDialogCancel();return;}
 event.preventDefault();
 const comparison=!!$('#dialog .comparison, #dialog .compare-picker');
 closeDialog();
 if(comparison)restoreComparisonFocus();
}
function handleDialogClose(){if(suppressDialogClose){suppressDialogClose--;return;}if($('#dialog .comparison, #dialog .compare-picker'))restoreComparisonFocus();handleDialogCancel();directorySelection=null;setActiveNav('explore-nav');updateURL();}
function clearSelection(){directorySelection=null;pendingHistoricalCountry=null;state.entry='';territorySelection=null;placeSelection=null;selected=null;}
function clearPaths(){personOverview=true;journey=null;journeyChapter='';route=null;routeIndex=0;}
Object.assign(translations.en,{waterways:'East Asian waterways · zoom in',corridorLayer:'Walls, canals & corridors · zoom in',inheritedSchematic:'Inherited schematic',inheritedGeographyNote:'Inherited waterways and corridors appear when zoomed in. Their source display windows and schematic paths have not all been independently verified.',corridorEvidenceNote:'This source-defined span and schematic line are inherited reference context. They do not establish continuous operation, a surveyed alignment, or a documented personal journey.',expansionCoverage:'Regional reading paths',expansionCoverageNote:'Explore the new regional and social-history batches. Counts describe this collection, not completeness. Source notes distinguish inspected pages, indexed evidence and uncertainty.'});
Object.assign(translations.zh,{waterways:'东亚水系 · 放大查看',corridorLayer:'长城、运河与通道 · 放大查看',inheritedSchematic:'继承示意资料',inheritedGeographyNote:'放大地图后可见继承水系与通道；来源的显示窗口和示意路线尚未全部独立核实。',corridorEvidenceNote:'此来源时段与示意线仅供历史参照，不证明持续运作、经过测绘的线路或某个人实际走过的旅程。',expansionCoverage:'区域阅读路径',expansionCoverageNote:'探索新增的区域与社会史内容。数量仅说明当前收录，不表示完整程度。来源说明区分已读取页面、索引证据和不确定性。'});
Object.assign(translations.en,{bordersMethod:'Territorial context combines dated global snapshots, CShapes source-coded annual selections for1886–2019, a contemporary reference layer and the pinned Jiangshan political stages. Geometries retain their own source dates and evidence limits. Rendering checks do not independently reconstruct historical borders. Uncolored land does not imply an absence of people or government.',mapMethod:'Natural Earth supplies physical orientation. Dated inherited East Asian waterways and optional wall, canal and corridor schematics appear on zoom. Their source display windows are not independently established engineering or formation dates. Historical territory geometry is separately dated; point markers are representative locations.'});
Object.assign(translations.zh,{bordersMethod:'疆域参照结合有日期的世界快照、1886—2019年按CShapes来源编码选取的年度单元、当代参照层及固定版本江山时序的政治阶段。各几何保留自己的来源日期与证据局限。渲染检查不等于独立重建历史疆界。未着色地区不表示无人居住或没有政治组织。',mapMethod:'Natural Earth提供自然地理定位。放大后可见继承的东亚水系与可选长城、运河、通道示意。来源显示窗口不等于独立核定的施工或形成年代。历史疆域另有来源日期；点位为代表地点。'});
function resetFilters(){state.region='all';state.theme='all';state.query='';state.savedOnly=false;kind='all';render();resetMap();}
Object.assign(translations.en,{regionsMapButton:'Regions',regionalReference:'States & provinces on zoom · modern reference',regionalAreas:'States & provinces worldwide ↗'});
Object.assign(translations.zh,{regionsMapButton:'行政区',regionalReference:'放大显示州与省区 · 现代参照',regionalAreas:'世界各地州与省区 ↗'});
Object.assign(translations.en,{filters:'Filters',regionalPreview:'Regional preview',layers:'Map view'});
Object.assign(translations.zh,{filters:'筛选',regionalPreview:'各地政权速览',layers:'地图视图'});
Object.assign(translations.en,{readingNav:'Readings',aboutTitle:'Put each story back in its world.'});
Object.assign(translations.zh,{readingNav:'主题阅读',aboutTitle:'把故事放回当时的世界。'});
Object.assign(translations.en,{fullTimeline:'Full timeline ↗',compactTitle:'States and dynasties, side by side',browseStories:'Browse stories',regionalJump:'Regional timeline ↓',closeStories:'Close story browser'});
Object.assign(translations.zh,{fullTimeline:'完整时间线 ↗',compactTitle:'国家与王朝，并行的历史',browseStories:'浏览条目',regionalJump:'区域时间线 ↓',closeStories:'关闭条目列表'});
const compactSearch=matchMedia('(max-width:550px)');
function updateSearchHint(){
 $('#search').placeholder=compactSearch.matches?(state.lang==='zh'?'搜索':'Search'):t('search');
}
function applyLanguage(){
 $('#notebook-nav').innerHTML=uiIcon('notebook');
 $('#notebook-nav').setAttribute('aria-label',state.lang==='zh'?'打开笔记本':'Open notebook');
 $('#notebook-nav').title=state.lang==='zh'?'笔记本':'Notebook';
 $('#search-submit').innerHTML=uiIcon('search');
 $('#search-submit').setAttribute('aria-label',state.lang==='zh'?'浏览搜索结果':'Browse search results');
 $('#search-help').textContent=state.lang==='zh'?'输入关键词筛选；按回车或搜索按钮浏览结果。':'Type to filter; press Enter or the search button to browse results.';
 $('#zoom-reset').innerHTML=uiIcon('locate');
 $('#year-form button').innerHTML=uiIcon('arrow');
 $('#visuals-nav').textContent=state.lang==='zh'?'图像':'Images';
 $('#brand-name').textContent=state.lang==='zh'?'普天之下':'World History Atlas';
 $('#brand-subtitle').textContent=state.lang==='zh'?'WORLD HISTORY ATLAS':'普天之下';
 document.documentElement.lang=state.lang==='zh'?'zh-CN':'en';document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));
 $('#share').innerHTML=uiIcon('share')+'<span>'+(state.lang==='zh'?'分享':'Share')+'</span>';
 $('#regions-map-button').setAttribute('aria-label',state.lang==='en'?'Browse states, provinces and regional units':'浏览州、省与各地行政单元');
 $('#language').textContent=state.lang==='en'?'中文':'EN';$('#language').setAttribute('aria-label',state.lang==='en'?'Switch to Chinese':'Switch to English');updateSearchHint();
 $('#region').innerHTML=`<option value="all">${t('allRegions')}</option>`+REGIONS.map(id=>`<option value="${id}">${esc(regionName(id))}</option>`).join('');
 $('#theme').innerHTML=`<option value="all">${t('allThemes')}</option>`+THEMES.map(id=>`<option value="${id}">${esc(themeName(id))}</option>`).join('');
 $('#era option[value=ce]').textContent=state.lang==='en'?'CE':'公元';$('#era option[value=bce]').textContent=state.lang==='en'?'BCE':'前';
 $('#timeline-ticks').innerHTML=TIME_ANCHORS.map(year=>`<button data-action="year" data-year="${year}">${year===1?(state.lang==='zh'?'公元1年':'1 CE'):year<0?`${Math.abs(year).toLocaleString()} ${state.lang==='zh'?'前':'BCE'}`:year}</button>`).join('');
 $('#stories-close').setAttribute('aria-label',t('closeStories'));
 refreshPlaybackControls();
 renderLayerMenu();
}
function render({mapUpdate=false}={}){
 const previousStory=selected;
 const readingPane=$('.reading-pane'),readingScroll=readingPane.scrollTop;
 $('#project-author').textContent=state.lang==='zh'?'Tony Wu · 更多作品 ↗':'Tony Wu · More projects ↗';
 if(warMapActive&&(!warYears.includes(state.year)||!occupationVisible()))warMapActive=false;
 const warToggle=$('#war-map-toggle');
 warToggle.textContent=warMapActive?(state.lang==='zh'?'退出二战地图':'Exit WWII map'):(state.lang==='zh'?'二战地图':'World War II map');
 warToggle.setAttribute('aria-pressed',String(warMapActive));
 $('.map-stage').classList.toggle('war-map-active',warMapActive);
 if(warFocusActive&&(!occupationVisible()||!wartimeContextsAt(wartimeData,state.year).length))warFocusActive=false;
 yearFrames.cancel();
 if(historicalLoader&&layers.view==='history'&&layers.territories&&!historicalLoader.ready(state.year,{includeGhost:layers.ghost})&&!historicalPending.has(historicalRequestKey(state.year,layers.ghost))&&!historicalFailures.has(historicalRequestKey(state.year,layers.ghost)))loadHistoricalGeometry(state.year,{includeGhost:layers.ghost});
 if(americasLoader&&layers.view==='history'&&!americasLoader.ready(state.year)&&!americasPending.has(state.year)&&!americasFailures.has(state.year)){const year=state.year;americasPending.add(year);americasLoader.load(year).then(()=>americasFailures.delete(year)).catch(error=>{console.warn('Dated Americas context unavailable:',error.message);americasFailures.set(year,error.message);}).finally(()=>{americasPending.delete(year);if(state.year===year){restoreDatedDivisionFromURL();render({mapUpdate:true});}});}
 const base=filterRecords(records,state,notebook.saved).filter(r=>kind==='all'||inferKind(r)===kind);visible=rankRecords(base,state.year,state.query);selected=byId(state.entry)||null;
 showPairs=!challenge&&!warMapActive&&!selected&&!territorySelection&&!placeSelection&&!route&&!journey&&state.mode==='year'&&!state.query&&!state.savedOnly&&state.region==='all'&&state.theme==='all'&&kind==='all';
 if(state.compare.length!==2||state.mode!=='year'||state.query||state.savedOnly||state.region!=='all'||state.theme!=='all'||kind!=='all'||challenge||warMapActive||route||journey)compareOnMap=false;
 featuredPair=showPairs?pairAt(WORLD_PAIRS,state.year,byId):null;
 if(showPairs&&compareOnMap)featuredPair={custom:true,sides:state.compare.map(id=>{
  const row=byId(id);
  return {id,name:row.title,place:locationCaption(row,state.lang),period:formatPeriod(row,state.lang),active:activeAt(row,state.year)};
 })};
 const era=eraAt(state.year);$('#era-title').textContent=localized(era.name);$('#era-question').textContent=localized(era.question);
 $('#map-date').innerHTML=`${Math.abs(state.year).toLocaleString('en-US',{useGrouping:Math.abs(state.year)>=10000})} <span>${state.lang==='zh'?(state.year<0?'公元前':'公元'):(state.year<0?'BCE':'CE')}</span>`;
 uiMotion.update($('#year-form'),state.year,'year');
 if(!searchInteraction?.isComposing)$('#search').value=state.query;$('#region').value=state.region;$('#theme').value=state.theme;
 for(const mode of ['year','all']){$('#mode-'+mode).classList.toggle('selected',state.mode===mode);$('#mode-'+mode).setAttribute('aria-pressed',String(state.mode===mode));}
 $('#kind-tabs').innerHTML=['all','polity','event','place','person'].map(k=>`<button data-action="kind" data-id="${k}" class="${kind===k?'selected':''}" aria-pressed="${kind===k}">${k==='all'?t('all'):localized(KINDS[k])}</button>`).join('');
 $('#results-heading').textContent=`${visible.length} ${visible.length===1?t('story'):t('records')}${state.savedOnly?' · '+t('saved'):''}`;
 // The closed results dialog can hold 80 illustrated cards. Rebuilding it
 // at every slider step creates detached images and DOM while panning time.
 if($('#stories-dialog').open)renderStoryList();
 renderSearchFeedback();
 $('#sidebar-footer').innerHTML=`<span>${records.length} ${t('records')} · 9 ${t('regions')}</span><button data-action="about">${state.lang==='zh'?'资料与方法 ↗':'Sources & method ↗'}</button>`;
 $('#timeline-slider').value=sliderFromYear(state.year);$('#timeline-slider').style.setProperty('--time-progress',`${sliderFromYear(state.year)/80}%`);$('#timeline-slider').setAttribute('aria-valuetext',formatYear(state.year,state.lang));$('#year-input').value=Math.abs(state.year);$('#year-input').max=state.year<0?String(-MIN_YEAR):String(MAX_YEAR);$('#era').value=state.year<0?'bce':'ce';
 $('#era-rail').innerHTML=ERAS.map(e=>`<button class="era-button ${e.id===era.id?'active':''}" data-action="year" data-year="${e.year}" aria-pressed="${e.id===era.id}">${esc(localized(e.short))}</button>`).join('');
 const rail=$('#era-rail');if(width<700&&rail.dataset.activeEra!==era.id){const active=rail.querySelector('.active');if(active)rail.scrollLeft=active.offsetLeft-rail.offsetLeft-(rail.clientWidth-active.offsetWidth)/2;rail.dataset.activeEra=era.id;}
 $('#atlas-count').textContent=`${records.length} ${t('records')} · ${politicalTimelineRecords(records).length} ${state.lang==='zh'?'条政权概述':'state overviews'}`;refreshPlaybackControls();$('#compare-button').textContent=`${t('compare')}${state.compare.length?' ('+state.compare.length+'/2)':''}`;
 renderTerritories();renderMarkers();regionalExplorer?.render();renderRoutes();
 // Background map updates can replace dated territory details, but leave an
 // open story intact so its focused element, disclosures and note survive.
 if(!mapUpdate||!selected||selected!==previousStory||territorySelection||placeSelection||route)renderDetail();
 renderJourney();renderCompactChronology();renderReadingStart();renderMoments();renderChallenge();readingPane.scrollTop=readingScroll;updateURL();
}
function renderSearchFeedback(){
 const feedback=$('#search-feedback');feedback.hidden=!state.query;
 feedback.textContent=state.query?(state.lang==='zh'?`${visible.length} 条结果 · ${state.mode==='all'?'全部年代':formatYear(state.year,state.lang)} · 按回车浏览`:`${visible.length} ${visible.length===1?'result':'results'} · ${state.mode==='all'?'all dates':formatYear(state.year,state.lang)} · Enter to browse`):'';
}
function countryMatches(query){
 const q=String(query||'').trim().normalize('NFKC').toLocaleLowerCase();
 return contemporary.features.filter(f=>!q||[f.properties.name.en,f.properties.name.zh,f.properties.code,...(f.properties.aliases||[])].some(v=>String(v).normalize('NFKC').toLocaleLowerCase().includes(q)))
  .sort((a,b)=>localized(a.properties.name).localeCompare(localized(b.properties.name),state.lang==='zh'?'zh':'en'));
}
function countryButton(f){const p=f.properties;return `<button class="country-card" data-action="country" data-id="${esc(p.id)}"><strong>${esc(localized(p.name))}</strong><small>${t(p.category)} · ${esc(p.code)}</small><span>↗</span></button>`;}
function clearSearchLabel(){return state.lang==='zh'?'清除搜索':'Clear search';}
function renderStoryList(){

 const unfiltered=state.mode==='year'&&state.region==='all'&&state.theme==='all'&&kind==='all'&&!state.query&&!state.savedOnly;
 const current=currentCoverage().mode==='contemporary';
 const key=JSON.stringify([state.year,state.mode,state.region,state.theme,state.query,state.savedOnly,kind,state.lang]);if(key!==listKey){listKey=key;listLimit=80;}
 const primary=visible.length?visible.slice(0,listLimit).map(storyCard).join('')+(visible.length>listLimit?`<button class="list-more" data-action="more-entries">${t('moreEntries')} · ${listLimit} / ${visible.length}</button>`:''):`<div class="empty-state"><strong>${t('emptyTitle')}</strong>${t('empty')}<br>${state.query?`<button data-action="clear-search">${clearSearchLabel()}</button>`:`<button data-action="browse-all">${t('browseAll')}</button>`}</div>`;
 let suggestions='';
 if(unfiltered&&state.year>=1900&&visible.length<6){
  const recent=records.filter(r=>inferKind(r)==='event'&&r.start<state.year&&r.start>=state.year-60).sort((a,b)=>b.start-a.start).slice(0,8);
  if(recent.length)suggestions=`<section class="recent-history"><h3>${t('recentHistory')}</h3><p>${t('recentHistoryNote')}</p>${recent.map(storyCard).join('')}</section>`;
 }
 const around=state.mode==='year'&&!state.savedOnly&&['all','event'].includes(kind)&&['all','states'].includes(state.theme)?nearbyTurningPoints(records,state.year,{region:state.region,query:state.query,limit:state.region==='all'?6:10,maxDistance:state.year<500?120:state.year<1900?50:15}).filter(r=>!visible.some(v=>v.id===r.id)):[];
 const nearHTML=around.length?`<section class="nearby-reading"><h3>${state.lang==='zh'?'这一年前后的事件':'Events around this year'}</h3><p>${state.lang==='zh'?'各条目保留自己的日期；并非都发生于所选年份。':'Each entry keeps its own date; these are not all events of the selected year.'}</p>${around.map(storyCard).join('')}</section>`:'';
 let html=current&&unfiltered?`<button class="reference-entry" data-action="countries"><strong>◎ ${t('countries')}</strong><span>${contemporary.features.length} · ${t('contemporary')} ${contemporaryData.reviewedYear} ↗</span></button>${suggestions}<section class="recent-history"><h3>${state.lang==='zh'?'延续至今的条目':'Entries continuing into this year'} · ${visible.length}</h3>${primary}</section>`:primary+suggestions;
 html+=current&&unfiltered?'':nearHTML;
 if(current&&unfiltered)$('#results-heading').textContent=state.lang==='zh'?'探索近现代世界':'Explore the modern world';
 if(state.query&&state.region==='all'&&state.theme==='all'&&!state.savedOnly&&['all','place'].includes(kind)){const matches=countryMatches(state.query);if(matches.length)html+=`<section class="country-search-matches"><h3>${t('referenceMatches')} · ${contemporaryData.reviewedYear}</h3>${matches.slice(0,6).map(countryButton).join('')}<button class="text-button" data-action="countries">${t('countries')} ↗</button></section>`;}
 if((state.query||['person','place'].includes(kind))&&discovery&&!state.savedOnly&&state.theme==='all'){
  const options={region:state.region,year:state.mode==='year'?state.year:undefined,kind:kind==='all'?undefined:kind},visibleIds=new Set(visible.map(r=>r.id));
  const matches=['all','person','place'].includes(kind)?discovery.search(state.query,options).filter(r=>!r.recordId||!visibleIds.has(r.recordId)):[];
  const references=state.query&&kind==='all'?historyReferences.search(state.query,{region:state.region,year:options.year,limit:6}):[];
  const items=[...matches.slice(0,8),...references];
  if(items.length){const more=matches.length>8?`<div class="button-row">${matches.some(r=>r.kind==='person')?`<button class="text-button" data-action="browse-people">${t('people')} · ${state.lang==='zh'?'查看全部匹配':'Browse matches'} ↗</button>`:''}${matches.some(r=>r.kind==='place')?`<button class="text-button" data-action="browse-places">${t('places')} · ${state.lang==='zh'?'查看全部匹配':'Browse matches'} ↗</button>`:''}</div>`:'';
   const additional=`<section class="discovery-search-results"><h3>${state.lang==='zh'?'人物、地名与关联':'Names, places & connections'}</h3>${items.map(r=>`<button data-action="${esc(r.action)}" data-id="${esc(r.id)}"><strong>${esc(localized(r.name||r.title))}</strong><small>${esc(r.kind==='person'?t('people'):r.kind==='place'?t('places'):r.kind==='calendar'?t('calendars'):r.kind==='period'?t('periodGuides'):t('journeys'))} ↗</small></button>`).join('')}${more}</section>`;
   html=additional+(visible.length?html:'');
  }
 }
 if(earlyChinaGuide&&/^(虞|有虞氏?|舜|虞舜|夏|商|周|yu|shun|xia|shang|zhou)$/i.test(state.query.trim()))html=earlyChinaButton()+html;
 $('#stories').innerHTML=html;
}
function earlyChinaButton(){return `<button class="text-button" data-action="early-china-guide">${state.lang==='zh'?'早期中国 · 虞、夏、商、周':'Early China · Yu, Xia, Shang, Zhou'} ↗</button>`;}
function showEarlyChinaGuide(){
 if(!earlyChinaGuide)return;
 openDialog(`<h2>${esc(localized(earlyChinaGuide.title))}</h2><p>${esc(localized(earlyChinaGuide.scope))}</p>${earlyChinaGuide.items.map(item=>`<section class="early-china-section"><h3>${esc(localized(item.name))}</h3><p><strong>${esc(localized(item.dateText))}</strong><br>${esc(localized(item.evidence))}</p><p>${esc(localized(item.summary))}</p>${item.recordId?`<button class="secondary-button" data-action="early-china-story" data-id="${esc(item.recordId)}" data-year="${item.mapYear}">${state.lang==='zh'?'阅读条目':'Read entry'} ↗</button>`:''}<details><summary>${state.lang==='zh'?'来源与证据范围':'Sources & evidence scope'}</summary><ol class="detail-sources">${item.sources.map(source=>`<li>${sourceLink(source)}</li>`).join('')}</ol></details></section>`).join('')}`);
}
function showMapDates(){
 const cards=snapshotData.snapshots.map(s=>`<button class="map-date-card ${s.year===state.year?'selected':''}" data-action="map-year" data-year="${s.year}"><span class="eyebrow">${t('historicalMap')}</span><strong>${formatYear(s.year,state.lang)}</strong><span>${esc(localized(s.title))}</span><small>${historicalLayerIndex.snapshots.find(row=>row.year===s.year)?.featureCount??s.featureCount} ${state.lang==='zh'?'处精选疆域':'selected territories'} ↗</small></button>`).join('');
 openDialog(`<p class="eyebrow">${t('mapDates')}</p><h2>${t('mapDatesTitle')}</h2><p>${t('mapDatesIntro')}</p><button class="contemporary-date-card" data-action="map-year" data-year="${contemporaryData.reviewedYear}"><span><strong>${contemporaryData.reviewedYear} · ${t('contemporary')}</strong><small>${contemporary.features.length} ${t('countryCount')} · ${t('sourceVintage')}: ${esc(contemporaryData.geometryVintage)}</small></span><b>↗</b></button><h3>${state.lang==='zh'?'1886—2019：每年均可浏览':'1886–2019: explore any year'}</h3><p>${state.lang==='zh'?'CShapes按12月31日选择有日期的国家及属地单元，非战争实际控制线。':'CShapes selects dated states and dependencies at 31 December, not wartime control.'}</p><div class="button-row">${[1886,1914,1939,1965,1989,1991,2019].map(y=>`<button class="secondary-button" data-action="map-year" data-year="${y}">${y} ↗</button>`).join('')}</div><h3>${state.lang==='zh'?'中国边界覆盖':'China boundary coverage'}</h3><p>${esc(localized(chinaContextIndex.method))}</p><div class="map-date-grid">${chinaContextIndex.periods.filter(p=>p.files.length).map(p=>`<button class="map-date-card" data-action="map-region-year" data-region="east-asia" data-year="${midpoint(p)}"><strong>${esc(localized(p.name))}</strong><span>${formatPeriod(p,state.lang)}</span><small>${p.phases.length} ${state.lang==='zh'?'个来源阶段':'source stages'} ↗</small></button>`).join('')}</div><h3>${state.lang==='zh'?'精选世界来源节点':'Selected world source checkpoints'}</h3><div class="map-date-grid">${cards}</div><p>${t('territoryMethod')}</p>`);
}
async function showMapEvidence(){
 if(layers.view==='reference'){const metadata=await loadJSON('./data/regional-reference.json');openDialog(`<p class="eyebrow">${state.lang==='zh'?'现代地理参照 · 2022年':'MODERN GEOGRAPHY · 2022 REFERENCE'}</p><h2>${state.lang==='zh'?'州、省与各地行政单元':'States, provinces & regions'}</h2><p>${esc(localized(metadata.scope))}</p><p>${state.lang==='zh'?'时间轴仅筛选历史条目，不改变此参照边界。':'The timeline filters stories; these reference boundaries stay at their 2022 source date.'}</p><button class="primary-button" data-action="regions-browse">${state.lang==='zh'?'浏览州与省区':'Browse states & provinces'} ↗</button><ol class="detail-sources">${[...contemporaryData.sources,...metadata.sources].map(source=>`<li>${sourceLink(source)}</li>`).join('')}</ol>`);return;}
 const features=currentMapFeatures(),palette=mapDisplayPalette(features,{scheme:'mineral'}),coverage=currentCoverage();
 openDialog(`<p class="eyebrow">${t('contextEvidence')} · ${formatYear(state.year,state.lang)}</p><h2>${t('mapEvidenceTitle')}</h2>${americasLoader?.covered(state.year).size?`<p>${esc(localized(americasIndex.scope))}</p><ol class="detail-sources">${[...americasLoader.covered(state.year)].map(code=>`<li>${sourceLink(americasIndex.sources[code])}</li>`).join('')}</ol>`:''}<p>${coverage.mode==='country-period'?esc(localized(cshapesData.features[0].properties.note)):coverage.mode==='contemporary'?t('contemporaryNote'):t('contextNote')}</p>${state.year>=-403&&state.year<1886?`<p>${state.lang==='zh'?'中国历史边界覆盖有限。较早的江山时序政治和行政区多边形因来源权利不明确而移除；保留的替代轮廓均标明来源日期与局限。':'China’s historical boundary coverage is limited. Earlier Jiangshan political and administrative polygons were removed because their redistribution rights could not be established; replacement outlines carry their source dates and limits.'}</p><button class="secondary-button" data-action="reference-sources">${state.lang==='zh'?'来源与核查':'Source provenance & review'} ↗</button>`:''}<div class="button-row"><button class="secondary-button" data-action="map-dates">${t('allMapDates')} ↗</button></div><div class="map-evidence-list">${features.map(f=>{const p=f.properties;return `<button class="map-evidence-card" data-action="map-territory" data-id="${esc(p.id)}"><i class="legend-swatch ${p.visualTreatment==='influence-sphere'?'influence-swatch':''}" style="background:${palette.get(p.id)}"></i><span><strong>${esc(localized(featureNameAt(f)))}</strong><small>${esc(featureOutlineCaption(f))}${p.kind==='culture'?' · '+t('culturalRegion'):''}</small>${p.sourceDataset==='cshapes-2.0'?`<small>${state.lang==='zh'?'来源几何时段':'Source geometry period'}: ${p.validFrom} – ${p.validTo}</small>`:p.contextValidity&&!p.schematic?`<small>${t('reviewedContext')}: ${formatPeriod(p.contextValidity,state.lang)}</small>`:''}</span><b>↗</b></button>`;}).join('')}</div><p>${t('neutralLand')}</p>`);
}
function showCountries(){
 openDialog(`<p class="eyebrow">${t('contemporary')} · ${contemporaryData.reviewedYear}</p><h2>${t('countries')}</h2><p>${t('countriesIntro')}</p><div class="country-search"><label class="sr-only" for="country-search">${t('countrySearch')}</label><input id="country-search" type="search" placeholder="${t('countrySearch')}" maxlength="100"></div><p class="country-result-count" id="country-result-count" role="status"></p><div id="country-results" class="country-grid"></div><p>${t('sourceVintage')}: ${esc(contemporaryData.geometryVintage)} · ${t('contemporaryNote')}</p>`);
 renderCountryDirectory('');$('#country-search').addEventListener('input',e=>renderCountryDirectory(e.target.value));
}
function renderCountryDirectory(query){const matches=countryMatches(query);$('#country-result-count').textContent=`${matches.length} ${t('countryCount')}`;$('#country-results').innerHTML=matches.map(countryButton).join('');}
function countryDetail(feature){
 const p=feature.properties,related=records.filter(r=>d3.geoContains(feature,[r.location.lon,r.location.lat])).sort((a,b)=>a.start-b.start),sourceYear=featureSourceYear(feature),note=p.categoryPeriods?.find(period=>reviewedIntervalContains(period,state.year))?.note||p.note;
 return `<div class="detail-region">${t('contemporary')} · ${t(featureCategoryAt(feature,state.year))}</div><h2 tabindex="-1">${esc(localized(featureNameAt(feature)))}</h2><p class="detail-period">${t('selectedYear')}: ${formatYear(state.year,state.lang)}<br>${t('outlineDate')}: ${formatYear(sourceYear,state.lang)}</p><p class="detail-body">${p.referenceFallback?t('contextNote'):t('contemporaryNote')}</p>${note?`<div class="detail-note">${esc(localized(note))}</div>`:''}${p.contextValidity?.note?`<p class="location-caption">${esc(localized(p.contextValidity.note))}</p>`:''}<div class="detail-actions"><button data-action="countries">${t('countries')} · ${contemporaryData.reviewedYear}</button><button data-action="map-evidence">${t('contextEvidence')}</button></div><section class="detail-section"><h3>${t('areaHistory')} · ${related.length}</h3><p class="location-caption">${t('areaHistoryNote')}</p>${related.length?related.map(r=>`<button class="elsewhere-card" data-action="select" data-id="${r.id}"><span><strong>${esc(localized(r.title))}</strong><small>${formatPeriod(r,state.lang)}</small></span>↗</button>`).join(''):`<p>${t('areaEmpty')}</p>`}</section><section class="detail-section"><h3>${t('readSources')}</h3><ol class="detail-sources">${(p.sources||contemporaryData.sources||[]).map(s=>`<li>${sourceLink(s)}</li>`).join('')}</ol><p class="location-caption">${esc(p.license||contemporaryData.license||'Public domain')}<br>${t('reviewed')}: ${esc(contemporaryData.reviewedAt||contemporaryData.reviewDate||contemporaryData.reviewedYear)}</p></section>`;
}
function relatedReading(record){
 const related=relatedRecords(records,record),shown=related.slice(0,6);
 return related.length?`<section class="detail-section"><h3>${t('relatedReading')} · ${related.length}</h3>${shown.map(r=>`<button class="elsewhere-card" data-action="select" data-id="${r.id}"><span><strong>${esc(localized(r.title))}</strong><small>${formatPeriod(r,state.lang)} · ${esc(regionName(r.region))}</small></span>↗</button>`).join('')}${related.length>shown.length?`<button class="secondary-button" data-action="related-all" data-id="${record.id}">${state.lang==='zh'?'浏览全部关联历史':'Browse all related history'} · ${related.length} ↗</button>`:''}</section>`:'';
}
function showRelatedReading(id,limit=48){
 const record=byId(id);if(!record)return;const related=relatedRecords(records,record);
 openDialog(`<p class="eyebrow">${t('relatedReading')}</p><h2>${esc(localized(record.title))}</h2><p>${state.lang==='zh'?'沿相互关联的事件、人物与文章继续阅读。关联用于提供历史背景，不代表每条记录发生在同一时间或地点。':'Explore linked events, people and essays. Links provide historical context; they do not imply that every entry shares a date or location.'}</p><p class="library-result-count">${related.length} ${t('records')}</p><div class="library-events">${related.slice(0,limit).map(r=>`<button class="library-event" data-action="open-dialog-story" data-id="${r.id}"><time>${formatPeriod(r,state.lang)}</time><span><strong>${esc(localized(r.title))}</strong><small>${esc(regionName(r.region))} · ${esc(locationCaption(r,state.lang))}</small></span><b>↗</b></button>`).join('')}</div>${related.length>limit?`<button class="secondary-button" data-action="related-all" data-id="${id}" data-index="${limit+48}">${t('moreEntries')} · ${limit} / ${related.length}</button>`:''}`,{wide:true});
}
function storyType(r){
 return localized(r.summary).trim()===localized(r.title).trim()?(state.lang==='zh'?'编年条目':'Chronicle entry'):localized(KINDS[inferKind(r)]);
}
function storyCard(r){return `<button class="story-button ${r.id===state.entry?'selected':''}" style="--region-color:${colorFor(r)}" data-action="select" data-id="${r.id}" aria-label="${esc(localized(r.title))}, ${esc(formatPeriod(r,state.lang))}" ${r.id===state.entry?'aria-current="true"':''}>${historyMedia.primary(r.id)?mediaThumbnail(historyMedia.primary(r.id),state.lang,esc):`<span class="story-glyph" aria-hidden="true">${glyphs[inferKind(r)]||'◈'}</span>`}<span class="story-main"><strong class="story-title">${esc(localized(r.title))}</strong><span class="story-period">${esc(formatPeriod(r,state.lang))}</span><span class="story-region"><i class="theme-dot" style="background:${colorFor(r)}"></i>${esc(regionName(r.region))} · ${esc(storyType(r))}</span></span><span class="story-arrow" aria-hidden="true">${uiIcon('arrow')}</span></button>`;}
function selectStory(id,{jump=false,focus=true,keepPath=false,fromMap=false}={}){
 const r=byId(id);if(!r)return;closeStoryBrowser(true);stopPlayback();if(!keepPath){clearPaths();endedPerson='';}challenge=null;territorySelection=null;placeSelection=null;
 if(!filterRecords(records,{...state,mode:'all'},notebook.saved).some(x=>x.id===id)||kind!=='all'&&kind!==inferKind(r)){state.region='all';state.theme='all';state.query='';state.savedOnly=false;kind='all';}
 if(jump||!activeAt(r,state.year))state.year=representativeYear(r,snapshotData.snapshots);state.entry=id;personIndex=r.milestones?.length?r.milestones.reduce((best,m,i)=>yearDistance(m.year,state.year)<yearDistance(r.milestones[best].year,state.year)?i:best,0):0;if(r.milestones?.length&&!keepPath)state.year=r.milestones[personIndex].year;render();
 if(focus)focusCurrentSelection(2.7);
 if(!fromMap||compactViewportQuery.matches){
  $('.reading-pane').scrollTop=0;$('#detail h2')?.focus({preventScroll:true});
  if(matchMedia('(max-width:900px)').matches)$('.reading-pane').scrollIntoView({block:'start',behavior:'instant'});
 }
}
function setYear(year,{fromPlayback=false,keepPath=false}={}){if(!fromPlayback)stopPlayback();if(!keepPath){clearPaths();endedPerson='';}challenge=null;territorySelection=null;placeSelection=null;state.year=normalizeYear(year,state.year);if(!wartimeContextsAt(wartimeData,state.year).length)warFocusActive=false;state.mode='year';if(state.entry&&!activeAt(byId(state.entry),state.year))state.entry='';const person=byId(state.entry);if(person?.milestones?.length)personIndex=person.milestones.reduce((best,m,i)=>yearDistance(m.year,state.year)<yearDistance(person.milestones[best].year,state.year)?i:best,0);render();}
function renderDetail(){
 const panel=$('#detail'),open=!!(selected||territorySelection||placeSelection||route);panel.hidden=!open;$('.map-stage').classList.toggle('detail-open',open);$('#app').classList.toggle('has-selection',open);if(!open){uiMotion.forget(panel);return;}hideTooltip();
 uiMotion.update(panel,route?.id||territorySelection?.properties.id||placeSelection?.label||selected?.id,'detail',{first:true});
 const close=`<button class="detail-close" data-action="close-detail">${uiIcon('back')}${state.lang==='zh'?'返回地图':'Back to map'}</button>`;
 if(route){panel.innerHTML=close+routeDetail(route);return;}
 if(territorySelection){panel.innerHTML=close+territoryDetail(territorySelection);return;}
 if(placeSelection){panel.innerHTML=close+placeDetail(placeSelection);return;}
 const r=selected,inTime=activeAt(r,state.year),related=contemporaries(records,r,state.year,4),facts=readerFactLines(r,state.lang),milestones=r.milestones||[];
 panel.innerHTML=close+`<div class="detail-region">${esc(regionName(r.region))} · ${esc(storyType(r))}</div><h2 tabindex="-1">${esc(localized(r.title))}</h2><p class="detail-period">${esc(formatPeriod(r,state.lang))}</p><button class="source-jump source-preview" data-action="read-entry-sources">${uiIcon('source')}<span><strong>${t('readSources')} · ${r.sources.length}</strong><small>${esc([...new Set(r.sources.map(source=>source.publisher).filter(Boolean))].slice(0,3).join(' · '))}</small></span><span aria-hidden="true">↓</span></button>${!inTime?`<div class="selected-outside">${t('outOfTime')} <button class="text-button" data-action="jump-period" data-id="${r.id}">${t('jumpPeriod')}</button></div>`:''}${activePersonStop(milestones[personIndex])}${pausedReading()}${invitation(state.lang,r.id,true)}${fieldTeaser(state.lang,r.id,'detail')}${entryMediaFigures(historyMedia.forRecord(r.id),state.lang,esc)}${renderKnowledgeGraphic(r,state.lang,esc)}${localized(r.summary).trim()!==localized(r.title).trim()?`<p class="detail-body">${esc(localized(r.summary))}</p>`:''}${Array.isArray(facts)&&facts.length?`<section><h3>${t('keyFacts')}</h3><ul class="key-facts">${facts.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>`:''}<div class="detail-note"><strong>${t('dateContext')}</strong>${esc(readerDateNote(r,state.lang))}</div><div class="detail-actions"><button data-action="save" data-id="${r.id}" aria-pressed="${notebook.saved.includes(r.id)}">${notebook.saved.includes(r.id)?'✓ '+t('saved'):'＋ '+t('save')}</button><button data-action="compare-add" data-id="${r.id}" aria-pressed="${state.compare.includes(r.id)}">${state.compare.includes(r.id)?'✓ '+t('removeCompare'):t('addCompare')}</button><button data-action="trace" data-id="${r.id}">⌖ ${t('tracePlace')}</button>${inferKind(r)==='person'?`<button data-action="discovery-person" data-id="${r.id}">${state.lang==='zh'?'人物关联历史':'Explore this person'} ↗</button>`:''}</div>${milestones.length?`<section class="detail-section"><h3>${t('life')}</h3><p class="location-caption">${state.lang==='zh'?'节点表示选取的生平事件，不据此推断行程。':'Pins mark selected life episodes; no travel route is inferred.'}</p><ol class="milestones">${milestones.map((m,i)=>`<li class="${personIndex===i?'active':''}"><button data-action="milestone" data-id="${r.id}" data-index="${i}"><time>${esc(milestoneDate(m))}</time><strong>${esc(localized(m.title))}</strong><p>${esc(localized(m.description))}</p></button></li>`).join('')}</ol></section>`:''}<section class="detail-section"><h3 id="entry-sources" tabindex="-1">${t('readSources')}</h3>${evidenceHTML(r)}${r.reviewNote?`<p class="location-caption">${esc(localized(r.reviewNote))}</p>`:''}${readerReviewLimit(r,state.lang)?`<p class="location-caption">${esc(readerReviewLimit(r,state.lang))}</p>`:''}${readerSourceListHTML(r,state.lang,sourceLink)}<p class="location-caption">${t('location')}: ${esc(locationCaption(r,state.lang))}<br>${sourceReviewLabel(r)}</p></section>${relatedReading(r)}<section class="detail-section"><h3>${t('elsewhere')} · ${esc(formatYear(state.year,state.lang))}</h3>${related.map(x=>`<button class="elsewhere-card" data-action="select" data-id="${x.id}"><span><strong>${esc(localized(x.title))}</strong><small>${esc(regionName(x.region))}</small></span><span>↗</span></button>`).join('')||`<p class="location-caption">${t('noElsewhere')}</p>`}</section><section class="detail-section"><label class="note-label" for="story-note">${t('personalNote')} · ${t('noteLimit')}</label><textarea class="note-input" id="story-note" maxlength="3000" data-id="${r.id}" placeholder="${esc(t('noteHint'))}">${esc(notebook.notes[r.id]||'')}</textarea><span class="note-state" id="note-state">${storageOK?t('noteSaved'):t('noteFailed')}</span></section>`;
}
function toggleSave(id){notebook.saved=notebook.saved.includes(id)?notebook.saved.filter(x=>x!==id):[...notebook.saved,id];persist();render();if(!storageOK)toast(t('noteFailed'));}
function toggleCompare(id){if(state.compare.includes(id))state.compare=state.compare.filter(x=>x!==id);else if(state.compare.length<2)state.compare.push(id);else{toast(t('compareFull'));showCompare();return;}render();if(state.compare.includes(id))showCompare();}
function renderReadingStart(){
 const start=$('#reading-start'),open=!$('#detail').hidden;
 start.hidden=open;
 $('#browse-stories').textContent=t('browseStories')+' · '+visible.length;
 if(open){start.dataset.key='';return;}
 const excluded=featuredPair?.sides.map(side=>side.id)||[];
 const choices=readingChoices(state.query?visible:visible.filter(r=>localized(r.summary).trim()!==localized(r.title).trim()),excluded);
 if(choices.length<5)choices.push(...readingChoices(visible,[...excluded,...choices.map(r=>r.id)],5-choices.length));
 const key=JSON.stringify([compareOnMap,layers.markers,state.lang,state.year,state.query,state.mode,visible.length,showPairs,excluded,choices.map(r=>r.id),state.compare]);
 // A second pass after the boundary files load must not drop focus on the reader.
 if(start.dataset.key===key)return;
 const previous=start.dataset.key;
 start.dataset.key=key;
 const queryChip=state.query?`<button class="search-chip" data-action="clear-search"><span>${state.lang==='zh'?'搜索：':'Search: '}${esc(state.query)}</span><span aria-hidden="true">×</span><span class="sr-only">${clearSearchLabel()}</span></button>`:'';
 const heading=state.mode==='year'?(state.lang==='zh'?'此时的故事 · ':'Stories in ')+formatYear(state.year,state.lang):t('allTime');
 const origins=showPairs&&!compareOnMap&&state.year<-3300?`<button class="origins-link" data-action="start-journey" data-id="${earlySettlements.id}">
  <strong>${esc(localized(earlySettlements.title))}</strong><span>${state.lang==='zh'?'开始阅读 · 七处遗址':'Follow seven early sites'} ${uiIcon('arrow')}</span></button>`:'';
 const feature=featuredPair?.custom?comparisonMap({sides:featuredPair.sides,locator:id=>readingMapPreview({stops:[id]}),lang:state.lang,year:state.year,esc,historyMedia,markers:layers.markers}):showPairs?pairedReading({pair:featuredPair,pairs:WORLD_PAIRS,locator:id=>readingMapPreview({stops:[id]}),year:state.year,lang:state.lang,esc,historyMedia,compare:state.compare}):'';
 const intro=featuredPair?`<h2 class="more-stories">${state.lang==='zh'?'同一时期的更多故事':'More from this time'}</h2>`:
    `<div class="reading-intro"><h1 tabindex="-1">${heading}</h1>${queryChip}</div>`;
 const featureLink=showPairs&&!compareOnMap?invitation(state.lang)+chronicleLink(state.lang)+fieldTeaser(state.lang):'';
 start.innerHTML=feature+pausedReading()+featureLink+intro+origins+choices.map(storyCard).join('')+
   (!choices.length&&!featuredPair?`<p class="empty-state">${t('empty')}</p>`:'')+
   `<button class="text-button" data-action="open-story-browser">${t('browseStories')} · ${visible.length} →</button>`;
 if(previous && featuredPair && !timer)uiMotion.reveal(start.querySelector('.pair-feature'),'pair');
}
function visitPair(year,direction){
 if(!WORLD_PAIRS.some(p=>p.year===year))return;
 if($('#dialog').open)closeDialog();
 clearSelection();setYear(year);resetMap();
 $('.reading-pane').scrollTop=0;
 const target=direction?$('#reading-start [data-direction="'+direction+'"]'):$('#reading-start h1');
 target?.focus({preventScroll:true});
 if(!direction&&compactViewportQuery.matches)$('.map-stage').scrollIntoView({block:'start',behavior:'instant'});
}
function markSide(side) {
 for(const item of document.querySelectorAll('.map-pair-pin, .pair-side'))item.classList.toggle('is-linked',item.dataset.side===side);
}
function renderCompactChronology(){
 const zh=state.lang==='zh',rowStep=compactViewportQuery.matches?46:34,view=compactPoliticalTimeline(records,{year:state.year,region:compactRegion,span:compactSpan,selectedId:state.entry,focusId:compactFocus});
 const options=`<option value="across">${zh?'跨地区对照':'Across regions'}</option>`+REGIONS.map(id=>`<option value="${id}">${esc(regionName(id))}</option>`).join('');
 if($('#compact-region').dataset.lang!==state.lang){$('#compact-region').innerHTML=options;$('#compact-region').dataset.lang=state.lang;}$('#compact-region').value=compactRegion;
 const focus=$('#compact-focus'),focusTracks=periodTracks.filter(track=>compactRegion==='across'||track.region===compactRegion);
 const focusLabel=zh?'国家或地区焦点':'Country or area focus';
 focus.setAttribute('aria-label',focusLabel);focus.hidden=!focusTracks.length;
 focus.innerHTML=`<option value="">${zh?'默认对照':'Default focus'}</option>`+focusTracks.map(track=>`<option value="${track.id}">${esc(localized(track.name))}</option>`).join('');
 focus.value=compactFocus;
 $('#compact-window').innerHTML=[300,600,1200].map(n=>`<option value="${n}" ${n===compactSpan?'selected':''}>${n} ${t('years')}</option>`).join('');
 $('#regional-heading').textContent=t('compactTitle');$('#regional-period').textContent=formatYear(view.window.start,state.lang)+' — '+formatYear(view.window.end,state.lang);
 $('#compact-chart').innerHTML=`<div class="compact-scale">${view.ticks.map(y=>`<span>${formatYear(y,state.lang)}</span>`).join('')}</div>`+view.regions.map(group=>`<section class="compact-region"><strong>${esc(regionName(group.id)+(group.track?' · '+localized(group.track.name):''))}</strong><div class="compact-tracks" style="height:${group.count*rowStep}px"><div class="compact-now" style="left:${view.position}%"></div>${group.rows.map(({record:r,left,width,lane,continuesBefore,continuesAfter})=>`<button class="compact-bar ${r.kind==='reading-period'?'reading-period-bar':''} ${width<3?'compact-short':''} ${r.id===state.entry?'selected':''} ${continuesBefore?'continues-before':''} ${continuesAfter?'continues-after':''}" style="left:${left}%;width:${width}%;top:${lane*rowStep}px;--region-color:${colorFor(r)}" data-action="${r.kind==='reading-period'?'compact-period':'compact-story'}" data-id="${r.id}" aria-label="${esc(localized(r.title))}, ${esc(formatPeriod(r,state.lang))}" title="${esc(localized(r.title))} · ${esc(formatPeriod(r,state.lang))}">${esc(politicalTimelineLabel(r,state.lang))}</button>`).join('')}${group.track&&!group.rows.some(row=>row.lane===0)?`<span class="compact-empty compact-focus-gap">${zh?'此时段暂无焦点历史条目':'No focus entries in this window'}</span>`:''}${!group.track&&!group.rows.length?`<span class="compact-empty">${zh?'暂无政权概述':'No state overviews in this window'}</span>`:''}</div></section>`).join('');
 const current=view.regions.find(group=>group.track?.id===(compactFocus||'china'))?.rows.find(row=>row.lane===0&&row.record.kind==='reading-period'&&activeAt(row.record,state.year));
 $('#compact-scope').innerHTML=current?`<button class="text-button current-period" data-action="compact-period" data-id="${current.record.id}">${esc(localized(current.record.title)+' · '+formatPeriod(current.record,state.lang))} ↗</button>`:compactViewportQuery.matches?(zh?'精选政权时段 · 可滚动浏览':'Selected political periods · scroll to browse'):(zh?'精选政权时段 · 地图轮廓另有来源日期':'Selected periods · map outlines have separate dates');
 $('#compact-overflow').textContent=view.omitted?(zh?'更多重叠政权见完整时间线':'More overlapping states in full timeline'):'';
 $('#compact-viewport').setAttribute('aria-label',zh?'区域政权时间线，可滚动':'Regional political timeline, scroll to browse');
}
function showCompactPeriod(id){
 const track=periodTracks.find(track=>track.periods?.some(r=>r.id===id));if(!track)return;
 const period=track.periods.find(r=>r.id===id);
 const zh=state.lang==='zh',year=activeAt(period,state.year)?state.year:period.start,transitions=chinaTransitions[id]||[];
 const related=period.relatedIds.map(byId).filter(Boolean);
 const sequence=chinaCourtSequences[id]||civilizationOverlaps[id];
 const courts=sequence
  ? `<h3>${zh?'政权分期':'Court chronology'}</h3>${sequence.note?`<p>${esc(localized(sequence.note))}</p>`:''}<div class="notebook-list">${sequence.rows.map(row=>`<div><strong>${esc(localized(row.title))}</strong>${row.periods.map(([start,end,en,cn])=>`<button class="elsewhere-card" data-action="period-year" data-year="${Math.max(start,Math.min(end,year))}"><span><strong>${esc(zh?cn:en)}</strong><small>${esc(formatPeriod({start,end},state.lang))}</small></span>↗</button>`).join('')}</div>`).join('')}</div><p>${sourceLink(sequence.source)}</p>`
  : '';
 openDialog(`<p class="eyebrow">${esc(localized(track.name))} · ${zh?'阅读分期':'Reading period'} · ${esc(formatPeriod(period,state.lang))}</p><h2>${esc(localized(period.title))}</h2><p>${zh?'这些年份用于阅读分期。交替之年可能经历多个政权，地图轮廓有各自的来源日期。':'These dates organize the reading track. A transition year can include more than one government, and map outlines have their own source dates.'}</p><button class="secondary-button" data-action="period-year" data-year="${year}">${zh?'查看地图':'View map'} · ${formatYear(year,state.lang)}</button>${period.approximate?`<p>${zh?'古代年代为约数，不同年代体系可能有所差异。':'Ancient dates are approximate and can vary by chronology.'}</p>`:''}${period.source?`<p>${sourceLink(period.source)}</p>`:''}${courts}${transitions.length?`<h3>${zh?'江山选录的转折':'Selected transitions from Jiangshan'}</h3><div class="notebook-list">${transitions.map(([y,en,cn])=>`<button class="elsewhere-card" data-action="period-year" data-year="${y}"><span><strong>${formatYear(y,state.lang)}</strong><small>${esc(zh?cn:en)}</small></span>↗</button>`).join('')}</div><p>${sourceLink(chinaTransitionSource)}</p>`:''}${related.length?`<h3>${zh?'相关历史':'Related history'}</h3>`:''}<div class="notebook-list">${related.map(r=>`<button class="elsewhere-card" data-action="open-dialog-story" data-id="${esc(r.id)}"><span><strong>${esc(localized(r.title))}</strong><small>${esc(formatPeriod(r,state.lang))}</small></span>↗</button>`).join('')}</div>`);
}
function openStoryBrowser(){
 stopPlayback();const input=$('#search'),start=input.selectionStart,end=input.selectionEnd;
 const controls=$('#explorer-controls'),slot=$('#browser-controls-slot');
 if(controls.parentElement!==slot)slot.append(controls);
 if(!$('#stories-dialog').open){renderStoryList();$('#stories-dialog').showModal();}
 input.focus({preventScroll:true});if(start!==null&&end!==null)input.setSelectionRange(start,end);
}
function closeStoryBrowser(selection=false){storyBrowserSelection=selection;if($('#stories-dialog').open)$('#stories-dialog').close();}
function renderMoments(){
 const el=$('#moment-strip'),wasOpen=el.querySelector('details')?.open||false,w=timeWindow(state.year),items=nearbyTurningPoints(records,state.year,{region:state.region,query:state.query,limit:4,maxDistance:Math.min(150,Math.round((w.end-w.start)/2))});
 el.innerHTML=`<details class="moment-disclosure" ${wasOpen?'open':''}><summary>${t('nearby')} · ${items.length}</summary><div class="moment-cards">${items.map(r=>`<button class="moment-card" data-action="event-year" data-id="${r.id}"><strong>${r.start<0?Math.abs(r.start)+' '+(state.lang==='zh'?'前':'BCE'):r.start}</strong><span>${esc(localized(r.title))}</span></button>`).join('')}</div></details>`;el.hidden=!items.length;
}
function initializeMap(){
 map=d3.select('#world-map');const defs=map.append('defs'),hatch=defs.append('pattern').attr('id','disputed-hatch').attr('patternUnits','userSpaceOnUse').attr('width',5).attr('height',5).attr('patternTransform','rotate(35)');hatch.append('line').attr('x1',0).attr('x2',0).attr('y1',0).attr('y2',5).attr('stroke','#705d54').attr('stroke-width',1.2);for(const [authority,color] of [['germany','#8c3549'],['axis','#98733d'],['western-allies','#286e81'],['soviet','#70468b'],['japan','#a45826']]){const p=defs.append('pattern').attr('id','occupation-'+authority).attr('patternUnits','userSpaceOnUse').attr('width',7).attr('height',7).attr('patternTransform','rotate(40)');p.append('rect').attr('width',7).attr('height',7).attr('fill',color).attr('fill-opacity',.40);p.append('line').attr('x1',0).attr('x2',0).attr('y1',0).attr('y2',7).attr('stroke',color).attr('stroke-opacity',.95).attr('stroke-width',2);}root=map.append('g');root.append('path').attr('class','ocean-sphere');root.append('path').attr('class','graticule');root.append('g').attr('class','land-layer');root.append('g').attr('class','modern-layer');root.append('g').attr('class','ghost-layer');territoryLayer=root.append('g');occupationAreaLayer=root.append('g').attr('class','occupation-area-layer');administrativeLayer=root.append('g').attr('class','administrative-layer');root.append('g').attr('class','river-layer');root.append('g').attr('class','inherited-water-layer');root.append('g').attr('class','inherited-water-label-layer');root.append('g').attr('class','inherited-corridor-layer');root.append('g').attr('class','disputed-area-layer');root.append('g').attr('class','disputed-layer');labelsLayer=root.append('g').attr('aria-hidden','true');territoryLabelLayer=root.append('g').attr('aria-hidden','true');routeLayer=root.append('g');settlementLayer=root.append('g').attr('class','settlement-layer');markerLayer=root.append('g');occupationPointLayer=root.append('g').attr('class','occupation-point-layer');quizLayer=root.append('g');
 map.append('g').attr('class','pair-pins');
 const water=defs.append('radialGradient').attr('id','ocean-ink').attr('r','65%');
 water.append('stop').attr('stop-color','#e0eef2');
 water.append('stop').attr('offset','1').attr('stop-color','#b8d3e1');
 projection=d3.geoEqualEarth();path=d3.geoPath(projection);transform=d3.zoomIdentity;
 zoom=d3.zoom().scaleExtent([1,16]).on('zoom',event=>{transform=event.transform;root.attr('transform',transform);renderMarkers();renderOccupationPlaces();renderRoutes();renderChinaMapDetail();renderInheritedGeography();regionalExplorer?.render();renderQuizMap();});
 map.call(zoom).on('dblclick.zoom',null).on('dblclick',event=>{if(challenge)return;const xy=transform.invert(d3.pointer(event,map.node())),p=projection.invert(xy);if(p&&p.every(Number.isFinite)&&Math.abs(p[1])<=90){stopPlayback();clearPaths();clearSelection();placeSelection={lon:p[0],lat:p[1],label:state.lang==='zh'?'所选地点':'Selected place'};render();}}).on('click',event=>{if(!challenge||challenge.answered||challenge.finished)return;const xy=transform.invert(d3.pointer(event,map.node())),p=projection.invert(xy);if(p&&p.every(Number.isFinite)&&Math.abs(p[1])<=90&&Math.abs(p[0])<=180)guessPlace({lon:p[0],lat:p[1]});});
 map.on('keydown',event=>{if(event.target!==map.node())return;const moves={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]};if(moves[event.key]){event.preventDefault();map.call(zoom.translateBy,moves[event.key][0]/transform.k,moves[event.key][1]/transform.k);}else if(['+','='].includes(event.key)){event.preventDefault();zoomBy(1.5);}else if(event.key==='-'){event.preventDefault();zoomBy(1/1.5);}else if(event.key==='Home'){event.preventDefault();resetMap();}});
 new ResizeObserver(resizeMap).observe($('#map-wrap'));resizeMap();
}
function resizeMap(){
 const rect=$('#map-wrap').getBoundingClientRect();if(!rect.width||!rect.height)return;const oldWidth=width,oldHeight=height;width=rect.width;height=rect.height;map.attr('viewBox',`0 0 ${width} ${height}`);projection.fitExtent([[16,22],[width-16,height-22]],{type:'Sphere'});projectionRevision++;
 root.select('.ocean-sphere').attr('d',path({type:'Sphere'}));root.select('.graticule').attr('d',path(d3.geoGraticule10()));root.select('.land-layer').selectAll('path').data(land.features).join('path').attr('class','land').attr('d',path).attr('aria-hidden','true');
 root.select('.river-layer').selectAll('path').data(rivers.features||[]).join('path').attr('class','river').attr('d',path);
 zoom.extent([[0,0],[width,height]]).translateExtent([[-width,-height],[width*2,height*2]]);const changed=oldWidth!==width||oldHeight!==height;if(changed){map.interrupt();map.call(zoom.transform,d3.zoomIdentity);}renderTerritories();renderMarkers();regionalExplorer?.render();renderRoutes();renderChinaMapDetail();if(changed&&(state.entry||route||territorySelection||placeSelection))focusCurrentSelection();
}
function renderGeographicLabels(){
 if(!labelsLayer)return;const labels=[{en:'NORTH AMERICA',zh:'北美洲',lon:-108,lat:47},{en:'SOUTH AMERICA',zh:'南美洲',lon:-62,lat:-20},{en:'AFRICA',zh:'非洲',lon:18,lat:2},{en:'EUROPE',zh:'欧洲',lon:20,lat:58},{en:'ASIA',zh:'亚洲',lon:93,lat:54},{en:'OCEANIA',zh:'大洋洲',lon:137,lat:-24},{en:'Atlantic Ocean',zh:'大西洋',lon:-31,lat:6,ocean:true},{en:'Indian Ocean',zh:'印度洋',lon:76,lat:-18,ocean:true},{en:'Pacific Ocean',zh:'太平洋',lon:-143,lat:0,ocean:true}];
 labelsLayer.selectAll('text').data(layers.labels?labels:[]).join('text').attr('class',d=>d.ocean?'ocean-label':'continent-label').attr('transform',d=>{const a=projection([d.lon,d.lat]);return `translate(${a[0]},${a[1]}) scale(${1/(transform.k||1)})`;}).attr('x',0).attr('y',0).text(d=>d[state.lang])
 .attr('visibility',d=>{
  const [x,y]=transform.apply(projection([d.lon,d.lat]));
  const half=d[state.lang].length*(state.lang==='zh'?7:4.5);
  return markerLabelBoxes.some(b=>x+half>b.x&&x-half<b.x+b.w&&y+5>b.y&&y-13<b.y+b.h)?'hidden':null;
 });
}
function countryPeriodFeaturesAt(year){return withIslandContext(composeCountryPeriodContext(selectCshapesAt(cshapesData,year),territories.features,year),contemporary.features,year);}
function historicalRequestKey(year,includeGhost=false){return `${year}:${includeGhost?'ghost':'base'}`;}
// A shared request may finish while the reader visits another year. Schedule
// a paint for the active date only, and reselect all features for that date.
function refreshAvailableLayer(file) {
 if(!root||partialFrame||layers.view!=='history'||!historicalLoader.required(state.year).some(l=>l.file===file))return;
 partialFrame=requestAnimationFrame(()=>{
  partialFrame=null;
  if(!root?.node()?.isConnected||layers.view!=='history'||historicalLoader.ready(state.year))return;
  adoptHistoricalGeometry();renderTerritories();renderMarkers();
 });
}
function adoptHistoricalGeometry(){territories.features=historicalLoader.loadedFeatures();coverageCache.clear();modernFeatureCache.clear();}
function currentHistoricalRequest(year,includeGhost){return layers.view==='history'&&layers.territories&&state.year===year&&layers.ghost===includeGhost;}
function restoreHistoricalCountryFromURL(){
 const country=new URLSearchParams(location.hash.slice(1)).get('country');
 pendingHistoricalCountry=null;
 if(!/^[A-Z]{3}$/.test(country||'')||!(state.year===contemporaryData.reviewedYear||reviewedIntervalContains(contemporaryData.contextValidity,state.year)))return;
 if(!historicalLoader.ready(state.year)){pendingHistoricalCountry={year:state.year,code:country};return;}
 territorySelection=contemporaryFeaturesAt(state.year).find(f=>f.properties.code===country)||null;
 if(territorySelection)state.entry='';
}
function loadHistoricalGeometry(year,{includeGhost=false,renderAfter=true}={}){
 const key=historicalRequestKey(year,includeGhost);
 if(historicalPending.has(key))return historicalPending.get(key);
 historicalFailures.delete(key);
 const refresh=()=>{adoptHistoricalGeometry();if(renderAfter&&root?.node()?.isConnected&&currentHistoricalRequest(year,includeGhost)){restoreHistoricalCountryFromURL();render({mapUpdate:true});}};
 const loading=historicalLoader.load(year,{includeGhost});
 // Current fills need not wait for the optional previous-snapshot outlines.
 // This passive observer shares IO and does not take ownership of the UI year.
 if(includeGhost&&!historicalLoader.ready(year))historicalLoader.load(year,{passive:true}).then(refresh,refresh);
 const pending=loading.then(()=>historicalFailures.delete(key)).catch(error=>{historicalFailures.set(key,error.message);console.warn('Dated historical map unavailable:',error.message);}).finally(()=>{historicalPending.delete(key);refresh();});
 historicalPending.set(key,pending);
 return pending;
}
function historicalLoadMessage(year,{includeGhost=false}={}){
 const base=historicalLoader.status(year),status=historicalLoader.status(year,{includeGhost}),failed=status.failed.length>0;
 if(base.ready&&includeGhost&&!status.ready)return state.lang==='zh'?(failed?'上一快照的对照边界暂未能加载。':'正在加载上一快照的对照边界…'):(failed?'The previous snapshot outlines could not load.':'Loading the previous snapshot outlines…');
 return state.lang==='zh'?(failed?'此年份的地图暂未能加载。':'正在加载有年代依据的地图…'):(failed?'This dated map could not load.':'Loading the dated map…');
}
function renderHistoricalLoadStatus(){
 const notice=$('#map-load-status'),retry=$('#retry-map'),status=historicalLoader.status(state.year,{includeGhost:layers.ghost});
 notice.hidden=layers.view!=='history'||!layers.territories||status.ready;
 if(notice.hidden){retry.hidden=true;return;}
 notice.querySelector('span').textContent=(!status.ready&&historicalLoader.peek(state.year).length?mapNames(state.lang).partial+' ':'')+historicalLoadMessage(state.year,{includeGhost:layers.ghost});
 retry.textContent=state.lang==='zh'?'重试地图':'Retry map';retry.hidden=!status.failed.length;retry.disabled=historicalPending.has(historicalRequestKey(state.year,layers.ghost));
}
function runtimeCoverageAt(year){
 if(!historicalLoader.ready(year))return {mode:historicalLoader.status(year).failed.length?'unavailable':'not-loaded',snapshot:null,sourceYears:[],contextFeatures:[]};
 if(year>=CSHAPES_RANGE.start&&year<=CSHAPES_RANGE.end)return {mode:'country-period',snapshot:null,sourceYears:[],contextFeatures:countryPeriodFeaturesAt(year)};
 return mapCoverage(snapshotData.snapshots,year,contemporaryData,territories.features);
}
function currentCoverage(){
 if(!historicalLoader.ready(state.year))return runtimeCoverageAt(state.year);
 if(!coverageCache.has(state.year)){if(coverageCache.size>240)coverageCache.delete(coverageCache.keys().next().value);coverageCache.set(state.year,runtimeCoverageAt(state.year));}
 return coverageCache.get(state.year);
}
function currentSnapshot(){return exactSnapshot(snapshotData.snapshots,state.year);}
function snapshotFeatures(snapshot){return snapshot?historicalContextFeatures((territories.features||[]).filter(f=>f.properties.year===snapshot.year),snapshot.year):[];}
function featureNameAt(feature,year=state.year){return nameAtYear(feature,feature.properties.referenceOnly?contemporaryData.geometryVintage:year);}
function contemporaryFeaturesAt(year){
 if(!modernFeatureCache.has(year))modernFeatureCache.set(year,selectContemporaryFeatures(contemporary.features,territories.features,year,contemporaryData));
 return modernFeatureCache.get(year);
}
function mapFeaturesAt(year){
 // Only reviewed features eligible at this year can be rendered, even when
 // a different layer is pending. The API still reports an incomplete map.
 let global;
 if(year>=CSHAPES_RANGE.start&&year<=CSHAPES_RANGE.end)global=countryPeriodFeaturesAt(year);
 else{
  const coverage=mapCoverage(snapshotData.snapshots,year,contemporaryData,territories.features);
  if(coverage.mode==='contemporary')global=contemporaryFeaturesAt(year);
  else{const phase=chinaPhaseAt(chinaContextIndex,year),china=phase?chinaPhaseCache.get(phase.phase.id)?.features||[]:[];global=composeHistoricalFeatures(coverage.contextFeatures,china).map(f=>f.properties.schematic?reviewSchematicName(f,year):f);}
 }
 return composeAmericasFeatures(global,year,americasLoader?.covered(year)||new Set(),americasLoader?.peek(year)||[]);
}
function currentMapFeatures(){return mapFeaturesAt(state.year);}
function featureOutlineCaption(f){return outlineCaption(f,state.lang,formatYear);}
function mapFeatureLabel(f){return `${localized(featureNameAt(f))} · ${featureOutlineCaption(f)}${f.properties.kind==='culture'?' · '+t('culturalRegion'):''}`;}
function cachedPath(feature){const key=outlineGeometry(feature),old=projectedPaths.get(key);if(old?.revision===projectionRevision)return old.path;const value=path(feature.properties?.visualTreatment==='influence-sphere'?{type:'MultiLineString',coordinates:feature.properties.openBoundary}:feature);projectedPaths.set(key,{revision:projectionRevision,path:value});return value;}
function featureMetrics(feature){let metrics=geometryMetrics.get(feature);if(!metrics){metrics={area:d3.geoArea(feature),anchor:featureLabelAnchor(feature,d3)};geometryMetrics.set(feature,metrics);}return metrics;}
function referenceDialog(feature) {
 const labels=mapNames(state.lang),p=feature.properties;
 const nearby=records.filter(r=>d3.geoContains(feature,[r.location.lon,r.location.lat]));
 const choices=readingChoices(rankRecords(nearby,state.year),[],8);
 openDialog(`<p class="eyebrow">${labels.fixed}</p><h2>${esc(localized(featureNameAt(feature)))}</h2>
 <p>${p.islandContext?labels.islands+'. '+t('contextNote'):labels.frozen}</p>
 <p class="location-caption">${t('areaHistoryNote')}</p>
 ${choices.length?`<h3>${labels.places} · ${nearby.length}</h3>${choices.map(r=>`<button class="elsewhere-card" data-action="open-dialog-story" data-id="${esc(r.id)}"><span><strong>${esc(localized(r.title))}</strong><small>${esc(formatPeriod(r,state.lang))}</small></span> ↗</button>`).join('')}`:''}
 <h3>${t('readSources')}</h3><ol class="detail-sources">${(p.sources?.length?p.sources:contemporaryData.sources).map(s=>`<li>${sourceLink(s)}</li>`).join('')}</ol>`);
}
function drawFills(layer,features,palette,partial=false){
 const fills=layer.selectAll('path').data(features,f=>f.properties.role==='division'?f.properties.id:f.properties.code||f.properties.polityId||f.properties.id)
 .join(enter=>enter.append('path').attr('role','button')
  .on('click',(event,f)=>{if(challenge)return;event.stopPropagation();selectTerritory(f);})
  .on('keydown',(event,f)=>{if(!challenge&&(event.key==='Enter'||event.key===' ')){event.preventDefault();selectTerritory(f);}})
  .on('focus',(event,f)=>{hoveredTerritoryId=f.properties.id;renderTerritoryLabels();})
  .on('blur',()=>{hoveredTerritoryId='';renderTerritoryLabels();})
  .on('mouseenter',(event,f)=>{if(!challenge){hoveredTerritoryId=f.properties.id;showTooltip(event,mapFeatureLabel(f));renderTerritoryLabels();}})
  .on('mousemove',(event,f)=>{if(!challenge)showTooltip(event,mapFeatureLabel(f));})
  .on('mouseleave',()=>{hoveredTerritoryId='';hideTooltip();renderTerritoryLabels();}));
 fills.attr('class',f=>fillClass(f,state.year)).attr('data-id',f=>f.properties.id)
  .attr('data-schematic',f=>f.properties.schematic?'true':null)
  .attr('data-year',f=>featureSourceYear(f)??null).attr('data-selected-year',state.year)
  .style('--map-colour',f=>f.properties.referenceOnly?palette.get(f.properties.id):null)
  .attr('data-partial',partial?'true':null)
  .attr('data-map-kind',f=>f.properties.referenceOnly?'reference':f.properties.islandContext?'island-reference':f.properties.schematic?'schematic':f.properties.contemporary?'contemporary':f.properties.kind==='culture'?'culture':featureSourceYear(f)===state.year?'historical':'context')
  .each(function(f){writeOutline(this,f,projectionRevision,cachedPath);})
  .attr('fill',f=>f.properties.claim?'url(#disputed-hatch)':palette.get(f.properties.id))
  .attr('tabindex',challenge?-1:0).attr('aria-label',mapFeatureLabel);
}
function renderTerritories(){
 if(!territoryLayer)return;
 renderHistoricalLoadStatus();
 const coverage=currentCoverage(),snapshot=coverage.snapshot,isCurrent=coverage.mode==='contemporary';
 $('.map-stage').classList.toggle('show-dated-divisions',layers.regions&&layers.view==='history');
 const features=layers.territories?currentMapFeatures():[],palette=mapDisplayPalette(features,{scheme:'mineral'}),prev=coverage.mode==='historical'?previousSnapshot(snapshotData.snapshots,snapshot):null;
 const reference=layers.view==='reference'&&!challenge;
 const partial=layers.territories&&!historicalLoader.ready(state.year);
 paintedFeatures=reference?referencePlate:features;
 updateMapControls($('.map-stage'),layers,state.lang);
 drawFills(territoryLayer,features,palette,partial);
 const modern=root.select('.modern-layer').attr('display',reference?null:'none');
 if(reference)drawFills(modern,referencePlate,referencePalette);
 renderOccupationAreas(features);renderOccupationPlaces();
 root.select('.ghost-layer').selectAll('path').data(layers.territories&&layers.ghost&&prev&&historicalLoader.ready(state.year,{includeGhost:true})?snapshotFeatures(prev):[]).join('path')
  .attr('class','ghost-territory').attr('data-year',f=>f.properties.year).attr('d',cachedPath);
 const showDisputes=reference||(isCurrent&&layers.territories),eligibleDispute=f=>reference||state.year===contemporaryData.reviewedYear||reviewedIntervalContains(f.properties?.contextValidity,state.year);
 root.select('.disputed-area-layer').selectAll('path').data(showDisputes?disputedAreas.features.filter(eligibleDispute):[]).join('path').attr('class','disputed-area').attr('d',cachedPath);
 root.select('.disputed-layer').selectAll('path').data(showDisputes?disputedLines.features.filter(eligibleDispute):[]).join('path')
  .attr('class','disputed-boundary').attr('d',cachedPath);
 renderInheritedGeography();
 root.select('.river-layer').attr('display',layers.rivers?null:'none');

 let status='';
 if(layers.view==='reference'){status=`<strong>${state.lang==='zh'?'2022年现代地理参照':'Modern geography reference · 2022'}</strong><small>${mapNames(state.lang).frozen}</small><button class="map-status-link" data-action="map-evidence">${t('readSources')} ↗</button><button class="map-status-link" data-action="regions-browse">${state.lang==='zh'?'浏览州与省区':'Browse states & provinces'} ↗</button>`;}
 else if(!layers.territories){status=`<strong>${t('physical')}</strong><button class="map-status-link" data-action="layer-on" data-id="territories">${t('showShading')} ↗</button>`;}
 else if(!historicalLoader.ready(state.year)){status=`<strong>${esc(historicalLoadMessage(state.year))}</strong>`;}
 else if(coverage.mode==='country-period'){
  const supplements=features.filter(f=>f.properties.countryPeriodSupplement===true&&!f.properties.islandContext).length;
  status=`<strong>◎ ${cshapesReadout(state.year,state.lang)}</strong><small>${features.filter(f=>f.properties.role!=='division'&&!f.properties.countryPeriodSupplement).length} ${state.lang==='zh'?'个全球来源单元；美加行政区另列 · 非战线图':'global source units; US/Canada administrative units listed separately · not military control'}${supplements?(state.lang==='zh'?` · 另有${supplements}个有日期的区域参照`:` · plus ${supplements} dated regional references`):''}</small><button class="map-status-link" data-action="map-evidence">${t('contextEvidence')} ↗</button>`;
 }
 else if(isCurrent){
  const years=[...new Set(features.map(featureSourceYear))].sort((a,b)=>a-b),range=years.length===1?years[0]:`${years[0]}–${years.at(-1)}`;status=`<strong>◎ ${t('contemporary')} · ${state.year}</strong><small>${t('outlineDates')}: ${range} · ${features.length} ${t('countryCount')}</small><button class="map-status-link" data-action="map-evidence">${t('contextEvidence')} ↗</button>`;
 }else if(coverage.mode==='context'){
  const years=coverage.sourceYears,range=years.length===1?formatYear(years[0],state.lang):`${formatYear(years[0],state.lang)} – ${formatYear(years.at(-1),state.lang)}`;
  status=`<strong>◈ ${t('historicalContext')} · ${formatYear(state.year,state.lang)}</strong><small>${features.length} ${t('mappedEntities')} · ${t('outlineDates')}: ${range}</small><button class="map-status-link" data-action="map-evidence">${t('contextEvidence')} ↗</button>`;
 }else if(snapshot){
  status=`<strong>◈ ${t('snapshot')} · ${esc(formatYear(snapshot.year,state.lang))}</strong><small>${esc(localized(snapshot.title))} · ${features.length} ${state.lang==='zh'?'处精选疆域':'selected territories'}</small>${layers.ghost&&prev&&historicalLoader.ready(state.year,{includeGhost:true})?`<small class="ghost-note">┄ ${state.lang==='zh'?'对照虚线':'Comparison outline'}: ${formatYear(prev.year,state.lang)}</small>`:''}`;
 }else{
  const candidates=[coverage.before,coverage.after].filter(Boolean);
  status=`<strong>${t('gapTitle')}</strong><small>${t('gapNote')}</small><div class="map-date-options">${candidates.map(s=>`<button data-action="map-year" data-year="${s.year}">${formatYear(s.year,state.lang)} ↗</button>`).join('')}${!coverage.after&&state.year<contemporaryData.reviewedYear?`<button data-action="map-year" data-year="${contemporaryData.reviewedYear}">${contemporaryData.reviewedYear} · ${t('contemporary')} ↗</button>`:''}</div>`;
 }
 const chinaPhase=chinaPhaseAt(chinaContextIndex,state.year),chinaShapes=features.filter(f=>f.properties.schematic);
 if(chinaShapes.length&&chinaPhase)status+=`<small class="schematic-caption">${state.lang==='zh'?'中国分期参考示意':'China reference schematic'} · ${formatPeriod(chinaPhase.phase,state.lang)} · ${state.lang==='zh'?'沿用来源，边界未独立核实':'inherited, borders not independently verified'}</small>`;
 if(layers.modern&&layers.view!=='reference'&&!isCurrent)status+=`<small class="orientation-note">${t('modernOverlay')}</small>`;
 if(layers.territories&&!layers.labels)status+=`<button class="map-status-link" data-action="layer-on" data-id="labels">${t('showNames')} ↗</button>`;

 const openReadout=$('#map-snapshot .map-evidence-readout')?.open||false,oldWarPanel=$('#map-snapshot details.occupation-key'),warPanelOpen=oldWarPanel?oldWarPanel.open:!matchMedia('(max-width:700px)').matches;
 const sourceYears=coverage.sourceYears||[],sourceRange=sourceYears.length?sourceYears.map(y=>formatYear(y,state.lang)).filter((_,i)=>i===0||i===sourceYears.length-1).join(' – '):'';
 const datedCodes=americasLoader?.covered(state.year)||new Set(),expectedCodes=americasLoader?.expected(state.year)||new Set();
 if(layers.view==='history'&&datedCodes.size)status+=`<small class="americas-date-note">${state.lang==='zh'?'美国／加拿大：有年代的行政单元，按年末选取；含竞争主张，不代表完整占领或原住民族疆域。':'US/Canada: dated administrative units sampled at year-end; includes recorded claims, not uniform occupation or Indigenous sovereignty.'}</small><small>${[...datedCodes].map(code=>`${code}: ${americasIndex.sources[code].title}`).join(' · ')}</small>`;
 const americasNotice=layers.view==='history'&&expectedCodes.size&&!americasLoader.ready(state.year)?(americasFailures.has(state.year)?`<div class="map-load-notice" role="status">${state.lang==='zh'?'有年代的美加边界暂不可用；保留全球参照。':'Dated US/Canada boundaries are unavailable; global references remain where available.'} <button class="map-status-link" data-action="retry-americas">${state.lang==='zh'?'重试':'Retry'}</button></div>`:`<div class="map-load-notice" role="status">${state.lang==='zh'?'正在加载有年代的美加边界；暂用全球参照。':'Loading dated US/Canada boundaries; global references remain meanwhile.'}</div>`):'';
 const historicalLabel=layers.view==='reference'?(state.lang==='zh'?`2022 年边界参照 · ${referencePlate.length} 个地区`:`2022 boundaries · ${referencePlate.length} areas`):!layers.territories?t('physical'):!historicalLoader.ready(state.year)?historicalLoadMessage(state.year):coverage.mode==='country-period'?(state.lang==='zh'?state.year+'年末 · CShapes 边界':'31 Dec '+state.year+' · CShapes boundaries'):datedCodes.size?(state.lang==='zh'?'历史政区参照 · ':'Historical administrative context · ')+formatYear(state.year,state.lang):coverage.mode==='context'?`${t('outlineDates')}: ${sourceRange}`:isCurrent?`${t('contemporary')} · ${contemporaryData.geometryVintage}`:snapshot?`${t('snapshot')} · ${formatYear(snapshot.year,state.lang)}`:t('gapTitle');
 $('#map-snapshot').innerHTML=`<details class="map-evidence-readout" ${openReadout?'open':''}><summary><span>${esc(historicalLabel)}</span>${layers.regions&&!warFocusActive?`<span class="readout-modern">${layers.view==='history'&&datedCodes.size?(state.lang==='zh'?'美加有年代的内部区划；其他地区为2022年参照':'Dated US/Canada divisions · other regions use 2022 reference'):(state.lang==='zh'?'州与省区 · 2022年现代参照，放大显示':'States & provinces · modern 2022 reference at zoom')}</span>`:''}</summary><div class="readout-details">${status}</div></details>${americasNotice}${earlyChinaGuide&&state.year<=-222&&state.year>=-3000?earlyChinaButton():''}`;
 const islandCount=features.filter(f=>f.properties.islandContext).length;
 if(islandCount)$('#map-snapshot summary').insertAdjacentHTML('beforeend',`<span class="island-note">${mapNames(state.lang).islands} · ${islandCount}</span>`);
 if(layers.view==='history'&&datedCodes.size){const parents=americasParentLabels(americasLoader.peek(state.year),d3.geoArea);$('#map-snapshot').insertAdjacentHTML('beforeend',`<div class="map-parent-key" aria-label="${state.lang==='zh'?'来源行政分组色标':'Source administrative grouping colors'}">${parents.map(f=>`<span><i style="background:${palette.get(features.find(unit=>unit.properties.parent===f.properties.parent)?.properties.id)||mapDisplayPalette([f],{scheme:'mineral'}).get(f.properties.id)}"></i>${esc(localized(f.properties.name))}</span>`).join('')}</div>`);}
 if(occupationVisible()&&wartimeContextsAt(wartimeData,state.year).length){
  const refs=wartimeCountryReferences(wartimeData,state.year,features,cshapesData?.features),places=wartimePlaces(wartimeData,state.year),authorities=[...new Set(refs.map(ref=>ref.record.authority))],names={germany:['German','德国'],axis:['Divided Axis','轴心国分区'],'western-allies':['Western Allies','西方盟军'],soviet:['Soviet','苏联'],japan:['Japanese','日本']},zh=state.lang==='zh';
  const years=warMapActive?warYears:state.year>=1939&&state.year<=1945?[1939,1940,1941,1942,1943,1944,1945]:state.year>=1914&&state.year<=1918?[1914,1915,1916,1917,1918]:[];
  const focuses=[['europe','Europe','欧洲'],['east-asia','East Asia','东亚'],['southeast-asia','SE Asia','东南亚'],...(warMapActive?[['north-africa','North Africa','北非'],['pacific','Pacific','太平洋']]:[])];
  $('#map-snapshot').insertAdjacentHTML('beforeend',`<details class="occupation-key" ${warPanelOpen?'open':''}><summary>${warMapActive?(zh?'二战 · 战区与占领':'WWII · Theaters & occupation'):(zh?'战时地图与控制':'Wartime map & controls')}</summary><div class="occupation-key-body"><button data-action="occupation-overview">${zh?'来源与局限':'Sources & limits'} ↗</button>${authorities.length?`<small>${zh?'着色为国家参照，不是战线':'Tinted country references, not front lines'}</small><div class="occupation-authorities">${authorities.map(id=>`<span><i class="occupation-swatch ${esc(id)}" aria-hidden="true"></i>${esc(names[id][zh?1:0])}</span>`).join('')}</div>`:''}${places.length?`<small>${zh?'◆ 占领与战事地点':'◆ Occupation and battle sites'}</small>`:''}${years.length?`<div class="occupation-years" aria-label="${zh?'战争年份':'War years'}">${years.map(y=>`<button data-action="occupation-year" data-year="${y}" aria-pressed="${state.year===y}">${y}</button>`).join('')}</div>`:''}<div class="occupation-focus" aria-label="${zh?'放大战区':'Focus on a region'}">${focuses.map(([id,en,cn])=>`<button data-action="occupation-focus" data-id="${id}">${zh?cn:en}</button>`).join('')}${warFocusActive?`<button data-action="occupation-regions">${zh?'显示现代区划':'Show modern divisions'}</button>`:''}</div></div></details>`);
 }
 else if(layers.view==='history'&&layers.territories&&!layers.occupations&&!challenge&&wartimeContextsAt(wartimeData,state.year).length){
  $('#map-snapshot').insertAdjacentHTML('beforeend',`<div class="occupation-key"><button data-action="layer-on" data-id="occupations">${state.lang==='zh'?'显示战时地图':'Show wartime context'} ↗</button></div>`);
 }
 if(layers.view==='history'&&layers.territories&&historicalLoader.ready(state.year)&&!challenge&&state.year>=-403&&state.year<1886&&([400,500].includes(state.year)||!features.some(f=>['warring-regional','qin-warring','han-warring','zhao-warring','yan-warring','wei-warring','chu-warring','qi-warring','han','western-jin','sixteen-kingdoms-region','northern-wei','sui','tang','song','liao','southern-song','jin-jurchen','yuan','ming','qing'].includes(f.properties.polityId)))){
  $('#map-snapshot').insertAdjacentHTML('beforeend',`<div class="map-load-notice">${state.lang==='zh'?'此年中国边界资料尚不完整。':'China boundary coverage is incomplete for this year.'} <button class="map-status-link" data-action="map-evidence">${state.lang==='zh'?'来源与说明':'Sources & context'} ↗</button></div>`);
 }
 if(layers.view==='history'&&!challenge){
  const hasReference=layers.territories&&features.some(f=>f.properties.id==='extra-herrmann-1580-ming');
  const zh=state.lang==='zh';
  if(hasReference||state.year===1600){
   const date=hasReference?(zh?'明朝 · 1580 年参考图':'Ming · 1580 reference'):'';
   const visit=state.year===1600?`<button class="map-status-link" data-action="ming-places">${zh?'明代七城 · 1600':'Seven places · 1600'} ↗</button>`:'';
   $('#map-snapshot').insertAdjacentHTML('beforeend',`<div class="ming-context">${date} ${visit}</div>`);
  }
 }
 $('#map-snapshot').classList.toggle('coverage-gap',coverage.mode==='gap'&&layers.territories);
 $('#territory-legend').hidden=!features.length||!!challenge;
 if(layers.territories&&!challenge&&historicalLoader.ready(state.year)&&features.length===0){
  $('#map-snapshot .map-evidence-readout summary span').textContent=mapNames(state.lang).empty;
 }
 if(coverage.mode==='country-period'){
  const supplements=features.filter(f=>f.properties.countryPeriodSupplement===true&&!f.properties.islandContext).length;
  $('#territory-legend').innerHTML=`<div class="legend-heading"><span>${state.lang==='zh'?'有年代的地图单元':'DATED MAP UNITS'}</span><button class="legend-toggle" data-action="legend-toggle" aria-expanded="${$('#territory-legend').classList.contains('legend-expanded')}" aria-label="${state.lang==='zh'?'展开或收起图例':'Expand or collapse legend'}">${features.length} ⌄</button></div><p>${state.lang==='zh'?'全球CShapes参照；美加另用Newberry／NRCan有年代行政单元。':'Global CShapes reference with dated Newberry / NRCan administrative units in the US and Canada.'}${supplements?(state.lang==='zh'?` 另有${supplements}个区域参照，保留各自来源年份。`:` Plus ${supplements} regional references retaining their source dates.`):''}</p><button class="country-directory-link" data-action="map-evidence">${state.lang==='zh'?'浏览当年地图单元':'Browse units at this year'} ↗</button>`;
 }else if(isCurrent){
  $('#territory-legend').innerHTML=`<div class="legend-heading"><span>${t('contemporary')}</span><button class="legend-toggle" data-action="legend-toggle" aria-expanded="${$('#territory-legend').classList.contains('legend-expanded')}" aria-label="${t('countries')}">${features.length} ⌄</button></div><p>${t('contemporaryNote')}</p><button class="country-directory-link" data-action="countries">${t('countries')} ↗</button>`;
 }else{
  $('#territory-legend').innerHTML=`<div class="legend-heading"><span>${t('mapEntities')}</span><button class="legend-toggle" data-action="legend-toggle" aria-expanded="${$('#territory-legend').classList.contains('legend-expanded')}" aria-label="${state.lang==='zh'?'展开或收起疆域图例':'Expand or collapse territory legend'}">${features.length} ⌄</button></div>`+features.map(f=>`<button data-action="territory" data-id="${f.properties.id}"><i class="legend-swatch ${f.properties.kind==='culture'?'cultural-swatch':''} ${f.properties.visualTreatment==='influence-sphere'?'influence-swatch':''}" style="background:${palette.get(f.properties.id)}"></i>${esc(localized(featureNameAt(f)))}</button>`).join('')+`<p>${t('neutralLand')}</p>`;
 }
 if(features.length&&!challenge){
  const key=document.createElement('p');
  key.className='fill-guide';key.textContent=mapNames(state.lang).scope;
  if(islandCount)key.textContent+=' '+mapNames(state.lang).islands+' · '+islandCount;
  $('#territory-legend .legend-heading')?.after(key);
 }
 renderChinaMapDetail();
}
function occupationVisible(){return layers.view==='history'&&layers.territories&&layers.occupations&&!challenge;}
function renderOccupationAreas(features){
 if(!occupationAreaLayer)return;
 const refs=occupationVisible()&&historicalLoader.ready(state.year)?wartimeCountryReferences(wartimeData,state.year,features,cshapesData?.features):[];
 occupationAreaLayer.selectAll('path').data(refs,d=>d.record.id).join('path').attr('class','occupation-reference').attr('data-occupation-id',d=>d.record.id).attr('d',d=>cachedPath(d.feature)).attr('fill',d=>`url(#occupation-${d.record.authority})`)
  .attr('role',warMapActive?'button':null).attr('tabindex',warMapActive?0:null)
  .attr('aria-hidden',warMapActive?null:'true').attr('aria-label',d=>localized(d.record.title)).style('pointer-events',warMapActive?'visiblePainted':'none')
  .on('click',(event,d)=>{event.stopPropagation();showOccupationDetail(d.record.id);})
  .on('keydown',(event,d)=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();showOccupationDetail(d.record.id);}});
}
function renderOccupationPlaces(){
 if(!occupationPointLayer||!projection)return;
 const k=transform.k||1,places=occupationVisible()?wartimePlaces(wartimeData,state.year):[];
 const points=occupationPointLayer.selectAll('g.occupation-point').data(places,r=>r.id).join(enter=>{const g=enter.append('g').attr('class',r=>r.eventPoint?'occupation-point war-event-point':'occupation-point').attr('role','button');g.append('circle').attr('r',8).attr('class','occupation-point-halo');g.append('path').attr('d','M0,-5 L5,0 L0,5 L-5,0 Z').attr('class','occupation-point-symbol');return g;});
 points.attr('transform',r=>{const p=projection([r.location.lon,r.location.lat]);return `translate(${p[0]},${p[1]}) scale(${1/k})`;}).style('pointer-events',k<2&&!warMapActive?'none':null).attr('tabindex',0).attr('data-occupation-id',r=>r.id).attr('aria-label',r=>`${localized(r.title)} · ${state.lang==='zh'?'战时背景与来源':'wartime context and sources'}`).on('click',(event,r)=>{event.stopPropagation();hideTooltip();showOccupationDetail(r.id);}).on('keydown',(event,r)=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();showOccupationDetail(r.id);}}).on('mouseenter',(event,r)=>showTooltip(event,localized(r.title))).on('mousemove',(event,r)=>showTooltip(event,localized(r.title))).on('mouseleave',hideTooltip);
}
function showOccupationOverview(){
 const zh=state.lang==='zh',items=wartimeContextsAt(wartimeData,state.year);
 openDialog(`<p class="eyebrow">${zh?'选取的战时背景':'Selected wartime context'} · ${formatYear(state.year,state.lang)}</p><h2>${zh?'占领、治理与解放':'Occupation, governance & liberation'}</h2><p>${esc(localized(wartimeData.scope))}</p><div class="notebook-list">${items.map(r=>`<button class="elsewhere-card" data-action="occupation-detail" data-id="${esc(r.id)}"><span><strong>${esc(localized(r.title))}</strong><small>${r.render==='country-reference'?(zh?'国家参照斜线':'Hatched country reference'):(zh?'代表地点／变化中的地区':'Representative place / changing area')}</small></span>↗</button>`).join('')}</div>`);
}
function showOccupationDetail(id){
 const r=wartimeData.records.find(x=>x.id===id);if(!r)return;const zh=state.lang==='zh',related=(r.relatedIds||[]).map(byId).filter(Boolean);
 openDialog(`<p class="eyebrow">${zh?'选取的战时背景':'Selected wartime context'} · ${r.eventPoint?(zh?'战事年份':'Event years'):(zh?'地图显示年份':'Map display years')}: ${esc(formatPeriod(r,state.lang))}</p><h2>${esc(localized(r.title))}</h2><p>${esc(localized(r.summary))}</p><p class="location-caption">${esc(localized(wartimeData.scope))}</p><h3>${zh?'来源':'Sources'}</h3><ol class="detail-sources">${r.sourceIds.map(id=>wartimeData.sources[id]).filter(Boolean).map(source=>`<li>${sourceLink(source)}</li>`).join('')}</ol>${related.length?`<h3>${zh?'相关历史':'Related history'}</h3><div class="notebook-list">${related.map(item=>`<button class="elsewhere-card" data-action="open-dialog-story" data-id="${esc(item.id)}"><span><strong>${esc(localized(item.title))}</strong><small>${esc(formatPeriod(item,state.lang))}</small></span>↗</button>`).join('')}</div>`:''}<button class="text-button" data-action="occupation-overview">${zh?'返回本年战时背景':'Back to this year’s wartime context'} ↗</button>`);
}
function renderTerritoryLabels(){
 if(!territoryLabelLayer)return;
 const k=transform.k||1,features=layers.labels&&!challenge?[...paintedFeatures.filter(f=>f.properties.role!=='division'&&!f.properties.hideMapLabel),...(layers.territories?americasParentLabels(americasLoader?.peek(state.year)||[],d3.geoArea):[])]:[],boxes=[...markerObstacles];
 const routeStopsForLabels=route?routeStops(route):selected?.milestones?.length?personStops(selected):[],activeStop=route?routeIndex:personIndex;
 for(const [i,s] of routeStopsForLabels.entries()){
  const [x,y]=transform.apply(projection([s.lon,s.lat]));boxes.push({x:x-11,y:y-11,w:22,h:22,routeStopId:s.id});
  if(i===activeStop&&layers.labels){const name=localized(s.label);boxes.push({x:x+12,y:y-9,w:Math.min(26,name.length)*(state.lang==='zh'?10:5.6),h:18});}
 }
 if(layers.markers&&selected&&layers.labels){const [sx,sy]=transform.apply(projection([selected.location.lon,selected.location.lat])),name=shortTitle(selected);boxes.push({x:sx+9,y:sy-10,w:Math.min(23,name.length)*(state.lang==='zh'?10:5.5),h:18});}
 const labels=features.map(f=>{const m=featureMetrics(f),point=m.anchor?projection(m.anchor):null,priority=f.properties.id===territorySelection?.properties.id||f.properties.id===hoveredTerritoryId;return {f,point,area:m.area,priority};})
  .filter(d=>d.point?.every(Number.isFinite)).sort((a,b)=>Number(b.priority)-Number(a.priority)||b.area-a.area);
 const accepted=[];
 for(const d of labels){
  const name=localized(featureNameAt(d.f));
  const compact=width<550&&k<1.5;
  const [sx,sy]=transform.apply(d.point),font=d.priority?13:compact?10:d.area>.08?12:10.5;
  const w=labelWidth(name,font),b={x:sx-w/2,y:sy-12,w,h:17};
  if(sx<-20||sx>width+20||sy<0||sy>height)continue;
  if(!d.priority&&((compact&&(layers.markers||w>width*.24))||b.x<2||b.x+w>width-2||
    d.area*Math.pow(projection.scale()*k,2)<(compact?460:features.length<30?15:75)||boxes.some(a=>b.x<a.x+a.w+4&&b.x+b.w+4>a.x&&b.y<a.y+a.h&&b.y+b.h>a.y)))continue;
  boxes.push(b);accepted.push({...d,name,font});
 }
 territoryLabelBoxes=boxes;
 territoryLabelLayer.selectAll('g').data(accepted,d=>d.f.properties.code||d.f.properties.polityId||d.f.properties.id).join(enter=>{const g=enter.append('g');g.append('text').attr('class','territory-label');return g;})
  .attr('transform',d=>`translate(${d.point[0]},${d.point[1]}) scale(${1/k})`).select('text').text(d=>d.name).classed('priority-label',d=>d.priority).style('font-size',d=>`${d.font}px`);
}
function renderPairPins(){
 const layer=map.select('.pair-pins');
 const points=(!layers.markers||!featuredPair?[]:featuredPair.sides).map((s,i)=>{
  const r=byId(s.id),[x,y]=transform.apply(projection([r.location.lon,r.location.lat]));
  const name=localized(s.name),limit=state.lang==='zh'?10:18;
  return {id:s.id,name:name.length>limit?name.slice(0,limit-1)+'…':name,x,y,i,active:s.active!==false};
 }).filter(p=>p.active&&p.x>=0&&p.x<=width&&p.y>=0&&p.y<=height);
 const compact=width<530||!layers.labels;
 const boxes=placeBadges(points,width,height,compact);
 points.forEach((p,i)=>p.box=boxes[i]);
 const nodes=layer.selectAll('g').data(points,p=>p.id).join(enter=>{
  const g=enter.append('g').attr('class','map-pair-pin').attr('role','button').attr('tabindex',0);
  g.append('path');g.append('circle').attr('r',5);
  g.append('rect').attr('rx',15).attr('height',30);
  g.append('text').attr('class','pin-letter').attr('text-anchor','middle');
  g.append('text').attr('class','pin-label');
  return g;
 });
 nodes.attr('data-side',p=>p.i).attr('aria-label',p=>'AB'[p.i]+' · '+p.name)
  .on('click',(e,p)=>{e.stopPropagation();selectStory(p.id,{keepPath:true});})
  .on('keydown',(e,p)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectStory(p.id,{keepPath:true});}})
  .on('mouseenter focus',(e,p)=>markSide(String(p.i))).on('mouseleave blur',()=>markSide(null));
 nodes.select('path').attr('d',p=>`M${p.x},${p.y}L${p.box.x+p.box.w/2},${p.box.y+15}`);
 nodes.select('circle').attr('cx',p=>p.x).attr('cy',p=>p.y);
 nodes.select('rect').attr('x',p=>p.box.x).attr('y',p=>p.box.y).attr('width',p=>p.box.w);
 nodes.select('.pin-letter').attr('x',p=>p.box.x+15).attr('y',p=>p.box.y+19).text(p=>'AB'[p.i]);
 nodes.select('.pin-label').attr('x',p=>p.box.x+30).attr('y',p=>p.box.y+19).text(p=>compact?'':p.name);
 return [...boxes,...points.map(p=>({x:p.x-7,y:p.y-7,w:14,h:14}))];
}
function renderMarkers(){
 if(!markerLayer)return;const k=transform.k||1,groups=[],source=challenge||warMapActive||!layers.markers?[]:visible.filter(r=>!featuredPair?.sides.some(s=>s.id===r.id));if(layers.markers&&!warMapActive&&selected&&!source.some(r=>r.id===selected.id)&&!challenge)source.unshift(selected);
 for(const r of source){const [x,y]=projection([r.location.lon,r.location.lat]);if(!Number.isFinite(x)||!Number.isFinite(y))continue;const match=groups.find(g=>Math.hypot(g.x-x,g.y-y)*k<(width<600&&k<5?32:22)&&!g.records.some(q=>q.id===state.entry)&&r.id!==state.entry);if(match)match.records.push(r);else groups.push({x,y,records:[r]});}
 markerObstacles=groups.map(g=>{const [x,y]=transform.apply([g.x,g.y]),radius=g.records.length>1?12:7;return {x:x-radius,y:y-radius,w:radius*2,h:radius*2};});
 const pinBoxes=renderPairPins();
 markerObstacles.push(...pinBoxes);
 renderTerritoryLabels();
 const markers=markerLayer.selectAll('g.marker').data(groups,g=>g.records.map(r=>r.id).sort().join('|')).join(enter=>{const g=enter.append('g').attr('class','marker').attr('role','button').attr('tabindex',0);g.append('circle').attr('class','marker-halo');g.append('circle').attr('class','marker-core');g.append('text').attr('class','cluster-count');g.append('text').attr('class','marker-label');return g;});
 markers.attr('transform',g=>`translate(${g.x},${g.y}) scale(${1/k})`).classed('selected',g=>g.records[0].id===state.entry).attr('aria-label',g=>g.records.length>1?`${g.records.length} ${t('cluster')}: ${g.records.slice(0,4).map(r=>shortTitle(r)).join(', ')}`:localized(g.records[0].title)).on('click',(event,g)=>{event.stopPropagation();activateMarker(g);}).on('keydown',(event,g)=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();activateMarker(g);}}).on('mouseenter',(event,g)=>showTooltip(event,g.records.length>1?`${g.records.length} ${t('cluster')} · ${g.records.slice(0,3).map(shortTitle).join(', ')}`:localized(g.records[0].title))).on('mousemove',(event,g)=>showTooltip(event,g.records.length>1?`${g.records.length} ${t('cluster')}`:localized(g.records[0].title))).on('mouseleave',hideTooltip);
 markers.select('.marker-halo').attr('r',g=>g.records.length>1?17:g.records[0].id===state.entry?18:12).attr('fill',g=>colorFor(g.records[0]));markers.select('.marker-core').attr('r',g=>g.records.length>1?10:g.records[0].id===state.entry?6:4).attr('fill',g=>g.records.length>1?'#2e5b85':g.records[0].id===state.entry?'#8b572e':colorFor(g.records[0]));markers.select('.cluster-count').text(g=>g.records.length>1?g.records.length:'');
 const boxes=[...territoryLabelBoxes,...chinaPlaceLabelBoxes];markers.select('.marker-label').attr('x',10).attr('y',3).text(g=>{if(g.records.length>1||!layers.labels)return '';const r=g.records[0];if(k<1.5&&((r.importance||3)<4||width<550)&&r.id!==state.entry)return '';if(route&&k<2)return '';const full=shortTitle(r),label=full.length>23?full.slice(0,22)+'…':full,[sx,sy]=transform.apply([g.x,g.y]),b={x:sx+9,y:sy-10,w:label.length*(state.lang==='zh'?10:5.5),h:18};if((b.x<0||b.x+b.w>width||boxes.some(a=>b.x<a.x+a.w&&b.x+b.w>a.x&&b.y<a.y+a.h&&b.y+b.h>a.y))&&r.id!==state.entry)return '';boxes.push(b);return label;});markerLabelBoxes=boxes;
 renderGeographicLabels();
}
function activateMarker(group){hideTooltip();if(group.records.length===1){selectStory(group.records[0].id,{fromMap:true});return;}if(transform.k<7){mapMotion(350).call(zoom.transform,d3.zoomIdentity.translate(width*.5,height*.55).scale(Math.min(16,transform.k*2.4)).translate(-group.x,-group.y));}else{openDialog(`<p class="eyebrow">${t('throughTime')}</p><h2>${group.records.length} ${t('cluster')}</h2><div class="notebook-list">${group.records.map(r=>`<div class="notebook-row"><div><strong>${esc(localized(r.title))}</strong><small>${esc(formatPeriod(r,state.lang))}</small></div><button class="secondary-button" data-action="open-dialog-story" data-id="${r.id}">${t('openStory')}</button></div>`).join('')}</div>`);}}
function showTooltip(event,text){const el=$('#map-tooltip'),rect=$('#map-wrap').getBoundingClientRect();el.textContent=text;el.hidden=false;el.style.left=Math.max(8,Math.min(rect.width-250,event.clientX-rect.left+13))+'px';el.style.top=Math.max(8,Math.min(rect.height-65,event.clientY-rect.top+12))+'px';}
function hideTooltip(){$('#map-tooltip').hidden=true;}
function mapMotion(duration){
 if(!map)return null;
 map.interrupt();
 return reducedMotion?map:map.transition().duration(duration).ease(d3.easeCubicOut);
}
function zoomBy(factor){mapMotion(250)?.call(zoom.scaleBy,factor);}
function resetMap(){regionalExplorer?.clearMapSelection();mapMotion(400)?.call(zoom.transform,d3.zoomIdentity);}
function focusLocation(location,scale=2.8,exact=false){if(!map)return;const [x,y]=projection([location.lon,location.lat]),k=Math.min(9,exact?scale:Math.max(transform.k,scale));mapMotion(480).call(zoom.transform,d3.zoomIdentity.translate(width*.5,height*.5).scale(k).translate(-x,-y));}
function focusCurrentSelection(scale=2.8){if(isPersonPath()&&personOverview){fitPersonPath();return;}if(territorySelection){const c=featureMetrics(territorySelection).anchor||d3.geoCentroid(territorySelection);focusLocation({lon:c[0],lat:c[1]},scale);return;}if(placeSelection){focusLocation(placeSelection,scale);return;}const r=byId(state.entry),location=route?routeStops(route)[routeIndex]:r?.milestones?.[personIndex]?.location||r?.location;if(location)focusLocation(location,scale);else resetMap();}
function focusRegion(id){const r=REGIONAL[id];if(!r)return;focusLocation({lon:r.center[0],lat:r.center[1]},r.zoom);}
function persistLayers(){try{localStorage.setItem('world-history-atlas-layers-v2',JSON.stringify(layers));}catch{}}
function renderLayerMenu(){
 const zh=state.lang==='zh',label=(en,cn)=>zh?cn:en;
 const toggle=(key,en,cn)=>`<label><input type="checkbox" data-layer="${key}" ${layers[key]?'checked':''} ${['administrative','waterways','corridors','ghost','occupations'].includes(key)&&layers.view==='reference'?'disabled':''}><span>${label(en,cn)}</span></label>`;
 const advancedOpen=$('#layer-menu details')?.open||false;
 $('#layer-menu').innerHTML=`<div class="map-view-heading"><h3>${label('Map view','地图视图')}</h3><button class="map-view-close" data-action="close-map-view" aria-label="${label('Close map view','关闭地图视图')}">×</button></div><div class="map-view-content"><div class="map-view-switch" role="group" aria-label="${label('Map purpose','地图用途')}"><button data-action="map-view" data-id="history" aria-pressed="${layers.view==='history'}">${label('History','历史')}</button><button data-action="map-view" data-id="reference" aria-pressed="${layers.view==='reference'}">${label('Modern geography','现代地理')}</button></div><p class="map-view-scope">${layers.view==='history'?label('Dated political outlines. Coverage varies by place and year.','有年代依据的政区轮廓；覆盖随地点与年份而异。'):label('2022 reference boundaries. The timeline filters stories, not these borders.','2022年参照边界。时间轴筛选历史条目，不改变这些边界。')}</p><div class="map-view-options">${toggle('regions',layers.view==='history'?'Internal divisions · source dates vary':'States & provinces · 2022',layers.view==='history'?'内部区划 · 来源年代各异':'州与省区 · 2022年')}${toggle('markers','History markers','历史地点标记')}${toggle('labels','Map names','地图名称')}${toggle('rivers','Major rivers','主要河流')}</div><details class="map-extra-detail" ${advancedOpen?'open':''}><summary>${label('Historical detail','历史细节')}</summary>${toggle('occupations','Wartime occupation context','战时占领背景')}${toggle('waterways','China source waterways · at zoom','中国来源水系 · 放大显示')}${toggle('corridors','Walls, canals & corridors · schematic','长城、运河与通道 · 示意')}${toggle('ghost','Previous dated snapshot','上一有据快照')}<p>${label('These inherited source windows and schematic lines are not complete surveys of historical control or travel.','这些继承的展示时段与示意线并非历史控制范围或行程的完整测绘。')}</p></details></div><div class="map-view-links">${layers.view==='history'&&americasLoader.covered(state.year).size?`<small>${label('Dated US/Canada · elsewhere 2022 divisions','美加按历史来源；其他地区区划为2022年')}</small>`:''}<button class="text-button" data-action="regions-browse">${label('Browse states & provinces','浏览州与省区')} ↗</button><button class="text-button" data-action="map-evidence">${label('Dates & sources','年代与来源')} ↗</button></div>`;
}

function selectTerritory(feature){stopPlayback();if(feature.properties.referenceOnly||feature.properties.islandContext){referenceDialog(feature);return;}if(feature.properties.contemporary){if(currentCoverage().mode!=='contemporary')state.year=contemporaryData.reviewedYear;state.mode='year';state.query='';state.region='all';state.theme='all';state.savedOnly=false;kind='all';}clearPaths();clearSelection();territorySelection=feature;render();const c=featureMetrics(feature).anchor||d3.geoCentroid(feature);focusLocation({lon:c[0],lat:c[1]},2);$('.reading-pane').scrollTop=0;$('#detail h2')?.focus({preventScroll:true});if(matchMedia('(max-width:900px)').matches)$('.reading-pane').scrollIntoView({block:'start',behavior:'instant'});}
function datedDivisionDetail(feature){
 const p=feature.properties,zh=state.lang==='zh',related=records.filter(r=>d3.geoContains(feature,[r.location.lon,r.location.lat])).sort((a,b)=>a.start-b.start),source=americasIndex.sources[p.countryReference];
 return `<div class="detail-region">${zh?'有年代的行政参照':'Dated administrative reference'}</div><h2 tabindex="-1">${esc(localized(p.name))}</h2><p class="detail-period">${formatYear(state.year,state.lang)} · ${zh?'年末参照':'year-end reference'}<br>${zh?'来源阶段':'Source stage'}: ${formatPeriod(p,state.lang)}</p><p class="detail-body">${esc(localized(p.note))}</p><div class="detail-note"><strong>${zh?'原资料分类':'Source classification'}</strong>${esc(p.sourceType)}<br>${zh?'原名称':'Source name'}: ${esc(p.sourceName)}<br>${zh?'原资料日期':'Source dates'}: ${esc(p.sourcePeriod.start)} – ${esc(p.sourcePeriod.end)}</div>${p.sourceStartKey&&p.sourceStartKey!==p.effectiveStartKey?`<p class="collection-note">${zh?'购地条约签署于1853年，但此处按1854年批准交换后解释移交。':'The purchase treaty was signed in 1853; the transfer interpretation starts after the 1854 ratification exchange.'}</p>`:''}<section class="detail-section"><h3>${zh?'关联历史 · 代表地点':'Related history · representative places'} · ${related.length}</h3><p class="location-caption">${zh?'按条目代表点与此来源轮廓关联，不证明条目年代的管辖或持续居住。':'Links use entry representative points within this source outline; they do not establish jurisdiction or continuous residence at each entry’s date.'}</p>${related.slice(0,30).map(r=>`<button class="elsewhere-card" data-action="select" data-id="${r.id}"><span><strong>${esc(localized(r.title))}</strong><small>${formatPeriod(r,state.lang)}</small></span>↗</button>`).join('')}</section><section class="detail-section"><h3>${t('readSources')}</h3><ol class="detail-sources"><li>${sourceLink(source)}</li></ol><p class="location-caption">${esc(source.license)}<br>${p.sourceCitation?esc(p.sourceCitation):''}</p><a href="${esc(source.licenseURL)}" target="_blank" rel="noopener noreferrer">${zh?'许可与署名':'License and attribution'} ↗</a></section>`;
}
function territoryDetail(feature){
 if(feature.properties.role==='division')return datedDivisionDetail(feature);
 if(feature.properties.contemporary)return countryDetail(feature);
 if(feature.properties.sourceDataset==='cshapes-2.0')return datedCountryDetail(feature);
 if(feature.properties.schematic)return schematicTerritoryDetail(feature);
 const p=feature.properties,sourceYear=featureSourceYear(feature),linked=POLITY_READINGS[p.polityId]||[];
 const related=relatedPolityRecords(records,p.polityId,linked,state.year);
 const context=p.contextValidity;
 return `<div class="detail-region">${p.kind==='culture'?t('culturalRegion'):t('mapEntities')} · ${sourceYear===state.year?t('historicalMap'):t('historicalContext')}</div><h2 tabindex="-1">${esc(localized(featureNameAt(feature)))}</h2><p class="detail-period">${t('selectedYear')}: ${formatYear(state.year,state.lang)}<br>${t('outlineDate')}: ${p.sourceYearApproximate?(state.lang==='zh'?'约':'c. '):''}${formatYear(sourceYear,state.lang)}</p><p class="detail-body">${esc(localized(p.note)||t('territoryMethod'))}</p>${context?`<div class="detail-note"><strong>${t('reviewedContext')} · ${formatPeriod(context,state.lang)}</strong>${localized(context.note)&&!localized(p.note).includes(localized(context.note))?esc(localized(context.note)):''}</div>`:''}${p.sourcePhase?`<p class="location-caption">${state.lang==='zh'?'原始示意阶段':'Original schematic phase'}: ${formatPeriod({start:p.sourcePhase.start,end:p.sourcePhase.endExclusive-1},state.lang)}<br>${esc(localized(p.scopeNote))}</p>`:''}<div class="detail-actions"><button data-action="map-evidence">${t('contextEvidence')}</button><button data-action="map-year" data-year="${sourceYear}">${t('jumpMap')} · ${formatYear(sourceYear,state.lang)}</button></div>${related.length?`<section class="detail-section"><h3>${t('openStory')} · ${formatYear(state.year,state.lang)}</h3>${related.map(r=>`<button class="elsewhere-card" data-action="territory-story" data-id="${r.id}" data-year="${state.year}"><span><strong>${esc(localized(r.title))}</strong><small>${esc(formatPeriod(r,state.lang))}</small></span>↗</button>`).join('')}</section>`:''}<section class="detail-section"><h3>${t('readSources')}</h3><ol class="detail-sources">${(p.sources||[]).map(s=>`<li>${sourceLink(s)}</li>`).join('')}</ol><p class="location-caption"><a href="${esc(p.geometrySource||snapshotData.sourceRepository)}" target="_blank" rel="noopener noreferrer">${state.lang==='zh'?'查看地图来源':'View map source'} ↗</a><br>${p.licenseURL?`<a href="${esc(p.licenseURL)}" target="_blank" rel="noopener noreferrer">${esc(p.license)} ↗</a>`:esc(p.license||'GPL-3.0-only')}<br>${p.attribution?esc(p.attribution)+'<br>':''}${t('contextNote')}</p></section>`;
}
function datedCountryDetail(feature){
 const p=feature.properties,zh=state.lang==='zh',related=records.filter(r=>d3.geoContains(feature,[r.location.lon,r.location.lat])).sort((a,b)=>a.start-b.start),near=nearbyTurningPoints(related,state.year,{limit:8,maxDistance:80}),occupation=occupationVisible()?wartimeForCountry(wartimeData,state.year,feature):[];
 return `<div class="detail-region">${zh?'国家与属地 · 历史边界单元':'States & dependencies · dated boundary unit'}</div><h2 tabindex="-1">${esc(localized(p.name))}</h2><p class="detail-period">${esc(cshapesReadout(state.year,state.lang))}</p><div class="detail-note"><strong>${zh?'日期与含义':'Date & interpretation'}</strong>${esc(localized(p.note))}</div><p class="location-caption">${zh?'这一来源几何时段':'This source geometry period'}: ${p.validFrom} – ${p.validTo}<br>${zh?'此区间并非建国／灭亡时间。':'This interval is not the state’s founding or dissolution date.'}</p>${occupation.length?`<section class="detail-section"><h3>${zh?'战时占领背景':'Wartime occupation context'}</h3>${occupation.map(r=>`<button class="elsewhere-card" data-action="occupation-detail" data-id="${esc(r.id)}"><span><strong>${esc(localized(r.title))}</strong><small>${zh?'查看说明与来源':'Read context and sources'}</small></span>↗</button>`).join('')}</section>`:''}${near.length?`<section class="detail-section"><h3>${zh?'这一年前后的事件':'Events around this year'}</h3>${near.map(r=>`<button class="elsewhere-card" data-action="select" data-id="${r.id}"><span><strong>${esc(localized(r.title))}</strong><small>${formatPeriod(r,state.lang)}</small></span>↗</button>`).join('')}</section>`:''}<section class="detail-section"><h3>${t('areaHistory')} · ${related.length}</h3><p class="location-caption">${zh?'条目的代表点位于所选来源轮廓内，并不表示这一政治身份或边界在条目的年代已存在。':'Entries have representative points inside the selected source geometry. This does not imply that this political identity or boundary existed at each entry’s date.'}</p>${related.slice(0,50).map(r=>`<button class="elsewhere-card" data-action="select" data-id="${r.id}"><span><strong>${esc(localized(r.title))}</strong><small>${formatPeriod(r,state.lang)}</small></span>↗</button>`).join('')||`<p>${t('areaEmpty')}</p>`}</section><section class="detail-section"><h3>${t('readSources')}</h3><ol class="detail-sources">${p.sources.map(s=>`<li>${sourceLink(s)}</li>`).join('')}</ol><p class="location-caption">${esc(p.attribution)}<br><a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-NC-SA 4.0 ↗</a></p></section>`;
}
function schematicTerritoryDetail(feature){
 const p=feature.properties,phase=chinaPhaseAt(chinaContextIndex,state.year),point=p.labelAnchor||d3.geoCentroid(feature),name=localized(p.name),zh=state.lang==='zh';
 const periodRecords=records.filter(r=>r.region==='east-asia'&&r.start<=p.sourcePhase.end&&r.end>=p.sourcePhase.start);
 const related=rankRecords(periodRecords.filter(r=>r.kind==='polity'||r.title.zh.includes(p.name.zh)),state.year).slice(0,8);
 const events=periodRecords.filter(r=>r.kind==='event').sort((a,b)=>yearDistance(a.start,state.year)-yearDistance(b.start,state.year)).slice(0,12);
 return `<div class="detail-region">${zh?'政权与历史背景':'States & historical context'}</div><h2 tabindex="-1">${esc(name)}</h2><p class="detail-period">${formatYear(state.year,state.lang)}<br>${esc(featureOutlineCaption(feature))}</p><div class="detail-note"><strong>${zh?'来源示意图':'Source schematic'}</strong>${esc(localized(p.reviewNote||p.note))}</div>${phase?`<p class="detail-body">${esc(localized(phase.phase.caption))}</p>`:''}${p.sourceName?`<p class="location-caption">${state.lang==='zh'?'原资料名称':'Original source name'}: ${esc(localized(p.sourceName))}</p>`:''}<div class="detail-actions"><button data-action="trace-coordinates" data-lon="${point[0]}" data-lat="${point[1]}">${t('tracePlace')}</button><button data-action="map-evidence">${t('contextEvidence')}</button></div>${related.length?`<section class="detail-section"><h3>${zh?'政权概述与关联阅读':'State overviews & related reading'}</h3>${related.map(r=>`<button class="elsewhere-card" data-action="select" data-id="${r.id}"><span><strong>${esc(localized(r.title))}</strong><small>${formatPeriod(r,state.lang)}</small></span>↗</button>`).join('')}</section>`:''}<section class="detail-section"><h3>${zh?'这一阶段的事件':'Events in this stage'}</h3>${events.map(r=>`<button class="elsewhere-card" data-action="select" data-id="${r.id}"><span><strong>${esc(localized(r.title))}</strong><small>${formatPeriod(r,state.lang)}</small></span>↗</button>`).join('')||`<p>${zh?'此阶段事件待补充。':'Events for this stage remain to be added.'}</p>`}</section><section class="detail-section"><h3>${t('readSources')}</h3><ol class="detail-sources">${(p.sources||[]).map(s=>`<li>${sourceLink(s)}</li>`).join('')}</ol><p class="location-caption">${esc(p.license||'Jiangshan source notices; see data/territories-jiangshan.LICENSE.md')} · ${esc(p.attribution||'DeanChensj / 江山时序')}</p></section>`;
}
function renderChinaMapDetail(){
 if(!settlementLayer||!administrativeLayer)return;
 const k=transform.k||1,found=chinaPhaseAt(chinaContextIndex,state.year),phaseId=found?.phase.id;
 const admin=layers.territories&&layers.administrative&&k>=3.8&&!challenge&&phaseId?chinaAdminCache.get(phaseId)||[]:[];
 administrativeLayer.selectAll('path').data(admin,f=>f.properties.id).join('path').attr('d',cachedPath).attr('class','administrative-border').attr('aria-hidden','true');
 if(layers.territories&&layers.administrative&&k>=3.8&&found&&!chinaAdminCache.has(phaseId)&&!chinaAdminPending.has(phaseId)){
  chinaAdminPending.add(phaseId);const requestedYear=state.year;
  chinaContextLoader.load(requestedYear,{includeAdministrative:true}).then(result=>{chinaAdminCache.set(phaseId,result.administrative);chinaAdminPending.delete(phaseId);if(chinaPhaseAt(chinaContextIndex,state.year)?.phase.id===phaseId)renderChinaMapDetail();}).catch(error=>{chinaAdminPending.delete(phaseId);console.warn('Administrative map context unavailable:',error.message);});
 }
 const points=layers.markers&&layers.labels&&!challenge&&k>=2?activePeriodPlaces(chinaSettlements,state.year,{zoom:k,budget:80,region:state.region,query:state.query}):[];
 const boxes=[...territoryLabelBoxes],accepted=[];
 for(const p of points){const point=projection([p.location.lon,p.location.lat]),[sx,sy]=transform.apply(point),name=localized(p.name),box={x:sx+7,y:sy-8,w:Math.min(160,name.length*(state.lang==='zh'?11:6)),h:17};if(sx<0||sx>width||sy<0||sy>height||boxes.some(b=>box.x<b.x+b.w+3&&box.x+box.w+3>b.x&&box.y<b.y+b.h&&box.y+box.h>b.y))continue;boxes.push(box);accepted.push({p,point,name});if(accepted.length>=(k<3.5?10:k<5?24:45))break;}
 chinaPlaceLabelBoxes=boxes.slice(territoryLabelBoxes.length);
 const places=settlementLayer.selectAll('g').data(accepted,d=>d.p.id).join(enter=>{const g=enter.append('g').attr('class','period-place').attr('role','button').attr('tabindex',0);g.append('circle').attr('r',2.8);g.append('text').attr('x',7).attr('y',3);return g;});
 const openPlace=p=>{stopPlayback();clearPaths();clearSelection();placeSelection={...p.location,label:localized(p.name),inheritedPlace:p};render();focusLocation(p.location,Math.max(4,k));};
 places.attr('transform',d=>`translate(${d.point[0]},${d.point[1]}) scale(${1/k})`).attr('aria-label',d=>`${d.name} · ${state.lang==='zh'?'历史地名，来源展示时段':'Historical place, source display period'} ${formatPeriod(d.p,state.lang)}`).on('click',(e,d)=>{e.stopPropagation();openPlace(d.p);}).on('keydown',(e,d)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openPlace(d.p);}});
 places.select('text').text(d=>d.name);
}
function placeDetail(location){const items=nearbyHistories(records,location);return `<div class="detail-region">${t('throughTime')}</div><h2 tabindex="-1">${t('tracePlace')}</h2><p class="location-caption">${esc(localized(location.labelI18n)||location.label||'')} · ${location.lat.toFixed(2)}°, ${location.lon.toFixed(2)}°</p>${location.inheritedPlace?`<div class="detail-note"><strong>${state.lang==='zh'?'历史地名参照':'Historical place reference'}</strong>${esc(localized(location.inheritedPlace.remark))}<p>${state.lang==='zh'?'来源展示时段，并非建城年代或连续都城地位：':'Source display window, not a founding date or continuous capital status: '}${formatPeriod(location.inheritedPlace,state.lang)}</p></div>`:''}<p class="detail-body">${t('traceIntro')}</p><div class="place-history">${items.map(({record:r,km})=>`<button data-action="select" data-id="${r.id}" style="--region-color:${colorFor(r)}"><strong>${esc(localized(r.title))}</strong><span>${esc(formatPeriod(r,state.lang))} · ${Math.round(km)} km</span></button>`).join('')||`<p class="location-caption">${t('traceEmpty')}</p>`}</div>`;}
function refreshPlaybackControls(){const step=timelineStep(state.year,historicalMoments(),state.lang),zh=state.lang==='zh';$('#play').textContent=timer?(zh?'暂停':'Pause'):(zh?'播放':'Play');$('#play').setAttribute('aria-label',t(timer?'stopPlayback':'playTimeline'));$('#play').setAttribute('aria-pressed',String(Boolean(timer)));for(const [id,label,year] of [['previous-time',step.previousLabel,step.previous],['next-time',step.nextLabel,step.next]]){const button=$('#'+id);button.setAttribute('aria-label',label);button.title=label;button.disabled=year===undefined;}$('#playback-pace-label').textContent=zh?'每个时点的停留时间':'Pause between moments';$('#playback-pace').title=zh?'每个时点的停留时间（秒）':'Seconds to read each moment';$('#timeline-label').textContent=step.hint;$('#timeline-label').title=step.detail;$('#timeline-scale-note').textContent=zh?'时间间隔不等':'Uneven time steps';$('#timeline-slider').title=zh?'非均匀时间刻度':'Uneven time scale';}
function stopPlayback(){if(timer){clearInterval(timer);timer=null;}refreshPlaybackControls();}
function historicalMoments(){return [...new Set([MIN_YEAR,MAX_YEAR,...snapshotData.snapshots.map(s=>s.year),...records.filter(r=>inferKind(r)==='event'&&(r.importance||3)>=4).map(r=>r.start)])].sort((a,b)=>a-b);}
function stepTime(direction,fromPlayback=false){const step=timelineStep(state.year,historicalMoments(),state.lang),next=direction>0?step.next:step.previous;if(next===undefined){stopPlayback();return false;}setYear(next,{fromPlayback});if(fromPlayback&&timelineStep(state.year,historicalMoments(),state.lang).next===undefined)stopPlayback();return true;}
function playTimeline(){if(timer){stopPlayback();return;}clearPaths();clearSelection();challenge=null;state.mode='year';if(state.year===MAX_YEAR)state.year=MIN_YEAR;render();timer=setInterval(()=>stepTime(1,true),playbackDelay($('#playback-pace').value));refreshPlaybackControls();}
function routeStops(r){return (r.stops||[]).map((s,i)=>({...s,id:s.id||`stop-${i}`,lat:s.lat??s.location?.lat,lon:s.lon??s.location?.lon,label:s.label||s.title||s.location?.label||'',description:s.description||s.summary||{en:'',zh:''}}));}
function personStops(r){return (r.milestones||[]).map((m,i)=>({...m,id:`${r.id}-${i}`,label:m.title,lat:m.location.lat,lon:m.location.lon}));}
function routeLines(r,stops){if(Array.isArray(r.legs))return r.legs.map(leg=>{const a=typeof leg.from==='number'?stops[leg.from]:stops.find(s=>s.id===leg.from),b=typeof leg.to==='number'?stops[leg.to]:stops.find(s=>s.id===leg.to);return a&&b?{a,b}:null;}).filter(Boolean);if(r.kind==='network')return [];return stops.slice(1).map((s,i)=>({a:stops[i],b:s}));}
function routeMini(r){const stops=routeStops(r),p=d3.geoEqualEarth().fitExtent([[5,4],[310,66]],{type:'Sphere'}),draw=d3.geoPath(p);return `<svg class="route-mini" viewBox="0 0 320 70" aria-hidden="true">${routeLines(r,stops).map(l=>`<path d="${draw({type:'LineString',coordinates:[[l.a.lon,l.a.lat],[l.b.lon,l.b.lat]]})}"></path>`).join('')}${stops.map(s=>{const a=p([s.lon,s.lat]);return `<circle cx="${a[0]}" cy="${a[1]}" r="2.5"></circle>`;}).join('')}</svg>`;}
function routeTypeLabel(r){if(r.narrativeType==='person-events')return state.lang==='zh'?'人物相关事件':'Related events';return r.narrativeType==='chronicle'?t('historicalChronicle'):r.kind==='network'?t('network'):t('documentedJourney');}
function showJourneys(tab='routes'){
 const real=tab==='routes';
 const tabs=`<div class="dialog-tabs"><button class="${real?'active':''}" ${real?'aria-current="page"':''} data-action="route-library">${t('routesTab')} · ${routes.length}</button><button class="${!real?'active':''}" ${!real?'aria-current="page"':''} data-action="reading-library">${t('readingTab')} · ${readingPaths().length}</button><button data-action="reference-corridors">${t('corridors')}</button></div>`;
 if(!real){readingBrowser.show(tabs+connectedIndex(state.lang)+chronicleLink(state.lang)+fieldTeaser(state.lang,'','reading'));return;}
 const cards=[...routes].sort((a,b)=>a.start-b.start||localized(a.title).localeCompare(localized(b.title))).map(r=>`<button class="route-card" data-action="open-route" data-id="${r.id}">${routeMini(r)}<span class="eyebrow">${routeTypeLabel(r)}</span><strong>${esc(localized(r.title))}</strong><p>${esc(localized(r.summary||r.description)).slice(0,220)}${localized(r.summary||r.description).length>220?'…':''}</p><small>${formatPeriod(r,state.lang)} · ${r.stops.length} ${t('stops')} · ${t('open')}</small></button>`).join('');
 openDialog(`<p class="eyebrow">${t('journeys')}</p><h2>${t('routeTitle')}</h2><p>${t('routeIntro')}</p>${tabs}<div class="route-grid">${cards}</div>`,{nav:'journeys-nav'});
}
const readingMapCache=new Map();
function readingMapPreview(reading){
 let graphic=readingMapCache.get(reading.id);
 if(!graphic){
  const p=d3.geoEqualEarth().fitExtent([[7,7],[253,113]],{type:'Sphere'}),draw=d3.geoPath(p);
  const dots=[];for(const id of reading.stops){const r=byId(id);if(!r)continue;const point=p([r.location.lon,r.location.lat]);if(point.every(Number.isFinite)&&!dots.some(d=>Math.hypot(d[0]-point[0],d[1]-point[1])<4))dots.push(point);}
  graphic=`<path class="reading-map-sphere" d="${draw({type:'Sphere'})}"></path><path class="reading-map-land" d="${draw(land)}"></path>${dots.map(([x,y])=>`<circle class="reading-map-halo" cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="5"></circle><circle class="reading-map-point" cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="2.5"></circle>`).join('')}`;
  if(reading.id)readingMapCache.set(reading.id,graphic);
 }
 const label=state.lang==='zh'?'阅读条目的代表地点，并非旅行路线':'Representative reading locations, not a travel route';
 return `<svg class="reading-map" viewBox="0 0 260 120" role="img" aria-label="${label}">${graphic}</svg>`;
}
function readingPaths(){return readingCatalog;}
function showCourse(id,completed=false,completedChapter=''){
 const c=readingPaths().find(x=>x.id===id);if(!c?.questions)return;
 const chapterRows=(start,end,chapter='')=>c.recordIds.slice(start,end).map((id,offset)=>{const i=start+offset,r=byId(id);return `<button class="elsewhere-card" data-action="course-chapter" data-id="${c.id}" data-index="${i}" data-chapter="${chapter}"><span><small>${String(i+1).padStart(2,'0')} · ${regionName(r.region)}</small><strong>${esc(localized(r.title))}</strong><small>${formatPeriod(r,state.lang)}${c.mapYears?.[r.id]?' · '+(state.lang==='zh'?'地图锚点：':'Map anchor: ')+formatYear(c.mapYears[r.id],state.lang):''}</small></span>↗</button>`;}).join('');
 const chapters=c.chapters.map((chapter,i)=>`<details class="reading-chapter"><summary><span>${i+1}. ${esc(localized(chapter.title))}</span><small>${chapter.end-chapter.start} ${t('records')} · ${state.lang==='zh'?'约':'about '}${chapter.estimatedMinutes} ${state.lang==='zh'?'分钟':'min'}</small></summary><button class="secondary-button" data-action="start-reading-chapter" data-id="${c.id}" data-chapter="${chapter.id}">${state.lang==='zh'?'阅读本章 →':'Read this chapter →'}</button><div class="course-records">${chapterRows(chapter.start,chapter.end,chapter.id)}</div></details>`).join('');
 openDialog(`<p class="eyebrow">${t('readSequence')} · ${state.lang==='zh'?'约':'ABOUT '}${c.estimatedMinutes} ${state.lang==='zh'?'分钟':'MIN'}</p><h2>${esc(localized(c.title))}</h2><p>${esc(localized(c.description))}</p>${completed?`<p class="course-complete">✓ ${completedChapter?esc(localized(c.chapters.find(x=>x.id===completedChapter)?.title||c.title))+' · '+(state.lang==='zh'?'本章已读完':'Chapter complete'):t('journeyDone')}</p>`:''}<div class="button-row"><button class="${c.chapters.length?'secondary-button':'primary-button'}" data-action="start-journey" data-id="${c.id}">${c.chapters.length?(state.lang==='zh'?'阅读完整序列 →':'Read full sequence →'):completed?t('playAgain'):t('begin')}</button><button class="secondary-button" data-action="reading-library">${state.lang==='zh'?'返回阅读目录':'Back to readings'}</button></div><h3>${c.chapters.length?(state.lang==='zh'?'选择一章':'Choose a chapter'):(state.lang==='zh'?'阅读路径':'Your reading path')}</h3>${chapters||`<div class="course-records">${chapterRows(0,c.recordIds.length)}</div>`}${c.chapters.length?`<details class="reading-questions"><summary>${state.lang==='zh'?'整篇阅读的比较问题':'Questions for the full sequence'} · ${c.questions.length}</summary>`:''}<h3>${state.lang==='zh'?'带着问题阅读':'Questions to carry with you'}</h3><ol class="course-questions">${c.questions.map(q=>`<li>${esc(localized(q))}</li>`).join('')}</ol>${c.chapters.length?'</details>':''}<div class="course-activity"><h3>${state.lang==='zh'?'试一试':'Try this comparison'}</h3><p>${esc(localized(c.activity))}</p></div>${c.routeIds.length?`<h3>${state.lang==='zh'?'继续探索地图':'Continue on the map'}</h3><div class="button-row">${c.routeIds.map(id=>`<button class="secondary-button" data-action="open-route" data-id="${id}">${esc(localized(routes.find(r=>r.id===id).title))} ↗</button>`).join('')}</div>`:''}`,{nav:'journeys-nav'});
}
function startJourney(id,index=0,chapterId=''){
 const chosen=readingPaths().find(j=>j.id===id);if(!chosen)return;
 const range=readingRange(chosen,chapterId);closeDialog();clearPaths();clearSelection();challenge=null;journey=chosen;journeyChapter=range.id;
 journeyIndex=Math.max(range.start,Math.min(range.end-1,index));state.region='all';state.theme='all';state.query='';state.savedOnly=false;kind='all';state.mode='year';visitJourneyStop();
}
function rememberReading(){
 try{if(journey)localStorage.setItem('atlas-reading-bookmark',JSON.stringify([journey.id,journeyIndex,journeyChapter]));else localStorage.removeItem('atlas-reading-bookmark');}catch{}
}
function pausedReading(){
 if(journey||route)return '';
 try{
  const [id,index,chapter]=JSON.parse(localStorage.getItem('atlas-reading-bookmark'));
  const path=readingPaths().find(p=>p.id===id);
  if(!path||!Number.isInteger(index)||!path.stops[index])return '';
  const range=readingRange(path,chapter);
  return `<button class="cw-return" data-action="course-chapter" data-id="${esc(id)}" data-index="${index}" data-chapter="${esc(range.id)}">${state.lang==='zh'?'继续阅读':'Resume reading'} · ${esc(localized(path.title))} · ${index+1}/${path.stops.length} →</button>`;
 }catch{return '';}
}
function visitJourneyStop(){rememberReading();const r=byId(journey.stops[journeyIndex]);if(!r)return;state.year=journey.year??readingStepYear(journey,r,representativeYear(r,snapshotData.snapshots));state.mode='year';selectStory(r.id,{keepPath:true});}
function resolveRoute(id){
 const prefix='person-events-';
 return routes.find(r=>r.id===id)||(id.startsWith(prefix)?discovery?.eventSequence(id.slice(prefix.length)):null);
}
function isPersonPath(){
 return !journey&&(route?['chronicle','person-events'].includes(route.narrativeType):!!selected?.milestones?.length);
}
function fitPersonPath(){
 const stops=route?routeStops(route):selected?personStops(selected):[];
 if(!stops.length)return;
 const points=stops.map(stop=>projection([stop.lon,stop.lat]));
 const [left,right]=d3.extent(points,p=>p[0]),[top,bottom]=d3.extent(points,p=>p[1]);
 const k=Math.max(1,Math.min(7,(width-90)/Math.max(1,right-left),(height-76)/Math.max(1,bottom-top)));
 const view=k===1?d3.zoomIdentity:d3.zoomIdentity.translate(width/2,height/2).scale(k).translate(-(left+right)/2,-(top+bottom)/2);
 map.interrupt().call(zoom.transform,view);
}
function revealPersonMap(){
 $('.reading-pane').scrollTop=0;
 $('.map-stage').scrollIntoView({block:'start',behavior:'instant'});
 $('#journey-strip h3')?.focus({preventScroll:true});
}
function openRoute(id){const chosen=resolveRoute(id);if(!chosen)return;if($('#dialog').open)closeDialog();clearPaths();clearSelection();challenge=null;route=chosen;routeIndex=0;state.region='all';state.theme='all';state.query='';state.savedOnly=false;kind='all';state.mode='year';const s=routeStops(route)[0];state.year=validYear(s?.year)?s.year:chosen.start;render();if(isPersonPath()){fitPersonPath();revealPersonMap();return;}resetMap();if(matchMedia('(max-width:900px)').matches)$('.reading-pane').scrollIntoView({block:'start',behavior:'instant'});}
function routeDetail(r){const stops=routeStops(r),s=stops[routeIndex];
 if(r.narrativeType==='person-events'){
  const record=byId(s.recordId);
  return `<div class="detail-region">${routeTypeLabel(r)} · ${esc(localized(r.title))}</div><h2 tabindex="-1">${esc(localized(s.label))}</h2><p class="detail-period">${esc(formatPeriod(record,state.lang))}</p><p class="detail-body">${esc(localized(s.description))}</p><p class="location-caption">${esc(localized(r.summary))}</p><button class="text-button" data-action="open-dialog-story" data-id="${esc(s.recordId)}">${state.lang==='zh'?'打开事件与来源':'Open event and sources'} ↗</button><ol class="detail-sources">${record.sources.map(sourceLink).join('')}</ol>`;
 }
 const caveat=[localized(r.dateNote),localized(r.caveat)].filter((note,i,all)=>note&&all.indexOf(note)===i).join(' ');return `<div class="detail-region">${routeTypeLabel(r)}</div><h2 tabindex="-1">${esc(localized(r.title))}</h2><p class="detail-period">${formatPeriod(r,state.lang)}</p><p class="detail-body">${esc(localized(r.summary||r.description))}</p>${r.narrativeType==='chronicle'?`${activePersonStop(s)}<p class="location-caption">${t('routeCaution')}</p>`:`<div class="detail-note"><strong>${t('routeEvidence')}</strong>${esc(caveat)} ${t('routeCaution')}</div>`}<section class="detail-section"><h3>${stops.length} ${t('stops')}</h3><ol class="milestones">${stops.map((stop,i)=>`<li class="${i===routeIndex?'active':''}"><button data-action="route-stop" data-index="${i}"><time>${validYear(stop.year)?milestoneDate(stop):t('network')}</time><strong>${esc(localized(stop.label))}</strong>${stop.title?`<span class="chronicle-subtitle">${esc(localized(stop.title))}</span>`:''}<p>${esc(localized(stop.description))}</p>${stop.quotation?`<span class="inherited-quotation">${esc(localized(stop.quotation))}</span>`:''}</button>${chronicleReviewHTML(stop)}</li>`).join('')}</ol></section><section class="detail-section"><h3>${t('readSources')}</h3>${evidenceHTML(r)}<ol class="detail-sources">${(r.sources||[]).map(s=>`<li>${sourceLink(s)}</li>`).join('')}</ol></section>`;}
function visitRouteStop(index){if(!route)return;const stops=routeStops(route);routeIndex=Math.max(0,Math.min(stops.length-1,index));const s=stops[routeIndex];if(validYear(s.year))state.year=s.year;render();if(!isPersonPath()||!personOverview)focusLocation(s,3);}
let endedPerson='',personOverview=true;
function visitMilestone(id,index){const r=byId(id),m=r?.milestones?.[index];if(!m)return;endedPerson='';personIndex=index;state.entry=id;state.year=m.year;state.mode='year';render();if(!personOverview)focusLocation(m.location,3.3);}
function renderRoutes(){
 if(!routeLayer)return;routeLayer.raise();const person=selected?.milestones?.length?selected:null,stops=route?routeStops(route):person?personStops(person):[],r=route||{kind:'biography'},index=route?routeIndex:personIndex,k=transform.k||1;
 const lines=route?routeLines(route,stops):[];routeLayer.selectAll('path').data(lines).join('path').attr('class',l=>'route-path'+(stops[index]?.id===l.b.id?' active':'')).attr('d',l=>path({type:'LineString',coordinates:[[l.a.lon,l.a.lat],[l.b.lon,l.b.lat]]}));
 const nodes=routeLayer.selectAll('g.route-node').data(stops,s=>s.id).join(enter=>{const g=enter.append('g').attr('class','route-node').attr('role','button').attr('tabindex',0);g.append('circle');g.append('text').attr('class','route-number');g.append('text').attr('class','route-label');return g;});
 nodes.attr('transform',s=>{const p=projection([s.lon,s.lat]);return `translate(${p[0]},${p[1]}) scale(${1/k})`;}).classed('active',(_,i)=>i===index).attr('aria-label',(s,i)=>`${i+1}. ${localized(s.label)}${validYear(s.year)?', '+formatYear(s.year,state.lang):''}`).on('click',(event,s)=>{event.stopPropagation();const i=stops.indexOf(s);if(route)visitRouteStop(i);else visitMilestone(person.id,i);}).on('keydown',(event,s)=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();const i=stops.indexOf(s);if(route)visitRouteStop(i);else visitMilestone(person.id,i);}});
 nodes.filter((s,i)=>i===index).raise();
 const labelText=new Map(),labelBoxes=[...markerLabelBoxes];
 if(layers.labels)for(const i of [index,...stops.map((_,n)=>n).filter(n=>n!==index)]){
  const s=stops[i];if(!s||(k<=1.7&&i!==index)||(i!==index&&stops.some((o,j)=>j!==i&&o.lat===s.lat&&o.lon===s.lon)))continue;
  const full=localized(s.label),label=full.length>26?full.slice(0,25)+'…':full,[x,y]=transform.apply(projection([s.lon,s.lat])),b={x:x+12,y:y-9,w:label.length*(state.lang==='zh'?10:5.6),h:18};
  if(i!==index&&labelBoxes.some(a=>a.routeStopId!==s.id&&b.x<a.x+a.w+4&&b.x+b.w+4>a.x&&b.y<a.y+a.h+2&&b.y+b.h+2>a.y))continue;
  labelBoxes.push(b);labelText.set(s.id,label);
 }
 nodes.select('circle').attr('r',(_,i)=>i===index?10:8);nodes.select('.route-number').text((_,i)=>r.kind==='network'&&r.narrativeType!=='person-events'?'·':i+1);nodes.select('.route-label').attr('x',13).attr('y',4).text(s=>labelText.get(s.id)||'');
}
function activePersonStop(stop){
 if(!stop)return '';
 return `<section class="active-person-stop"><h3>${esc(localized(stop.title||stop.label))}</h3><time>${esc(milestoneDate(stop))}</time><p>${esc(localized(stop.description))}</p></section>`;
}
function renderJourney(){
 const el=$('#journey-strip'),person=selected?.milestones?.length&&selected.id!==endedPerson?selected:null,active=journey||route||person;el.hidden=!active;positionReadingControls();$('.map-stage').classList.toggle('has-journey',!!active&&!isPersonPath());if(!active)return;
 const range=journey?readingRange(journey,journeyChapter):{start:0};
 const index=journey?journeyIndex-range.start:route?routeIndex:personIndex,length=journey?range.end-range.start:route?route.stops.length:person.milestones.length;
 const stop=journey?null:route?routeStops(route)[index]:person?person.milestones[index]:null;
 const personal=isPersonPath(),last=index===length-1,zh=state.lang==='zh';
 el.classList.toggle('person-journey',personal);
 const personControls=personal?`<button data-action="person-map-view" aria-pressed="${!personOverview}">${personOverview?(zh?'聚焦当前地点':'Focus stop'):(zh?'查看全部地点':'Show all stops')}</button>`:'';
 const personContext=personal?`<p class="journey-current-date">${esc(localized(route?.title||person?.name||person?.title))} · ${esc(milestoneDate(stop))}</p>`:'';
 el.innerHTML=`<p class="eyebrow">${journey?t('readSequence'):route?(routeTypeLabel(route)):t('biography')}</p><h3 tabindex="-1">${esc(localized(stop?.label||stop?.title||range.title||active.title))}</h3>${personContext}<div class="route-dots">${Array.from({length},(_,i)=>`<button data-action="path-stop" data-index="${i+range.start}" class="${i===index?'active':''}" aria-current="${i===index?'step':'false'}" aria-label="${state.lang==='zh'?'节点':'Stop'} ${i+1}"></button>`).join('')}</div><div class="journey-controls">${journey?.questions?`<button data-action="open-course" data-id="${journey.id}" class="reading-guide-link">${state.lang==='zh'?'阅读指南':'Study guide'}</button>`:''}<button data-action="journey-prev" ${index===0?'disabled':''}>‹ ${t('previous')}</button><span>${index+1} / ${length}</span><button data-action="journey-next" ${personal&&last?'disabled':''}>${!personal&&last?t('finish'):t('next')+' ›'}</button>${personControls}<button data-action="journey-stop" aria-label="${t('stop')}">×</button></div>`;
}
function advanceJourney(delta){if(journey){const range=readingRange(journey,journeyChapter),next=journeyIndex+delta;if(next>=range.end){const finished=journey,chapter=journeyChapter;journey=null;journeyChapter='';rememberReading();render();if(finished.questions)showCourse(finished.id,true,chapter);else toast(t('journeyDone'));return;}journeyIndex=Math.max(range.start,next);visitJourneyStop();}else if(route){const next=routeIndex+delta;if(next>=route.stops.length){route=null;render();toast(t('journeyDone'));return;}visitRouteStop(Math.max(0,next));}else if(selected?.milestones?.length){const next=personIndex+delta;if(next>=selected.milestones.length){endedPerson=selected.id;renderJourney();toast(t('journeyDone'));return;}visitMilestone(selected.id,Math.max(0,next));}}
function showPeople(){discovery.showPeople();}
function showChronology(){
 const zh=state.lang==='zh', w=chronologySpan==='all'?{start:MIN_YEAR,end:MAX_YEAR}:timeWindow(state.year,chronologySpan||undefined),a=toOrdinal(w.start),b=toOrdinal(w.end),pos=(toOrdinal(state.year)-a)/(b-a)*100;
 const ticks=Array.from({length:6},(_,i)=>fromOrdinal(Math.round(a+(b-a)*i/5)));
 const filtered=politicalTimelineRecords(records,{region:chronologyRegion,scope:chronologyScope,window:w});
 const regionIds=REGIONS.filter(r=>chronologyRegion==='all'||r===chronologyRegion);
 const rows=regionIds.map(id=>{
  const list=filtered.filter(r=>r.region===id),lanes=politicalTimelineLanes(list,w,state.year,{maxLanes:chronologyRegion==='all'?5:24});
  if(!list.length&&chronologyRegion==='all')return '';
  return `<section class="chronology-region"><div class="chronology-region-label"><strong style="color:${REGIONAL[id].color}">${esc(regionName(id))}</strong><small>${list.length} ${zh?'政权':'states / dynasties'}</small>${lanes.omitted.length?`<button class="text-button" data-action="chronology-region" data-id="${id}">${zh?'展开本区域':'Expand region'} (+${lanes.omitted.length}) ↗</button>`:''}</div><div class="chronology-tracks" style="height:${lanes.count*36}px;--region-color:${REGIONAL[id].color}"><div class="chronology-now" style="left:${pos}%"></div>${lanes.rows.map(({record:r,left,width,lane,continuesBefore,continuesAfter})=>`<button class="chronology-bar ${activeAt(r,state.year)?'active':''} ${continuesBefore?'continues-before':''} ${continuesAfter?'continues-after':''}" data-action="open-dialog-story" data-id="${r.id}" data-start="${r.start}" data-end="${r.end}" style="left:${left}%;width:${width}%;top:${lane*36}px" title="${esc(localized(r.title))} · ${formatPeriod(r,state.lang)}" aria-label="${esc(localized(r.title))}, ${formatPeriod(r,state.lang)}"><span>${esc(politicalTimelineLabel(r,state.lang))}</span></button>`).join('')}${!list.length?`<p class="timeline-empty">${zh?'此时段尚无本区域的政权概述。':'No state overview for this region and window yet.'}</p>`:''}</div></section>`;
 }).join('');
 const known=regionIds.filter(id=>filtered.some(r=>r.region===id)),missing=regionIds.filter(id=>!known.includes(id));
 openDialog(`<p class="eyebrow">${formatYear(state.year,state.lang)} · ${t('chronology')}</p><h2>${zh?'国家与王朝，并行的历史。':'States and dynasties, side by side.'}</h2><p>${zh?'以主要政权的长时段建立历史框架。选择一条时间带，在地图上阅读其概述、人物与相关事件。':'Build a historical framework from major political periods. Select a bar to explore its overview, people and related events on the map.'}</p><div class="timeline-scope-note">${zh?'这里聚焦国家与王朝。事件、人物和地点仍可在地图、搜索和各条目的关联历史中查阅。':'This view focuses on states and dynasties. Detailed events, people and places remain in the map, search and related history.'}</div><div class="dialog-tabs" aria-label="${zh?'时间线视图':'Timeline views'}"><button class="active" aria-current="page">${zh?'政权时间线':'Political timeline'}</button><button data-action="reference-periods">${t('periodGuides')}</button><button data-action="reference-calendars">${t('calendars')}</button></div><div class="chronology-toolbar"><label>${zh?'范围':'Region'}<select id="chronology-region"><option value="all">${t('allRegions')}</option>${REGIONS.map(id=>`<option value="${id}" ${chronologyRegion===id?'selected':''}>${esc(regionName(id))}</option>`).join('')}</select></label><label>${zh?'内容':'Coverage'}<select id="chronology-scope"><option value="key" ${chronologyScope==='key'?'selected':''}>${zh?'主要国家与王朝':'Key states & dynasties'}</option><option value="all" ${chronologyScope==='all'?'selected':''}>${zh?'全部政权概述':'All state overviews'}</option></select></label><label>${t('chronologyWindow')}<select id="chronology-window"><option value="0" ${chronologySpan===0?'selected':''}>${zh?'当前时期':'This period'}</option>${[150,300,600,1200,3000].map(n=>`<option value="${n}" ${chronologySpan===n?'selected':''}>${n} ${t('years')}</option>`).join('')}<option value="all" ${chronologySpan==='all'?'selected':''}>${t('wholeTimeline')}</option></select></label><div class="chronology-shift-buttons"><button data-action="chronology-shift" data-direction="-1" aria-label="${zh?'上一时间窗口':'Previous time window'}">←</button><button data-action="chronology-shift" data-direction="1" aria-label="${zh?'下一时间窗口':'Next time window'}">→</button></div></div><div class="chronology-scrubber"><label for="chronology-slider">${zh?'浏览年份':'Browse years'} <output id="chronology-slider-year">${formatYear(state.year,state.lang)}</output></label><input id="chronology-slider" type="range" min="0" max="8000" step="1" value="${sliderFromYear(state.year)}" aria-valuetext="${formatYear(state.year,state.lang)}"><small>${zh?'拖动滑块，或用方向键逐年移动；时间刻度不均匀。':'Drag to move through time; arrow keys move one year. The scale is uneven.'}</small></div><p class="chronology-summary">${filtered.length} ${zh?'条政权概述':'state overviews'} · ${formatYear(w.start,state.lang)} — ${formatYear(w.end,state.lang)}${missing.length?`<br><span>${zh?'此时段尚缺政权概述：':'State overviews still needed in this window: '}${missing.map(regionName).map(esc).join(' · ')}</span>`:''}</p><div class="chronology-viewport" tabindex="0" aria-label="${zh?'政权时间线，可横向滚动':'Political timeline, scroll horizontally'}"><div class="chronology-scale">${ticks.map(y=>`<span>${formatYear(y,state.lang)}</span>`).join('')}</div>${rows||`<p class="timeline-empty">${zh?'请更改时段或区域以查看已收录政权。':'Change the time window or region to explore the available states.'}</p>`}</div><p class="chronology-footnote">${zh?'时间带表示条目注明的政治时期，并不表示疆界一直不变。虚线端部表示时期延伸到当前窗口以外；地图轮廓有各自的来源日期。':'Bars show the political periods described in the entries; boundaries change within them. Dashed ends continue beyond this window. Map outlines retain their own source dates.'}</p>`,{wide:true,nav:'chronology-nav'});
 $('#chronology-window').addEventListener('change',e=>{chronologySpan=e.target.value==='all'?'all':Number(e.target.value);showChronology();$('#chronology-window').focus({preventScroll:true});});
 $('#chronology-region').addEventListener('change',e=>{chronologyRegion=e.target.value;showChronology();$('#chronology-region').focus({preventScroll:true});});
 $('#chronology-scope').addEventListener('change',e=>{chronologyScope=e.target.value;showChronology();$('#chronology-scope').focus({preventScroll:true});});
 const slider=$('#chronology-slider');slider.addEventListener('input',()=>{const label=formatYear(yearFromSlider(slider.value),state.lang);$('#chronology-slider-year').textContent=label;slider.setAttribute('aria-valuetext',label);});
 slider.addEventListener('change',()=>setChronologyYear(yearFromSlider(slider.value)));
 slider.addEventListener('keydown',event=>{const steps={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1,PageDown:-100,PageUp:100};if(Object.hasOwn(steps,event.key)){event.preventDefault();setChronologyYear(addYears(state.year,steps[event.key]*(event.shiftKey?10:1)));}else if(event.key==='Home'||event.key==='End'){event.preventDefault();setChronologyYear(event.key==='Home'?MIN_YEAR:MAX_YEAR);}});
}
function setChronologyYear(year){state.year=normalizeYear(year,state.year);clearSelection();render();showChronology();$('#chronology-slider').focus({preventScroll:true});}
function shiftChronology(direction){const w=timeWindow(state.year,typeof chronologySpan==='number'?chronologySpan||undefined:3000),n=Math.round((toOrdinal(w.end)-toOrdinal(w.start))/2);state.year=fromOrdinal(Math.max(toOrdinal(MIN_YEAR),Math.min(toOrdinal(MAX_YEAR),toOrdinal(state.year)+direction*n)));clearSelection();render();showChronology();document.querySelector(`[data-action="chronology-shift"][data-direction="${direction}"]`)?.focus({preventScroll:true});}
function showChallengeIntro(){openDialog(`<p class="eyebrow">${t('challenge')}</p>
 <h2>${state.lang==='zh'?'哪件事发生得更早？':'Which came first?'}</h2>
 <p>${state.lang==='zh'?'每轮比较两件事，猜猜先后，再从史料中找出答案。共五轮。':'Choose the earlier event in five rounds. Check the dates and read the evidence after each guess.'}</p>
 <button class="primary-button" data-action="era-start">${state.lang==='zh'?'开始年代挑战':'Start time challenge'}</button>
 <h3>${t('challengeTitle')}</h3><p>${t('challengeIntro')}</p><p>${t('challengeApprox')}</p><div class="button-row"><button class="primary-button" data-action="challenge-start">${t('startChallenge')}</button></div>`,{nav:'challenge-nav'});}
function startChallenge(){if($('#dialog').open)closeDialog();clearPaths();clearSelection();state.query='';state.region='all';state.theme='all';kind='all';const pool=['angkor','great-zimbabwe','cahokia','mohenjo-daro','teotihuacan','persepolis','caral','nan-madol','timbuktu','gobekli-tepe','quanzhou','rome-imperial-city'].map(byId).filter(Boolean);for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}challenge={entries:pool.slice(0,5),index:0,results:[],answered:false,finished:false};state.year=midpoint(challenge.entries[0]);render();resetMap();$('.map-stage').scrollIntoView({block:'start',behavior:reducedMotion?'instant':'smooth'});}
function renderChallenge(){const panel=$('#challenge-panel');panel.hidden=!challenge;$('.map-stage').classList.toggle('challenge-mode',!!challenge);if(!challenge){renderQuizMap();return;}const c=challenge,r=c.entries[c.index],points=c.results.reduce((sum,x)=>sum+x.score,0);let body='';if(c.finished){body=`<h2>${t('challengeComplete')}</h2><div class="challenge-score">${points.toLocaleString()} / ${c.entries.length*1000}</div><p>${t('challengeApprox')}</p>${c.results.map(x=>`<button class="elsewhere-card" data-action="quiz-study" data-id="${x.id}"><span><strong>${esc(shortTitle(byId(x.id)))}</strong><small>${Math.round(x.km).toLocaleString()} km · ${x.score} / 1000</small></span>↗</button>`).join('')}<div class="button-row"><button class="primary-button" data-action="challenge-start">${t('playAgain')}</button></div>`;}else{const result=c.results[c.index];body=`<p class="challenge-progress">${t('round')} ${c.index+1} / ${c.entries.length} · ${t('score')} ${points}</p><h2>${esc(shortTitle(r))}</h2><p>${formatPeriod(r,state.lang)} · ${esc(regionName(r.region))}</p>${c.answered?`<div class="challenge-score">${result.score} / 1000</div><p>${Math.round(result.km).toLocaleString()} km ${t('distance')}</p><p>${esc(localized(r.summary).split(/[。.!?]/)[0])}.</p><a class="text-button" href="${esc(r.sources[0].url)}" target="_blank" rel="noopener noreferrer">${t('viewSource')}</a><div class="button-row"><button class="primary-button" data-action="quiz-next">${c.index===c.entries.length-1?t('finishChallenge'):t('nextRound')}</button></div>`:`<p>${t('challengeHint')}</p><details><summary>${t('keyboardGuess')}</summary><form id="guess-form"><label>${t('latitude')}<input name="lat" type="number" step="any" min="-90" max="90" required aria-label="${t('latitude')}"></label><label>${t('longitude')}<input name="lon" type="number" step="any" min="-180" max="180" required aria-label="${t('longitude')}"></label><button type="submit">${t('submitGuess')}</button></form></details>`}`;}panel.innerHTML=`<button class="detail-close" data-action="quiz-close" aria-label="${t('close')}">×</button>`+body;$('#guess-form')?.addEventListener('submit',event=>{event.preventDefault();const data=new FormData(event.currentTarget),lat=Number(data.get('lat')),lon=Number(data.get('lon'));if(Number.isFinite(lat)&&Number.isFinite(lon)&&Math.abs(lat)<=90&&Math.abs(lon)<=180)guessPlace({lat,lon});});renderQuizMap();}
function guessPlace(guess){if(!challenge||challenge.answered||challenge.finished)return;const r=challenge.entries[challenge.index],km=greatCircleKm(guess,r.location);challenge.results.push({id:r.id,km,score:quizScore(km),guess,target:r.location});challenge.answered=true;renderChallenge();}
function nextQuiz(){if(!challenge)return;if(challenge.index===challenge.entries.length-1){challenge.finished=true;renderChallenge();return;}challenge.index++;challenge.answered=false;state.year=midpoint(challenge.entries[challenge.index]);render();resetMap();}
function renderQuizMap(){if(!quizLayer)return;const result=challenge?.answered&&!challenge.finished?challenge.results[challenge.index]:null,k=transform.k||1;quizLayer.selectAll('path').data(result?[result]:[]).join('path').attr('class','quiz-line').attr('d',d=>path({type:'LineString',coordinates:[[d.guess.lon,d.guess.lat],[d.target.lon,d.target.lat]]}));const points=result?[{...result.guess,type:'guess'},{...result.target,type:'target'}]:[];quizLayer.selectAll('circle').data(points).join('circle').attr('class',d=>'quiz-point '+d.type).attr('cx',d=>projection([d.lon,d.lat])[0]).attr('cy',d=>projection([d.lon,d.lat])[1]).attr('r',6/k).attr('stroke-width',2/k);quizLayer.selectAll('text').data(points).join('text').attr('class','marker-label').attr('x',d=>projection([d.lon,d.lat])[0]+10/k).attr('y',d=>projection([d.lon,d.lat])[1]+4/k).attr('font-size',11/k).attr('stroke-width',3/k).text(d=>d.type==='guess'?t('yourGuess'):t('target'));}

function showCompare(){comparison.show();}
function restoreComparisonFocus(){
 if(!$('#dialog').open&&document.activeElement===document.body)$('#compare-button').focus({preventScroll:true});
}
function showPairLibrary(){openDialog(pairLibrary(WORLD_PAIRS,featuredPair?.year??state.year,state.lang,esc));}
function showNotebook(){
  setActiveNav('notebook-nav');
  const ids=[...new Set([...notebook.saved,...Object.keys(notebook.notes).filter(k=>notebook.notes[k].trim())])];
  const entries=ids.map(byId).filter(Boolean);
  openDialog(`<h2>${t('notebook')}</h2><p>${t('notebookIntro')}</p><div class="button-row"><button class="primary-button" data-action="export-notebook">${t('export')}</button><button class="secondary-button" data-action="saved-filter">${t('savedFilter')}</button></div><div class="notebook-list">${entries.length?entries.map(r=>`<div class="notebook-row"><div><strong>${esc(localized(r.title))}</strong><small>${esc(formatPeriod(r,state.lang))}</small>${notebook.notes[r.id]?`<p>${esc(notebook.notes[r.id])}</p>`:''}</div><button class="secondary-button" data-action="open-dialog-story" data-id="${r.id}">${t('openStory')}</button></div>`).join(''):`<p>${t('emptyNotebook')}</p>`}</div><label class="import-label">${t('import')}<input id="notebook-import" type="file" accept=".json,application/json"></label><p>${t('importHint')}</p>`);
  $('#notebook-import').addEventListener('change',async event=>{
    const file=event.target.files[0];if(!file)return;
    try{if(file.size>1024*1024)throw new Error(state.lang==='en'?'The notebook exceeds 1 MB.':'笔记本超过1 MB。');const incoming=validateNotebook(JSON.parse(await file.text()),records);notebook=mergeNotebooks(notebook,incoming);persist();render();showNotebook();toast(storageOK?t('importSuccess'):t('noteFailed'));}
    catch(error){toast((state.lang==='en'?'Import failed: ':'导入失败：')+error.message);event.target.value='';}
  });
}
function downloadJSON(name,data){const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function exportNotebook(){downloadJSON('world-history-notebook.json',notebook);}

function showAbout(){
 const sourceCount=new Set([...records,...routes,{sources:historicalLayerIndex.sourceURLs.map(url=>({url}))},{sources:contemporaryData.sources||[]}].flatMap(r=>r.sources.map(s=>{const u=new URL(s.url);u.hash='';return u.href;}))).size;
 openDialog(`<p class="eyebrow">WORLD HISTORY ATLAS · 普天之下</p><h2>${t('aboutTitle')}</h2><p>${t('aboutIntro')}</p><p>${state.lang==='zh'?'这个项目从给女儿讲历史故事开始：讲一个事件或解释一件文物时，也想让她看看同一时期更广阔的世界。中英双语，是希望她认识世界，也与自己的中华文化保持联系。':'This began with telling my daughter history stories. Whenever we explored an event or an artifact, I wanted to show her the wider world of that time. English and Chinese help us explore together while keeping a connection to her heritage.'}</p><div class="button-row about-links"><a class="secondary-button" href="https://github.com/haitaowu12/world-history-atlas" target="_blank" rel="noopener noreferrer">${state.lang==='zh'?'GitHub · 源码与反馈 ↗':'GitHub · source & feedback ↗'}</a><a class="text-button" href="https://github.com/haitaowu12/world-history-atlas/blob/main/ACKNOWLEDGEMENTS.md" target="_blank" rel="noopener noreferrer">${state.lang==='zh'?'致谢与来源 ↗':'Acknowledgements ↗'}</a></div><div class="source-counts"><div><strong>${records.length}</strong><span>${t('records')}</span></div><div><strong>${discovery.index.people.length}</strong><span>${t('people')}</span></div><div><strong>${snapshotData.snapshots.length}</strong><span>${t('snapshot')}</span></div><div><strong>${sourceCount}</strong><span>${state.lang==='zh'?'引文页面':'cited pages'}</span></div></div>${earlyChinaButton()}<h3>${t('method')}</h3><p>${t('mapMethod')}</p><p>${t('timeMethod')}</p><div class="button-row"><button class="secondary-button" data-action="map-dates">${t('allMapDates')} ↗</button><button class="secondary-button" data-action="countries">${t('countries')} ↗</button></div><h3>${t('bordersHeading')}</h3><p>${t('bordersMethod')}</p><p>${t('routeIntro')}</p><h3>${t('scopeHeading')}</h3><p>${t('scopeMethod')}</p><p>${state.lang==='zh'?'事件、人物、地点与纪事共用一张地图、一条时间轴和统一搜索；每条记录分别保留来源与核查状态。':'Events, people, places and chronicles share one map, timeline and search. Each record retains its own sources and review status.'}</p><button class="secondary-button" data-action="reference-sources">${t('sourceProvenance')} ↗</button><table class="coverage-table"><thead><tr><th>${t('region')}</th><th>${t('records')}</th></tr></thead><tbody>${REGIONS.map(id=>`<tr><td>${regionName(id)}</td><td>${records.filter(r=>r.region===id).length}</td></tr>`).join('')}</tbody></table><h3>${t('privacyHeading')}</h3><p>${t('privacyMethod')}</p><p>${t('keyboard')}</p><h3>${t('credits')}</h3><p><a href="./assets/history-media/NOTICE.md" target="_blank" rel="noopener noreferrer">${state.lang==='zh'?'历史图像：作者、馆藏与使用条款':'Historical images: creators, collections & reuse terms'} ↗</a></p><ul><li><a href="https://icr.ethz.ch/data/cshapes/" target="_blank" rel="noopener noreferrer">CShapes 2.0 ↗</a> · ETH Zürich · Schvitz, Rüegger, Girardin, Cederman, Weidmann & Gleditsch · <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-NC-SA 4.0</a> · 1886–2019, ${state.lang==='zh'?'年末法理边界（含属地）':'year-end de jure units, including dependencies'}</li><li><a href="https://github.com/DeanChensj/jiangshan-map" target="_blank" rel="noopener noreferrer">Jiangshan Map / 江山时序 ↗</a> · ${state.lang==='zh'?'事件、地名、纪事及水系与通道示意':'Reference events, places, chronicles, waterways and corridor schematics'}</li><li><a href="https://commons.wikimedia.org/wiki/File:Warring_States_c._250_BC.svg" target="_blank" rel="noopener noreferrer">Warring States c. 250 BCE ↗</a> · Ian Remsen · CC0 1.0</li><li><a href="https://commons.wikimedia.org/wiki/File:Jinn_and_Sung_Dynasties_1141.png" target="_blank" rel="noopener noreferrer">Song and Jin 1141 ↗</a> · Ian Kiu · <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener noreferrer">CC BY 3.0</a></li><li><a href="https://commons.wikimedia.org/wiki/File:Map_of_Ming_Chinese_empire_1415.jpg" target="_blank" rel="noopener noreferrer">Ming 1415 ↗</a> · Albert Herrmann & Georg Westermann · ${state.lang==='zh'?'美国公共领域，其他地区规定可能不同':'Public domain in the US; status may differ elsewhere'}</li><li><a href="https://github.com/aourednik/historical-basemaps" target="_blank" rel="noopener noreferrer">Historical Basemaps ↗</a> · ${state.lang==='zh'?'精选近似疆域':'Selected approximate territory geometry'} · GPL-3.0</li><li><a href="https://awmc.unc.edu/gis-data/" target="_blank" rel="noopener noreferrer">Ancient World Mapping Center ↗</a> · Rome, 200 CE · ODbL-1.0</li><li><a href="https://www.naturalearthdata.com/about/terms-of-use/" target="_blank" rel="noopener noreferrer">Natural Earth ↗</a> · ${state.lang==='zh'?'地理参照，公有领域':'Physical and modern reference geometry, public domain'}</li><li><a href="https://d3js.org/" target="_blank" rel="noopener noreferrer">D3 7.9.0 ↗</a> · Equal Earth</li></ul><p>${t('copyright')}</p><div class="button-row"><button class="secondary-button" data-action="export-atlas">${t('downloadData')}</button><button class="secondary-button" data-action="export-people">${t('people')} JSON</button><a class="secondary-button" href="./data/routes.json" download="world-history-routes.json">${t('journeys')} JSON</a><a class="secondary-button" href="./data/map-snapshots.json" download="world-history-map-snapshots.json">${t('snapshot')} JSON</a></div>${contentCoverageHTML()}<h3>${t('sourceCatalog')}</h3><p>${t('sourceChecked')}</p>${records.map(r=>`<details class="source-catalog"><summary>${esc(localized(r.title))} · ${esc(formatPeriod(r,state.lang))}</summary><p>${esc(readerDateNote(r,state.lang))}</p><ul>${r.sources.map(s=>`<li>${sourceLink(s)}</li>`).join('')}</ul></details>`).join('')}`);
}
async function shareView(){updateURL();const url=location.href;try{await navigator.clipboard.writeText(url);toast(t('shareCopied'));}catch{openDialog(`<h2>${t('shareTitle')}</h2><p>${t('shareDescription')}</p><input class="clipboard-field" id="share-url" aria-label="View URL" readonly value="${esc(url)}">`);$('#share-url').select();}}
function filterChanged(){stopPlayback();clearPaths();pendingHistoricalCountry=null;territorySelection=null;placeSelection=null;if(state.entry&&!filterRecords(records,state,notebook.saved).some(r=>r.id===state.entry))state.entry='';if(state.entry&&kind!=='all'&&inferKind(byId(state.entry))!==kind)state.entry='';render();}
function positionReadingControls(){const strip=$('#journey-strip');const pane=$('.reading-pane');if(compactViewportQuery.matches||isPersonPath()){if(strip.parentElement!==pane)pane.prepend(strip);}else if(strip.parentElement!==$('.map-stage'))$('.map-stage').insertBefore(strip,$('#challenge-panel'));}
function wireEvents(){
 compactSearch.addEventListener?.('change',updateSearchHint);
 for(const type of ['pointerover','pointerout','focusin','focusout'])$('#reading-start').addEventListener(type,event=>{
  const side=event.target.closest('.pair-side');if(side&&(!event.relatedTarget||!side.contains(event.relatedTarget)))markSide(type.endsWith('out')?null:side.dataset.side);
 });
 $('#retry-map').addEventListener('click',()=>{historicalFailures.delete(historicalRequestKey(state.year,layers.ghost));render();});
 document.addEventListener('click',captureNavigationClick,true);
 document.addEventListener('keydown',event=>{if(!event.isComposing&&['Enter',' '].includes(event.key)&&event.target.matches?.('.marker,.territory,.map-pair-pin'))beginNavigation();},true);
 $('#visuals-nav').addEventListener('click',()=>visualLibrary.browse());
 positionReadingControls();
 $('#browse-stories').addEventListener('click',openStoryBrowser);$('#stories-close').addEventListener('click',()=>closeStoryBrowser());
 $('#stories-dialog').addEventListener('keydown',event=>{
  if(event.key!=='Escape'||event.target!==$('#search')||searchInteraction?.isComposing||event.isComposing||event.keyCode===229)return;
  // Native search fields clear their text on Escape before the dialog can close.
  event.preventDefault();
  event.stopPropagation();
  closeStoryBrowser();
 });
 $('#stories-dialog').addEventListener('close',()=>{if($('#stories-dialog').open)return;$('#stories').replaceChildren();$('#toolbar-controls-slot').append($('#explorer-controls'));if(storyBrowserSelection)$('#detail h2')?.focus({preventScroll:true});else $('#browse-stories').focus({preventScroll:true});storyBrowserSelection=false;});
 $('#compact-focus').addEventListener('change',e=>{compactFocus=e.target.value;renderCompactChronology();});
 $('#compact-region').addEventListener('change',e=>{compactRegion=e.target.value;if(!periodTracks.some(t=>t.id===compactFocus&&(compactRegion==='across'||t.region===compactRegion)))compactFocus='';renderCompactChronology();});$('#compact-window').addEventListener('change',e=>{compactSpan=Number(e.target.value);renderCompactChronology();$('#compact-window').focus({preventScroll:true});});
 searchInteraction=installSearchInteractions({input:$('#search'),submit:$('#search-submit'),onQuery:query=>{if(state.query===query)return;state.query=query;if(query)state.mode='all';filterChanged();},onBrowse:openStoryBrowser});
 $('#region').addEventListener('change',event=>{state.region=event.target.value;filterChanged();if(state.region==='all')resetMap();else focusRegion(state.region);});$('#theme').addEventListener('change',event=>{state.theme=event.target.value;filterChanged();});
 $('#places-nav').addEventListener('click',()=>discovery.showPlaces());
 $('#mode-year').addEventListener('click',()=>{state.mode='year';filterChanged();});$('#mode-all').addEventListener('click',()=>{state.mode='all';filterChanged();});$('#reset-filters').addEventListener('click',resetFilters);
 $('#timeline-slider').addEventListener('input',event=>yearFrames.queue(yearFromSlider(event.target.value)));
 $('#timeline-slider').addEventListener('keydown',event=>{const steps={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1,PageDown:-100,PageUp:100};if(Object.hasOwn(steps,event.key)){event.preventDefault();setYear(addYears(state.year,steps[event.key]*(event.shiftKey?10:1)));}else if(event.key==='Home'||event.key==='End'){event.preventDefault();setYear(event.key==='Home'?MIN_YEAR:MAX_YEAR);}});
 $('#year-form').addEventListener('submit',event=>{event.preventDefault();const raw=$('#year-input').value.trim(),magnitude=Number(raw),year=$('#era').value==='bce'?-magnitude:magnitude;if(!/^\d+$/.test(raw)||magnitude<=0||!validYear(year)){toast(t('invalidYear'));return;}setYear(year);});$('#era').addEventListener('change',()=>$('#year-input').max=$('#era').value==='ce'?String(MAX_YEAR):String(-MIN_YEAR));
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&timer)stopPlayback();});
 $('#play').addEventListener('click',playTimeline);$('#previous-time').addEventListener('click',()=>stepTime(-1));$('#next-time').addEventListener('click',()=>stepTime(1));
 $('#playback-pace').addEventListener('change',()=>{if(timer){clearInterval(timer);timer=setInterval(()=>stepTime(1,true),playbackDelay($('#playback-pace').value));}refreshPlaybackControls();});
 $('#language').addEventListener('click',async event=>{stopPlayback();const button=event.currentTarget,previous=state.lang,target=previous==='en'?'zh':'en';button.disabled=true;try{if(target==='zh')await ensureChineseSourceNotes();if(state.lang!==previous)return;state.lang=target;applyLanguage();render();}finally{button.disabled=false;}});
 $('#zoom-in').addEventListener('click',()=>zoomBy(1.5));$('#zoom-out').addEventListener('click',()=>zoomBy(1/1.5));$('#zoom-reset').addEventListener('click',resetMap);$('#world-reset').addEventListener('click',()=>{resetMap();state.region='all';render();});
 $('#layer-menu-button').addEventListener('click',()=>{const open=$('#layer-menu').hidden;$('#layer-menu').hidden=!open;$('#layer-menu-button').setAttribute('aria-expanded',String(open));if(open)$('#layer-menu button')?.focus();});
 $('#explore-nav').addEventListener('click',()=>{if($('#dialog').open)closeDialog();challenge=null;render();$('.map-stage').scrollIntoView({block:'start',behavior:reducedMotion?'instant':'smooth'});});$('#chronology-nav').addEventListener('click',showChronology);$('#chronology-open').addEventListener('click',()=>{chronologyRegion=compactRegion==='across'?'all':compactRegion;chronologySpan=compactSpan;showChronology();});$('#journeys-nav').addEventListener('click',()=>showJourneys('reading'));$('#people-nav').addEventListener('click',showPeople);$('#challenge-nav').addEventListener('click',showChallengeIntro);$('#notebook-nav').addEventListener('click',showNotebook);$('#about-nav').addEventListener('click',showAbout);$('#map-method').addEventListener('click',showMapEvidence);$('#compare-button').addEventListener('click',showCompare);$('#share').addEventListener('click',shareView);
 $('#brand-home').addEventListener('click',event=>{event.preventDefault();stopPlayback();clearPaths();clearSelection();challenge=null;kind='all';state={...defaultState(),lang:state.lang};applyLanguage();render();resetMap();});$('.skip').addEventListener('click',event=>{event.preventDefault();openStoryBrowser();});
 $('#dialog').addEventListener('cancel',cancelDialog);$('#dialog').addEventListener('close',handleDialogClose);$('#dialog').addEventListener('click',event=>{if(event.target===$('#dialog')){const r=$('#dialog').getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeDialog();}});
 document.addEventListener('change',event=>{const key=event.target.dataset.layer;if(key&&Object.hasOwn(layers,key)){layers[key]=event.target.checked;if(key==='regions')warFocusActive=false;persistLayers();render();}});
 document.addEventListener('error',handleHistoryImageError,true);
 document.addEventListener('click',event=>{const button=event.target.closest('[data-action]');if(!button)return;const id=button.dataset.id,index=Number(button.dataset.index);if(eraChallenge?.handle(button.dataset.action,id)||visualLibrary?.handle(button.dataset.action,id)||regionalExplorer?.handle(button.dataset.action,id)||discovery?.handle(button.dataset.action,id)||historyReferences?.handle(button.dataset.action,id))return;switch(button.dataset.action){
 case 'chronicle':showChronicle({rows:chronicleRows(records),lang:state.lang,openDialog,sourceLink,esc,onMap:true});break;
 case 'open-investigation':connectedReader.resume(id,index);break;
 case 'connected-map':startJourney(id,index);break;
 case 'ming-places':showMing({land,d3,lang:state.lang,openDialog,sourceLink,esc,getOutline:()=>loadJSON('./data/china-open-ming-1580.geojson')});break;
 case 'field-scene':fieldGuide.show(id);break;
 case 'open-story-browser':openStoryBrowser();break;
 case 'regional-jump':$('#regional-panel').scrollIntoView({block:'start',behavior:'instant'});$('#regional-heading').focus({preventScroll:true});break;
 case 'compact-period':showCompactPeriod(id);break;
 case 'period-year':closeDialog();setYear(Number(button.dataset.year));break;
 case 'war-map-toggle':{
  warMapActive=!warMapActive;
  if(warMapActive){
   layers={...selectMapView(layers,'history'),territories:true,occupations:true};renderLayerMenu();
   warFocusActive=true;clearSelection();resetMap();setYear(warYears.includes(state.year)?state.year:1942);
  }else{warFocusActive=false;render();}
  $('#war-map-toggle').focus({preventScroll:true});break;
 }
 case 'compact-story':selectStory(id,{focus:false});break;
 case 'close-map-view':$('#layer-menu').hidden=true;$('#layer-menu-button').setAttribute('aria-expanded','false');$('#layer-menu-button').focus();break;
 case 'map-pins':layers.markers=!layers.markers;persistLayers();renderLayerMenu();render();break;
 case 'map-view':{
  const inMenu=!!button.closest('#layer-menu');
  if(layers.view!==id&&territorySelection)clearSelection();
  hideTooltip();hoveredTerritoryId='';layers=selectMapView(layers,id);persistLayers();renderLayerMenu();render();
  if(inMenu)$('#layer-menu [aria-pressed="true"]')?.focus({preventScroll:true});
  break;
 }
 case 'retry-americas':americasFailures.delete(state.year);render();break;
 case 'occupation-year':{const year=Number(button.dataset.year);setYear(year);if(warMapActive&&matchMedia('(max-width:700px)').matches){const panel=$('.occupation-key');if(panel){panel.open=false;panel.querySelector('summary')?.focus({preventScroll:true});}break;}document.querySelector(`[data-action="occupation-year"][data-year="${year}"]`)?.focus({preventScroll:true});break;}
 case 'occupation-focus':if(['europe','east-asia','southeast-asia','north-africa','pacific'].includes(id)){warFocusActive=layers.regions;render();if(id==='north-africa')focusLocation({lon:20,lat:30},3,true);else if(id==='pacific')focusLocation({lon:-159,lat:23},2.8,true);else focusRegion(id);if(matchMedia('(max-width:700px)').matches){const panel=$('.occupation-key');if(panel){panel.open=false;panel.querySelector('summary')?.focus({preventScroll:true});}}else document.querySelector(`[data-action="occupation-focus"][data-id="${id}"]`)?.focus({preventScroll:true});}break;
 case 'occupation-regions':warFocusActive=false;render();break;
 case 'occupation-overview':showOccupationOverview();break;
 case 'occupation-detail':showOccupationDetail(id);break;
 case 'read-entry-sources':$('#entry-sources')?.scrollIntoView({block:'start',behavior:reducedMotion?'instant':'smooth'});$('#entry-sources')?.focus({preventScroll:true});break;
 case 'more-entries':listLimit+=80;renderStoryList();break;
 case 'related-all':showRelatedReading(id,index||48);break;
 case 'browse-people':discovery.showPeople({query:state.query,region:state.region,year:state.mode==='year'?state.year:undefined});break;
 case 'browse-places':discovery.showPlaces({query:state.query,region:state.region,year:state.mode==='year'?state.year:undefined});break;
 case 'export-people':{const url=URL.createObjectURL(new Blob([JSON.stringify(people,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='world-history-people.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);break;}
 case 'export-atlas':exportAtlasData();break;
 case 'chronology-library':showChronology();break;
 case 'select':endedPerson='';selectStory(id,{keepPath:button.classList.contains('pair-side')});break;
 case 'course-chapter':startJourney(id,index,button.dataset.chapter);break;
 case 'start-reading-chapter':startJourney(id,0,button.dataset.chapter);break;
 case 'open-dialog-story':if(journey?.stops[journeyIndex]===id){closeDialog();visitJourneyStop();break;}closeDialog();clearPaths();state.region='all';state.theme='all';state.query='';state.savedOnly=false;kind='all';endedPerson='';selectStory(id);break;
 case 'close-detail':{clearSelection();clearPaths();render();if(featuredPair)resetMap();$('.reading-pane').scrollTop=0;$('#browse-stories').focus({preventScroll:true});if(matchMedia('(max-width:900px)').matches)$('.map-stage').scrollIntoView({block:'start',behavior:'instant'});break;}
 case 'close-dialog':closeDialog();break;
 case 'browse-all':state.mode='all';resetFilters();break;
 case 'clear-search':{
  state.query='';filterChanged();
  const target=$('#stories-dialog').open?$('#search'):$('#reading-start h1');
  target?.focus({preventScroll:true});
  break;
 }
 case 'kind':kind=id;filterChanged();break;
 case 'year':setYear(Number(button.dataset.year));resetMap();break;
 case 'map-dates':showMapDates();break;
 case 'map-evidence':showMapEvidence();break;
 case 'layer-on':if(Object.hasOwn(layers,id)){if(id==='territories')layers=selectMapView(layers,'history');else layers[id]=true;try{localStorage.setItem('world-history-atlas-layers-v2',JSON.stringify(layers));}catch{}renderLayerMenu();render();}break;
 case 'map-territory':{const f=currentMapFeatures().find(f=>f.properties.id===id);if(f){closeDialog();selectTerritory(f);}break;}
 case 'map-region-year':if($('#dialog').open)closeDialog();layers=selectMapView(layers,'history');renderLayerMenu();setYear(Number(button.dataset.year));focusRegion(button.dataset.region);break;
 case 'map-year':if($('#dialog').open)closeDialog();layers=selectMapView(layers,'history');renderLayerMenu();setYear(Number(button.dataset.year));resetMap();break;
 case 'countries':showCountries();break;
 case 'country':{const f=contemporary.features.find(f=>f.properties.id===id);if(f){if($('#dialog').open)closeDialog();state.year=contemporaryData.reviewedYear;layers=selectMapView(layers,'history');renderLayerMenu();selectTerritory(f);}break;}
 case 'event-year':{const r=byId(id);if(r){state.year=r.start;state.mode='year';selectStory(id);}break;}
 case 'jump-period':state.mode='year';setYear(midpoint(byId(id)));selectStory(id);break;
 case 'save':toggleSave(id);break;
 case 'pair-library':showPairLibrary();break;
 case 'visit-pair':visitPair(Number(id),button.dataset.direction);break;
 case 'review-comparison':showCompare();break;
 case 'leave-comparison':compareOnMap=false;render();$('#reading-start h1')?.focus({preventScroll:true});break;
 case 'compare-pair':if(featuredPair){state.compare=featuredPair.sides.map(s=>s.id);render();showCompare();}break;
 case 'compare-pick':
  if(byId(id)&&!state.compare.includes(id)&&state.compare.length<2){state.compare.push(id);render();showCompare();}break;
 case 'compare-year':{
  const y=Number(button.dataset.year);if(!validYear(y))break;
  closeDialog();clearSelection();kind='all';
  Object.assign(state,{query:'',savedOnly:false,theme:'all',region:'all'});warMapActive=false;compareOnMap=true;
  setYear(y);resetMap();$('.reading-pane').scrollTop=0;
  $('.map-stage').scrollIntoView({block:'start',behavior:'instant'});$('#year-input').focus({preventScroll:true});break;
 }
 case 'compare-add':toggleCompare(id);break;
 case 'compare-remove-dialog':state.compare=state.compare.filter(x=>x!==id);render();showCompare();break;
 case 'start-journey':readingBrowser.remember(id);startJourney(id);break;
 case 'open-course':{readingBrowser.remember(id);const book=collections.find(c=>c.id===id);if(book)connectedReader.resume(book.key);else showCourse(id);break;}
 case 'journey-prev':
 case 'journey-next':{
  const action=button.dataset.action;
  advanceJourney(action==='journey-prev'?-1:1);
  if((journey||route||isPersonPath())&&!$('#dialog').open){
   const replacement=$(`#journey-strip [data-action="${action}"]`);
   (replacement?.disabled?$('#journey-strip h3'):replacement)?.focus({preventScroll:true});
  }
  break;
 }
 case 'person-map-view':
  personOverview=!personOverview;focusCurrentSelection(3.3);renderJourney();
  $('#journey-strip [data-action="person-map-view"]')?.focus({preventScroll:true});break;
 case 'open-person-milestones':
  closeDialog();selectStory(id,{focus:false});visitMilestone(id,0);fitPersonPath();revealPersonMap();break;
 case 'journey-stop':{const wasReading=!!journey;if(selected?.milestones)endedPerson=selected.id;clearPaths();if(wasReading)rememberReading();render();break;}
 case 'path-stop':
  if(journey){journeyIndex=index;visitJourneyStop();}
  else if(route)visitRouteStop(index);
  else if(selected?.milestones)visitMilestone(selected.id,index);
  $('#journey-strip [aria-current="step"]')?.focus({preventScroll:true});
  break;
 case 'route-library':showJourneys('routes');break;
 case 'reading-library':showJourneys('reading');break;
 case 'open-route':openRoute(id);break;
 case 'route-stop':visitRouteStop(index);break;
 case 'milestone':visitMilestone(id,index);break;
 case 'legend-toggle':{const el=$('#territory-legend'),expanded=el.classList.toggle('legend-expanded');el.querySelector('.legend-toggle')?.setAttribute('aria-expanded',String(expanded));break;}
 case 'territory-story':state.year=Number(button.dataset.year);state.mode='year';selectStory(id);break;
 case 'territory':{const f=currentMapFeatures().find(f=>f.properties.id===id);if(f)selectTerritory(f);break;}
 case 'trace-coordinates':{stopPlayback();clearPaths();clearSelection();placeSelection={lon:Number(button.dataset.lon),lat:Number(button.dataset.lat)};render();break;}
 case 'trace':{const r=byId(id);if(r){stopPlayback();clearPaths();clearSelection();placeSelection=r.location;render();}break;}
 case 'chronology-region':chronologyRegion=id;showChronology();break;
 case 'chronology-shift':shiftChronology(Number(button.dataset.direction));break;
 case 'challenge-start':startChallenge();break;
 case 'quiz-next':nextQuiz();break;
 case 'quiz-close':challenge=null;render();break;
 case 'quiz-study':challenge=null;selectStory(id);break;
 case 'early-china-guide':showEarlyChinaGuide();break;
 case 'early-china-story':closeDialog();clearPaths();state.region='all';state.query='';state.theme='all';state.savedOnly=false;kind='all';state.year=Number(button.dataset.year);state.mode='year';selectStory(id);break;
 case 'about':showAbout();break;
 case 'export-notebook':exportNotebook();break;
 case 'saved-filter':closeDialog();state.savedOnly=true;state.mode='all';state.region='all';state.theme='all';state.query='';kind='all';clearSelection();clearPaths();render();resetMap();break;
 }});
 document.addEventListener('input',event=>{if(event.target.id==='story-note'){notebook.notes[event.target.dataset.id]=event.target.value;persist();$('#note-state').textContent=storageOK?t('noteSaved'):t('noteFailed');}});
 document.addEventListener('keydown',event=>{const editing=['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName);if(event.key==='Escape'&&!$('#dialog').open&&!$('#stories-dialog').open){const disclosure=document.querySelector('.map-evidence-readout[open],.timeline-comparison[open],.moment-disclosure[open],.explorer-filters[open]');if(disclosure){disclosure.open=false;disclosure.querySelector('summary').focus();return;}if(!$('#layer-menu').hidden){$('#layer-menu').hidden=true;$('#layer-menu-button').setAttribute('aria-expanded','false');return;}challenge=null;clearSelection();clearPaths();render();}if(event.key==='/'&&!$('#dialog').open&&!editing){event.preventDefault();openStoryBrowser();$('#search').scrollIntoView({block:'center',behavior:reducedMotion?'instant':'smooth'});}if(event.code==='Space'&&!editing&&!$('#dialog').open&&event.target===document.body){event.preventDefault();playTimeline();}});
 window.addEventListener('popstate',restoreNavigation);
 window.addEventListener('hashchange',restoreNavigation);
}
function navigationKey(){return location.hash+'|'+JSON.stringify(viewHistory.current());}
async function restoreNavigation(){
 const key=navigationKey();if(key===activeRestorationKey||key===lastRestorationKey)return;
 const serial=++restoreSerial,requestedHash=location.hash,targetContext=investigationContext(requestedHash,fieldContext(requestedHash,viewHistory.current()));
 activeRestorationKey=key;viewHistory.cancel();regionalExplorer?.cancelRestore?.();
 const isCurrent=()=>serial===restoreSerial&&location.hash===requestedHash;
 try{
  stopPlayback();yearFrames.cancel();dismissDialogWithoutUpdate();closeStoryBrowser();clearPaths();clearSelection();challenge=null;readURL();
  if(state.lang==='zh')await ensureChineseSourceNotes();if(!isCurrent())return;
  if(pendingHistoricalCountry&&!historicalLoader.ready(state.year)){
   await loadHistoricalGeometry(state.year,{includeGhost:layers.ghost,renderAfter:false});if(!isCurrent())return;
   restoreHistoricalCountryFromURL();
  }
  if(new URLSearchParams(requestedHash.slice(1)).has('division')&&layers.view==='history'&&!americasLoader.ready(state.year)){
   try{await americasLoader.load(state.year);}catch(error){console.warn('Dated Americas context unavailable:',error.message);}if(!isCurrent())return;
  }
  restoreDatedDivisionFromURL();applyLanguage();render();focusCurrentSelection();restoreViewContext(targetContext);
  regionalExplorer?.restoreFromURL(requestedHash,{isCurrent:()=>serial===restoreSerial,focus:!(state.entry||route||journey||territorySelection||placeSelection||directorySelection)});
  updateURL();lastRestorationKey=navigationKey();
 }finally{if(serial===restoreSerial)activeRestorationKey='';}
}
function restoreViewContext(context=initialNavigationContext){
 const target=navigationContext(context),current=directorySelection;
 if(current){
  const panel=current.kind==='person'?'people':'places';
  if(target.panel===panel){
   const directory={...target,scroll:target.directoryScroll??target.scroll};
   if(current.kind==='person')discovery.showPeople(directory);else discovery.showPlaces(directory);
   directorySnapshots[current.kind]=directory;
   if(current.kind==='person')discovery.person(current.id,{id:current.id,scroll:directory.scroll});else discovery.place(current.id,{id:current.id,scroll:directory.scroll});
  }else if(current.kind==='person')discovery.person(current.id);else discovery.place(current.id);
 }else if(target.panel==='people')discovery.showPeople(target);
 else if(target.panel==='places')discovery.showPlaces(target);
 else if(target.panel==='compare')showCompare();
 else if(target.panel==='pairs')showPairLibrary();
 else if(target.panel==='investigation')connectedReader.show(target);
 else if(target.panel==='illustration')fieldGuide.show(target.id,target.frame);
 else if(target.panel==='readings'){readingBrowser.restoreFilters(target);showJourneys('reading');}
 else if(target.panel==='timeline'){chronologyRegion=target.region;chronologySpan=target.span;chronologyScope=target.scope;showChronology();}
 else if(target.panel==='course'&&readingPaths().some(path=>path.id===target.id))showCourse(target.id);
 if($('#dialog').open)$('#dialog').scrollTop=target.scroll;
}
function resolvePlace(query,year){const q=String(query||'').normalize('NFKC').toLocaleLowerCase();if(!q)return [];return records.filter(r=>recordSearchText(r).includes(q)).sort((a,b)=>(activeAt(b,year)?1:0)-(activeAt(a,year)?1:0)||a.start-b.start);}
function restoreDatedDivisionFromURL(){const id=new URLSearchParams(location.hash.slice(1)).get('division');if(id&&/^americas-(usa|can)-division-\d+$/.test(id)){const feature=americasLoader?.peek(state.year).find(f=>f.properties.id===id);if(feature){territorySelection=feature;placeSelection=null;state.entry='';}}}
function readURL(){directorySelection=null;pendingHistoricalCountry=null;endedPerson='';state=stateFromHash(location.hash,records);const extra=safeMapState(location.hash);kind=extra.kind;route=resolveRoute(extra.route)||null;routeIndex=route?boundedIndex(new URLSearchParams(location.hash.slice(1)).get('stop'),route.stops.length):0;const p=new URLSearchParams(location.search);if(!location.hash&&p.size){state.year=normalizeYear(p.get('year'),state.year);state.lang=p.get('lang')==='zh'?'zh':'en';const r=byId(p.get('person'))||resolvePlace(p.get('person')||p.get('place'),state.year)[0];if(r)state.entry=r.id;}const hp=new URLSearchParams(location.hash.slice(1));compareOnMap=state.compare.length===2&&hp.get('compareMap')==='1';for(const key of ['person','place']){const value=hp.get(key)||(!location.hash?p.get(key):null);if(value){const entity=resolveDirectoryEntity(key,value);if(entity){directorySelection={kind:key,id:entity.id};if(!route)state.entry='';}}}journey=route?null:readingPaths().find(j=>j.id===hp.get('reading'))||null;journeyChapter='';if(journey){const range=readingRange(journey,hp.get('chapter'));journeyChapter=range.id;journeyIndex=boundedIndex(hp.get('step'),range.end,range.start,range.start);state.entry=journey.stops[journeyIndex];state.mode='year';state.year=journey.year??readingStepYear(journey,byId(state.entry),activeAt(byId(state.entry),state.year)?state.year:midpoint(byId(state.entry)));}const unit=hp.get('unit');if(unit){territorySelection=selectCshapesAt(cshapesData,state.year).find(f=>f.properties.sourceDataset==='cshapes-2.0'&&f.properties.code===unit)||null;if(territorySelection)state.entry='';}const requestedView=hp.get('view');if(['history','reference'].includes(requestedView))layers=selectMapView(layers,requestedView);const r=byId(state.entry);if(r?.milestones?.length){personIndex=r.milestones.reduce((best,m,i)=>yearDistance(m.year,state.year)<yearDistance(r.milestones[best].year,state.year)?i:best,0);if(!route&&!journey)personIndex=milestoneFromHash(hp.get('milestone'),r,state.year,personIndex);}restoreHistoricalCountryFromURL();const trace=traceFromHash(hp.get('trace'));if(trace&&!state.entry&&!territorySelection&&!route&&!journey&&!directorySelection&&!hp.has('division')&&!hp.has('regions'))placeSelection={...trace,label:state.lang==='zh'?'所选地点':'Selected place'};applySharedMapState();}
function resolveDirectoryEntity(kind,value){
 if(!discovery||!value)return null;const index=kind==='person'?discovery.index.personById:discovery.index.placeById;
 return index.get(value)||(kind==='person'?discovery.searchPeople(value):discovery.searchPlaces(value))[0]||null;
}
function exportAtlasData(){
 const data={schemaVersion:1,version:expansionManifest.version,records,routes,personIndexes:chinaData.profiles,namedPlaces:{gazetteer:chinaData.gazetteer,cityLore:chinaData.cityLore,passes:chinaData.passes},periodPlaces:chinaSettlements,periodReferences:chinaData.eras,reignNames:chinaData.eraNames,corridors:chinaData.corridors,sourceManifest:chinaManifest,contentExpansion:expansionManifest,historicalMedia:mediaCatalog,waterways:chinaWaterways,notices:'Original narrative and imported material retain their respective licenses and source notices. See data/china-upstream.LICENSE.md and docs/CONTENT_LICENSE.md in the source package.'};
 const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='world-history-atlas-data.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function inspectAtlas({year=state.year,place}={}){
 const y=normalizeYear(year),matches=resolvePlace(place,y),geometryReady=historicalLoader.ready(y),coverage=runtimeCoverageAt(y),features=geometryReady?mapFeaturesAt(y):[];
 return {year:y,geometryReady,territorySnapshot:exactSnapshot(snapshotData.snapshots,y)?.year||null,mapCoverage:coverage.mode,outlineYears:[...new Set(features.map(featureSourceYear).filter(validYear))].sort((a,b)=>a-b),mappedFeatures:geometryReady?features.length:null,chinaPhase:chinaPhaseAt(chinaContextIndex,y)?.phase.id||null,schematicFeatures:geometryReady?features.filter(f=>f.properties.schematic).length:null,contemporaryReference:coverage.mode==='contemporary'?{reviewedYear:contemporaryData.reviewedYear,geometryVintage:contemporaryData.geometryVintage}:null,matches:matches.map(r=>({id:r.id,title:r.title,period:{start:r.start,end:r.end},location:r.location,sources:r.sources,active:activeAt(r,y)}))};
}
async function inspectAtlasAsync({year=state.year,place}={}){
 const y=normalizeYear(year);
 try{await historicalLoader.load(y,{passive:true});}
 finally{
  adoptHistoricalGeometry();
  // An API read may finish a visible request, but never changes its navigation.
  if(root?.node()?.isConnected&&layers.view==='history'&&layers.territories&&historicalLoader.ready(state.year)){renderTerritories();renderTerritoryLabels();}
 }
 return inspectAtlas({year:y,place});
}
function exposeAPI(){
 window.atlasAPI=Object.freeze({
  version:expansionManifest.version,
  contentCoverage:()=>({total:records.length,fieldEdition,readings:readingCatalog.length,images:mediaCatalog.items.length,biographies:people.length,expansionRecords:expansionRecords.length,researchService:expansionManifest.researchService,workstreams:expansionCoverage(expansionRecords,expansionManifest.workstreams).map(({sourceURLs,...r})=>r)}),
  inheritedGeography:(year=state.year)=>({year,waterways:waterFeatures(chinaWaterways,year).length,labels:chinaWaterways.labels.filter(i=>hydroVisible(i,year)).length,corridors:corridorFeatures(chinaData.corridors,year).map(f=>({id:f.properties.id,title:f.properties.title})),status:chinaWaterways.reviewStatus}),
  collections:()=>({atlas:records.filter(r=>r.provenance?.dataset!=='jiangshan').length,jiangshan:chinaEvents.length,profiles:chinaData.profiles?.length||0,sourceCommit:chinaManifest.source.commit}),
  resolveHistoricalPlace:query=>discovery.searchPlaces(query).map(p=>({id:p.id,name:p.name||p.title,aliases:p.aliases,location:p.location,region:p.region})),
  search:(query,options={})=>[...discovery.search(query,options),...historyReferences.search(query,options)].map(r=>({id:r.id,name:r.name||r.title,kind:r.kind,region:r.region,recordId:r.recordId})),
  resolvePlace:(place,year=state.year)=>resolvePlace(place,normalizeYear(year)).map(r=>({id:r.id,title:r.title,start:r.start,end:r.end,location:r.location,kind:inferKind(r)})),
  inspect:inspectAtlas,
  inspectAsync:inspectAtlasAsync,
  locate:({year=state.year,place,person}={})=>{const y=normalizeYear(year),entity=resolveDirectoryEntity(person?'person':'place',person||place);state.year=y;if(entity){render();if(person)discovery.person(entity.id);else discovery.place(entity.id);return {ok:true,id:entity.id,kind:person?'person':'place',year:state.year,url:location.href};}const r=byId(person)||resolvePlace(person||place,y)[0];if(!r)return {ok:false,reason:'No matching entry in the atlas.'};selectStory(r.id);return {ok:true,id:r.id,year:state.year,url:location.href};}
 });
}
function renderInheritedGeography(){
 if(!root||!path)return;
 const detailed=transform.k>=2;
 root.select('.inherited-water-layer').selectAll('path').data(layers.view==='history'&&layers.waterways&&detailed?waterFeatures(chinaWaterways,state.year):[],f=>f.properties.id).join('path')
  .attr('class',f=>'source-waterway '+f.properties.waterKind).attr('d',path).attr('data-source-id',f=>f.properties.id).attr('data-selected-year',state.year).attr('aria-hidden','true');
 root.select('.inherited-water-label-layer').selectAll('text').data(layers.view==='history'&&layers.waterways&&layers.labels&&transform.k>=3?(chinaWaterways.labels||[]).filter(i=>hydroVisible(i,state.year)):[],i=>i.id).join('text')
  .attr('class','source-water-label').attr('transform',i=>{const p=projection(i.coord);return `translate(${p[0]},${p[1]}) rotate(${i.rot||0})`;}).attr('font-size',10/transform.k).text(i=>state.lang==='zh'?i.zh:i.en).attr('aria-hidden','true');
 root.select('.inherited-corridor-layer').selectAll('path').data(layers.view==='history'&&layers.corridors&&detailed?corridorFeatures(chinaData.corridors,state.year):[],f=>f.properties.id).join('path')
  .attr('class',f=>'source-corridor corridor-'+f.properties.kind).attr('d',path).attr('role','button').attr('tabindex',challenge?-1:0).attr('data-source-id',f=>f.properties.id).attr('data-selected-year',state.year)
  .attr('aria-label',f=>localized(f.properties.title)+' · '+t('inheritedSchematic'))
  .on('click',(e,f)=>{if(challenge)return;e.stopPropagation();openInheritedCorridor(f.properties);})
  .on('keydown',(e,f)=>{if(!challenge&&['Enter',' '].includes(e.key)){e.preventDefault();openInheritedCorridor(f.properties);}})
  .on('mouseenter',(e,f)=>{if(!challenge)showTooltip(e,localized(f.properties.title)+' · '+t('inheritedSchematic'));}).on('mousemove',(e,f)=>{if(!challenge)showTooltip(e,localized(f.properties.title));}).on('mouseleave',hideTooltip);
}
function openInheritedCorridor(c){
 openDialog(`<p class="eyebrow">${t('inheritedSchematic')}</p><h2>${esc(localized(c.title))}</h2><p>${esc(localized(c.summary))}</p><p>${formatPeriod(c,state.lang)}</p><p>${t('corridorEvidenceNote')}</p><p><a href="https://github.com/haitaowu12/jiangshan-map/blob/fcd6484d06d3c581241fc24adbab288cf3a4a2ea/js/map_data.js" target="_blank" rel="noopener noreferrer">${t('viewSource')}</a></p>`);
}
function contentCoverageHTML(){
 const rows=expansionCoverage(expansionRecords,expansionManifest.workstreams||[]);
 return `<h3>${state.lang==='zh'?'历史水系与通道':'Historical waterways and corridors'}</h3><p>${esc(localized(chinaWaterways.note))}</p><p><a href="${esc(chinaWaterways.source.url)}" target="_blank" rel="noopener noreferrer">${t('viewSource')}</a></p><h3>${t('expansionCoverage')}</h3><p>${t('expansionCoverageNote')}</p><div class="content-coverage">${rows.map(r=>`<button class="elsewhere-card" data-action="open-course" data-id="course-expansion-${r.id.toLowerCase()}"><span><strong>${esc(localized(r.title))}</strong><small>${r.records} ${t('records')} · ${r.biographies} ${t('people')}</small></span>↗</button>`).join('')}</div>`;
}
async function loadJSON(file){const url=new URL(file,location.href);url.searchParams.set('atlas',url.pathname.endsWith('/historical-layer-index.json')?'2026-12-chronicle':url.pathname.includes('/source-notes-zh-')?'0.18.2-source-zh':url.pathname.endsWith('/map-snapshots.json')||url.pathname.endsWith('/china-context-index-v7.json')?'0.18.2-china-references':url.pathname.includes('/wartime-occupation-')?'0.15.0-wartime-1':'0.23.0-biographies-stories');const response=await fetch(url);if(!response.ok)throw new Error(`A local atlas file could not load: ${file}`);return response.json();}
let chineseSourceNotesPromise;
async function ensureChineseSourceNotes(){
 if(!chineseSourceNotesPromise)chineseSourceNotesPromise=(async()=>{try{const manifest=await loadJSON('./data/source-notes-zh-manifest.json');const chunks=await Promise.all(manifest.files.map(file=>loadJSON('./data/'+file.path)));installSourceNoteTranslations(chunks);return true;}catch(error){console.warn('Chinese source descriptions could not load:',error);chineseSourceNotesPromise=null;return false;}})();
 return chineseSourceNotesPromise;
}
async function init(){try{
 const languageParams=new URLSearchParams(location.hash?location.hash.slice(1):location.search);const sourceNotesReady=languageParams.get('lang')==='zh'?ensureChineseSourceNotes():Promise.resolve(true);
 const files=['./data/history.json','./data/people.json','./data/routes.json','./assets/land.geojson','./data/map-snapshots.json','./assets/rivers.geojson','./data/courses.json','./data/contemporary-world.json','./data/disputed-lines.geojson','./data/disputed-areas.geojson','./data/china-import-manifest.json','./data/china-library.json','./data/china-reviews.json','./data/wartime-occupation-context.json','./data/historical-layer-index.json'];
 let histories,chinaReviews;
 [histories,people,routes,land,snapshotData,rivers,courses,contemporaryData,disputedLines,disputedAreas,chinaManifest,chinaData,chinaReviews,wartimeData,historicalLayerIndex]=await Promise.all(files.map(loadJSON));
 const [eventChunks,settlementChunks,placeChunks]=await Promise.all([Promise.all(chinaManifest.eventFiles.map(f=>loadJSON('./data/'+(f.path||f.file)))),Promise.all((chinaData.settlementFiles||[]).map(f=>loadJSON('./data/'+(typeof f==='string'?f:f.path||f.file)))),Promise.all((chinaData.placeFiles||[]).map(f=>loadJSON('./data/'+(f.path||f.file))))]);
 Object.assign(chinaData,...placeChunks);
 histories.push(...(await Promise.all(['china-depth-v7.json','china-donor-stories.json','civilization-stories.json','world-depth-v7.json','modern-continuity-v7.json'].map(file=>loadJSON('./data/'+file)))).flat());
 [expansionManifest,chinaWaterways]=await Promise.all([loadJSON('./data/'+CONTENT_MANIFEST),loadJSON('./data/china-waterways-v9.json')]);
 earlyChinaGuide=await loadJSON('./data/'+expansionManifest.earlyChinaGuideFile);
 const [extraRows,extraCourses,chronicles]=await Promise.all([
   Promise.all([...expansionManifest.files.map(f=>f.file),...fieldFiles,...connectedFiles].map(f=>loadJSON('./data/'+f))),
   loadJSON('./data/'+expansionManifest.coursesFile),
   Promise.all(chronicleFiles.map(file=>loadJSON('./data/'+file)))
 ]);
 expansionRecords=extraRows.flat();const additions=partitionExpansion(expansionRecords);histories.push(...additions.histories);people.push(...additions.people);courses.push(...extraCourses,...fieldCourses,...collections);
 const evidenceReviews=expansionManifest.evidenceReviewsFile?await loadJSON('./data/'+expansionManifest.evidenceReviewsFile):[];
 const reviewedNarratives=new Map(applyEvidenceReviews([...histories,...people],evidenceReviews).map(r=>[r.id,r]));histories=histories.map(r=>reviewedNarratives.get(r.id));people=people.map(r=>reviewedNarratives.get(r.id));
 const [searchUpdate,reviewedUpdate,followupUpdate,latestUpdate,wartimeFollowup]=await Promise.all([loadJSON('./data/jiangshan-search-update.json'),loadJSON('./data/jiangshan-reviewed-update.json'),loadJSON('./data/jiangshan-followup-v15.json'),loadJSON('./data/jiangshan-reviewed-followup-v16.json'),loadJSON('./data/wartime-occupation-followup-v16.json')]);wartimeData=applyWartimeFollowup(applyWartimeFollowup(wartimeData,wartimeFollowup),warMapFollowup);
 const baseline=applyChinaReviews(eventChunks.flat(),chinaData,chinaReviews);chinaData=applySearchUpdate(baseline.library,searchUpdate);
 const reviewed=applyReviewedUpdate(baseline.events,people,chinaData,reviewedUpdate);const followup=applyReviewedUpdate(reviewed.events,reviewed.people,reviewed.library,followupUpdate);const latest=applyReviewedUpdate(followup.events,followup.people,followup.library,latestUpdate);
 const visualReviewed=expansionManifest.chinaReviewsFile?applyChinaReviews(latest.events,latest.library,await loadJSON('./data/'+expansionManifest.chinaReviewsFile)):latest;
 people=latest.people;chinaData=visualReviewed.library;chinaEvents=applyDepth(applyReaderCorrections(linkChinaContext(visualReviewed.events,[...histories,...people])),await loadJSON('./data/'+depthFile));chinaSettlements=settlementChunks.flat();routes.push(...chinaRoutes(chinaData,chinaManifest));
 [chinaContextIndex,cshapesData]=await Promise.all([loadJSON('./data/china-context-index-v7.json'),loadJSON('./data/cshapes-periods-v7.geojson')]);cshapesData=normalizeMapCollection(cshapesData,d3.geoArea);chinaContextLoader=createChinaContextLoader(chinaContextIndex,async file=>normalizeMapCollection(await loadJSON('./data/'+file),d3.geoArea));
 // Phase metadata remains available for period guides; retired polygons are never loaded.
 const countryLayers=contemporaryData.layers.filter(layer=>layer.role==='countries'||layer.file.startsWith('contemporary-world'));
 const countryCollections=await Promise.all(countryLayers.map(layer=>loadJSON('./data/'+layer.file)));
 territories={type:'FeatureCollection',features:[]};
 historicalLoader=createHistoricalLayerLoader(historicalLayerIndex,snapshotData.snapshots,async file=>normalizeMapCollection(await loadJSON('./data/'+file),d3.geoArea),{display:true,onLayer:refreshAvailableLayer});
 contemporary={type:'FeatureCollection',features:countryCollections.flatMap(collection=>normalizeMapCollection(collection,d3.geoArea).features)};
 const palette=['#b6c5a6','#b6c8bd','#c5ba96','#a7bdbe','#d0b6a3','#b9b4c2','#bac09e','#a6beb1','#c5b99f'];
 contemporary={type:'FeatureCollection',features:contemporary.features.map(f=>({...f,properties:{...f.properties,contemporary:true,sourceYear:contemporaryData.geometryVintage,year:contemporaryData.reviewedYear,color:f.properties.category==='disputed'?'#b6ada1':palette[Array.from(f.properties.code).reduce((n,c)=>n+c.charCodeAt(0),0)%palette.length]}}))};
 land=normalizeMapCollection(land,d3.geoArea);disputedAreas=normalizeMapCollection(disputedAreas,d3.geoArea);countries=contemporary;
 referencePlate=referenceAreas(countries.features,contemporaryData.geometryVintage);
 referencePalette=mapDisplayPalette(referencePlate,{scheme:'mineral'});
 const placeLabels=expansionManifest.placeLabelsFile?await loadJSON('./data/'+expansionManifest.placeLabelsFile):{items:[]};
 const summaryEdits=expansionManifest.summaryEditsFile?await loadJSON('./data/'+expansionManifest.summaryEditsFile):{items:[]};
 const chronologyEdits=expansionManifest.chronologyEditsFile?await loadJSON('./data/'+expansionManifest.chronologyEditsFile):{items:[]};
 records=applyChronicle(applyChronologyEdits(applySummaryEdits(applyPlaceLabelTranslations([...histories,...people,...chinaEvents],placeLabels),summaryEdits),chronologyEdits),chronicles);recordIndex=new Map(records.map(r=>[r.id,r]));people=people.map(person=>recordIndex.get(person.id));const errors=validateRecords(records);if(errors.length)throw new Error(errors.slice(0,3).join('; '));if(!window.d3||land.type!=='FeatureCollection')throw new Error('The map renderer or land geometry is unavailable.');

 try{
   mediaCatalog=await loadJSON('./data/'+(expansionManifest.mediaFile||'history-media.json'));
   try{mediaCatalog=addFieldMedia(mediaCatalog,await loadJSON('./data/'+fieldMediaFile));}
   catch(error){console.warn('Field illustrations catalogue unavailable:',error.message);}
   historyMedia=createHistoryMedia(mediaCatalog);
 }catch(error){mediaLoadFailed=true;console.warn('Historical images unavailable:',error.message);}
 connectedReader=createConnectedReader({byId,getLand:()=>({coarse:land,detailed:contemporary}),getMedia:()=>historyMedia,getLanguage:()=>state.lang,setLanguage:async lang=>{if(lang==='zh')await ensureChineseSourceNotes();state.lang=lang;applyLanguage();render();},openDialog,sourceLink,escape:esc,updateURL,beginNavigation});
 fieldGuide=createFieldGuide({byId,escape:esc,getLanguage:()=>state.lang,openDialog,updateURL,sourceLink});
 eraChallenge=createEraChallenge({openDialog,byId,lang:()=>state.lang,historyMedia,esc});
 comparison=createComparison({getState:()=>state,records,byId,openDialog,regionName,historyMedia,esc,t,sourceLink,sourceReviewLabel,pairs:WORLD_PAIRS});
 visualLibrary=createVisualLibrary({catalog:mediaCatalog,records,getLanguage:()=>state.lang,regions:REGIONS,regionName,openDialog,openStory:id=>{closeDialog();selectStory(id);},escape:esc});
 discovery=createDiscovery({media:historyMedia,mediaLoadFailed,library:chinaData,manifest:chinaManifest,settlements:chinaSettlements,records,people,regions:REGIONAL,byId,getState:()=>state,openDialog,escape:esc,openStory:id=>{closeDialog();selectStory(id);},openRoute,openPlace:location=>{closeDialog();stopPlayback();clearPaths();clearSelection();placeSelection=location;render();focusLocation(location,4);},onNavigate:selection=>{directorySelection=selection;updateURL();}});
 historyReferences=createHistoryReferences({library:chinaData,manifest:chinaManifest,records,routes,eras:ERAS,regions:REGIONAL,getState:()=>state,openDialog,escape:esc,openRoute,browsePeriod:period=>{closeDialog();clearPaths();clearSelection();state.mode='year';state.region=period.region||'all';state.theme='all';state.query='';state.savedOnly=false;kind='all';state.year=normalizeYear(period.year||period.start);render();resetMap();}});

 americasIndex=await loadJSON('./data/americas-history.json');americasLoader=createAmericasLoader(americasIndex,async file=>normalizeMapCollection(await loadJSON('./data/'+file),d3.geoArea));
 const readingAnchors=await loadJSON('./data/reading-map-anchors.json');for(const course of courses)if(readingAnchors.paths[course.id])course.mapYears={...course.mapYears,...readingAnchors.paths[course.id].years};
 readingCatalog=buildReadingCatalog([...journeys,earlySettlements],courses,recordIndex);readingBrowser=createReadingBrowser({paths:readingPaths,getLanguage:()=>state.lang,openDialog,escape:esc,regionName,regions:REGIONS,themeNames:themes,mapPreview:readingMapPreview});
 readURL();await sourceNotesReady;if(state.lang==='zh')await ensureChineseSourceNotes();try{const raw=localStorage.getItem('world-history-atlas-notebook-v1');if(raw)notebook=validateNotebook(JSON.parse(raw),records);const savedLayers=JSON.parse(localStorage.getItem('world-history-atlas-layers-v2')||'{}');layers=restoreMapLayers(savedLayers);}catch{storageOK=false;}
 applySharedMapState();
 if(territorySelection?.properties.contemporary)layers=selectMapView(layers,'history');
 const initialHistoricalLoad=layers.view==='history'&&layers.territories?loadHistoricalGeometry(state.year,{includeGhost:layers.ghost,renderAfter:false}):Promise.resolve();
 if(layers.view==='history')try{await americasLoader.load(state.year);}catch(error){console.warn('Dated Americas context unavailable:',error.message);americasFailures.set(state.year,error.message);}restoreDatedDivisionFromURL();
 await initialHistoricalLoad;restoreHistoricalCountryFromURL();
 if(territorySelection?.properties.contemporary)layers=selectMapView(layers,'history');
 applyLanguage();regionalExplorer=createRegionalExplorer({historyAdditionFile:expansionManifest.regionalHistoryFile,records,getState:()=>state,getRoot:()=>root,getProjection:()=>projection,getTransform:()=>transform,getViewport:()=>({width,height}),getLabelObstacles:()=>markerObstacles,labelsEnabled:()=>layers.labels,getHistoricalDivisions:()=>layers.view==='history'&&layers.territories?americasLoader.peek(state.year):[],excludeModernCountries:()=>layers.view==='history'&&layers.territories?americasLoader.covered(state.year):new Set(),isChallenge:()=>!!challenge,enabled:()=>layers.regions&&!warFocusActive,setEnabled:value=>{layers.regions=value;try{localStorage.setItem('world-history-atlas-layers-v2',JSON.stringify(layers));}catch{}renderLayerMenu();},loadJSON,openDialog,closeDialog,focusLocation:(location,scale)=>focusLocation(location,scale,true),prepareMap:()=>{stopPlayback();clearPaths();clearSelection();state.region='all';state.query='';state.theme='all';state.savedOnly=false;kind='all';render();},onNavigate:updateURL,cachedPath,esc,sourceLink,formatPeriod,showTooltip,hideTooltip});
 initializeMap();wireEvents();render();
 document.fonts?.ready.then(()=>{if(markerLayer?.node()?.isConnected)renderMarkers();});
 for(const element of document.querySelectorAll('body > [inert], .masthead > [inert]'))element.inert=false;
 $('#atlas-load-status').hidden=true;
 exposeAPI();if(selected||route||territorySelection||placeSelection)focusCurrentSelection();restoreViewContext(initialNavigationContext);updateURL();lastRestorationKey=navigationKey();
 }catch(error){
  console.error('Atlas initialization failed:',error);
  $('#atlas-load-status').hidden=false;
  $('#atlas-load-status [role="status"]').textContent='Unable to load the atlas. · 历史地图未能加载。';
  const retry=$('#retry-load');
  retry.hidden=false;
  retry.addEventListener('click',()=>location.reload());
 }}
init();
