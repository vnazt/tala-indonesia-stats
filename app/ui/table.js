// ui/table.js — a data table for one indicator's series, newest first, with
// the source line under it. The same table is the accessible alternative to
// every chart on the site.

import { fmtValue, fmtFull } from '../lib/format.js';

/** A table of an indicator's series, newest year first. */
export function seriesTable(ind, opts = {}) {
  const rows = [...ind.series].reverse();
  const body = rows.map(([y, v]) =>
    `<tr><th scope="row">${y}</th><td class="num">${ind.unit === 'people' ? fmtFull(v) : fmtValue(v, ind.unit)}</td></tr>`).join('');
  return `<div class="table-wrap">
    <table class="data">
      <caption style="text-align:left;padding:10px 12px;font-weight:700">${ind.name} — yearly values</caption>
      <thead><tr><th scope="col">Year</th><th scope="col" class="num">Value (${ind.unit})</th></tr></thead>
      <tbody>${body}</tbody>
    </table>
  </div>
  <p style="font-size:0.8rem;color:var(--ink-faint);margin-top:6px">Source: World Bank, World Development Indicators (${ind.code}); retrieved ${opts.retrieved || '2026-11-29'}. Years with no value in the source are omitted, not filled in.</p>`;
}

/** A compact table of several indicators' latest values. */
export function latestTable(inds) {
  const body = inds.map((ind) => {
    const [year, value] = ind.series[ind.series.length - 1];
    return `<tr><th scope="row"><a href="#/${ind.topic}">${ind.name}</a></th><td class="num">${ind.unit === 'people' ? fmtFull(value) : fmtValue(value, ind.unit)}</td><td class="num">${year}</td><td>${ind.unit}</td><td class="muted">${ind.code}</td></tr>`;
  }).join('');
  return `<div class="table-wrap">
    <table class="data">
      <thead><tr><th scope="col">Indicator</th><th scope="col" class="num">Latest value</th><th scope="col" class="num">Year</th><th scope="col">Unit</th><th scope="col">Source code</th></tr></thead>
      <tbody>${body}</tbody>
    </table>
  </div>`;
}
