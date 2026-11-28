// ui/cards.js — the two card types the whole site is built from: a KPI card
// (latest value, year, change since the previous point, sparkline) and a
// topic card (the doorway to a topic page).

import { fmtValue, fmtFull, changeOf, deltaLabel, deltaDir } from '../lib/format.js';
import { sparkline } from '../lib/charts.js';
import { latest } from '../lib/store.js';

/** A KPI card for one indicator. Links to its topic page. */
export function kpiCard(ind) {
  const [year, value] = latest(ind);
  const ch = changeOf(ind.series);
  const dir = deltaDir(ch);
  const delta = ch ? deltaLabel(ind, ch) : '';
  const dirWord = dir === 'up' ? 'up' : dir === 'down' ? 'down' : 'flat';
  const shown = ind.unit === 'people' ? fmtFull(value) : fmtValue(value, ind.unit);
  // The small unit is shown only when it is short enough to sit on one line;
  // a long unit (e.g. "% of working-age population") is left to the label.
  const unitShort = (ind.unit === 'people' || ind.unit === 'US$ billion' || ind.unit === 'US$' || ind.unit.length > 22) ? '' : ind.unit;
  return `<a class="kpi" href="#/${ind.topic}" aria-label="${ind.name}: ${shown} in ${year}">
    <span class="kpi-label">${ind.name}</span>
    <span class="kpi-value">${shown} <small>${unitShort}</small></span>
    <span class="kpi-sub">${year}</span>
    ${delta ? `<span class="kpi-delta ${dirWord}">${dir === 'up' ? '▲' : dir === 'down' ? '▼' : '—'} ${delta}</span>` : ''}
    ${sparkline(ind.series)}
    <span class="kpi-src">World Bank WDI · ${ind.code}</span>
  </a>`;
}

/** A topic card: name, blurb, and its headline indicator's latest value. */
export function topicCard(topic, headlineInd) {
  const [year, value] = latest(headlineInd);
  const shown = headlineInd.unit === 'people' ? fmtFull(value) : fmtValue(value, headlineInd.unit);
  return `<a class="topic-card" href="#/${topic.id}">
    <span class="tc-kicker">${topic.name}</span>
    <h3>${topic.name}</h3>
    <p>${topic.blurb}</p>
    <span class="tc-stat">${shown} <small>${headlineInd.name.toLowerCase()}</small></span><br>
    <span class="tc-year">${year} · ${headlineInd.code} · World Bank</span>
  </a>`;
}
