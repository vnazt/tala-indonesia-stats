// pages/methods.js — Methodology & Sources. How every figure was collected,
// the full source table (each indicator, its World Bank code, its years),
// what the gaps and the series breaks mean, and the limits of the data.

import { INDICATORS, TOPICS, META, indicatorsByTopic } from '../lib/store.js';

export function renderMethods() {
  const rows = INDICATORS.map((ind) => {
    const [y0] = ind.series[0];
    const [y1] = ind.series[ind.series.length - 1];
    return `<tr><th scope="row">${ind.name}</th><td>${ind.topic}</td><td class="muted">${ind.code}</td><td class="num">${y0}–${y1}</td><td class="num">${ind.series.length}</td><td>${ind.unit}</td></tr>`;
  }).join('');
  const topicCounts = TOPICS.map((t) => {
    const n = indicatorsByTopic(t.id).length;
    return `<li><a href="#/${t.id}">${t.name}</a> — ${n} indicator${n === 1 ? '' : 's'}</li>`;
  }).join('');
  return `
  <section class="section"><div class="wrap">
    <p style="font-size:0.85rem;color:var(--ink-faint);margin-bottom:4px"><a href="#/">Dashboard</a> / Methodology &amp; sources</p>
    <h1>Methodology &amp; sources</h1>
    <p class="lede" style="max-width:760px">Tala is a reading of one dataset: the World Bank's World Development Indicators (WDI) for Indonesia. This page says exactly what was taken, when, and what was left out.</p>

    <div class="section-head"><h2>How the figures were collected</h2></div>
    <dl class="kv">
      <dt>Country</dt><dd>Indonesia (World Bank country code IDN).</dd>
      <dt>Source</dt><dd>World Bank, World Development Indicators — the Bank's flagship collection of development statistics, compiled from national statistical offices, central banks and international agencies. <a href="https://data.worldbank.org/country/indonesia">data.worldbank.org/country/indonesia</a></dd>
      <dt>Retrieved</dt><dd>${META.retrieved}, from the WDI API (api.worldbank.org/v2/country/IDN/indicator/&lt;code&gt;). The API last updated its Indonesia series on 2026-11-11.</dd>
      <dt>Coverage</dt><dd>${INDICATORS.length} indicators in ${TOPICS.length} topics; most series run 2005–2024 (twenty years). The population pyramid is the 2024 age structure. Plus six indicators for all 38 provinces — population 2025, GRDP 2024, poverty September 2024, unemployment August 2024, HDI 2024 and density 2025 — collected from BPS, Kemendagri and BIG, described below.</dd>
      <dt>What a value is</dt><dd>The source's own value for that year, rounded only for display (six significant digits). No figure is estimated, interpolated, or filled in from a neighbouring year.</dd>
      <dt>Missing years</dt><dd>Shown as gaps. Literacy is survey years only; school enrolment stops at the last year the source reports (2018); the education-spending series has a break in 2016, explained on its chart.</dd>
      <dt>What was left out</dt><dd>Two indicators were checked and dropped: central-government debt (only 2008–2009 reported) and tertiary enrolment (no values for Indonesia in the source). A dropped indicator is not shown as zero — it is not shown at all.</dd>
      <dt>Cross-check</dt><dd>The headline population figure (283.49 million in 2024) was checked against the age-structure counts, which sum to 283.46 million — the two agree to within rounding.</dd>
    </dl>

    <div class="section-head" style="margin-top:22px"><h2>The provincial figures</h2></div>
    <dl class="kv">
      <dt>Population, 2025</dt><dd>Ministry of Home Affairs, Directorate General of Population and Civil Registration (Kemendagri / Dukcapil) — population by province, 2025, Kepmendagri No 300.2.2-2138/2025. <a href="https://www.dukcapil.kemendagri.go.id/">dukcapil.kemendagri.go.id</a></dd>
      <dt>Poverty rate, Sep 2024</dt><dd>Statistics Indonesia (BPS) — poverty rate by province, September 2024, read through the BAPPENAS SIMREG regional database. <a href="https://simreg.bappenas.go.id/">simreg.bappenas.go.id</a></dd>
      <dt>Unemployment (TPT), Aug 2024</dt><dd>Statistics Indonesia (BPS) — open unemployment rate by province, August 2024, read through the BAPPENAS SIMREG regional database. <a href="https://simreg.bappenas.go.id/">simreg.bappenas.go.id</a></dd>
      <dt>HDI (IPM), 2024</dt><dd>Statistics Indonesia (BPS) — Human Development Index by province, 2024, published through OpenData Aceh. <a href="https://data.acehprov.go.id/">data.acehprov.go.id</a></dd>
      <dt>GRDP (PDB), 2024</dt><dd>Statistics Indonesia (BPS) — Gross Regional Domestic Product at current market prices by province, 2024, Table 1 of "PDRB Provinsi-Provinsi di Indonesia menurut Lapangan Usaha 2020–2024" (March 2025). The 2024 figure is very preliminary. Values use the current 38-province boundaries: Papua 85.9, Papua Selatan 33.4, Papua Tengah 174.9, Papua Pegunungan 26.6, Papua Barat 76.2 and Papua Barat Daya 37.0 billion rupiah. <a href="https://www.bps.go.id/">bps.go.id</a></dd>
      <dt>Density, 2025</dt><dd>Derived, not published: the 2025 population (Kemendagri/Dukcapil) divided by the land area (Badan Informasi Geospasial, via Kepmendagri No 300.2.2-2138/2025). The national density is the total population over the total land area (150.8/km²).</dd>
      <dt>National figure beside a province</dt><dd>The 38 provinces themselves: population is their sum (284,973,643); GRDP is their sum too (Rp 22,020.6 billion); poverty, unemployment and HDI are population-weighted means of the provincial values; density is the total population over the total land area. They are labelled as such wherever shown — they are not the official BPS national figure.</dd>
      <dt>Retrieved</dt><dd>2026-11-29, from the sources above. Every province has all six values; there are no gaps to fill.</dd>
    </dl>

    <div class="section-head" style="margin-top:22px"><h2>Indicators by topic</h2></div>
    <ul class="tight">${topicCounts}</ul>

    <div class="section-head" style="margin-top:22px"><h2>Full source list</h2><p>Every indicator, its World Bank code, and the years it covers.</p></div>
    <div class="table-wrap"><table class="data">
      <thead><tr><th scope="col">Indicator</th><th scope="col">Topic</th><th scope="col">World Bank code</th><th scope="col" class="num">Years</th><th scope="col" class="num">Points</th><th scope="col">Unit</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <p style="font-size:0.85rem;color:var(--ink-faint);margin-top:8px">To re-fetch any indicator: https://api.worldbank.org/v2/country/IDN/indicator/&lt;code&gt;?format=json — the code is the one in the table.</p>

    <div class="section-head" style="margin-top:22px"><h2>Limits</h2></div>
    <ul class="tight">
      <li>All figures are the World Bank's rendering of Indonesia's statistics. The Bank revises its series; a figure here is the value as retrieved on ${META.retrieved}.</li>
      <li>Modelled estimates (unemployment, maternal mortality) are labelled as such on their charts.</li>
      <li>Provincial figures come from BPS, Kemendagri and BIG, not the World Bank, and cover 2024–2025 only — there is no twenty-year provincial history on this site. The national figures shown beside a province are the 38 provinces themselves (population and GRDP summed; rates population-weighted; density total population over total area), not the official BPS national figure.</li>
      <li>Figures are shown in English with the source's own English indicator names, so any reader can re-fetch them.</li>
    </ul>
  </div></section>`;
}
