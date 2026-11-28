// Tala — Indonesia in Numbers. The provinces behind the national figures.
//
// All 38 provinces, six indicators each, read from the official Indonesian
// sources below on 2026-11-29 and generated here from tools/provinces2024v3.json
// (never retyped). No figure is estimated or filled in: every province has all
// six values. Population sums to 284,973,643 and GRDP sums to 22,020.6 billion
// rupiah — the totals from the same sources. Density is the 2025 population
// divided by the land area, computed, not published.
//
// One province: { name, pop2025, povertySep2024, tptAug2024, hdi2024, grdp2024, areaKm2, density2025 }.
//   pop2025         people, 2025 — Kemendagri (Dukcapil).
//   povertySep2024  % of population below the poverty line, Sep 2024 — BPS.
//   tptAug2024      open unemployment rate (TPT), %, Aug 2024 — BPS.
//   hdi2024         Human Development Index (IPM), 0–100, 2024 — BPS.
//   grdp2024        Gross Regional Domestic Product (PDRB) at current market
//                   prices, billion rupiah, 2024 (very preliminary) — BPS.
//   areaKm2         land area, km² — Badan Informasi Geospasial, via Kepmendagri.
//   density2025     people per km², derived = pop2025 / areaKm2.

export const PROVINCE_SOURCES = {
  population: { label: 'Kemendagri (Dukcapil), 2025', detail: 'Ministry of Home Affairs, Directorate General of Population and Civil Registration — population by province, 2025, Kepmendagri No 300.2.2-2138/2025.', url: 'https://www.dukcapil.kemendagri.go.id/' },
  poverty: { label: 'BPS, Sep 2024', detail: 'Statistics Indonesia (BPS) — poverty rate by province, September 2024, via the BAPPENAS SIMREG regional database.', url: 'https://simreg.bappenas.go.id/' },
  unemployment: { label: 'BPS, Aug 2024', detail: 'Statistics Indonesia (BPS) — open unemployment rate (TPT) by province, August 2024, via the BAPPENAS SIMREG regional database.', url: 'https://simreg.bappenas.go.id/' },
  hdi: { label: 'BPS, 2024', detail: 'Statistics Indonesia (BPS) — Human Development Index (IPM) by province, 2024, published through OpenData Aceh.', url: 'https://data.acehprov.go.id/' },
  grdp: { label: 'BPS, 2024', detail: 'Statistics Indonesia (BPS) — Gross Regional Domestic Product (PDRB) at current market prices by province, 2024, Table 1 of "PDRB Provinsi-Provinsi di Indonesia menurut Lapangan Usaha 2020–2024" (March 2025). The 2024 figure is very preliminary. Values use the current 38-province boundaries: Papua 85.9, Papua Selatan 33.4, Papua Tengah 174.9, Papua Pegunungan 26.6, Papua Barat 76.2 and Papua Barat Daya 37.0 billion rupiah.', url: 'https://www.bps.go.id/' },
  density: { label: 'Derived, 2025', detail: 'Population density — the 2025 population (Kemendagri/Dukcapil) divided by the land area (Badan Informasi Geospasial, via Kepmendagri No 300.2.2-2138/2025). Derived, not an official BPS figure.', url: 'https://www.dukcapil.kemendagri.go.id/' },
};

export const PROVINCES = [
  { name: "Aceh", pop2025: 5623479, povertySep2024: 12.64, tptAug2024: 5.75, hdi2024: 75.36, grdp2024: 243.202, areaKm2: 56835.019, density2025: 98.9 },
  { name: "Sumatera Utara", pop2025: 15640905, povertySep2024: 7.19, tptAug2024: 5.6, hdi2024: 75.76, grdp2024: 1146.92, areaKm2: 72437.755, density2025: 215.9 },
  { name: "Sumatera Barat", pop2025: 5820359, povertySep2024: 5.42, tptAug2024: 5.75, hdi2024: 76.43, grdp2024: 332.936, areaKm2: 42107.674, density2025: 138.2 },
  { name: "Riau", pop2025: 7099297, povertySep2024: 6.36, tptAug2024: 3.7, hdi2024: 75.67, grdp2024: 1112.482, areaKm2: 89900.78, density2025: 79 },
  { name: "Jambi", pop2025: 3834439, povertySep2024: 7.26, tptAug2024: 4.48, hdi2024: 74.36, grdp2024: 322.976, areaKm2: 49023.037, density2025: 78.2 },
  { name: "Sumatera Selatan", pop2025: 9064690, povertySep2024: 10.51, tptAug2024: 3.86, hdi2024: 73.84, grdp2024: 663.962, areaKm2: 86771.918, density2025: 104.5 },
  { name: "Bengkulu", pop2025: 2127957, povertySep2024: 12.52, tptAug2024: 3.11, hdi2024: 74.91, grdp2024: 103.992, areaKm2: 20122.21, density2025: 105.8 },
  { name: "Lampung", pop2025: 9144263, povertySep2024: 10.62, tptAug2024: 4.19, hdi2024: 73.13, grdp2024: 483.883, areaKm2: 33570.758, density2025: 272.4 },
  { name: "Kepulauan Bangka Belitung", pop2025: 1549562, povertySep2024: 5.08, tptAug2024: 4.63, hdi2024: 74.55, grdp2024: 107.505, areaKm2: 16670.225, density2025: 93 },
  { name: "Kepulauan Riau", pop2025: 2271890, povertySep2024: 4.78, tptAug2024: 6.39, hdi2024: 79.89, grdp2024: 352.436, areaKm2: 8170.375, density2025: 278.1 },
  { name: "DKI Jakarta", pop2025: 11038216, povertySep2024: 4.14, tptAug2024: 6.21, hdi2024: 84.15, grdp2024: 3679.359, areaKm2: 661.53, density2025: 16685.9 },
  { name: "Jawa Barat", pop2025: 51316378, povertySep2024: 7.08, tptAug2024: 6.75, hdi2024: 74.92, grdp2024: 2823.339, areaKm2: 37053.331, density2025: 1384.9 },
  { name: "Jawa Tengah", pop2025: 38430645, povertySep2024: 9.58, tptAug2024: 4.78, hdi2024: 73.87, grdp2024: 1817.777, areaKm2: 34347.428, density2025: 1118.9 },
  { name: "DI Yogyakarta", pop2025: 3743365, povertySep2024: 10.4, tptAug2024: 3.48, hdi2024: 81.62, grdp2024: 193.515, areaKm2: 3170.363, density2025: 1180.7 },
  { name: "Jawa Timur", pop2025: 41919906, povertySep2024: 9.56, tptAug2024: 4.19, hdi2024: 75.35, grdp2024: 3168.296, areaKm2: 48055.876, density2025: 872.3 },
  { name: "Banten", pop2025: 12881374, povertySep2024: 5.7, tptAug2024: 6.68, hdi2024: 76.35, grdp2024: 873.626, areaKm2: 9355.763, density2025: 1376.8 },
  { name: "Bali", pop2025: 4375263, povertySep2024: 3.8, tptAug2024: 1.79, hdi2024: 78.63, grdp2024: 298.442, areaKm2: 5582.827, density2025: 783.7 },
  { name: "Nusa Tenggara Barat", pop2025: 5751295, povertySep2024: 11.91, tptAug2024: 2.73, hdi2024: 73.1, grdp2024: 182.265, areaKm2: 19631.991, density2025: 293 },
  { name: "Nusa Tenggara Timur", pop2025: 5700772, povertySep2024: 19.02, tptAug2024: 3.02, hdi2024: 69.14, grdp2024: 137.282, areaKm2: 46378.105, density2025: 122.9 },
  { name: "Kalimantan Barat", pop2025: 5646268, povertySep2024: 6.25, tptAug2024: 4.86, hdi2024: 71.19, grdp2024: 300.167, areaKm2: 147018.063, density2025: 38.4 },
  { name: "Kalimantan Tengah", pop2025: 2825290, povertySep2024: 5.26, tptAug2024: 4.01, hdi2024: 74.28, grdp2024: 222.865, areaKm2: 153430.363, density2025: 18.4 },
  { name: "Kalimantan Selatan", pop2025: 4305281, povertySep2024: 4.02, tptAug2024: 4.2, hdi2024: 75.19, grdp2024: 286.819, areaKm2: 37125.426, density2025: 116 },
  { name: "Kalimantan Timur", pop2025: 4123303, povertySep2024: 5.51, tptAug2024: 5.14, hdi2024: 78.79, grdp2024: 858.431, areaKm2: 126951.758, density2025: 32.5 },
  { name: "Kalimantan Utara", pop2025: 770627, povertySep2024: 5.38, tptAug2024: 3.9, hdi2024: 73.41, grdp2024: 146.793, areaKm2: 69900.886, density2025: 11 },
  { name: "Sulawesi Utara", pop2025: 2645291, povertySep2024: 6.7, tptAug2024: 5.85, hdi2024: 75.68, grdp2024: 187.374, areaKm2: 14488.429, density2025: 182.6 },
  { name: "Sulawesi Tengah", pop2025: 3219494, povertySep2024: 11.04, tptAug2024: 2.94, hdi2024: 72.24, grdp2024: 376.95, areaKm2: 61496.983, density2025: 52.4 },
  { name: "Sulawesi Selatan", pop2025: 9528276, povertySep2024: 7.77, tptAug2024: 4.19, hdi2024: 75.18, grdp2024: 696.253, areaKm2: 45323.975, density2025: 210.2 },
  { name: "Sulawesi Tenggara", pop2025: 2824589, povertySep2024: 10.63, tptAug2024: 3.09, hdi2024: 73.62, grdp2024: 189.482, areaKm2: 36139.303, density2025: 78.2 },
  { name: "Gorontalo", pop2025: 1250960, povertySep2024: 13.87, tptAug2024: 3.13, hdi2024: 72.01, grdp2024: 54.555, areaKm2: 12024.982, density2025: 104 },
  { name: "Sulawesi Barat", pop2025: 1466741, povertySep2024: 10.71, tptAug2024: 2.68, hdi2024: 70.46, grdp2024: 64.215, areaKm2: 16590.667, density2025: 88.4 },
  { name: "Maluku", pop2025: 1935586, povertySep2024: 15.78, tptAug2024: 6.11, hdi2024: 73.4, grdp2024: 62.646, areaKm2: 46133.832, density2025: 42 },
  { name: "Maluku Utara", pop2025: 1394231, povertySep2024: 6.03, tptAug2024: 4.03, hdi2024: 71.84, grdp2024: 95.788, areaKm2: 31465.977, density2025: 44.3 },
  { name: "Papua Barat", pop2025: 576255, povertySep2024: 21.09, tptAug2024: 4.13, hdi2024: 67.69, grdp2024: 76.177, areaKm2: 60308.59, density2025: 9.6 },
  { name: "Papua Barat Daya", pop2025: 623186, povertySep2024: 16.95, tptAug2024: 6.48, hdi2024: 69.65, grdp2024: 37.04, areaKm2: 39103.058, density2025: 15.9 },
  { name: "Papua", pop2025: 1102360, povertySep2024: 18.09, tptAug2024: 6.48, hdi2024: 73.83, grdp2024: 85.914, areaKm2: 81383.315, density2025: 13.5 },
  { name: "Papua Selatan", pop2025: 562220, povertySep2024: 19.35, tptAug2024: 4.05, hdi2024: 68.86, grdp2024: 33.383, areaKm2: 117858.969, density2025: 4.8 },
  { name: "Papua Tengah", pop2025: 1369112, povertySep2024: 27.6, tptAug2024: 2.75, hdi2024: 60.25, grdp2024: 174.943, areaKm2: 61079.587, density2025: 22.4 },
  { name: "Papua Pegunungan", pop2025: 1470518, povertySep2024: 29.66, tptAug2024: 1.32, hdi2024: 54.43, grdp2024: 26.561, areaKm2: 52508.656, density2025: 28 },
];
