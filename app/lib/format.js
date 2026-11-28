// lib/format.js — every number the site shows passes through here, so a
// figure is always formatted the same way wherever it appears.

const nfInt = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
const nf1 = new Intl.NumberFormat('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const nf2 = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** 283487931 -> "283.5M"; 4925.44 -> "4,925.44". Chooses the compact form. */
export function fmtValue(v, unit) {
  if (v === null || v === undefined || Number.isNaN(v)) return '—';
  if (unit === 'people') return fmtPeople(v);
  if (unit === 'US$ billion') {
    if (Math.abs(v) >= 1000) return '$' + (v / 1000).toFixed(2) + 'T';
    return '$' + nf2.format(v) + 'B';
  }
  if (unit === 'US$') return '$' + nf2.format(v);
  if (unit === '% of population' || unit === '% per year' || unit === '% of GDP' || unit === '% of labour force' || unit === '% of labour force ages 15–24' || unit === '% of population ages 15+' || unit === '% net' || unit === '% of final energy consumption' || unit === '% of land area' || unit === '% of working-age population') {
    return nf2.format(v) + '%';
  }
  if (unit === 'index (0–100)') return nf1.format(v);
  if (unit === 'years') return nf2.format(v);
  if (unit === 'births per woman') return nf2.format(v);
  if (unit === 'per 1,000 live births') return nf1.format(v);
  if (unit === 'per 100,000 live births') return nfInt.format(v);
  if (unit === 'per 1,000 people') return nf2.format(v);
  if (unit === 'per 100 people') return nf2.format(v);
  if (unit === 't CO2e per person') return nf2.format(v);
  if (unit === 'µg/m³, mean annual exposure') return nf1.format(v);
  return nf2.format(v);
}

/** 283487931 -> "283.5M"; 10808600 -> "10.8M"; 9488320 -> "9.49M". */
export function fmtPeople(v) {
  if (v === null || v === undefined || Number.isNaN(v)) return '—';
  const abs = Math.abs(v);
  if (abs >= 1e9) return (v / 1e9).toFixed(2).replace(/\.?0+$/, '') + 'B';
  if (abs >= 1e6) return (v / 1e6).toFixed(2).replace(/\.?0+$/, '') + 'M';
  if (abs >= 1e3) return (v / 1e3).toFixed(1).replace(/\.0$/, '') + 'K';
  return nfInt.format(v);
}

/** A full count with thousands separators: 283487931 -> "283,487,931". */
export function fmtFull(v) {
  if (v === null || v === undefined || Number.isNaN(v)) return '—';
  return nfInt.format(v);
}

/** Change between the last two points, in points and in percent. */
export function changeOf(series) {
  if (!series || series.length < 2) return null;
  const [y1, v1] = series[series.length - 2];
  const [y2, v2] = series[series.length - 1];
  if (v1 === 0) return null;
  return { fromYear: y1, toYear: y2, points: v2 - v1, pct: ((v2 - v1) / Math.abs(v1)) * 100 };
}

/** A short "+1.2 pp" / "-0.8%" style delta label for a KPI card. */
export function deltaLabel(ind, ch) {
  if (!ch) return '';
  const unit = ind.unit;
  const isPct = unit.includes('%');
  const pts = isPct ? ch.points : ch.points;
  const sign = pts > 0 ? '+' : '';
  if (isPct) return `${sign}${pts.toFixed(2)} pp vs ${ch.fromYear}`;
  if (unit === 'people') return `${sign}${fmtPeople(pts)} vs ${ch.fromYear}`;
  if (unit === 'US$ billion') return `${sign}$${Math.abs(pts).toFixed(2)}B vs ${ch.fromYear}`;
  return `${sign}${pts.toFixed(2)} vs ${ch.fromYear}`;
}

/** "up" / "down" / "flat" for the delta's direction. */
export function deltaDir(ch) {
  if (!ch) return 'flat';
  if (Math.abs(ch.points) < 1e-9) return 'flat';
  return ch.points > 0 ? 'up' : 'down';
}
