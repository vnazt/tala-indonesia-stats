// lib/charts.js — the site's own SVG chart library. No framework, no CDN:
// every chart is a plain SVG string, responsive through a viewBox, with a
// readable axis, a <title> on each point, and a pointer tooltip wired by
// attachTooltips(). All numbers come from app/data/stats.js.

const C = {
  indigo: '#1e2a4a',
  indigoDeep: '#141d33',
  terra: '#c75b39',
  coral: '#b4442c',
  slate: '#5b606b',
  grid: '#e7e2d6',
  female: '#1e2a4a',
  male: '#c75b39',
};

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Round ticks: 5 steps between min and max, on round numbers. */
export function niceTicks(min, max, count = 5) {
  if (min === max) { min -= 1; max += 1; }
  const span = max - min;
  const step0 = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step0)));
  const norm = step0 / mag;
  const step = (norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10) * mag;
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const out = [];
  for (let v = lo; v <= hi + step * 0.5; v += step) out.push(v);
  return out;
}

function fmtTick(v) {
  const a = Math.abs(v);
  if (a >= 1e9) return (v / 1e9).toFixed(1).replace(/\.0$/, '') + 'B';
  if (a >= 1e6) return (v / 1e6).toFixed(1).replace(/\.0$/, '') + 'M';
  if (a >= 1e3) return (v / 1e3).toFixed(1).replace(/\.0$/, '') + 'K';
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(1);
}

function axes(x0, y0, x1, y1, ticks, yMin, yMax, xLabels, opts) {
  // ticks: [{v, y}], xLabels: [{x, text}]
  let s = '';
  for (const t of ticks) {
    s += `<line x1="${x0}" y1="${t.y}" x2="${x1}" y2="${t.y}" stroke="${C.grid}" stroke-width="1"/>`;
    s += `<text x="${x0 - 6}" y="${t.y + 4}" text-anchor="end" font-size="11" fill="${C.slate}">${esc(fmtTick(t.v))}</text>`;
  }
  for (const l of xLabels) {
    s += `<text x="${l.x}" y="${y1 + 16}" text-anchor="middle" font-size="11" fill="${C.slate}">${esc(l.text)}</text>`;
  }
  s += `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1}" stroke="#c9c2b2" stroke-width="1"/>`;
  s += `<line x1="${x0}" y1="${y1}" x2="${x1}" y2="${y1}" stroke="#c9c2b2" stroke-width="1"/>`;
  return s;
}

/** A line chart. series: [[year, value], ...]. opts: {color, area, height, yFmt}. */
export function lineChart(series, opts = {}) {
  const W = 640, H = opts.height || 260;
  const padL = 52, padR = 14, padT = 12, padB = 30;
  const color = opts.color || C.indigo;
  const vals = series.map(([, v]) => v);
  const years = series.map(([y]) => y);
  let yMin = Math.min(...vals), yMax = Math.max(...vals);
  if (yMin > 0 && (yMax - yMin) / Math.max(Math.abs(yMax), 1) < 0.25) yMin = Math.min(0, yMin - (yMax - yMin) * 0.2);
  else yMin = Math.min(0, yMin);
  const ticks = niceTicks(yMin, yMax, 4);
  const tMin = ticks[0], tMax = ticks[ticks.length - 1];
  const X = (y) => padL + ((y - years[0]) / Math.max(1, years[years.length - 1] - years[0])) * (W - padL - padR);
  const Y = (v) => padT + (1 - (v - tMin) / (tMax - tMin)) * (H - padT - padB);
  const pts = series.map(([y, v]) => [X(y), Y(v), y, v]);
  const path = pts.map(([x, y], i) => (i === 0 ? `M${x.toFixed(1)},${y.toFixed(1)}` : `L${x.toFixed(1)},${y.toFixed(1)}`)).join(' ');
  const area = opts.area === false ? '' : `<path d="${path} L${pts[pts.length - 1][0].toFixed(1)},${Y(tMin).toFixed(1)} L${pts[0][0].toFixed(1)},${Y(tMin).toFixed(1)} Z" fill="${color}" opacity="0.10"/>`;
  const xLabels = [];
  const step = Math.ceil(series.length / 7);
  series.forEach(([y], i) => { if (i % step === 0 || i === series.length - 1) xLabels.push({ x: X(y), text: String(y) }); });
  const tickEls = ticks.map((v) => ({ v, y: Y(v) }));
  const circles = pts.map(([x, y, yr, v]) =>
    `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.2" fill="${color}" stroke="#fff" stroke-width="1.2"><title>${yr}: ${esc(opts.yFmt ? opts.yFmt(v) : String(v))}</title></circle>`).join('');
  const pointsJson = esc(JSON.stringify(series.map(([y, v]) => ({ x: X(y), y: Y(v), label: `${y}: ${opts.yFmt ? opts.yFmt(v) : v}` }))));
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.aria || 'Line chart')}" data-points="${pointsJson}" data-tip="1" style="width:100%;height:auto;display:block">
    ${axes(padL, padT, W - padR, H - padB, tickEls, tMin, tMax, xLabels, opts)}
    ${area}<path d="${path}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
    ${circles}
    <g class="tip" visibility="hidden"><rect rx="6" fill="#1a1d26" opacity="0.92"/><text fill="#fff" font-size="12" font-weight="600"></text></g>
  </svg>`;
}

/** A vertical bar chart. series: [[year, value], ...]. */
export function barChart(series, opts = {}) {
  const W = 640, H = opts.height || 260;
  const padL = 52, padR = 14, padT = 12, padB = 30;
  const color = opts.color || C.indigo;
  const vals = series.map(([, v]) => v);
  const years = series.map(([y]) => y);
  const yMin = Math.min(0, ...vals), yMax = Math.max(...vals);
  const ticks = niceTicks(yMin, yMax, 4);
  const tMin = ticks[0], tMax = ticks[ticks.length - 1];
  const n = series.length;
  const slot = (W - padL - padR) / n;
  const bw = Math.min(34, slot * 0.62);
  const X = (i) => padL + i * slot + (slot - bw) / 2;
  const Y = (v) => padT + (1 - (v - tMin) / (tMax - tMin)) * (H - padT - padB);
  const zeroY = Y(0);
  const bars = series.map(([y, v], i) => {
    const top = Math.min(Y(v), zeroY), h = Math.max(1, Math.abs(Y(v) - zeroY));
    const fill = v < 0 ? C.coral : color;
    return `<rect x="${X(i).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="2" fill="${fill}"><title>${y}: ${esc(opts.yFmt ? opts.yFmt(v) : String(v))}</title></rect>`;
  }).join('');
  const xLabels = [];
  const step = Math.ceil(n / 8);
  series.forEach(([y], i) => { if (i % step === 0 || i === n - 1) xLabels.push({ x: padL + i * slot + slot / 2, text: String(y) }); });
  const tickEls = ticks.map((v) => ({ v, y: Y(v) }));
  const pointsJson = esc(JSON.stringify(series.map(([y, v], i) => ({ x: padL + i * slot + slot / 2, y: Y(v), label: `${y}: ${opts.yFmt ? opts.yFmt(v) : v}` }))));
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.aria || 'Bar chart')}" data-points="${pointsJson}" data-tip="1" style="width:100%;height:auto;display:block">
    ${axes(padL, padT, W - padR, H - padB, tickEls, tMin, tMax, xLabels, opts)}
    ${bars}
    <g class="tip" visibility="hidden"><rect rx="6" fill="#1a1d26" opacity="0.92"/><text fill="#fff" font-size="12" font-weight="600"></text></g>
  </svg>`;
}

/** A horizontal bar chart for ranked lists (provinces). rows: [{label, value}, ...],
 *  already in the order to draw, first row on top. opts: {color, rowH, height,
 *  labelWidth, yFmt, aria, highlightFirst}. */
export function hBarChart(rows, opts = {}) {
  const W = 640;
  const rowH = opts.rowH || 24;
  const H = opts.height || (rows.length * rowH + 36);
  const padL = opts.labelWidth || 168, padR = 58, padT = 8, padB = 28;
  const color = opts.color || C.indigo;
  const maxV = Math.max(...rows.map((r) => r.value), 0);
  const ticks = niceTicks(0, maxV, 4);
  const tMax = ticks[ticks.length - 1] || 1;
  const X = (v) => (v / tMax) * (W - padL - padR);
  const barH = Math.min(15, rowH * 0.62);
  const bars = rows.map((r, i) => {
    const y = padT + i * rowH + (rowH - barH) / 2;
    const fill = opts.highlightFirst && i === 0 ? C.terra : color;
    const label = opts.yFmt ? opts.yFmt(r.value) : String(r.value);
    return `<text x="${padL - 8}" y="${(y + barH / 2 + 4).toFixed(1)}" text-anchor="end" font-size="11.5" fill="#1a1d26">${esc(r.label)}</text>
    <rect x="${padL}" y="${y.toFixed(1)}" width="${Math.max(1, X(r.value)).toFixed(1)}" height="${barH.toFixed(1)}" rx="2" fill="${fill}"><title>${esc(r.label)}: ${esc(label)}</title></rect>
    <text x="${(padL + X(r.value) + 6).toFixed(1)}" y="${(y + barH / 2 + 4).toFixed(1)}" font-size="11.5" font-weight="600" fill="#1a1d26">${esc(label)}</text>`;
  }).join('');
  const axis = ticks.map((v) => {
    const x = padL + X(v);
    return `<line x1="${x.toFixed(1)}" y1="${padT}" x2="${x.toFixed(1)}" y2="${(H - padB).toFixed(1)}" stroke="${C.grid}" stroke-width="1"/>
    <text x="${x.toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="${C.slate}">${esc(fmtTick(v))}</text>`;
  }).join('');
  const pointsJson = esc(JSON.stringify(rows.map((r, i) => ({ x: padL + X(r.value), y: padT + i * rowH + rowH / 2, label: `${r.label}: ${opts.yFmt ? opts.yFmt(r.value) : r.value}` }))));
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.aria || 'Horizontal bar chart')}" data-points="${pointsJson}" data-tip="1" style="width:100%;height:auto;display:block">
    ${axis}
    ${bars}
    <g class="tip" visibility="hidden"><rect rx="6" fill="#1a1d26" opacity="0.92"/><text fill="#fff" font-size="12" font-weight="600"></text></g>
  </svg>`;
}

/** A donut. parts: [{label, value, color}]. Shows the first part's share big. */
export function donutChart(parts, opts = {}) {
  const W = 300, H = 220;
  const total = parts.reduce((s, p) => s + p.value, 0);
  const cx = 110, cy = 110, r = 82, rIn = 52;
  let a0 = -Math.PI / 2;
  const arcs = parts.map((p) => {
    const frac = total === 0 ? 0 : p.value / total;
    const a1 = a0 + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + rIn * Math.cos(a1), yi1 = cy + rIn * Math.sin(a1);
    const xi0 = cx + rIn * Math.cos(a0), yi0 = cy + rIn * Math.sin(a0);
    const d = `M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${xi1.toFixed(1)},${yi1.toFixed(1)} A${rIn},${rIn} 0 ${large} 0 ${xi0.toFixed(1)},${yi0.toFixed(1)} Z`;
    a0 = a1;
    return `<path d="${d}" fill="${p.color}"><title>${esc(p.label)}: ${esc(opts.yFmt ? opts.yFmt(p.value) : String(p.value))} (${(frac * 100).toFixed(1)}%)</title></path>`;
  }).join('');
  const main = parts[0];
  const legend = parts.map((p) => `<div><span class="sw" style="background:${p.color}"></span>${esc(p.label)} — <b>${(p.value / total * 100).toFixed(1)}%</b></div>`).join('');
  return `<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.aria || 'Donut chart')}" style="width:220px;height:auto;flex:none">
      ${arcs}
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="700" fill="#1a1d26">${esc(opts.center || '')}</text>
      <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="${C.slate}">${esc(opts.centerSub || '')}</text>
    </svg>
    <div style="font-size:0.9rem;display:flex;flex-direction:column;gap:6px">${legend}</div>
  </div>`;
}

/** A population pyramid. groups: [{label, female, male}]. The age label sits
 *  in a centre gutter between the female bars (left) and male bars (right). */
export function pyramidChart(groups, opts = {}) {
  const W = 640, H = Math.max(300, groups.length * 22 + 44);
  const padL = 52, padR = 52, padT = 8, padB = 30;
  const mid = W / 2;
  const gutter = 26; // half-width of the centre gutter holding the age labels
  const maxV = Math.max(...groups.flatMap((g) => [g.female, g.male]));
  const half = (W - padL - padR) / 2 - gutter;
  const rowH = (H - padT - padB) / groups.length;
  const barH = Math.min(15, rowH * 0.68);
  const X = (v) => (v / maxV) * half;
  const rows = groups.map((g, i) => {
    const y = padT + i * rowH + (rowH - barH) / 2;
    return `<rect x="${(mid - gutter - X(g.female)).toFixed(1)}" y="${y.toFixed(1)}" width="${X(g.female).toFixed(1)}" height="${barH.toFixed(1)}" rx="2" fill="${C.female}"><title>${g.label} — female: ${g.female.toLocaleString('en-US')}</title></rect>
    <rect x="${(mid + gutter).toFixed(1)}" y="${y.toFixed(1)}" width="${X(g.male).toFixed(1)}" height="${barH.toFixed(1)}" rx="2" fill="${C.male}"><title>${g.label} — male: ${g.male.toLocaleString('en-US')}</title></rect>
    <text x="${mid}" y="${(y + barH / 2 + 4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${C.slate}">${esc(g.label)}</text>`;
  }).join('');
  const ticks = [0, 0.5, 1].map((f) => {
    const v = f * maxV;
    return `<text x="${(mid - gutter - X(v)).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="${C.slate}">${fmtTick(v)}</text>
    <text x="${(mid + gutter + X(v)).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="${C.slate}">${fmtTick(v)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.aria || 'Population pyramid, 2024')}" style="width:100%;height:auto;display:block">
    <line x1="${mid - gutter}" y1="${padT}" x2="${mid - gutter}" y2="${H - padB}" stroke="#c9c2b2" stroke-width="1"/>
    <line x1="${mid + gutter}" y1="${padT}" x2="${mid + gutter}" y2="${H - padB}" stroke="#c9c2b2" stroke-width="1"/>
    <text x="${mid - gutter - 8}" y="${padT + 2}" text-anchor="end" font-size="11.5" font-weight="700" fill="${C.female}">Female</text>
    <text x="${mid + gutter + 8}" y="${padT + 2}" text-anchor="start" font-size="11.5" font-weight="700" fill="${C.male}">Male</text>
    ${rows}
    ${ticks}
  </svg>`;
}

/** A tiny sparkline for KPI cards. series: [[year, value], ...]. */
export function sparkline(series, opts = {}) {
  const W = 220, H = 44;
  const vals = series.map(([, v]) => v);
  let yMin = Math.min(...vals), yMax = Math.max(...vals);
  if (yMin === yMax) { yMin -= 1; yMax += 1; }
  const X = (i) => 2 + (i / Math.max(1, series.length - 1)) * (W - 4);
  const Y = (v) => 3 + (1 - (v - yMin) / (yMax - yMin)) * (H - 6);
  const path = series.map(([, v], i) => (i === 0 ? `M${X(i).toFixed(1)},${Y(v).toFixed(1)}` : `L${X(i).toFixed(1)},${Y(v).toFixed(1)}`)).join(' ');
  const color = opts.color || C.indigo;
  const last = series[series.length - 1];
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" role="img" aria-label="Trend, latest ${last[0]}: ${last[1]}" style="width:100%;height:36px;display:block">
    <path d="${path}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${X(series.length - 1).toFixed(1)}" cy="${Y(last[1]).toFixed(1)}" r="3" fill="${color}"><title>${last[0]}: ${last[1]}</title></circle>
  </svg>`;
}

/**
 * Wire pointer tooltips on every svg[data-tip] under root. On pointer move
 * the nearest stored point is shown in a small dark label; on leave it
 * hides. Works with a mouse and with touch.
 */
export function attachTooltips(root) {
  const svgs = root.querySelectorAll('svg[data-tip]');
  svgs.forEach((svg) => {
    let pts = [];
    try { pts = JSON.parse(svg.getAttribute('data-points') || '[]'); } catch { pts = []; }
    if (!pts.length) return;
    const tip = svg.querySelector('.tip');
    if (!tip) return;
    const rect = tip.querySelector('rect');
    const text = tip.querySelector('text');
    const vb = svg.viewBox.baseVal;
    const show = (clientX, clientY) => {
      const r = svg.getBoundingClientRect();
      const sx = ((clientX - r.left) / r.width) * vb.width;
      const sy = ((clientY - r.top) / r.height) * vb.height;
      let best = pts[0], bd = Infinity;
      for (const p of pts) {
        const d = Math.abs(p.x - sx);
        if (d < bd) { bd = d; best = p; }
      }
      text.textContent = best.label;
      const tw = text.getComputedTextLength() + 16;
      const th = 22;
      let tx = Math.min(Math.max(best.x - tw / 2, 4), vb.width - tw - 4);
      let ty = Math.max(best.y - th - 8, 4);
      rect.setAttribute('x', tx);
      rect.setAttribute('y', ty);
      rect.setAttribute('width', tw);
      rect.setAttribute('height', th);
      text.setAttribute('x', tx + 8);
      text.setAttribute('y', ty + 15);
      tip.setAttribute('visibility', 'visible');
    };
    svg.addEventListener('pointermove', (e) => show(e.clientX, e.clientY));
    svg.addEventListener('pointerleave', () => tip.setAttribute('visibility', 'hidden'));
    svg.addEventListener('pointerdown', (e) => show(e.clientX, e.clientY));
  });
}
