import { mingPlaces } from './connected-ming.mjs';

// Offsets in the map's viewBox only move labels. Small dots mark the town
// references. Short leader lines keep the three lower Yangzi labels apart.
const labels = {
  'ming-beijing':     [-34, -17],
  'ming-huaian':      [ 21, -31],
  'ming-nanjing':     [-49,  -7],
  'ming-suzhou':      [ 44,   7],
  'ming-jingdezhen':  [-29,  18],
  'ming-yuegang':     [-34,  -1],
  'ming-macao':       [-20,  14]
};

export function showMing({ land, d3, lang, openDialog, sourceLink, esc, getOutline }) {
  const zh = lang === 'zh';
  const t = (en, cn) => zh ? cn : en;
  const width = 420, height = 430;
  const project = d3.geoMercator().center([116.2, 31.5]).translate([182, 214])
    .scale(850).clipExtent([[0, 0], [width, height]]);
  const path = d3.geoPath(project);
  const grid = d3.geoGraticule().extent([[97, 15], [140, 48]]).step([5, 5]);
  const points = mingPlaces.map((place, index) => {
    const [x, y] = project([place.lon, place.lat]);
    const [dx, dy] = labels[place.id];
    const name = place.name[lang].split(' · ')[0];
    return {
      mark: `<g data-dot="${index}"><path d="M${x},${y}l${dx},${dy}"/><circle cx="${x}" cy="${y}" r="4"/></g>`,
      pin: `<button type="button" class="ms-pin ${dx < 0 ? 'ms-left' : ''}" data-place="${index}"
        style="left:${100 * (x + dx) / width}%;top:${100 * (y + dy) / height}%"
        aria-label="${index + 1}. ${esc(place.name[lang])}" aria-controls="ms-place" aria-pressed="false">
        <span class="ms-number">${index + 1}</span><span class="ms-label">${esc(name)}</span>
      </button>`
    };
  });
  const storyLabels = {
    'ming-dynasty': t('The Ming dynasty', '明朝'),
    'china-ming-porcelain-workshops': t('Porcelain workshops', '制瓷作坊'),
    'pacific-kiln': t('Inside a kiln', '窑火中的青花')
  };
  openDialog(`<section id="ming-study">
    <div class="ms-kicker">${t('Map study', '地图专题')} · 1600</div>
    <h2>${t('Seven places in Ming China', '明代中国的七处地标')}</h2>
    <p class="ms-lead">${t('Choose a dot to explore the court, workshops and ports. The dots locate places approximately. The coastline is modern.', '点选一处，了解宫廷生活、手工作坊和海上贸易。小圆点标出大致位置，海岸线为现代参照。')}</p>
    <div class="ms-key" hidden>
      <label><input type="checkbox" checked> ${t('Ming · 1580 reference', '明朝 · 1580 年参考图')}</label>
      <details><summary>${t('Why 1580?', '为什么用 1580 年？')}</summary><ol></ol></details>
    </div>
    <div class="ms-layout">
      <div class="ms-map" role="group" aria-label="${t('Select a place on the map', '在地图上选择地点')}">
        <svg viewBox="0 0 420 430" aria-hidden="true" focusable="false">
          <path class="ms-land" d="${path(land) || ''}"/>
          <path class="ms-extent" />
          <path class="ms-grid" d="${path(grid())}"/>
          ${[25, 30, 35, 40].map(lat => `<text class="ms-lat" x="9" y="${project([116, lat])[1] - 5}">${lat}°N</text>`).join('')}
          <text class="ms-sea" x="339" y="282">${t('East China Sea', '东海')}</text>
          <g transform="translate(385 31)" fill="currentColor">
            <text y="-6" font-size="12" text-anchor="middle">N</text>
            <path d="M0 0L7 25 0 20 -7 25Z"/><path fill="white" d="M0 5V19L5 23Z"/>
          </g>
          ${points.map(p => p.mark).join('')}
          <text class="ms-credit" x="408" y="417" text-anchor="end">${t('Coastline', '海岸线')} · Natural Earth</text>
        </svg>
        ${points.map(p => p.pin).join('')}
      </div>
      <div class="ms-reader">
        <div class="ms-step">
          <button type="button" data-step="-1" aria-controls="ms-place" aria-label="${t('Previous place', '上一处')}">←</button>
          <span class="ms-count"></span>
          <button type="button" data-step="1" aria-controls="ms-place" aria-label="${t('Next place', '下一处')}">→</button>
        </div>
        <article id="ms-place"></article>
      </div>
    </div>
  </section>`);
  const root = document.getElementById('ming-study');
  // Open the seven places immediately, even when the optional plate fails.
  if (getOutline) Promise.resolve().then(getOutline).then(collection => {
    if (!root.isConnected) return;
    const outline = collection.features[0];
    const key = root.querySelector('.ms-key');
    const area = root.querySelector('.ms-extent');
    area.setAttribute('d', path(outline));
    key.querySelector('ol').innerHTML = outline.properties.sources.map(s => `<li>${sourceLink(s)}</li>`).join('');
    key.querySelector('input').onchange = e => area.style.display = e.target.checked ? '' : 'none';
    key.hidden = false;
  }).catch(() => {
    root.querySelector('.ms-lead').append(t(' The 1580 reference is unavailable.', ' 暂时无法读取 1580 年参考图。'));
  });
  const pins = [...root.querySelectorAll('[data-place]')];
  const dots = [...root.querySelectorAll('[data-dot]')];
  const panel = root.querySelector('#ms-place');
  let current = -1;
  function choose(index) {
    const next = (index + pins.length) % pins.length;
    if (next === current) return;
    current = next;
    const p = mingPlaces[current];
    pins.forEach((pin, i) => {
      pin.setAttribute('aria-pressed', String(i === current));
      dots[i].classList.toggle('ms-selected', i === current);
    });
    root.querySelector('.ms-count').textContent = `${t('Place', '地点')} 0${current + 1} / 0${pins.length}`;
    const stories = p.recordIds.map(id => `<button type="button" data-action="open-dialog-story" data-id="${esc(id)}">${esc(storyLabels[id])} →</button>`).join('');
    panel.innerHTML = `<div class="ms-copy">
      <h3>${esc(p.name[lang])}</h3>
      <p>${esc(p.detail[lang])}</p>
    </div>
    ${stories ? `<div class="ms-stories">${stories}</div>` : ''}
    <div class="ms-source"><div class="ms-kicker">${t('Source', '来源')}</div>${sourceLink(p.source)}</div>`;
  }
  choose(0);
  panel.setAttribute('aria-live', 'polite');
  root.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-place')) choose(Number(button.dataset.place));
    if (button.hasAttribute('data-step')) choose(current + Number(button.dataset.step));
  });
  root.addEventListener('keydown', event => {
    if (!event.target.closest('[data-place]') || event.altKey || event.ctrlKey || event.metaKey) return;
    const delta = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!delta) return;
    event.preventDefault();
    choose(Number(event.target.closest('[data-place]').dataset.place) + delta);
    pins[current].focus();
  });
}
