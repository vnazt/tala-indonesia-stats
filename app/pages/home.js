// pages/home.js — the dashboard. The hero is now the Living Map: an
// interactive bubble map of all 38 provinces, coloured by the selected
// indicator, with a live population clock beside it. Below the map, the
// ranked bar strip of the top 10 provinces (same indicator), then six
// national headline KPI cards, then a card for each of the nine topics.

import { INDICATORS, TOPICS, META, indicatorById, latest, PROVINCES, PROVINCE_INDICATORS, provinceIndicator, nationalProvinces } from '../lib/store.js';
import { fmtValue, fmtFull } from '../lib/format.js';
import { hBarChart } from '../lib/charts.js';
import { kpiCard, topicCard } from '../ui/cards.js';
import { provFmt, provFmtShort, selectProvince } from './provinces.js';
import { bubbleMapHTML, wireMap } from '../ui/map.js';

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

/** The population clock: an honest estimate, never a real-time official
 *  count. Base = the BPS 2024 projection (281,603,900, mid-2024), growing at
 *  +2.9 million a year (the 2023–2024 rate). The "since you opened" counter
 *  is anchored at the first render of this session, so it survives the
 *  re-renders the atlas switcher causes. */
const CLOCK_BASE = 281603900;
const CLOCK_BASE_AT = Date.UTC(2024, 6, 1); // 1 July 2024, mid-2024
const CLOCK_RATE_PER_YEAR = 2900000;
const CLOCK_OPENED_AT = Date.now();
const CLOCK_OPENED_VALUE = CLOCK_BASE + CLOCK_RATE_PER_YEAR * (CLOCK_OPENED_AT - CLOCK_BASE_AT) / (365.25 * 24 * 3600 * 1000);
let clockTimer = null;

function clockValue() {
  return CLOCK_BASE + CLOCK_RATE_PER_YEAR * (Date.now() - CLOCK_BASE_AT) / (365.25 * 24 * 3600 * 1000);
}

function clockBlock() {
  const now = Math.floor(clockValue());
  return `
    <div class="clock-card" role="status" aria-live="off">
      <div class="clock-label">Population of Indonesia, right now</div>
      <div class="clock-value" id="pop-clock">${fmtFull(now)}</div>
      <div class="clock-sub"><span id="pop-clock-delta">+0</span> since you opened this page · about +7,900 a day</div>
      <div class="clock-src">Estimate — from the BPS 2024 projection (281,603,900, mid-2024) growing at +2.9 million a year. Not a real-time BPS count.</div>
    </div>`;
}

function atlasStrip() {
  const ind = provinceIndicator(ATLAS_STATE.key);
  const top = [...PROVINCES].sort((a, b) => b[ATLAS_STATE.key] - a[ATLAS_STATE.key]).slice(0, 10);
  const buttons = PROVINCE_INDICATORS.map((d) =>
    `<button type="button" data-atlas="${d.key}" aria-pressed="${ATLAS_STATE.key === d.key}">${d.name}</button>`).join('');
  const top1 = top[0], bot1 = top[top.length - 1];
  const note = ATLAS_STATE.key === 'pop2025'
    ? 'Jawa Barat, Jawa Timur and Jawa Tengah together hold 131.7 million people — 46% of the country.'
    : `${top1.name} is highest at ${provFmt(ATLAS_STATE.key, top1[ATLAS_STATE.key])}; ${bot1.name} is lowest at ${provFmt(ATLAS_STATE.key, bot1[ATLAS_STATE.key])}.`;
  return `
    <div class="chart-card">
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:end;justify-content:space-between">
        <div>
          <h3>The provinces, ranked</h3>
          <p class="cc-sub">Top 10 of 38 provinces by ${ind.name.toLowerCase()}.</p>
        </div>
        <div class="seg seg-atlas" role="group" aria-label="Atlas indicator">${buttons}</div>
      </div>
      ${hBarChart(top.map((p) => ({ label: p.name, value: p[ATLAS_STATE.key] })), { rowH: 26, yFmt: (v) => provFmtShort(ATLAS_STATE.key, v), aria: `Top 10 provinces by ${ind.name}`, highlightFirst: true })}
      <p class="cc-sub" style="margin-top:6px">${note}</p>
      <p class="cc-src">Source: ${ind.source.detail} <a href="#/provinces">See all 38 provinces →</a></p>
    </div>`;
}

export function renderHome() {
  const cards = HEADLINE_IDS.map((id) => kpiCard(indicatorById(id))).join('');
  const topics = TOPICS.map((t) => topicCard(t, indicatorById(TOPIC_HEADLINE[t.id]))).join('');
  const nat = nationalProvinces();
  const ind = provinceIndicator(ATLAS_STATE.key);
  return `
  <section class="hero"><div class="wrap">
    <h1>Indonesia, <em>on the map.</em></h1>
    <p class="lede">Thirty-eight provinces, one Indonesia — population, GRDP, poverty, unemployment, human development and density for every province, beside thirty-seven national indicators with twenty years of history. Every figure traceable to its source.</p>
    <p class="meta">Country: <b>Indonesia</b> · Provinces: <b>38</b> · National indicators: <b>${INDICATORS.length}</b> · Sources: <b>World Bank WDI</b> + <b>BPS</b> + <b>Kemendagri</b> · Retrieved <b>${META.retrieved}</b></p>
    ${clockBlock()}
  </div></section>

  <section class="section"><div class="wrap">
    <div class="section-head"><h2>The living map</h2><p>38 provinsi, satu Indonesia. The national average hides the spread — here it is, province by province.</p><a class="more" href="#/provinces">All 38 provinces →</a></div>
    <div class="chart-grid wide">
      <div class="chart-card">
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:end;justify-content:space-between">
          <div>
            <h3>One bubble per province</h3>
            <p class="cc-sub">Size is the population; colour is ${ind.name.toLowerCase()}. Tap a bubble to see that province in detail.</p>
          </div>
          <div class="seg seg-atlas" role="group" aria-label="Map indicator">${PROVINCE_INDICATORS.map((d) =>
    `<button type="button" data-atlas="${d.key}" aria-pressed="${ATLAS_STATE.key === d.key}">${d.name}</button>`).join('')}</div>
        </div>
        ${bubbleMapHTML(ATLAS_STATE.key, provFmt, 'home')}
      </div>
    </div>
    <div class="chart-grid wide" style="margin-top:14px">${atlasStrip()}</div>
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

/** Wire the Atlas switcher, the map and the clock on the dashboard. */
export function wireHome(rerender) {
  document.querySelectorAll('button[data-atlas]').forEach((b) => {
    b.addEventListener('click', () => {
      ATLAS_STATE.key = b.getAttribute('data-atlas');
      rerender();
    });
  });
  wireMap('home', provFmt, ATLAS_STATE.key, (name) => {
    selectProvince(name);
    location.hash = '#/provinces';
  });
  if (clockTimer) clearInterval(clockTimer);
  const el = document.getElementById('pop-clock');
  const delta = document.getElementById('pop-clock-delta');
  if (el) {
    const tick = () => {
      if (!el.isConnected) { clearInterval(clockTimer); clockTimer = null; return; }
      const v = clockValue();
      el.textContent = fmtFull(Math.floor(v));
      if (delta) delta.textContent = '+' + fmtFull(Math.floor(v - CLOCK_OPENED_VALUE));
    };
    tick();
    clockTimer = setInterval(tick, 1000);
  }
}
