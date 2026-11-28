// pages/about.js — About Tala, and a glossary of the terms the site uses.
// The glossary is the plain-language companion to the Methodology page.

export function renderAbout() {
  return `
  <section class="section"><div class="wrap">
    <p style="font-size:0.85rem;color:var(--ink-faint);margin-bottom:4px"><a href="#/">Dashboard</a> / About</p>
    <h1>About Tala</h1>
    <p class="lede" style="max-width:760px">Tala is an independent reading of Indonesia's official statistics, built for one purpose: to let anyone find a real figure, see where it came from, and watch it move over twenty years.</p>
    <p style="max-width:760px">The name is the Indonesian word for counting and measuring. The site is original throughout — its design, its text, its charts — and it copies no statistical office's brand, text or images. Only the figures themselves come from elsewhere: national figures from the World Bank's World Development Indicators, provincial figures from BPS, Kemendagri and BIG, and every one of them is attributed on the page where it appears.</p>
    <p style="max-width:760px">Tala is a static site: it runs entirely from its own files, makes no network request, and works offline in a desktop browser and on a phone. Its charts are drawn by its own small SVG library; its data is two files, <code>app/data/stats.js</code> and <code>app/data/provinces.js</code>, that anyone can open and check against the source.</p>

    <div class="section-head" style="margin-top:22px"><h2>Glossary</h2><p>Terms as the site uses them.</p></div>
    <dl class="glossary">
      <dt>GDP</dt><dd>The value of everything produced in the country in a year. Shown in current US dollars; growth is the real (inflation-adjusted) change.</dd>
      <dt>GDP per capita</dt><dd>GDP divided by the population — a rough average of output per person, not what a typical person earns.</dd>
      <dt>Inflation (CPI)</dt><dd>How much more a basket of consumer goods and services costs than a year earlier.</dd>
      <dt>Labour force participation</dt><dd>The share of people aged 15 and over who are working or looking for work.</dd>
      <dt>Unemployment rate</dt><dd>The share of the labour force without work but available for and seeking it. The youth rate covers ages 15–24 only.</dd>
      <dt>Poverty headcount</dt><dd>The share of the population living below a line — $3.00 a day, or $4.20 a day, at 2021 purchasing-power parity.</dd>
      <dt>Gini index</dt><dd>A measure of inequality from 0 (everyone has the same) to 100 (one person has everything).</dd>
      <dt>Life expectancy at birth</dt><dd>How long a newborn would live if today's death rates at each age stayed the same.</dd>
      <dt>Infant mortality / under-5 mortality</dt><dd>Deaths before age one (or five) per 1,000 live births.</dd>
      <dt>Maternal mortality ratio</dt><dd>Deaths from pregnancy-related causes per 100,000 live births; a modelled estimate.</dd>
      <dt>Current account balance</dt><dd>Exports minus imports of goods, services and income, plus transfers — a negative number is a deficit.</dd>
      <dt>PM2.5</dt><dd>Fine airborne particles (2.5 micrometres or smaller), the main measure of air pollution; the figure is the population's mean annual exposure.</dd>
      <dt>CO2e per capita</dt><dd>Carbon-dioxide-equivalent emissions per person, excluding land use and forestry.</dd>
      <dt>Open unemployment rate (TPT)</dt><dd>Indonesia's headline unemployment measure (Tingkat Pengangguran Terbuka): the share of the labour force without work but available for and seeking it. Shown for the provinces from BPS, August 2024.</dd>
      <dt>Human Development Index (IPM)</dt><dd>A 0–100 summary of health, education and living standards (Indeks Pembangunan Manusia). Shown for the provinces from BPS, 2024.</dd>
      <dt>GRDP (PDB)</dt><dd>Gross Regional Domestic Product — the value of everything produced in a province in a year, at current market prices. Shown for the provinces from BPS, 2024 (very preliminary), in billion rupiah.</dd>
      <dt>Population density</dt><dd>People per square kilometre of land. Shown for the provinces as a derived figure: the 2025 population divided by the land area (Badan Informasi Geospasial).</dd>
      <dt>Dependency ratio</dt><dd>People under 15 or over 64 per 100 people of working age (15–64).</dd>
      <dt>Net enrolment</dt><dd>The share of children of the official school age for a level who are actually enrolled at that level.</dd>
    </dl>
    <p style="margin-top:18px"><a href="#/methods">Methodology &amp; sources →</a> · <a href="#/explorer">Data Explorer →</a></p>
  </div></section>`;
}
