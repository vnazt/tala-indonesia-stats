// Tala — Indonesia in Numbers. The provinces behind the national figures.
//
// All 38 provinces, four indicators each, read from the official Indonesian
// sources below on 2026-11-29 and written here by hand in a compact form.
// No figure is estimated or filled in: every province has all four values.
// Population sums to 284,973,643 — the national total from the same source.
//
// One province: { name, pop2025, povertySep2024, tptAug2024, hdi2024 }.
//   pop2025         people, 2025 — Kemendagri (Dukcapil).
//   povertySep2024  % of population below the poverty line, Sep 2024 — BPS.
//   tptAug2024      open unemployment rate (TPT), %, Aug 2024 — BPS.
//   hdi2024         Human Development Index (IPM), 0–100, 2024 — BPS.

export const PROVINCE_SOURCES = {
  population: { label: 'Kemendagri (Dukcapil), 2025', detail: 'Ministry of Home Affairs, Directorate General of Population and Civil Registration — population by province, 2025, Kepmendagri No 300.2.2-2138/2025.', url: 'https://www.dukcapil.kemendagri.go.id/' },
  poverty: { label: 'BPS, Sep 2024', detail: 'Statistics Indonesia (BPS) — poverty rate by province, September 2024, via the BAPPENAS SIMREG regional database.', url: 'https://simreg.bappenas.go.id/' },
  unemployment: { label: 'BPS, Aug 2024', detail: 'Statistics Indonesia (BPS) — open unemployment rate (TPT) by province, August 2024, via the BAPPENAS SIMREG regional database.', url: 'https://simreg.bappenas.go.id/' },
  hdi: { label: 'BPS, 2024', detail: 'Statistics Indonesia (BPS) — Human Development Index (IPM) by province, 2024, published through OpenData Aceh.', url: 'https://data.acehprov.go.id/' },
};

export const PROVINCES = [
  { name: "Aceh", pop2025: 5623479, povertySep2024: 12.64, tptAug2024: 5.75, hdi2024: 75.36 },
  { name: "Sumatera Utara", pop2025: 15640905, povertySep2024: 7.19, tptAug2024: 5.6, hdi2024: 75.76 },
  { name: "Sumatera Barat", pop2025: 5820359, povertySep2024: 5.42, tptAug2024: 5.75, hdi2024: 76.43 },
  { name: "Riau", pop2025: 7099297, povertySep2024: 6.36, tptAug2024: 3.7, hdi2024: 75.67 },
  { name: "Jambi", pop2025: 3834439, povertySep2024: 7.26, tptAug2024: 4.48, hdi2024: 74.36 },
  { name: "Sumatera Selatan", pop2025: 9064690, povertySep2024: 10.51, tptAug2024: 3.86, hdi2024: 73.84 },
  { name: "Bengkulu", pop2025: 2127957, povertySep2024: 12.52, tptAug2024: 3.11, hdi2024: 74.91 },
  { name: "Lampung", pop2025: 9144263, povertySep2024: 10.62, tptAug2024: 4.19, hdi2024: 73.13 },
  { name: "Kepulauan Bangka Belitung", pop2025: 1549562, povertySep2024: 5.08, tptAug2024: 4.63, hdi2024: 74.55 },
  { name: "Kepulauan Riau", pop2025: 2271890, povertySep2024: 4.78, tptAug2024: 6.39, hdi2024: 79.89 },
  { name: "DKI Jakarta", pop2025: 11038216, povertySep2024: 4.14, tptAug2024: 6.21, hdi2024: 84.15 },
  { name: "Jawa Barat", pop2025: 51316378, povertySep2024: 7.08, tptAug2024: 6.75, hdi2024: 74.92 },
  { name: "Jawa Tengah", pop2025: 38430645, povertySep2024: 9.58, tptAug2024: 4.78, hdi2024: 73.87 },
  { name: "DI Yogyakarta", pop2025: 3743365, povertySep2024: 10.4, tptAug2024: 3.48, hdi2024: 81.62 },
  { name: "Jawa Timur", pop2025: 41919906, povertySep2024: 9.56, tptAug2024: 4.19, hdi2024: 75.35 },
  { name: "Banten", pop2025: 12881374, povertySep2024: 5.7, tptAug2024: 6.68, hdi2024: 76.35 },
  { name: "Bali", pop2025: 4375263, povertySep2024: 3.8, tptAug2024: 1.79, hdi2024: 78.63 },
  { name: "Nusa Tenggara Barat", pop2025: 5751295, povertySep2024: 11.91, tptAug2024: 2.73, hdi2024: 73.1 },
  { name: "Nusa Tenggara Timur", pop2025: 5700772, povertySep2024: 19.02, tptAug2024: 3.02, hdi2024: 69.14 },
  { name: "Kalimantan Barat", pop2025: 5646268, povertySep2024: 6.25, tptAug2024: 4.86, hdi2024: 71.19 },
  { name: "Kalimantan Tengah", pop2025: 2825290, povertySep2024: 5.26, tptAug2024: 4.01, hdi2024: 74.28 },
  { name: "Kalimantan Selatan", pop2025: 4305281, povertySep2024: 4.02, tptAug2024: 4.2, hdi2024: 75.19 },
  { name: "Kalimantan Timur", pop2025: 4123303, povertySep2024: 5.51, tptAug2024: 5.14, hdi2024: 78.79 },
  { name: "Kalimantan Utara", pop2025: 770627, povertySep2024: 5.38, tptAug2024: 3.9, hdi2024: 73.41 },
  { name: "Sulawesi Utara", pop2025: 2645291, povertySep2024: 6.7, tptAug2024: 5.85, hdi2024: 75.68 },
  { name: "Sulawesi Tengah", pop2025: 3219494, povertySep2024: 11.04, tptAug2024: 2.94, hdi2024: 72.24 },
  { name: "Sulawesi Selatan", pop2025: 9528276, povertySep2024: 7.77, tptAug2024: 4.19, hdi2024: 75.18 },
  { name: "Sulawesi Tenggara", pop2025: 2824589, povertySep2024: 10.63, tptAug2024: 3.09, hdi2024: 73.62 },
  { name: "Gorontalo", pop2025: 1250960, povertySep2024: 13.87, tptAug2024: 3.13, hdi2024: 72.01 },
  { name: "Sulawesi Barat", pop2025: 1466741, povertySep2024: 10.71, tptAug2024: 2.68, hdi2024: 70.46 },
  { name: "Maluku", pop2025: 1935586, povertySep2024: 15.78, tptAug2024: 6.11, hdi2024: 73.4 },
  { name: "Maluku Utara", pop2025: 1394231, povertySep2024: 6.03, tptAug2024: 4.03, hdi2024: 71.84 },
  { name: "Papua Barat", pop2025: 576255, povertySep2024: 21.09, tptAug2024: 4.13, hdi2024: 67.69 },
  { name: "Papua Barat Daya", pop2025: 623186, povertySep2024: 16.95, tptAug2024: 6.48, hdi2024: 69.65 },
  { name: "Papua", pop2025: 1102360, povertySep2024: 18.09, tptAug2024: 6.48, hdi2024: 73.83 },
  { name: "Papua Selatan", pop2025: 562220, povertySep2024: 19.35, tptAug2024: 4.05, hdi2024: 68.86 },
  { name: "Papua Tengah", pop2025: 1369112, povertySep2024: 27.6, tptAug2024: 2.75, hdi2024: 60.25 },
  { name: "Papua Pegunungan", pop2025: 1470518, povertySep2024: 29.66, tptAug2024: 1.32, hdi2024: 54.43 },
];
