// pages/topic.js — one page per topic. It shows the topic's indicators as
// KPI cards, a chart for each indicator (line or bar, chosen per indicator),
// the population pyramid on the population page, a year-range control that
// re-draws every chart, and a data table for the topic's headline indicator.
// Every chart names its source and its unit.

import { TOPICS, PYRAMID_2024, META, topicById, indicatorsByTopic, latest } from '../lib/store.js';
import { fmtValue, fmtFull } from '../lib/format.js';
import { lineChart, barChart, pyramidChart, attachTooltips } from '../lib/charts.js';
import { kpiCard } from '../ui/cards.js';
import { seriesTable, latestTable } from '../ui/table.js';

// Which chart suits each indicator: bars where the year-to-year level is the
// story (a balance, a rate that jumps), lines everywhere else.
const BAR_IDS = new Set(['cab', 'gdp_growth', 'inflation']);
const RANGE_KEY = 'tala-topic-range';

function chartFor(ind, fromYear, toYear) {
  const series = ind.series.filter(([y]) => y >= fromYear && y <= toYear);
  const yFmt = (v) => (ind.unit === 'people' ? fmtFull(v) : fmtValue(v, ind.unit));
  const aria = `${ind.name}, ${fromYear} to ${toYear}`;
  if (BAR_IDS.has(ind.id)) return barChart(series, { yFmt, aria });
  return lineChart(series, { yFmt, aria });
}

function rangeSelect(current) {
  const opts = [
    ['all', 'All years'],
    ['20', 'Last 20 years'],
    ['10', 'Last 10 years'],
    ['5', 'Last 5 years'],
  ];
  return `<div class="control"><label for="range">Years shown</label>
    <select id="range">${opts.map(([v, l]) => `<option value="${v}"${v === current ? ' selected' : ''}>${l}</option>`).join('')}</select></div>`;
}

export function renderTopic(topicId) {
  const topic = topicById(topicId);
  if (!topic) return `<section class="section"><div class="wrap"><div class="empty">No such topic. <a href="#/">Back to the dashboard</a>.</div></div></section>`;
  const inds = indicatorsByTopic(topicId);
  const range = (window.__talaRange && window.__talaRange[topicId]) || 'all';
  const [minY, maxY] = [Math.min(...inds.flatMap((d) => d.series.map(([y]) => y))), Math.max(...inds.flatMap((d) => d.series.map(([y]) => y)))];
  let fromYear = minY, toYear = maxY;
  if (range === '20') fromYear = maxY - 19;
  if (range === '10') fromYear = maxY - 9;
  if (range === '5') fromYear = maxY - 4;

  const cards = inds.map((d) => kpiCard(d)).join('');
  const charts = inds.map((ind) => {
    const [ly, lv] = latest(ind);
    const note = ind.note ? `<p class="cc-note">${ind.note}</p>` : '';
    return `<div class="chart-card">
      <h3>${ind.name}</h3>
      <p class="cc-sub">${ind.unit} · ${fromYear}–${toYear} · latest ${ind.unit === 'people' ? fmtFull(lv) : fmtValue(lv, ind.unit)} in ${ly}</p>
      ${chartFor(ind, fromYear, toYear)}
      <p class="cc-src">Source: World Bank WDI, ${ind.code}. Hover or tap a point to read its value.</p>
      ${note}
    </div>`;
  }).join('');

  const pyramid = topicId === 'population' ? `
    <div class="chart-card">
      <h3>Population pyramid, ${PYRAMID_2024.year}</h3>
      <p class="cc-sub">People in each five-year age group, female on the left, male on the right. A wide base, a bulge in the working ages.</p>
      ${pyramidChart(PYRAMID_2024.groups, { aria: 'Population pyramid of Indonesia, 2024, by five-year age group and sex' })}
      <p class="cc-src">Source: World Bank WDI, SP.POP.*.FE / SP.POP.*.MA, ${PYRAMID_2024.year}. The groups sum to 283.46 million, matching the 2024 total of 283.49 million.</p>
    </div>` : '';

  const headline = inds[0];
  return `
  <section class="section"><div class="wrap">
    <p style="font-size:0.85rem;color:var(--ink-faint);margin-bottom:4px"><a href="#/">Dashboard</a> / ${topic.name}</p>
    <h1>${topic.name}</h1>
    <p class="lede" style="max-width:720px">${topic.blurb}</p>
    <div class="controls" role="group" aria-label="Chart controls">
      ${rangeSelect(range)}
      <span style="font-size:0.85rem;color:var(--ink-faint)">Charts and tables below follow the year range.</span>
    </div>
    <div class="kpi-grid" style="margin-bottom:14px">${cards}</div>
    <div class="chart-grid">${pyramid}${charts}</div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="section-head"><h2>Latest values</h2><p>Every indicator in this topic, at its latest year.</p></div>
    ${latestTable(inds)}
    <p style="margin-top:14px"><a href="#/methods">How these figures were collected →</a></p>
  </div></section>`;
}

/** Wire the year-range control on a topic page; re-renders the page. */
export function wireTopic(topicId, rerender) {
  const sel = document.getElementById('range');
  if (!sel) return;
  sel.addEventListener('change', () => {
    window.__talaRange = window.__talaRange || {};
    window.__talaRange[topicId] = sel.value;
    rerender();
  });
}
