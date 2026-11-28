// pages/home.js — the dashboard. Eight headline KPI cards, a featured
// chart (GDP and population over twenty years), and a card for each of the
// nine topics with its headline figure.

import { INDICATORS, TOPICS, META, indicatorById, indicatorsByTopic, latest } from '../lib/store.js';
import { fmtValue, fmtFull } from '../lib/format.js';
import { lineChart } from '../lib/charts.js';
import { kpiCard, topicCard } from '../ui/cards.js';

const HEADLINE_IDS = ['pop', 'gdp', 'gdp_pc', 'lifeexp', 'unemp', 'poverty3', 'internet', 'co2pc'];
const TOPIC_HEADLINE = {
  population: 'pop',
  economy: 'gdp',
  labour: 'unemp',
  poverty: 'poverty3',
  health: 'lifeexp',
  education: 'literacy',
  energy: 'elec',
  technology: 'internet',
  trade: 'fdi',
};

export function renderHome() {
  const gdp = indicatorById('gdp');
  const pop = indicatorById('pop');
  const cards = HEADLINE_IDS.map((id) => kpiCard(indicatorById(id))).join('');
  const topics = TOPICS.map((t) => topicCard(t, indicatorById(TOPIC_HEADLINE[t.id]))).join('');
  const gdpLatest = latest(gdp);
  const popLatest = latest(pop);
  return `
  <section class="hero"><div class="wrap">
    <h1>Indonesia, <em>in numbers.</em></h1>
    <p class="lede">Thirty-seven indicators across nine topics, each with twenty years of history, every figure traceable to its source. No estimates, no fill-ins — where the source has no year, the gap stays a gap.</p>
    <p class="meta">Country: <b>Indonesia</b> · Source: <b>World Bank, World Development Indicators</b> · Figures retrieved <b>${META.retrieved}</b> · Latest year in most series: <b>2024</b></p>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="section-head"><h2>Headline figures</h2><p>The numbers most visitors come for.</p><a class="more" href="#/explorer">Explore all ${INDICATORS.length} indicators →</a></div>
    <div class="kpi-grid">${cards}</div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="section-head"><h2>Two decades at a glance</h2><p>The economy and the population, 2005–2024.</p></div>
    <div class="chart-grid">
      <div class="chart-card">
        <h3>GDP, current US dollars</h3>
        <p class="cc-sub">From ${fmtValue(gdp.series[0][1], 'US$ billion')} in 2005 to ${fmtValue(gdpLatest[1], 'US$ billion')} in ${gdpLatest[0]} — a dip in 2020, then back past the old peak.</p>
        ${lineChart(gdp.series, { yFmt: (v) => '$' + v.toFixed(0) + 'B', aria: 'Line chart of GDP in current US dollars, 2005 to 2024' })}
        <p class="cc-src">Source: World Bank WDI, NY.GDP.MKTP.CD. Hover or tap a point to read its value.</p>
      </div>
      <div class="chart-card">
        <h3>Population, total</h3>
        <p class="cc-sub">${fmtFull(popLatest[1])} people in ${popLatest[0]}, growing about 0.8% a year — the fourth-largest population on Earth.</p>
        ${lineChart(pop.series, { color: '#c77f0a', yFmt: (v) => fmtFull(v), aria: 'Line chart of total population, 2005 to 2024' })}
        <p class="cc-src">Source: World Bank WDI, SP.POP.TOTL. Hover or tap a point to read its value.</p>
      </div>
    </div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="section-head"><h2>Browse by topic</h2><p>Nine topics, each with its own charts, tables and sources.</p></div>
    <div class="topic-grid">${topics}</div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="callout">
      <h3>How to read this site</h3>
      <p>Every figure names its source and its year. A series that stops early (school enrolment ends in 2018, literacy is survey years only) stops because the source stops — the site never fills a missing year. <a href="#/methods">Read the methodology and the full source list →</a></p>
    </div>
  </div></section>`;
}
