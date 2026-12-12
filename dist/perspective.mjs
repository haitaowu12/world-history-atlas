import {activeAt, toOrdinal, fromOrdinal, validYear} from './core.mjs';
import {inferKind} from './atlas-model.mjs';

// Both entry windows must cover the chosen civil year. Never offer a nearby
// story as a contemporary just because its illustration looks appropriate.
export function pairAt(pairs, year, lookup) {
  let match, distance=Infinity;
  for (const pair of pairs) {
    const d=Math.abs(toOrdinal(year)-toOrdinal(pair.year));
    if (d<distance && pair.sides.every(side=>activeAt(lookup(side.id),year))) {
      match=pair;
      distance=d;
    }
  }
  return match;
}

export function adjacentPair(pairs, pair, year, direction) {
  const pivot=pair?.year??year;
  return direction>0 ? pairs.find(p=>p.year>pivot)??pairs[0]
    : pairs.findLast(p=>p.year<pivot)??pairs.at(-1);
}

// Preserve the best match and break up runs of similar, high-ranked states.
// A region or theme filter can still fill the list, even with only one kind.
export function readingChoices(ranked, excluded=[], limit=5) {
  const omit=new Set(excluded), regions=new Set(), kinds=new Set(), themes=new Set(), result=[];
  for (const level of [3,2,1,0]) {
    for (const r of ranked) {
      if (result.length>=limit) return result;
      if (omit.has(r.id)) continue;
      const kind=inferKind(r);
      const variety=Number(!regions.has(r.region))+Number(!kinds.has(kind))+Number(!themes.has(r.theme));
      if (variety<level) continue;
      omit.add(r.id); regions.add(r.region); kinds.add(kind); themes.add(r.theme); result.push(r);
    }
  }
  return result;
}

// Half-open, equal-width year cells internally. Public endpoints are inclusive.
// A single date occupies one cell even when the other span is millennia long.
export function comparePeriods(a,b) {
  if (![a,b].every(r=>validYear(r?.start)&&validYear(r?.end)&&r.start<=r.end)) return null;
  const first=Math.min(a.start,b.start), last=Math.max(a.end,b.end);
  const low=toOrdinal(first),high=toOrdinal(last)+1;
  const position=ordinal=>100*(ordinal-low)/(high-low);
  const span=({start,end})=>({
    start,end,left:position(toOrdinal(start)),right:100-position(toOrdinal(end)+1)
  });
  const start=Math.max(a.start,b.start),end=Math.min(a.end,b.end);
  const overlap=start<=end?span({start,end}):null;
  return {first,last,low,high,rows:[span(a),span(b)],overlap,
    gap:overlap?0:toOrdinal(start)-toOrdinal(end)-1,
    initial:overlap?start:first};
}

export function probePeriods(chart,ordinal) {
  const year=fromOrdinal(Math.max(chart.low,Math.min(chart.high-1,Math.round(ordinal))));
  return {year,active:chart.rows.map(row=>activeAt(row,year)),
    percent:100*(toOrdinal(year)-chart.low+.5)/(chart.high-chart.low)};
}
