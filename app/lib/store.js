// lib/store.js — the small data layer every page reads through. It answers
// "which indicator", "which years", "what does the search match" and builds
// the CSV a visitor downloads. It never fetches anything: the data is the
// file app/data/stats.js, loaded once by main.js.

import { INDICATORS, TOPICS, PYRAMID_2024, META, indicatorById, indicatorsByTopic, latest } from '../data/stats.js';

export { INDICATORS, TOPICS, PYRAMID_2024, META, indicatorById, indicatorsByTopic, latest };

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
