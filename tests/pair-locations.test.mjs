import test from 'node:test';
import assert from 'node:assert/strict';
import {loadAtlasRecords} from '../scripts/lib/atlas-records.mjs';
import {earlySettlements} from '../dist/journeys.mjs';
import {WORLD_PAIRS} from '../dist/world-pairs.mjs';
import {locationCaption} from '../dist/pair-locations.mjs';

test('each pairing has Chinese location text and preserves both source and English labels', () => {
  const {records} = loadAtlasRecords();
  const paired = new Set([...earlySettlements.stops,...WORLD_PAIRS.flatMap(pair => pair.sides.map(side => side.id))]);
  const byId = new Map(records.map(record => [record.id, record]));
  for (const id of paired) {
    const record = byId.get(id);
    assert.ok(record, id);
    const before = structuredClone(record);
    assert.match(locationCaption(record, 'zh'), /\p{Script=Han}/u, id);
    assert.equal(locationCaption(record, 'en'), before.location.labelI18n?.en || before.location.label);
    if (before.location.labelI18n?.zh) assert.equal(locationCaption(record, 'zh'), before.location.labelI18n.zh);
    assert.deepEqual(record, before);
  }
  assert.match(locationCaption(byId.get('china-song-urban-markets'), 'zh'), /杭州.*代表/);
  assert.match(locationCaption(byId.get('german-reunification'), 'zh'), /庆典.*代表/);
  for (const record of records) {
    if (!paired.has(record.id)) {
      const {labelI18n, label} = record.location;
      assert.equal(locationCaption(record, 'zh'), labelI18n?.zh || labelI18n?.en || label, record.id);
    }
  }
});

test('a changed source, a different identity or an authored translation takes precedence', () => {
  const record = {id:'person-nelson-mandela', location:{label:'Johannesburg'}};
  assert.equal(locationCaption(record, 'zh'), '约翰内斯堡');
  assert.equal(locationCaption({...record, id:'different'}, 'zh'), 'Johannesburg');
  assert.equal(locationCaption({...record, location:{label:'Johannesburg, exact site unknown'}}, 'zh'), 'Johannesburg, exact site unknown');
  const labeled = {...record, location:{...record.location, labelI18n:{zh:'已有地名',en:'Original caption'}}};
  assert.equal(locationCaption(labeled, 'zh'), '已有地名');
  assert.equal(locationCaption(labeled, 'en'), 'Original caption');
  assert.equal(locationCaption(undefined, 'zh'), '');
});
