// pages/provinces.js — the Province Atlas, the centrepiece of v3. All 38
// provinces on six indicators: a bubble map (the same one the dashboard
// leads with), a ranked bar chart driven by an indicator switcher, a
// sortable and filterable table, a detail panel for the province you click
// (with its figures against the national figure), a compare tool for up to
// three provinces, and a CSV download of the table on screen. Every figure
// names its source and year; the national figures are the provinces
// themselves (population and GRDP summed, rates population-weighted,
// density total population over total area).

import { PROVINCES, PROVINCE_INDICATORS, provinceIndicator, nationalProvinces, provincesCsv, downloadText } from '../lib/store.js';
import { fmtValue, fmtFull } from '../lib/format.js';
import { hBarChart } from '../lib/charts.js';
import { bubbleMapHTML, wireMap } from '../ui/map.js';

const STATE = { key: 'pop2025', sortKey: 'pop2025', sortDir: -1, filter: '', selected: '', cmp: ['', '', ''], scrollToDetail: false };

/** Called by the dashboard map: open this province's detail on this page. */
export function selectProvince(name) {
  if (!PROVINCES.some((p) => p.name === name)) return;
  STATE.selected = name;
  STATE.scrollToDetail = true;
}

/** GRDP is stored in billion rupiah: 3679.359 -> "Rp 3.68 T", 26.561 -> "Rp 26.6 B". */
export function fmtGrdb(v) {
  if (v === null || v === undefined || Number.isNaN(v)) return '—';
  if (Math.abs(v) >= 1000) return 'Rp ' + (v / 1000).toFixed(2) + ' T';
  return 'Rp ' + v.toFixed(1) + ' B';
}

const nf1 = new Intl.NumberFormat('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export function provFmt(key, v) {
  if (key === 'pop2025') return fmtFull(v);
  if (key === 'hdi2024') return v.toFixed(2);
  if (key === 'grdp2024') return fmtGrdb(v);
  if (key === 'density2025') return nf1.format(v) + '/km²';
  return v.toFixed(2) + '%';
}

/** Chart-friendly form: density without its unit, so bar labels never clip. */
export function provFmtShort(key, v) {
  if (key === 'density2025') return nf1.format(v);
  return provFmt(key, v);
}

function filteredRows() {
  const q = STATE.filter.trim().toLowerCase();
  const rows = q ? PROVINCES.filter((p) => p.name.toLowerCase().includes(q)) : [...PROVINCES];
  const k = STATE.sortKey;
  rows.sort((a, b) => {
    if (k === 'name') return a.name.localeCompare(b.name) * STATE.sortDir;
    return (a[k] - b[k]) * STATE.sortDir;
  });
  return rows;
}

function segButtons() {
  return PROVINCE_INDICATORS.map((d) =>
    `<button type="button" data-key="${d.key}" aria-pressed="${STATE.key === d.key}">${d.name}</button>`).join('');
}

function sortArrow(key) {
  if (STATE.sortKey !== key) return '';
  return STATE.sortDir === -1 ? ' ▼' : ' ▲';
}

function detailPanel() {
  const p = PROVINCES.find((d) => d.name === STATE.selected);
  if (!p) return '';
  const nat = nationalProvinces();
  const row = (label, value, natValue, diffText, srcLabel) => `
    <tr><th scope="row">${label}</th><td class="num"><b>${value}</b></td><td class="num">${natValue}</td><td class="num">${diffText}</td><td class="muted">${srcLabel}</td></tr>`;
  const share = (p.pop2025 / nat.pop2025 * 100).toFixed(2) + '% of Indonesia';
  const grdpShare = (p.grdp2024 / nat.grdp2024 * 100).toFixed(2) + '% of Indonesia';
  const pp = (v, n) => `${v >= n ? '+' : ''}${(v - n).toFixed(2)} pp`;
  return `
  <div class="chart-card" id="prov-detail" style="margin-top:14px">
    <h3>${p.name}</h3>
    <p class="cc-sub">Six indicators, against the national figure from the same sources.</p>
    <div class="table-wrap"><table class="data">
      <thead><tr><th scope="col">Indicator</th><th scope="col" class="num">${p.name}</th><th scope="col" class="num">National</th><th scope="col" class="num">Difference</th><th scope="col">Source</th></tr></thead>
      <tbody>
        ${row('Population', fmtFull(p.pop2025), fmtFull(nat.pop2025), share, 'Kemendagri (Dukcapil), 2025')}
        ${row('GRDP (PDB)', fmtGrdb(p.grdp2024), fmtGrdb(nat.grdp2024), grdpShare, 'BPS, 2024')}
        ${row('Poverty rate', p.povertySep2024.toFixed(2) + '%', nat.povertySep2024.toFixed(2) + '%', pp(p.povertySep2024, nat.povertySep2024), 'BPS, Sep 2024')}
        ${row('Unemployment rate (TPT)', p.tptAug2024.toFixed(2) + '%', nat.tptAug2024.toFixed(2) + '%', pp(p.tptAug2024, nat.tptAug2024), 'BPS, Aug 2024')}
        ${row('Human Development Index', p.hdi2024.toFixed(2), nat.hdi2024.toFixed(2), pp(p.hdi2024, nat.hdi2024), 'BPS, 2024')}
        ${row('Density', nf1.format(p.density2025) + '/km²', nf1.format(nat.density2025) + '/km²', `${p.density2025 >= nat.density2025 ? '+' : ''}${nf1.format(p.density2025 - nat.density2025)}/km²`, 'Derived, 2025')}
      </tbody>
    </table></div>
    <p class="cc-src">National population is the sum of the 38 provinces; GRDP is their sum too (Rp ${nf1.format(nat.grdp2024)} billion). National poverty, unemployment and HDI are population-weighted means of the 38 provincial values, and density is the total population over the total land area — none of these is the official BPS national figure. <a href="#/methods">How the provincial figures were collected →</a></p>
  </div>`;
}

function compareBlock() {
  const picked = STATE.cmp.map((n) => PROVINCES.find((p) => p.name === n)).filter(Boolean);
  if (picked.length < 2) {
    return `<p style="font-size:0.9rem;color:var(--ink-faint)">Pick at least two provinces to compare them side by side.</p>`;
  }
  const rows = PROVINCE_INDICATORS.map((d) => {
    const max = Math.max(...picked.map((p) => p[d.key]));
    const cells = picked.map((p) => {
      const v = p[d.key];
      const pct = max === 0 ? 0 : (v / max) * 100;
      return `<td><div class="cmp-bar"><span style="width:${pct.toFixed(1)}%"></span></div><b>${provFmt(d.key, v)}</b></td>`;
    }).join('');
    return `<tr><th scope="row">${d.name}<br><span class="muted" style="font-weight:400">${d.source.label}</span></th>${cells}</tr>`;
  }).join('');
  const head = picked.map((p) => `<th scope="col">${p.name}</th>`).join('');
  return `<div class="table-wrap"><table class="data">
    <thead><tr><th scope="col">Indicator</th>${head}</tr></thead>
    <tbody>${rows}</tbody>
  </table></div>`;
}

function compareSelects() {
  return STATE.cmp.map((val, i) => `
    <div class="control"><label for="cmp-${i}">Province ${String.fromCharCode(65 + i)}</label>
      <select id="cmp-${i}" data-cmp="${i}">
        <option value="">— none —</option>
        ${PROVINCES.map((p) => `<option value="${p.name}"${p.name === val ? ' selected' : ''}>${p.name}</option>`).join('')}
      </select></div>`).join('');
}

export function renderProvinces() {
  const ind = provinceIndicator(STATE.key);
  const rows = filteredRows();
  const sorted = [...PROVINCES].sort((a, b) => b[STATE.key] - a[STATE.key]);
  const nat = nationalProvinces();
  const top1 = sorted[0], bot1 = sorted[sorted.length - 1];
  const note = STATE.key === 'pop2025'
    ? 'Jawa Barat, Jawa Timur and Jawa Tengah together hold 131.7 million people — 46% of the country.'
    : `${top1.name} is highest at ${provFmt(STATE.key, top1[STATE.key])}; ${bot1.name} is lowest at ${provFmt(STATE.key, bot1[STATE.key])}.`;
  const th = (key, label) => `<th scope="col" data-sort="${key}" style="cursor:pointer" title="Click to sort">${label}${sortArrow(key)}</th>`;
  const body = rows.map((p) => `
    <tr data-prov="${p.name}" class="${STATE.selected === p.name ? 'selected' : ''}" style="cursor:pointer" title="Click for ${p.name} in detail">
      <th scope="row">${p.name}</th>
      <td class="num">${provFmt('pop2025', p.pop2025)}</td>
      <td class="num">${provFmt('grdp2024', p.grdp2024)}</td>
      <td class="num">${provFmt('povertySep2024', p.povertySep2024)}</td>
      <td class="num">${provFmt('tptAug2024', p.tptAug2024)}</td>
      <td class="num">${provFmt('hdi2024', p.hdi2024)}</td>
      <td class="num">${provFmt('density2025', p.density2025)}</td>
    </tr>`).join('');
  return `
  <section class="section"><div class="wrap">
    <p style="font-size:0.85rem;color:var(--ink-faint);margin-bottom:4px"><a href="#/">Dashboard</a> / Provinces</p>
    <h1>The provinces</h1>
    <p class="lede" style="max-width:760px">Indonesia, province by province. Thirty-eight provinces, six indicators each — population, GRDP, poverty, unemployment, human development and density — from the official Indonesian sources, not the national average alone.</p>

    <div class="controls" role="group" aria-label="Province indicator">
      <div class="control"><label>Indicator</label>
        <div class="seg seg-atlas" role="group" aria-label="Indicator">${segButtons()}</div>
      </div>
      <span style="font-size:0.85rem;color:var(--ink-faint)">The map, the chart and the table sort follow the indicator. Source: ${ind.source.label}.</span>
    </div>

    <div class="chart-grid wide">
      <div class="chart-card">
        <h3>The living map</h3>
        <p class="cc-sub">One bubble per province. Size is the population; colour is ${ind.name.toLowerCase()}. Tap a bubble to see that province in detail.</p>
        ${bubbleMapHTML(STATE.key, provFmt, 'prov')}
      </div>
    </div>

    <div class="chart-grid wide" style="margin-top:14px">
      <div class="chart-card">
        <h3>${ind.name} by province</h3>
        <p class="cc-sub">All 38 provinces, highest first. ${note}</p>
        ${hBarChart(sorted.map((p) => ({ label: p.name, value: p[STATE.key] })), { yFmt: (v) => provFmtShort(STATE.key, v), aria: `${ind.name} by province, all 38 provinces`, highlightFirst: true })}
        <p class="cc-src">Source: ${ind.source.detail}</p>
      </div>
    </div>

    <div class="section-head" style="margin-top:22px"><h2>All 38 provinces</h2><p>${rows.length} of 38 shown. Click a column header to sort; click a row for the province in detail.</p></div>
    <div class="controls" role="group" aria-label="Table controls">
      <div class="control" style="min-width:220px;flex:1">
        <label for="prov-filter">Filter provinces</label>
        <input type="search" id="prov-filter" placeholder="e.g. Jawa, Papua, Bali…" value="${STATE.filter.replace(/"/g, '&quot;')}">
      </div>
      <div class="control"><label>&nbsp;</label><button type="button" class="btn ghost" id="prov-csv">Download table as CSV</button></div>
    </div>
    ${rows.length === 0 ? `<div class="empty">No province matches “${STATE.filter}”. <a href="#/provinces" id="prov-clear">Clear the filter</a>.</div>` : `
    <div class="table-wrap"><table class="data" id="prov-table">
      <thead><tr>
        ${th('name', 'Province')}
        ${th('pop2025', 'Population (2025)')}
        ${th('grdp2024', 'GRDP (2024)')}
        ${th('povertySep2024', 'Poverty % (Sep 2024)')}
        ${th('tptAug2024', 'Unemployment % (Aug 2024)')}
        ${th('hdi2024', 'HDI (2024)')}
        ${th('density2025', 'Density /km² (2025)')}
      </tr></thead>
      <tbody>${body}</tbody>
    </table></div>
    <p style="font-size:0.8rem;color:var(--ink-faint);margin-top:6px">Sources: population — Kemendagri (Dukcapil), 2025; GRDP — BPS, 2024 (very preliminary); poverty — BPS, Sep 2024; unemployment — BPS, Aug 2024; HDI — BPS, 2024; density — derived from the 2025 population and the BIG land area. Click a row for the province against the national figure.</p>`}
    ${detailPanel()}

    <div class="section-head" style="margin-top:22px"><h2>Compare provinces</h2><p>Up to three, side by side. Bars are scaled to the largest of the three.</p></div>
    <div class="controls" role="group" aria-label="Compare provinces">
      ${compareSelects()}
    </div>
    ${compareBlock()}
    <p style="margin-top:14px"><a href="#/methods">How these figures were collected →</a></p>
  </div></section>`;
}

/** Wire the Atlas controls; rerender() re-renders the page. */
export function wireProvinces(rerender) {
  document.querySelectorAll('.seg button[data-key]').forEach((b) => {
    b.addEventListener('click', () => {
      STATE.key = b.getAttribute('data-key');
      STATE.sortKey = STATE.key;
      STATE.sortDir = -1;
      rerender();
    });
  });
  wireMap('prov', provFmt, STATE.key, (name) => {
    STATE.selected = name;
    STATE.scrollToDetail = true;
    rerender();
  });
  const filter = document.getElementById('prov-filter');
  if (filter) filter.addEventListener('input', () => {
    STATE.filter = filter.value;
    rerender();
    const f = document.getElementById('prov-filter');
    if (f) { f.focus(); f.setSelectionRange(f.value.length, f.value.length); }
  });
  const clear = document.getElementById('prov-clear');
  if (clear) clear.addEventListener('click', (e) => { e.preventDefault(); STATE.filter = ''; rerender(); });
  document.querySelectorAll('#prov-table th[data-sort]').forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.getAttribute('data-sort');
      if (STATE.sortKey === key) STATE.sortDir = -STATE.sortDir;
      else { STATE.sortKey = key; STATE.sortDir = key === 'name' ? 1 : -1; }
      rerender();
    });
  });
  document.querySelectorAll('#prov-table tr[data-prov]').forEach((tr) => {
    tr.addEventListener('click', () => {
      STATE.selected = tr.getAttribute('data-prov');
      STATE.scrollToDetail = true;
      rerender();
    });
  });
  const csv = document.getElementById('prov-csv');
  if (csv) csv.addEventListener('click', () => {
    downloadText('provinces-indonesia.csv', provincesCsv(filteredRows()));
  });
  document.querySelectorAll('select[data-cmp]').forEach((sel) => {
    sel.addEventListener('change', () => {
      STATE.cmp[Number(sel.getAttribute('data-cmp'))] = sel.value;
      rerender();
    });
  });
  if (STATE.scrollToDetail) {
    STATE.scrollToDetail = false;
    const el = document.getElementById('prov-detail');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
