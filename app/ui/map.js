// ui/map.js — the bubble map of Indonesia's 38 provinces. The centrepiece of
// v3 ("The Living Map"): one bubble per province, its size the population,
// its colour the selected indicator on a five-step scale. Positions are the
// provincial capitals on a plain equirectangular projection, with small
// display offsets where the Java cluster would otherwise pile up — the map
// says so underneath ("stylised"). No library, no network: plain SVG.
// Two weaknesses of the strongest rival's map are fixed here on purpose:
// a size legend (bubble size = population) and province names (a <title> on
// every bubble plus a caption that names the province you hover or tap).

import { PROVINCES, PROVINCE_INDICATORS } from '../lib/store.js';

const W = 640, H = 280;
const LON0 = 94, LON1 = 142, LAT0 = 6.5, LAT1 = -11.5;
const PADL = 8, PADR = 8, PADT = 14, PADB = 26;

const X = (lon) => PADL + ((lon - LON0) / (LON1 - LON0)) * (W - PADL - PADR);
const Y = (lat) => PADT + ((LAT0 - lat) / (LAT0 - LAT1)) * (H - PADT - PADB);

const MAXPOP = Math.max(...PROVINCES.map((p) => p.pop2025));
/** Bubble radius from population: square-root scale, 4–19 px. */
export function bubbleRadius(pop) {
  return 2.5 + 16 * Math.sqrt(pop / MAXPOP);
}

/** Display position per province: the capital's approximate latitude and
 *  longitude, nudged where the Java cluster (and NTB/Bali) would collide.
 *  These are map positions, not data — the map is labelled stylised. */
export const COORDS = {
  'Aceh': [95.32, 5.55], 'Sumatera Utara': [98.67, 3.59], 'Sumatera Barat': [100.35, -0.95],
  'Riau': [101.44, 0.51], 'Jambi': [103.61, -1.61], 'Sumatera Selatan': [104.76, -2.99],
  'Bengkulu': [102.26, -3.79], 'Lampung': [103.70, -4.85],
  'Kepulauan Bangka Belitung': [106.50, -2.13], 'Kepulauan Riau': [104.45, 0.92],
  'DKI Jakarta': [107.60, -5.35], 'Jawa Barat': [107.45, -7.45], 'Jawa Tengah': [110.95, -6.35],
  'DI Yogyakarta': [110.35, -8.75], 'Jawa Timur': [113.35, -7.35], 'Banten': [105.55, -5.85],
  'Bali': [115.20, -8.95], 'Nusa Tenggara Barat': [116.60, -8.58], 'Nusa Tenggara Timur': [123.61, -10.18],
  'Kalimantan Barat': [109.33, -0.03], 'Kalimantan Tengah': [113.91, -2.21],
  'Kalimantan Selatan': [114.59, -3.32], 'Kalimantan Timur': [117.15, 0.50],
  'Kalimantan Utara': [117.38, 2.85], 'Sulawesi Utara': [124.84, 1.47],
  'Sulawesi Tengah': [119.87, -0.90], 'Sulawesi Selatan': [119.43, -5.15],
  'Sulawesi Tenggara': [122.52, -3.99], 'Gorontalo': [123.06, 0.54],
  'Sulawesi Barat': [118.89, -2.68], 'Maluku': [128.19, -3.65], 'Maluku Utara': [127.38, 0.79],
  'Papua Barat': [134.06, -0.86], 'Papua Barat Daya': [131.25, -0.86], 'Papua': [140.72, -2.53],
  'Papua Selatan': [140.40, -8.50], 'Papua Tengah': [135.50, -3.37], 'Papua Pegunungan': [138.95, -4.10],
};

const ISLANDS = [
  ['SUMATERA', 98.5, 6.0], ['JAWA', 107.8, -10.2], ['BALI', 115.2, -10.4],
  ['NUSA TENGGARA', 128.0, -10.5], ['KALIMANTAN', 113.6, 2.6], ['SULAWESI', 121.4, -2.0],
  ['MALUKU', 128.6, -0.6], ['PAPUA', 137.6, -6.4],
];

/** Five-step ramp, good → bad. Indigo is the good end, terracotta-red the bad. */
const RAMP = ['#1e2a4a', '#2e7d6b', '#d9a441', '#d97b2e', '#b4442c'];
const TERRA = '#c75b39';

/** Cut points and direction per indicator. higherIsBetter flips the ramp. */
const SCALES = {
  pop2025: { cuts: null },
  povertySep2024: { cuts: [5, 8, 12, 20], higherIsBetter: false },
  tptAug2024: { cuts: [3, 4, 5, 6], higherIsBetter: false },
  hdi2024: { cuts: [70, 73, 76, 80], higherIsBetter: true },
  grdp2024: { cuts: [100, 300, 700, 1500], higherIsBetter: true },
  density2025: { cuts: [50, 150, 500, 2000], higherIsBetter: true },
};

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Which ramp step a value falls on (0 = good end, 4 = bad end). */
export function colourStep(key, value) {
  const s = SCALES[key];
  if (!s || !s.cuts) return -1;
  let band = 0;
  for (const c of s.cuts) if (value >= c) band++;
  return s.higherIsBetter ? 4 - band : band;
}

export function bubbleColour(key, value) {
  if (key === 'pop2025') return '#1e2a4a';
  return RAMP[colourStep(key, value)];
}

function fmtCut(v, key) {
  if (key === 'grdp2024') return v >= 1000 ? `Rp ${(v / 1000).toFixed(1)}T` : `Rp ${v}B`;
  if (key === 'density2025') return `${v.toLocaleString('en-US')}/km²`;
  if (key === 'hdi2024') return String(v);
  return `${v}%`;
}

/** Legend labels for the five colour steps, best first. */
function legendLabels(key) {
  const s = SCALES[key];
  if (!s || !s.cuts) return null;
  const [a, b, c, d] = s.cuts;
  const lo = (v) => `< ${fmtCut(v, key)}`;
  const mid = (x, y) => `${fmtCut(x, key)}–${fmtCut(y, key)}`;
  const hi = (v) => `> ${fmtCut(v, key)}`;
  // Best first: for higherIsBetter the top band is "> d", else "< a".
  if (s.higherIsBetter) return [hi(d), mid(c, d), mid(b, c), mid(a, b), lo(a)];
  return [lo(a), mid(a, b), mid(b, c), mid(c, d), hi(d)];
}

/**
 * The map as an HTML string. key: the province indicator to colour by.
 * fmt: (key, value) => display string. uid: unique id prefix for this
 * instance (the map appears on the dashboard and on the provinces page).
 * onSelect is wired by wireMap, not here.
 */
export function bubbleMapHTML(key, fmt, uid) {
  const ind = PROVINCE_INDICATORS.find((d) => d.key === key) || PROVINCE_INDICATORS[0];
  const leader = [...PROVINCES].sort((a, b) => b[key] - a[key])[0];
  const byPop = [...PROVINCES].sort((a, b) => b.pop2025 - a.pop2025);
  const labels = legendLabels(key);
  const circles = byPop.map((p) => {
    const [lon, lat] = COORDS[p.name];
    const cx = X(lon), cy = Y(lat), r = bubbleRadius(p.pop2025);
    const fill = key === 'pop2025'
      ? (p.name === leader.name ? TERRA : '#1e2a4a')
      : bubbleColour(key, p[key]);
    const label = `${p.name}: ${ind.name} ${fmt(key, p[key])}; population ${p.pop2025.toLocaleString('en-US')}. Press Enter to see it in detail.`;
    return `<g class="map-bubble" data-map-prov="${esc(p.name)}" tabindex="0" role="button" aria-label="${esc(label)}" data-value="${esc(fmt(key, p[key]))}">
      <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${fill}" fill-opacity="0.88" stroke="#faf7f2" stroke-width="1.2"><title>${esc(p.name)} — ${esc(ind.name)} ${esc(fmt(key, p[key]))}</title></circle>
    </g>`;
  }).join('');
  const islands = ISLANDS.map(([t, lon, lat]) =>
    `<text x="${X(lon).toFixed(1)}" y="${Y(lat).toFixed(1)}" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="#9a938a" font-weight="700">${t}</text>`).join('');
  const colourLegend = labels
    ? `<div class="map-legend"><span class="map-legend-title">${esc(ind.name)}</span>${labels.map((l, i) => `<span class="map-legend-item"><span class="sw" style="background:${RAMP[i]}"></span>${esc(l)}</span>`).join('')}</div>`
    : `<div class="map-legend"><span class="map-legend-title">Colour: all provinces</span><span class="map-legend-item"><span class="sw" style="background:${TERRA}"></span>largest: ${esc(leader.name)}</span></div>`;
  return `
  <figure class="map" id="map-${uid}">
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bubble map of Indonesia's 38 provinces, coloured by ${esc(ind.name)}" style="width:100%;height:auto;display:block">
      ${islands}
      ${circles}
    </svg>
    <figcaption class="map-caption" id="map-caption-${uid}">Hover or tap a bubble to see a province — ${esc(ind.name)} for all 38.</figcaption>
    <div class="map-legends">
      ${colourLegend}
      <div class="map-legend"><span class="map-legend-title">Bubble size = population</span>
        <span class="map-legend-item"><svg width="84" height="40" viewBox="0 0 84 40" aria-hidden="true"><circle cx="8" cy="34" r="${bubbleRadius(500000).toFixed(1)}" fill="#1e2a4a" fill-opacity="0.35"/><circle cx="30" cy="28" r="${bubbleRadius(10000000).toFixed(1)}" fill="#1e2a4a" fill-opacity="0.35"/><circle cx="62" cy="19" r="${bubbleRadius(50000000).toFixed(1)}" fill="#1e2a4a" fill-opacity="0.35"/></svg></span>
        <span class="map-legend-item">500K · 10M · 50M</span>
      </div>
    </div>
    <p class="cc-src">Stylised map — positions simplified, one dot per province; the Java cluster is spread out so each province can be tapped. Bubble size is the 2025 population; colour is ${esc(ind.name)} (${esc(ind.source.label)}).</p>
  </figure>`;
}

/**
 * Wire one map instance. onSelect(name) runs when a bubble is clicked or
 * activated by keyboard. Hover/focus updates the caption under the map.
 */
export function wireMap(uid, fmt, key, onSelect) {
  const root = document.getElementById(`map-${uid}`);
  if (!root) return;
  const caption = document.getElementById(`map-caption-${uid}`);
  const ind = PROVINCE_INDICATORS.find((d) => d.key === key) || PROVINCE_INDICATORS[0];
  const def = caption ? caption.textContent : '';
  const show = (g) => {
    const name = g.getAttribute('data-map-prov');
    const p = PROVINCES.find((d) => d.name === name);
    if (!p || !caption) return;
    caption.textContent = `${name} — ${ind.name} ${fmt(key, p[key])} · population ${p.pop2025.toLocaleString('en-US')} (${ind.source.label}). Tap to see it in detail.`;
  };
  root.querySelectorAll('.map-bubble').forEach((g) => {
    g.addEventListener('pointerenter', () => show(g));
    g.addEventListener('focus', () => show(g));
    g.addEventListener('pointerleave', () => { if (caption) caption.textContent = def; });
    g.addEventListener('blur', () => { if (caption) caption.textContent = def; });
    g.addEventListener('click', () => onSelect(g.getAttribute('data-map-prov')));
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(g.getAttribute('data-map-prov')); }
    });
  });
}
