// main.js — the router. The site is a single page whose views are hash
// routes, so every section is reached by a link and the back button works:
//   #/            dashboard (Province Atlas hero)
//   #/provinces   the Province Atlas: all 38 provinces
//   #/<topic>     a topic page (population, economy, labour, poverty,
//                 health, education, energy, technology, trade)
//   #/explorer    the Data Explorer
//   #/methods     Methodology & sources
//   #/about       About Tala & glossary
// After each render it wires that page's controls and the chart tooltips.

import { TOPICS } from './lib/store.js';
import { attachTooltips } from './lib/charts.js';
import { renderHome, wireHome } from './pages/home.js';
import { renderProvinces, wireProvinces } from './pages/provinces.js';
import { renderTopic, wireTopic } from './pages/topic.js';
import { renderExplorer, wireExplorer } from './pages/explorer.js';
import { renderMethods } from './pages/methods.js';
import { renderAbout } from './pages/about.js';

const app = document.getElementById('app');
const TOPIC_IDS = new Set(TOPICS.map((t) => t.id));

function route() {
  const hash = (location.hash || '#/').replace(/^#\/?/, '');
  const [page] = hash.split('?');
  return page || '';
}

function render() {
  const page = route();
  let html = '';
  let title = 'Tala — Indonesia in Numbers';
  let wire = null;
  if (page === '') {
    html = renderHome();
    wire = () => wireHome(render);
  } else if (page === 'provinces') {
    html = renderProvinces();
    title = 'The provinces — Tala';
    wire = () => wireProvinces(render);
  } else if (TOPIC_IDS.has(page)) {
    html = renderTopic(page);
    title = `${TOPICS.find((t) => t.id === page).name} — Tala`;
    wire = () => wireTopic(page, render);
  } else if (page === 'explorer') {
    html = renderExplorer();
    title = 'Data Explorer — Tala';
    wire = () => wireExplorer(render);
  } else if (page === 'methods') {
    html = renderMethods();
    title = 'Methodology & sources — Tala';
  } else if (page === 'about') {
    html = renderAbout();
    title = 'About Tala — Indonesia in Numbers';
  } else {
    html = `<section class="section"><div class="wrap"><div class="empty">That page does not exist. <a href="#/">Back to the dashboard</a>.</div></div></section>`;
    title = 'Not found — Tala';
  }
  document.title = title;
  app.innerHTML = html;
  attachTooltips(app);
  if (wire) wire();
  // Mark the one nav link whose href matches this route as active.
  document.querySelectorAll('.main-nav a').forEach((a) => {
    const r = (a.getAttribute('href') || '').replace(/^#\/?/, '');
    a.classList.toggle('active', r === page);
  });
  window.scrollTo({ top: 0 });
}

window.addEventListener('hashchange', render);
render();
