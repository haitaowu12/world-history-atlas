import {progressFor} from './connected-edition.mjs';
import {REGIONS, THEMES, validYear} from './core.mjs';
import {DEFAULT_LAYERS, selectMapView} from './map-views.mjs';

// View state only. Saved entries and personal notes never enter shared URLs or
// navigation snapshots. Older URLs without these parameters retain their behavior.
export const SHARED_LAYER_KEYS = Object.freeze([
  'rivers', 'labels', 'markers', 'ghost', 'administrative',
  'waterways', 'corridors', 'regions', 'occupations'
]);
const HISTORY_KEY = 'atlasNavigation';
const PANELS = new Set(['atlas', 'people', 'places', 'readings', 'timeline', 'course', 'compare', 'pairs', 'illustration', 'investigation']);
const SORTS = new Set(['regions', 'chronological', 'alphabetical']);
const SPANS = new Set([300, 600, 1200]);

export function boundedIndex(value, length, fallback = 0, minimum = 0) {
  if (!Number.isSafeInteger(length) || length <= 0) return 0;
  const low = Math.max(0, Math.min(length - 1, Number.isSafeInteger(minimum) ? minimum : 0));
  const fallbackIndex = Number.isSafeInteger(fallback) ? fallback : low;
  const accepted = Number.isSafeInteger(value) && value >= 0 ||
    typeof value === 'string' && /^(?:0|[1-9]\d{0,14})$/.test(value);
  const number = accepted ? Number(value) : fallbackIndex;
  return Math.max(low, Math.min(length - 1, Number.isSafeInteger(number) ? number : fallbackIndex));
}

export function appendSharedMapState(params, {
  layers = DEFAULT_LAYERS, warMapActive = false, warFocusActive = false,
  compactRegion = 'across', compactFocus = '', compactSpan = 600
} = {}) {
  params.set('view', layers.view === 'reference' ? 'reference' : 'history');
  params.set('layers', SHARED_LAYER_KEYS.filter(key => layers[key] === true).join(','));
  if (warMapActive) params.set('ww2', '1'); else params.delete('ww2');
  if (warFocusActive) params.set('warfocus', '1'); else params.delete('warfocus');
  if (REGIONS.includes(compactRegion)) params.set('compareRegion', compactRegion); else params.delete('compareRegion');
  if (typeof compactFocus === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(compactFocus)) params.set('compareFocus', compactFocus); else params.delete('compareFocus');
  if (SPANS.has(compactSpan) && compactSpan !== 600) params.set('compareSpan', String(compactSpan)); else params.delete('compareSpan');
  return params;
}

export function readSharedMapState(hash, currentLayers = DEFAULT_LAYERS, {
  year, warYears = [], focusIds = [], warFocusAvailable = warYears.includes(year)
} = {}) {
  const params = new URLSearchParams(String(hash || '').replace(/^#/, ''));
  let layers = {...currentLayers};
  if (['history', 'reference'].includes(params.get('view'))) layers = selectMapView(layers, params.get('view'));
  // A deliberately empty list means no optional layers. Reject malformed or
  // future unrecognized layer lists as a whole instead of silently losing data.
  if (params.has('layers') && params.getAll('layers').length === 1) {
    const raw = params.get('layers');
    const names = raw ? raw.split(',') : [];
    if (raw.length <= 160 && new Set(names).size === names.length && names.every(name => SHARED_LAYER_KEYS.includes(name))) {
      for (const key of SHARED_LAYER_KEYS) layers[key] = names.includes(key);
    }
  }
  const warMapActive = params.get('ww2') === '1' && warYears.includes(year) &&
    layers.view === 'history' && layers.territories && layers.occupations;
  return {
    layers, warMapActive,
    warFocusActive: params.get('warfocus') === '1' && layers.view === 'history' && layers.territories && layers.occupations && warFocusAvailable === true,
    compactRegion: REGIONS.includes(params.get('compareRegion')) ? params.get('compareRegion') : 'across',
    compactFocus: focusIds.includes(params.get('compareFocus')) ? params.get('compareFocus') : '',
    compactSpan: SPANS.has(Number(params.get('compareSpan'))) ? Number(params.get('compareSpan')) : 600
  };
}

export function navigationContext(value = {}) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) value = {};
  const panel = PANELS.has(value.panel) ? value.panel : 'atlas';
  const result = {panel};
  if(panel==='investigation')Object.assign(result,progressFor(value.id,value)||{panel:'atlas'});
  if (panel === 'people' || panel === 'places') {
    result.query = typeof value.query === 'string' ? value.query.slice(0, 200) : '';
    result.region = REGIONS.includes(value.region) ? value.region : 'all';
    result.sort = SORTS.has(value.sort) ? value.sort : 'regions';
    result.year = validYear(value.year) ? value.year : null;
    result.limit = Number.isSafeInteger(value.limit) ? Math.max(48, Math.min(5000, value.limit)) : 48;
    if(Number.isFinite(value.directoryScroll))result.directoryScroll=Math.max(0,Math.min(1000000,Math.round(value.directoryScroll)));
  }
  if(panel==='readings'){
    result.query=typeof value.query==='string'?value.query.slice(0,200):'';
    result.region=REGIONS.includes(value.region)?value.region:'all';
    result.theme=THEMES.includes(value.theme)?value.theme:'all';
    result.minutes=['20','40'].includes(String(value.minutes))?String(value.minutes):'all';
  }
  if(panel==='timeline'){
    result.region=REGIONS.includes(value.region)?value.region:'all';
    result.span=[0,150,300,600,1200,3000,'all'].includes(value.span)?value.span:0;
    result.scope=value.scope==='all'?'all':'key';
  }
  if (panel === 'illustration') result.frame = boundedIndex(value.frame,3);
  if ((panel === 'course'||panel === 'illustration') && typeof value.id === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.id) && value.id.length <= 120) result.id = value.id;
  result.scroll = Number.isFinite(value.scroll) ? Math.max(0, Math.min(1000000, Math.round(value.scroll))) : 0;
  return result;
}

// A deliberate user navigation can call begin() once, then reuse existing render
// paths that write several intermediate hashes. Publish on the next task: native
// event dispatch can run microtasks between capture and target/bubble listeners,
// before those listeners have changed the view. A microtask would lose that step.
// Scrubbing/search simply call write(), so Back skips frames and keystrokes.
export function createNavigationHistory({history, location, schedule = callback => setTimeout(callback, 0)}) {
  let pending = null, generation = 0;
  const objectState = state => state && typeof state === 'object' && !Array.isArray(state) ? state : {};
  const current = () => navigationContext(history.state?.[HISTORY_KEY]?.version === 1 ? history.state[HISTORY_KEY].context : undefined);
  const stateWith = (state, context) => ({...objectState(state), [HISTORY_KEY]: {version: 1, context: navigationContext(context)}});
  function replace(hash, context) {
    if (typeof hash !== 'string' || !hash.startsWith('#') || hash.length > 8192) throw new TypeError('Expected a bounded same-page hash.');
    history.replaceState(stateWith(history.state, context), '', hash);
  }
  function flush() {
    const navigation = pending;
    pending = null;
    if (!navigation) return false;
    const hash = location.hash, context = current(), state = history.state;
    if (hash === navigation.hash && JSON.stringify(context) === JSON.stringify(navigation.context)) return false;
    history.replaceState(navigation.state, '', navigation.hash || '#');
    history.pushState(state, '', hash || '#');
    return true;
  }
  return {
    current,
    begin(context = current()) {
      if (pending) return;
      const safe = navigationContext(context);
      history.replaceState(stateWith(history.state, safe), '', location.hash || '#');
      pending = {hash: location.hash, context: safe, state: history.state};
      const token = ++generation;
      schedule(() => {if (token === generation) flush();});
    },
    write(hash, context = current()) {replace(hash, context);},
    flush,
    cancel() {pending = null; generation++;}
  };
}
