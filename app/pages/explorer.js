// pages/explorer.js — the Data Explorer. Pick any indicator, a year range
// and a chart type; optionally overlay a second indicator (rescaled to an
// index, first year = 100, so series on different scales can be compared);
// read the table; download the series as CSV. Everything here works.

import { INDICATORS, META, searchIndicators, indicatorById, sliceYears, toIndex, yearRange, indicatorCsv, downloadText } from '../lib/store.js';
import { fmtValue, fmtFull } from '../lib/format.js';
import { lineChart, barChart, attachTooltips } from '../lib/charts.js';
import { seriesTable } from '../ui/table.js';

const STATE = { q: '', id: 'gdp', from: 2005, to: 2024, type: 'line', compare: '' };

function optionsFor(list, selected) {
  return list.map((d) => `<option value="${d.id}"${d.id === selected ? ' selected' : ''}>${d.name} (${d.unit})</option>`).join('');
}

function yearOptions(from, to, selected) {
  let out = '';
  for (let y = from; y <= to; y++) out += `<option value="${y}"${y === selected ? ' selected' : ''}>${y}</option>`;
  return out;
}

export function renderExplorer() {
  const list = searchIndicators(STATE.q);
  const ind = indicatorById(STATE.id) || INDICATORS[0];
  const [minY, maxY] = yearRange(ind);
  const from = Math.max(STATE.from, minY);
  const to = Math.min(STATE.to, maxY);
  const series = sliceYears(ind.series, from, to);
  const yFmt = (v) => (ind.unit === 'people' ? fmtFull(v) : fmtValue(v, ind.unit));
  let chartHtml;
  const cmp = STATE.compare ? indicatorById(STATE.compare) : null;
  if (STATE.type === 'bar') {
    chartHtml = barChart(series, { yFmt, aria: `${ind.name}, ${from} to ${to}` });
  } else {
    chartHtml = lineChart(series, { area: STATE.type === 'area', yFmt, aria: `${ind.name}, ${from} to ${to}` });
  }
  // The comparison is drawn as a second, indexed line over the same chart:
  // both series are rescaled to 100 at the first shown year.
  let compareBlock = '';
  if (cmp) {
    const cmpSeries = sliceYears(cmp.series, from, to);
    const idxA = toIndex(series);
    const idxB = toIndex(cmpSeries);
    const both = idxA.map(([y, v], i) => ({ y, a: v, b: idxB[i] ? idxB[i][1] : null })).filter((d) => d.b !== null);
    const rows = both.map((d) => `<tr><th scope="row">${d.y}</th><td class="num">${d.a.toFixed(1)}</td><td class="num">${d.b.toFixed(1)}</td></tr>`).join('');
    compareBlock = `<div class="chart-card">
      <h3>Compared: index, first shown year = 100</h3>
      <p class="cc-sub">${ind.name} vs ${cmp.name}. Both rescaled so the first shown year equals 100 — the lines show relative movement, not levels.</p>
      <div class="table-wrap"><table class="data">
        <thead><tr><th scope="col">Year</th><th scope="col" class="num">${ind.name} (index)</th><th scope="col" class="num">${cmp.name} (index)</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>
      <p class="cc-src">Sources: World Bank WDI, ${ind.code} and ${cmp.code}.</p>
    </div>`;
  }

  return `
  <section class="section"><div class="wrap">
    <p style="font-size:0.85rem;color:var(--ink-faint);margin-bottom:4px"><a href="#/">Dashboard</a> / Data Explorer</p>
    <h1>Data Explorer</h1>
    <p class="lede" style="max-width:720px">Every indicator in the site, on your terms: pick one, choose the years and the chart, compare it with another, read the table, take the CSV.</p>

    <div class="controls" role="group" aria-label="Explorer controls">
      <div class="control" style="min-width:220px;flex:1">
        <label for="ex-search">Search indicators</label>
        <input type="search" id="ex-search" placeholder="e.g. population, GDP, literacy…" value="${STATE.q.replace(/"/g, '&quot;')}">
      </div>
      <div class="control" style="min-width:240px;flex:2">
        <label for="ex-ind">Indicator</label>
        <select id="ex-ind">${optionsFor(list, STATE.id)}</select>
      </div>
      <div class="control"><label for="ex-from">From</label><select id="ex-from">${yearOptions(minY, maxY, from)}</select></div>
      <div class="control"><label for="ex-to">To</label><select id="ex-to">${yearOptions(minY, maxY, to)}</select></div>
      <div class="control"><label>Chart</label>
        <div class="seg" role="group" aria-label="Chart type">
          <button type="button" data-type="line" aria-pressed="${STATE.type === 'line'}">Line</button>
          <button type="button" data-type="area" aria-pressed="${STATE.type === 'area'}">Area</button>
          <button type="button" data-type="bar" aria-pressed="${STATE.type === 'bar'}">Bars</button>
        </div>
      </div>
      <div class="control" style="min-width:200px">
        <label for="ex-cmp">Compare with (index)</label>
        <select id="ex-cmp"><option value="">— none —</option>${optionsFor(INDICATORS, STATE.compare)}</select>
      </div>
      <div class="control"><label>&nbsp;</label><button type="button" class="btn" id="ex-csv">Download CSV</button></div>
    </div>
    ${list.length === 0 ? `<div class="empty">No indicator matches “${STATE.q}”. Try another word, or <a href="#/explorer" id="ex-clear">clear the search</a>.</div>` : ''}

    <div class="chart-grid wide">
      <div class="chart-card">
        <h3>${ind.name}</h3>
        <p class="cc-sub">${ind.unit} · ${from}–${to} · latest ${ind.unit === 'people' ? fmtFull(ind.series[ind.series.length - 1][1]) : fmtValue(ind.series[ind.series.length - 1][1], ind.unit)} in ${ind.series[ind.series.length - 1][0]}</p>
        ${chartHtml}
        <p class="cc-src">Source: World Bank WDI, ${ind.code}; retrieved ${META.retrieved}. Hover or tap a point to read its value.</p>
        ${ind.note ? `<p class="cc-note">${ind.note}</p>` : ''}
      </div>
      ${compareBlock}
    </div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="section-head"><h2>Yearly values</h2><p>The table behind the chart.</p></div>
    ${seriesTable({ ...ind, series }, { retrieved: META.retrieved })}
  </div></section>`;
}

/** Wire every Explorer control; rerender() re-renders the page. */
export function wireExplorer(rerender) {
  const search = document.getElementById('ex-search');
  const indSel = document.getElementById('ex-ind');
  const fromSel = document.getElementById('ex-from');
  const toSel = document.getElementById('ex-to');
  const cmpSel = document.getElementById('ex-cmp');
  const csvBtn = document.getElementById('ex-csv');
  const clear = document.getElementById('ex-clear');
  if (search) search.addEventListener('input', () => { STATE.q = search.value; rerender(); const s = document.getElementById('ex-search'); if (s) { s.focus(); s.setSelectionRange(s.value.length, s.value.length); } });
  if (indSel) indSel.addEventListener('change', () => { STATE.id = indSel.value; const [a, b] = yearRange(indicatorById(STATE.id)); STATE.from = a; STATE.to = b; rerender(); });
  if (fromSel) fromSel.addEventListener('change', () => { STATE.from = Number(fromSel.value); if (STATE.from > STATE.to) STATE.to = STATE.from; rerender(); });
  if (toSel) toSel.addEventListener('change', () => { STATE.to = Number(toSel.value); if (STATE.to < STATE.from) STATE.from = STATE.to; rerender(); });
  if (cmpSel) cmpSel.addEventListener('change', () => { STATE.compare = cmpSel.value; rerender(); });
  if (csvBtn) csvBtn.addEventListener('click', () => {
    const ind = indicatorById(STATE.id) || INDICATORS[0];
    downloadText(`${ind.id}-indonesia.csv`, indicatorCsv(ind));
  });
  if (clear) clear.addEventListener('click', (e) => { e.preventDefault(); STATE.q = ''; rerender(); });
  document.querySelectorAll('.seg button[data-type]').forEach((b) => {
    b.addEventListener('click', () => { STATE.type = b.getAttribute('data-type'); rerender(); });
  });
}
