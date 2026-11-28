// lib/store.js — the small data layer every page reads through. It answers
// "which indicator", "which years", "what does the search match" and builds
// the CSV a visitor downloads. It never fetches anything: the data is the
// file app/data/stats.js, loaded once by main.js.

import { INDICATORS, TOPICS, PYRAMID_2024, META, indicatorById, indicatorsByTopic, latest } from '../data/stats.js';
import { PROVINCES, PROVINCE_SOURCES } from '../data/provinces.js';

export { INDICATORS, TOPICS, PYRAMID_2024, META, indicatorById, indicatorsByTopic, latest };
export { PROVINCES, PROVINCE_SOURCES };

/** The four province indicators: key in the data, label, unit and source. */
export const PROVINCE_INDICATORS = [
  { key: 'pop2025', name: 'Population', unit: 'people', source: PROVINCE_SOURCES.population },
  { key: 'povertySep2024', name: 'Poverty rate', unit: '% of population', source: PROVINCE_SOURCES.poverty },
  { key: 'tptAug2024', name: 'Unemployment rate (TPT)', unit: '% of labour force', source: PROVINCE_SOURCES.unemployment },
  { key: 'hdi2024', name: 'Human Development Index', unit: 'index (0–100)', source: PROVINCE_SOURCES.hdi },
];

export function provinceIndicator(key) {
  return PROVINCE_INDICATORS.find((d) => d.key === key) || PROVINCE_INDICATORS[0];
}

/** National figures for the province dataset, derived from the 38 provinces
 *  themselves: the population is their sum; the rates are population-weighted
 *  means of the provincial values (labelled as such wherever shown, not as
 *  the official BPS national figure). */
export function nationalProvinces() {
  const totalPop = PROVINCES.reduce((s, p) => s + p.pop2025, 0);
  const wmean = (key) => PROVINCES.reduce((s, p) => s + p.pop2025 * p[key], 0) / totalPop;
  return {
    pop2025: totalPop,
    povertySep2024: wmean('povertySep2024'),
    tptAug2024: wmean('tptAug2024'),
    hdi2024: wmean('hdi2024'),
  };
}

/** A CSV of the province table (the rows currently shown), with source lines. */
export function provincesCsv(rows) {
  const lines = [
    '# Provinces of Indonesia — population, poverty, unemployment, HDI',
    '# Population: Kemendagri (Dukcapil), 2025 (Kepmendagri No 300.2.2-2138/2025).',
    '# Poverty rate: BPS, September 2024, via BAPPENAS SIMREG.',
    '# Unemployment rate (TPT): BPS, August 2024, via BAPPENAS SIMREG.',
    '# Human Development Index: BPS, 2024, via OpenData Aceh.',
    'province,population_2025,poverty_rate_pct_sep2024,unemployment_rate_pct_aug2024,hdi_2024',
    ...rows.map((p) => `${p.name},${p.pop2025},${p.povertySep2024},${p.tptAug2024},${p.hdi2024}`),
  ];
  return lines.join('\n');
}

export function topicById(id) {
  return TOPICS.find((t) => t.id === id) || null;
}

/** The indicators whose name, id or code contains the query (case-insensitive). */
export function searchIndicators(q) {
  const query = (q || '').trim().toLowerCase();
  if (!query) return INDICATORS;
  return INDICATORS.filter((d) =>
    d.name.toLowerCase().includes(query) ||
    d.id.toLowerCase().includes(query) ||
    d.code.toLowerCase().includes(query) ||
    d.topic.toLowerCase().includes(query));
}

/** A series cut to a year window, inclusive. */
export function sliceYears(series, fromYear, toYear) {
  return series.filter(([y]) => y >= fromYear && y <= toYear);
}

/** The year range an indicator actually covers. */
export function yearRange(ind) {
  return [ind.series[0][0], ind.series[ind.series.length - 1][0]];
}

/** Normalise a series to an index (first point = 100) for comparing series
 *  that live on different scales. */
export function toIndex(series) {
  if (!series.length) return series;
  const base = series[0][1];
  if (base === 0) return series.map(([y]) => [y, 100]);
  return series.map(([y, v]) => [y, (v / base) * 100]);
}

/** A CSV of one indicator's series, with its source line, for download. */
export function indicatorCsv(ind) {
  const lines = [
    `# ${ind.name} — Indonesia`,
    `# Source: World Bank, World Development Indicators (${ind.code}); retrieved ${META.retrieved}.`,
    `# Unit: ${ind.unit}`,
    'year,value',
    ...ind.series.map(([y, v]) => `${y},${v}`),
  ];
  return lines.join('\n');
}

/** Trigger a download of text as a file, in the browser. */
export function downloadText(filename, text, mime = 'text/csv') {
  const blob = new Blob([text], { type: mime + ';charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
