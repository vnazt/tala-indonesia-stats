// pages/home.js — the dashboard. The hero is now the Province Atlas: a
// ranked bar strip of the provinces, switchable between the four provincial
// indicators. Below it, six national headline KPI cards, then a card for
// each of the nine topics with its headline figure.

import { INDICATORS, TOPICS, META, indicatorById, latest, PROVINCES, PROVINCE_INDICATORS, provinceIndicator, nationalProvinces } from '../lib/store.js';
import { fmtValue, fmtFull } from '../lib/format.js';
import { hBarChart } from '../lib/charts.js';
import { kpiCard, topicCard } from '../ui/cards.js';
import { provFmt } from './provinces.js';

const HEADLINE_IDS = ['pop', 'gdp', 'gdp_pc', 'lifeexp', 'unemp', 'poverty3'];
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

const ATLAS_STATE = { key: 'pop2025' };

function atlasStrip() {
  const ind = provinceIndicator(ATLAS_STATE.key);
  const top = [...PROVINCES].sort((a, b) => b[ATLAS_STATE.key] - a[ATLAS_STATE.key]).slice(0, 10);
  const buttons = PROVINCE_INDICATORS.map((d) =>
    `<button type="button" data-atlas="${d.key}" aria-pressed="${ATLAS_STATE.key === d.key}">${d.name}</button>`).join('');
  const note = ATLAS_STATE.key === 'pop2025'
    ? 'Jawa Barat, Jawa Timur and Jawa Tengah together hold 131.7 million people — 46% of the country.'
    : ATLAS_STATE.key === 'povertySep2024'
      ? 'Papua Pegunungan is highest at 29.66%; Bali is lowest at 3.80%. The national figure is a population-weighted mean of the 38 provinces.'
      : ATLAS_STATE.key === 'tptAug2024'
        ? 'Jawa Barat is highest at 6.75%; Papua Pegunungan is lowest at 1.32%.'
        : 'DKI Jakarta leads at 84.15; Papua Pegunungan is lowest at 54.43.';
  return `
    <div class="chart-card">
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:end;justify-content:space-between">
        <div>
          <h3>The provinces, ranked</h3>
          <p class="cc-sub">Top 10 of 38 provinces by ${ind.name.toLowerCase()}.</p>
        </div>
        <div class="seg seg-atlas" role="group" aria-label="Atlas indicator">${buttons}</div>
      </div>
      ${hBarChart(top.map((p) => ({ label: p.name, value: p[ATLAS_STATE.key] })), { rowH: 26, yFmt: (v) => provFmt(ATLAS_STATE.key, v), aria: `Top 10 provinces by ${ind.name}`, highlightFirst: true })}
      <p class="cc-sub" style="margin-top:6px">${note}</p>
      <p class="cc-src">Source: ${ind.source.detail} <a href="#/provinces">See all 38 provinces →</a></p>
    </div>`;
}

export function renderHome() {
  const cards = HEADLINE_IDS.map((id) => kpiCard(indicatorById(id))).join('');
  const topics = TOPICS.map((t) => topicCard(t, indicatorById(TOPIC_HEADLINE[t.id]))).join('');
  const nat = nationalProvinces();
  return `
  <section class="hero"><div class="wrap">
    <h1>Indonesia, <em>province by province.</em></h1>
    <p class="lede">Thirty-eight provinces, one Indonesia — population, poverty, unemployment and human development for every province, beside thirty-seven national indicators with twenty years of history. Every figure traceable to its source.</p>
    <p class="meta">Country: <b>Indonesia</b> · Provinces: <b>38</b> · National indicators: <b>${INDICATORS.length}</b> · Sources: <b>World Bank WDI</b> + <b>BPS</b> + <b>Kemendagri</b> · Retrieved <b>${META.retrieved}</b></p>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="section-head"><h2>Province Atlas</h2><p>38 provinsi, satu Indonesia. The national average hides the spread — here it is.</p><a class="more" href="#/provinces">All 38 provinces →</a></div>
    <div class="chart-grid wide">${atlasStrip()}</div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="section-head"><h2>Headline figures</h2><p>The national numbers most visitors come for. <span style="white-space:nowrap">Provinces total ${fmtFull(nat.pop2025)} people in 2025.</span></p><a class="more" href="#/explorer">Explore all ${INDICATORS.length} indicators →</a></div>
    <div class="kpi-grid">${cards}</div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="section-head"><h2>Browse by topic</h2><p>Nine topics, each with its own charts, tables and sources.</p></div>
    <div class="topic-grid">${topics}</div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="callout">
      <h3>How to read this site</h3>
      <p>Every figure names its source and its year. National series come from the World Bank; provincial figures come from BPS and Kemendagri. A series that stops early (school enrolment ends in 2018, literacy is survey years only) stops because the source stops — the site never fills a missing year. <a href="#/methods">Read the methodology and the full source list →</a></p>
    </div>
  </div></section>`;
}

/** Wire the Atlas switcher on the dashboard; re-renders the page. */
export function wireHome(rerender) {
  document.querySelectorAll('button[data-atlas]').forEach((b) => {
    b.addEventListener('click', () => {
      ATLAS_STATE.key = b.getAttribute('data-atlas');
      rerender();
    });
  });
}
