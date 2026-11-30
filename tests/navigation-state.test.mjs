import test from 'node:test';
import assert from 'node:assert/strict';
import {DEFAULT_LAYERS} from '../dist/map-views.mjs';
import {hashFromState, stateFromHash, defaultState} from '../dist/core.mjs';
import {
  SHARED_LAYER_KEYS, appendSharedMapState, readSharedMapState,
  boundedIndex, navigationContext, createNavigationHistory
} from '../dist/navigation-state.mjs';

test('sharing a WWII map restores optional layers and side-by-side focus on another device', () => {
  const sender = {...DEFAULT_LAYERS, labels: false, rivers: false, regions: false, corridors: true};
  const params = new URLSearchParams(hashFromState({...defaultState(), year: 1942, lang: 'zh'}).slice(1));
  appendSharedMapState(params, {layers: sender, warMapActive: true, warFocusActive: true,
    compactRegion: 'east-asia', compactFocus: 'china', compactSpan: 300});
  const receiver = readSharedMapState('#' + params, {...DEFAULT_LAYERS, view: 'reference', modern: true},
    {year: 1942, warYears: [1939, 1942, 1945], focusIds: ['china', 'france']});
  assert.deepEqual(receiver.layers, sender);
  assert.equal(receiver.warMapActive, true);
  assert.equal(receiver.warFocusActive, true);
  assert.equal(receiver.compactRegion, 'east-asia');
  assert.equal(receiver.compactFocus, 'china');
  assert.equal(receiver.compactSpan, 300);
});

test('the empty layer selection round-trips and canonical ordering is independent of object order', () => {
  const layers = {...DEFAULT_LAYERS};
  for (const key of SHARED_LAYER_KEYS) layers[key] = false;
  const params = appendSharedMapState(new URLSearchParams(), {layers});
  assert.equal(params.get('layers'), '');
  const restored = readSharedMapState('#' + params).layers;
  for (const key of SHARED_LAYER_KEYS) assert.equal(restored[key], false, key);
  assert.equal(appendSharedMapState(new URLSearchParams(), {layers: DEFAULT_LAYERS}).toString(),
    appendSharedMapState(new URLSearchParams(), {layers: Object.fromEntries(Object.entries(DEFAULT_LAYERS).reverse())}).toString());
});

test('old bookmarks retain the saved map preferences while new view parameters remain bounded', () => {
  const saved = {...DEFAULT_LAYERS, labels: false, regions: false};
  assert.deepEqual(readSharedMapState('#year=-221&entry=qin', saved).layers, saved);
  const reference = readSharedMapState('#view=reference', saved).layers;
  assert.equal(reference.territories, false);
  assert.equal(reference.modern, true);
  assert.equal(reference.labels, false);
  const legacy = '#year=-221&lang=zh&mode=all&entry=qin&q=%E7%A7%A6';
  const records = [{id: 'qin'}];
  const state = stateFromHash(legacy, records);
  assert.equal(stateFromHash('#' + appendSharedMapState(new URLSearchParams(legacy.slice(1)), {layers: saved}), records).entry, state.entry);
});

test('malformed layer lists and stale focus IDs cannot silently blank or redirect the map', () => {
  for (const hash of ['#layers=labels,__proto__', '#layers=labels,labels', '#layers=labels&layers=rivers', '#layers=%3Cscript%3E']) {
    assert.deepEqual(readSharedMapState(hash).layers, DEFAULT_LAYERS, hash);
  }
  const restored = readSharedMapState('#compareRegion=__proto__&compareFocus=missing&compareSpan=Infinity&ww2=1', DEFAULT_LAYERS,
    {year: 1200, warYears: [1942], focusIds: ['china']});
  assert.deepEqual([restored.compactRegion, restored.compactFocus, restored.compactSpan, restored.warMapActive], ['across', '', 600, false]);
});

test('WWII mode cannot turn a reference map or hidden occupation layer into a historical claim', () => {
  for (const hash of ['#ww2=1&warfocus=1&view=reference', '#ww2=1&warfocus=1&layers=labels,rivers']) {
    const result = readSharedMapState(hash, DEFAULT_LAYERS, {year: 1942, warYears: [1942]});
    assert.equal(result.warMapActive, false);
    assert.equal(result.warFocusActive, false);
  }
});

test('route and chapter stop parsing rejects partial numbers and respects the chapter start', () => {
  for (const value of ['1garbage', '1e2', '-1', '01', '1.5', 'Infinity', '__proto__', '99999999999999999999', NaN, Infinity]) {
    assert.equal(boundedIndex(value, 10, 3, 3), 3, String(value));
  }
  assert.equal(boundedIndex('99', 10, 3, 3), 9);
  assert.equal(boundedIndex('0', 10, 3, 3), 3);
  assert.equal(boundedIndex('5', 10, 3, 3), 5);
  assert.equal(boundedIndex('1', 0), 0);
});

function browserFixture(initial = '#year=1200&entry=angkor') {
  const location = {hash: initial};
  const entries = [{hash: initial, state: {host: 'preserved'}}];
  let position = 0;
  const history = {
    get state() {return entries[position].state;},
    replaceState(state, title, hash) {entries[position] = {state: structuredClone(state), hash}; location.hash = hash;},
    pushState(state, title, hash) {entries.splice(position + 1); entries.push({state: structuredClone(state), hash}); position++; location.hash = hash;},
    back() {if (position) position--; location.hash = entries[position].hash;},
    forward() {if (position < entries.length - 1) position++; location.hash = entries[position].hash;}
  };
  const queue = [];
  const navigation = createNavigationHistory({history, location, schedule: fn => queue.push(fn)});
  return {history, location, entries, navigation, finish: () => {while (queue.length) queue.shift()();}};
}

test('one deliberate person-to-story transition survives intermediate dialog-close URLs and Back/Forward', () => {
  const b = browserFixture('#year=1200&person=person-xuanzang');
  b.navigation.begin({panel: 'people', query: '玄奘', region: 'east-asia', sort: 'chronological', year: 630, scroll: 520});
  b.navigation.write('#year=1200', {panel: 'atlas'}); // dialog closes before the story renders
  b.navigation.write('#year=630&entry=person-xuanzang', {panel: 'atlas'});
  b.finish();
  assert.equal(b.entries.length, 2);
  assert.equal(b.location.hash, '#year=630&entry=person-xuanzang');
  b.history.back();
  assert.equal(b.location.hash, '#year=1200&person=person-xuanzang');
  assert.equal(b.navigation.current().query, '玄奘');
  assert.equal(b.navigation.current().scroll, 520);
  assert.equal(b.history.state.host, 'preserved');
  b.history.forward();
  assert.equal(b.navigation.current().panel, 'atlas');
});

test('the default scheduler survives a microtask checkpoint between capture and a later navigation handler', async () => {
  const b = browserFixture('#year=1200&person=person-xuanzang');
  const navigation = createNavigationHistory({history: b.history, location: b.location});
  navigation.begin({panel: 'people', query: '玄奘', scroll: 520});
  // Model native event dispatch yielding a checkpoint after the capture handler.
  // Programmatic dispatch and DOM simulators need not expose this boundary.
  await Promise.resolve();
  navigation.write('#year=1200', {panel: 'atlas'});
  navigation.write('#year=630&entry=person-xuanzang', {panel: 'atlas'});
  await new Promise(resolve => setTimeout(resolve, 0));
  assert.equal(b.entries.length, 2);
  b.history.back();
  assert.equal(b.location.hash, '#year=1200&person=person-xuanzang');
  assert.equal(navigation.current().query, '玄奘');
  assert.equal(navigation.current().scroll, 520);
  b.history.forward();
  assert.equal(b.location.hash, '#year=630&entry=person-xuanzang');
});

test('opening a directory is a history destination even when the selected map hash is unchanged', () => {
  const b = browserFixture();
  b.navigation.begin({panel: 'atlas'});
  b.navigation.write(b.location.hash, {panel: 'places', query: 'Cairo', region: 'africa', scroll: 0});
  b.finish();
  assert.equal(b.entries.length, 2);
  b.history.back();
  assert.equal(b.navigation.current().panel, 'atlas');
  b.history.forward();
  assert.equal(b.navigation.current().panel, 'places');
  assert.equal(b.navigation.current().query, 'Cairo');
});

test('scrubbing and typing replace the current view without making hundreds of Back steps', () => {
  const b = browserFixture();
  for (let year = 1201; year < 1300; year++) b.navigation.write('#year=' + year, {panel: 'atlas'});
  assert.equal(b.entries.length, 1);
  assert.equal(b.location.hash, '#year=1299');
  b.navigation.begin();
  b.navigation.write('#year=1300&reading=water-history&step=2', {panel: 'atlas'});
  b.finish();
  assert.equal(b.entries.length, 2);
  b.history.back();
  assert.equal(b.location.hash, '#year=1299');
});

test('no-op navigation, nested begin and canceled restoration do not create duplicate entries', () => {
  const b = browserFixture();
  b.navigation.begin();
  b.navigation.begin();
  b.navigation.write(b.location.hash);
  b.finish();
  assert.equal(b.entries.length, 1);
  b.navigation.begin();
  b.navigation.write('#year=1400');
  b.navigation.cancel();
  b.finish();
  assert.equal(b.entries.length, 1);
});

test('navigation metadata is bounded and excludes notebook data and unrecognized properties', () => {
  const raw = {panel: 'people', query: 'a'.repeat(300), region: 'unknown', sort: '__proto__', year: 0,
    limit: 1e9, scroll: Infinity, notes: {private: 'Do not share'}, saved: ['private'], constructor: 'bad'};
  const clean = navigationContext(raw);
  assert.equal(clean.query.length, 200);
  assert.deepEqual({...clean, query: ''}, {panel: 'people', query: '', region: 'all', sort: 'regions', year: null, limit: 5000, scroll: 0});
  const b = browserFixture();
  b.navigation.write('#year=1200', raw);
  assert.doesNotMatch(JSON.stringify(b.history.state), /Do not share|private|saved|constructor/);
  assert.throws(() => b.navigation.write('https://example.org/'), TypeError);
  assert.throws(() => b.navigation.write('#' + 'x'.repeat(8200)), TypeError);
});
