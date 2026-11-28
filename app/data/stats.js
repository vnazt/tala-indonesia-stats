// Tala — Indonesia in Numbers. The data behind the site.
//
// Every figure below was read from the World Bank's World Development
// Indicators API (api.worldbank.org/v2/country/IDN/indicator/<code>) on
// 2026-11-29, and written here by hand in a compact form. No figure is
// estimated, interpolated or remembered: a year with no value in the source
// is simply absent from that indicator's series, and the site shows the gap
// as a gap. Values are the source's own, rounded only for display (six
// significant digits from the API); the site formats them with lib/format.js.
//
// One indicator: { id, code, name, unit, topic, series, note }.
//   id     short key the pages use.
//   code   the World Bank indicator code, so anyone can re-fetch it.
//   unit   what one value means ("people", "%", "US$ billion", ...).
//   topic  one of population, economy, labour, poverty, health, education,
//          energy, technology, trade.
//   series [[year, value], ...] in year order; missing years are omitted.
//   note   anything a reader must know (a series break, a definition).

export const META = {
  country: 'Indonesia',
  countryCode: 'IDN',
  source: 'World Bank, World Development Indicators',
  sourceUrl: 'https://data.worldbank.org/country/indonesia',
  retrieved: '2026-11-29',
  retrievedNote: 'Figures read from api.worldbank.org on 2026-11-29; the API last updated its Indonesia series on 2026-11-11.',
};

export const TOPICS = [
  { id: 'population', name: 'Population & demography', blurb: 'How many people, where they live, and how the age structure is changing.' },
  { id: 'economy', name: 'Economy', blurb: 'The size of the economy, growth, prices, and trade.' },
  { id: 'labour', name: 'Labour market', blurb: 'Who works, who is looking for work, and who is still young and jobless.' },
  { id: 'poverty', name: 'Poverty & inequality', blurb: 'How many live on little, and how wide the gap between rich and poor is.' },
  { id: 'health', name: 'Health', blurb: 'How long people live, how many children survive, and what health costs.' },
  { id: 'education', name: 'Education', blurb: 'Who can read, who is in school, and what the state spends on it.' },
  { id: 'energy', name: 'Energy & environment', blurb: 'Power, forests, air, and the carbon each person accounts for.' },
  { id: 'technology', name: 'Technology', blurb: 'Who is online, and how connected the country is.' },
  { id: 'trade', name: 'Trade & investment', blurb: 'What crosses the border, and what foreign investors bring in.' },
];

// Population pyramid, 2024: people in each five-year age group, female and
// male. Source: World Bank SP.POP.<group>.FE / .MA, 2024. The groups sum to
// 283.46 million, matching the 2024 total population of 283.49 million.
export const PYRAMID_2024 = {
  year: 2024,
  groups: [
    { label: '0–4', female: 10808600, male: 11414100 },
    { label: '5–9', female: 11251400, male: 11855400 },
    { label: '10–14', female: 11884500, male: 12517800 },
    { label: '15–19', female: 11368400, male: 11968500 },
    { label: '20–24', female: 10690700, male: 11239500 },
    { label: '25–29', female: 10760400, male: 11273300 },
    { label: '30–34', female: 10304800, male: 10796000 },
    { label: '35–39', female: 10168700, male: 10601600 },
    { label: '40–44', female: 10219400, male: 10534200 },
    { label: '45–49', female: 9488320, male: 9610650 },
    { label: '50–54', female: 8652190, male: 8591960 },
    { label: '55–59', female: 7582240, male: 7331460 },
    { label: '60–64', female: 6176970, male: 5734470 },
    { label: '65–69', female: 4642210, male: 4036060 },
    { label: '70–74', female: 3091890, male: 2453420 },
    { label: '75–79', female: 2047910, male: 1384770 },
    { label: '80+', female: 1941340, male: 1064690 },
  ],
};

export const INDICATORS = [
  // ---- Population & demography -------------------------------------------
  { id: 'pop', code: 'SP.POP.TOTL', name: 'Population, total', unit: 'people', topic: 'population', note: '', series: [[2005, 230872000], [2006, 233952000], [2007, 237062000], [2008, 240158000], [2009, 243220000], [2010, 246305000], [2011, 249470000], [2012, 252699000], [2013, 255852000], [2014, 258877000], [2015, 261799000], [2016, 264627000], [2017, 267347000], [2018, 269952000], [2019, 272489000], [2020, 274815000], [2021, 276758000], [2022, 278831000], [2023, 281190000], [2024, 283488000]] },
  { id: 'pop_growth', code: 'SP.POP.GROW', name: 'Population growth', unit: '% per year', topic: 'population', note: '', series: [[2005, 1.28], [2006, 1.33], [2007, 1.32], [2008, 1.3], [2009, 1.27], [2010, 1.26], [2011, 1.28], [2012, 1.29], [2013, 1.24], [2014, 1.18], [2015, 1.12], [2016, 1.07], [2017, 1.02], [2018, 0.97], [2019, 0.94], [2020, 0.85], [2021, 0.7], [2022, 0.75], [2023, 0.84], [2024, 0.81]] },
  { id: 'urban', code: 'SP.URB.TOTL.IN.ZS', name: 'Urban population', unit: '% of population', topic: 'population', note: '', series: [[2005, 46.24], [2006, 47.0], [2007, 47.74], [2008, 48.46], [2009, 49.17], [2010, 49.85], [2011, 50.48], [2012, 51.16], [2013, 51.83], [2014, 52.5], [2015, 53.17], [2016, 53.81], [2017, 54.45], [2018, 55.1], [2019, 55.74], [2020, 56.28], [2021, 56.88], [2022, 57.49], [2023, 58.12], [2024, 58.75]] },
  { id: 'fertility', code: 'SP.DYN.TFRT.IN', name: 'Fertility rate', unit: 'births per woman', topic: 'population', note: '', series: [[2005, 2.45], [2006, 2.46], [2007, 2.48], [2008, 2.44], [2009, 2.44], [2010, 2.46], [2011, 2.52], [2012, 2.51], [2013, 2.44], [2014, 2.39], [2015, 2.35], [2016, 2.31], [2017, 2.25], [2018, 2.22], [2019, 2.21], [2020, 2.19], [2021, 2.17], [2022, 2.15], [2023, 2.13], [2024, 2.12]] },
  { id: 'dependency', code: 'SP.POP.DPND', name: 'Age dependency ratio', unit: '% of working-age population', topic: 'population', note: 'People under 15 or over 64 per 100 people aged 15–64.', series: [[2005, 52.88], [2006, 52.48], [2007, 52.13], [2008, 51.8], [2009, 51.43], [2010, 51.07], [2011, 50.73], [2012, 50.4], [2013, 50.04], [2014, 49.68], [2015, 49.36], [2016, 49.08], [2017, 48.81], [2018, 48.56], [2019, 48.32], [2020, 48.02], [2021, 47.63], [2022, 47.27], [2023, 47.02], [2024, 46.81]] },
  // ---- Economy ------------------------------------------------------------
  { id: 'gdp', code: 'NY.GDP.MKTP.CD', name: 'GDP', unit: 'US$ billion', topic: 'economy', note: 'Current US dollars.', series: [[2005, 285.87], [2006, 364.57], [2007, 432.22], [2008, 510.23], [2009, 539.58], [2010, 755.09], [2011, 892.97], [2012, 917.87], [2013, 912.52], [2014, 890.82], [2015, 860.85], [2016, 931.88], [2017, 1015.62], [2018, 1042.27], [2019, 1119.1], [2020, 1059.05], [2021, 1186.51], [2022, 1319.1], [2023, 1371.17], [2024, 1396.3]] },
  { id: 'gdp_pc', code: 'NY.GDP.PCAP.CD', name: 'GDP per capita', unit: 'US$', topic: 'economy', note: 'Current US dollars.', series: [[2005, 1238.21], [2006, 1558.32], [2007, 1823.22], [2008, 2124.55], [2009, 2218.49], [2010, 3065.68], [2011, 3579.46], [2012, 3632.27], [2013, 3566.6], [2014, 3441.07], [2015, 3288.22], [2016, 3521.47], [2017, 3798.88], [2018, 3860.95], [2019, 4106.95], [2020, 3853.7], [2021, 4287.17], [2022, 4730.83], [2023, 4876.3], [2024, 4925.44]] },
  { id: 'gdp_growth', code: 'NY.GDP.MKTP.KD.ZG', name: 'GDP growth', unit: '% per year', topic: 'economy', note: 'Real growth, constant prices.', series: [[2005, 5.69], [2006, 5.5], [2007, 6.35], [2008, 6.01], [2009, 4.63], [2010, 6.22], [2011, 6.17], [2012, 6.03], [2013, 5.56], [2014, 5.01], [2015, 4.88], [2016, 5.03], [2017, 5.07], [2018, 5.17], [2019, 5.02], [2020, -2.07], [2021, 3.7], [2022, 5.31], [2023, 5.05], [2024, 5.03]] },
  { id: 'inflation', code: 'FP.CPI.TOTL.ZG', name: 'Inflation, consumer prices', unit: '% per year', topic: 'economy', note: '', series: [[2005, 10.45], [2006, 13.11], [2007, 6.41], [2008, 10.23], [2009, 4.39], [2010, 5.13], [2011, 5.36], [2012, 4.28], [2013, 6.41], [2014, 6.39], [2015, 6.36], [2016, 3.53], [2017, 3.81], [2018, 3.2], [2019, 3.03], [2020, 1.92], [2021, 1.56], [2022, 4.21], [2023, 3.67], [2024, 2.18]] },
  { id: 'exports', code: 'NE.EXP.GNFS.ZS', name: 'Exports of goods and services', unit: '% of GDP', topic: 'economy', note: '', series: [[2005, 34.07], [2006, 31.03], [2007, 29.44], [2008, 29.81], [2009, 24.16], [2010, 24.3], [2011, 26.33], [2012, 24.59], [2013, 23.92], [2014, 23.67], [2015, 21.16], [2016, 19.09], [2017, 20.18], [2018, 21.0], [2019, 18.59], [2020, 17.33], [2021, 21.42], [2022, 24.5], [2023, 21.81], [2024, 22.31]] },
  { id: 'imports', code: 'NE.IMP.GNFS.ZS', name: 'Imports of goods and services', unit: '% of GDP', topic: 'economy', note: '', series: [[2005, 29.92], [2006, 25.62], [2007, 25.39], [2008, 28.75], [2009, 21.35], [2010, 22.4], [2011, 23.85], [2012, 24.99], [2013, 24.71], [2014, 24.41], [2015, 20.78], [2016, 18.33], [2017, 19.18], [2018, 22.07], [2019, 19.04], [2020, 15.64], [2021, 18.79], [2022, 20.96], [2023, 19.65], [2024, 20.5]] },
  // ---- Labour market ------------------------------------------------------
  { id: 'unemp', code: 'SL.UEM.TOTL.ZS', name: 'Unemployment, total', unit: '% of labour force', topic: 'labour', note: 'Modeled ILO estimate.', series: [[2005, 7.95], [2006, 7.55], [2007, 8.06], [2008, 7.21], [2009, 6.11], [2010, 5.61], [2011, 5.15], [2012, 4.47], [2013, 4.34], [2014, 4.05], [2015, 4.51], [2016, 4.3], [2017, 3.78], [2018, 4.39], [2019, 3.59], [2020, 4.26], [2021, 3.83], [2022, 3.46], [2023, 3.31], [2024, 3.3]] },
  { id: 'youth_unemp', code: 'SL.UEM.1524.ZS', name: 'Unemployment, youth (ages 15–24)', unit: '% of labour force ages 15–24', topic: 'labour', note: 'Modeled ILO estimate.', series: [[2005, 26.3], [2006, 24.62], [2007, 22.86], [2008, 19.64], [2009, 19.11], [2010, 17.69], [2011, 18.39], [2012, 15.67], [2013, 15.98], [2014, 15.98], [2015, 17.22], [2016, 16.0], [2017, 14.55], [2018, 16.37], [2019, 13.58], [2020, 14.77], [2021, 13.8], [2022, 14.05], [2023, 13.02], [2024, 13.08]] },
  { id: 'lfpr', code: 'SL.TLF.CACT.ZS', name: 'Labour force participation', unit: '% of population ages 15+', topic: 'labour', note: 'Modeled ILO estimate.', series: [[2005, 64.4], [2006, 64.21], [2007, 66.23], [2008, 66.37], [2009, 66.05], [2010, 66.58], [2011, 66.91], [2012, 67.42], [2013, 66.76], [2014, 66.62], [2015, 66.58], [2016, 66.31], [2017, 66.69], [2018, 67.65], [2019, 68.24], [2020, 67.4], [2021, 65.87], [2022, 67.02], [2023, 67.9], [2024, 67.93]] },
  // ---- Poverty & inequality ----------------------------------------------
  { id: 'poverty3', code: 'SI.POV.DDAY', name: 'Poverty at $3.00 a day', unit: '% of population', topic: 'poverty', note: '2021 PPP. The World Bank moved this line from $2.15 to $3.00 in 2025.', series: [[2005, 41.1], [2006, 46.8], [2007, 41.1], [2008, 38.0], [2009, 37.9], [2010, 34.1], [2011, 31.2], [2012, 26.6], [2013, 27.2], [2014, 25.7], [2015, 21.6], [2016, 18.0], [2017, 14.8], [2018, 12.5], [2019, 10.9], [2020, 9.8], [2021, 8.6], [2022, 7.9], [2023, 6.7], [2024, 5.4]] },
  { id: 'poverty42', code: 'SI.POV.LMIC', name: 'Poverty at $4.20 a day', unit: '% of population', topic: 'poverty', note: '2021 PPP; the lower-middle-income poverty line.', series: [[2005, 68.6], [2006, 71.8], [2007, 66.0], [2008, 63.4], [2009, 63.8], [2010, 56.7], [2011, 53.6], [2012, 49.9], [2013, 49.7], [2014, 47.7], [2015, 43.4], [2016, 38.7], [2017, 34.1], [2018, 30.3], [2019, 28.3], [2020, 26.4], [2021, 24.2], [2022, 23.7], [2023, 21.9], [2024, 19.8]] },
  { id: 'gini', code: 'SI.POV.GINI', name: 'Gini index', unit: 'index (0–100)', topic: 'poverty', note: '0 is perfect equality, 100 is one person holding everything.', series: [[2005, 29.9], [2006, 31.5], [2007, 33.2], [2008, 32.6], [2009, 33.4], [2010, 34.6], [2011, 37.9], [2012, 37.1], [2013, 38.9], [2014, 38.8], [2015, 38.2], [2016, 36.9], [2017, 36.4], [2018, 36.3], [2019, 35.4], [2020, 35.3], [2021, 35.5], [2022, 35.5], [2023, 36.1], [2024, 34.9]] },
  // ---- Health ---------------------------------------------------------------
  { id: 'lifeexp', code: 'SP.DYN.LE00.IN', name: 'Life expectancy at birth', unit: 'years', topic: 'health', note: 'The 2020–2021 dip is the COVID-19 pandemic.', series: [[2005, 67.53], [2006, 67.66], [2007, 67.91], [2008, 68.09], [2009, 68.27], [2010, 68.36], [2011, 68.63], [2012, 68.86], [2013, 69.06], [2014, 69.29], [2015, 69.52], [2016, 69.73], [2017, 69.95], [2018, 70.08], [2019, 70.35], [2020, 68.82], [2021, 67.45], [2022, 70.93], [2023, 71.15], [2024, 71.29]] },
  { id: 'imr', code: 'SP.DYN.IMRT.IN', name: 'Infant mortality rate', unit: 'per 1,000 live births', topic: 'health', note: '', series: [[2005, 33.3], [2006, 31.9], [2007, 30.6], [2008, 29.4], [2009, 28.2], [2010, 27.0], [2011, 25.9], [2012, 24.9], [2013, 23.9], [2014, 22.9], [2015, 21.9], [2016, 21.0], [2017, 20.1], [2018, 19.3], [2019, 18.5], [2020, 17.7], [2021, 17.0], [2022, 16.3], [2023, 15.7], [2024, 15.2]] },
  { id: 'u5mr', code: 'SH.DYN.MORT', name: 'Under-5 mortality rate', unit: 'per 1,000 live births', topic: 'health', note: '', series: [[2005, 40.7], [2006, 38.9], [2007, 37.2], [2008, 35.6], [2009, 34.1], [2010, 32.6], [2011, 31.2], [2012, 29.9], [2013, 28.6], [2014, 27.3], [2015, 26.1], [2016, 25.0], [2017, 23.8], [2018, 22.8], [2019, 21.8], [2020, 20.8], [2021, 19.9], [2022, 19.1], [2023, 18.4], [2024, 17.7]] },
  { id: 'mmr', code: 'SH.STA.MMRT', name: 'Maternal mortality ratio', unit: 'per 100,000 live births', topic: 'health', note: 'Modeled estimate. The 2021 rise is the COVID-19 pandemic.', series: [[2005, 268], [2006, 264], [2007, 257], [2008, 251], [2009, 246], [2010, 242], [2011, 230], [2012, 220], [2013, 208], [2014, 198], [2015, 190], [2016, 182], [2017, 173], [2018, 168], [2019, 161], [2020, 184], [2021, 226], [2022, 148], [2023, 140]] },
  { id: 'healthexp', code: 'SH.XPD.CHEX.GD.ZS', name: 'Health expenditure', unit: '% of GDP', topic: 'health', note: 'Current health expenditure.', series: [[2005, 2.53], [2006, 2.62], [2007, 2.82], [2008, 2.55], [2009, 2.62], [2010, 2.79], [2011, 2.99], [2012, 2.91], [2013, 2.87], [2014, 2.96], [2015, 2.92], [2016, 3.02], [2017, 2.9], [2018, 2.87], [2019, 2.88], [2020, 3.42], [2021, 3.71], [2022, 2.69], [2023, 2.7]] },
  { id: 'beds', code: 'SH.MED.BEDS.ZS', name: 'Hospital beds', unit: 'per 1,000 people', topic: 'health', note: '', series: [[2005, 0.59], [2006, 0.59], [2007, 0.6], [2008, 0.62], [2009, 0.58], [2010, 0.56], [2011, 0.6], [2012, 0.81], [2013, 0.96], [2014, 0.91], [2015, 0.95], [2016, 0.97], [2017, 1.02], [2018, 1.15], [2019, 1.16], [2020, 1.38], [2021, 1.34], [2022, 1.4], [2023, 1.37]] },
  // ---- Education ------------------------------------------------------------
  { id: 'literacy', code: 'SE.ADT.LITR.ZS', name: 'Literacy rate, adult', unit: '% of people ages 15+', topic: 'education', note: 'Survey years only; the gaps are years with no survey.', series: [[2006, 91.98], [2008, 92.19], [2009, 92.58], [2010, 92.32], [2011, 92.81], [2014, 95.12], [2015, 95.22], [2016, 95.38], [2018, 95.66], [2020, 96.0]] },
  { id: 'prim_enr', code: 'SE.PRM.NENR', name: 'School enrollment, primary', unit: '% net', topic: 'education', note: 'Net enrolment; the series ends at the last year the source reports.', series: [[2005, 88.93], [2006, 91.79], [2007, 93.82], [2008, 93.13], [2009, 93.76], [2010, 94.23], [2011, 93.74], [2012, 92.85], [2013, 90.58], [2014, 90.0], [2016, 92.77], [2017, 94.1], [2018, 93.5]] },
  { id: 'sec_enr', code: 'SE.SEC.NENR', name: 'School enrollment, secondary', unit: '% net', topic: 'education', note: 'Net enrolment; the series ends at the last year the source reports.', series: [[2005, 53.4], [2006, 57.58], [2007, 64.84], [2008, 64.03], [2009, 64.77], [2010, 66.65], [2011, 72.92], [2012, 74.18], [2013, 75.36], [2014, 75.21], [2015, 75.77], [2018, 78.73]] },
  { id: 'eduexp', code: 'SE.XPD.TOTL.GD.ZS', name: 'Government expenditure on education', unit: '% of GDP', topic: 'education', note: 'Series break in 2016: the source changed what it counts, so 2016 onward is not directly comparable with earlier years.', series: [[2005, 2.87], [2007, 3.04], [2008, 2.9], [2009, 3.53], [2010, 2.81], [2011, 3.19], [2012, 3.41], [2013, 3.36], [2014, 3.29], [2015, 3.58], [2016, 1.21], [2017, 1.05], [2018, 0.99], [2019, 0.96], [2020, 1.02], [2021, 1.03], [2022, 0.86], [2023, 1.28]] },
  // ---- Energy & environment ---------------------------------------------------
  { id: 'co2pc', code: 'EN.GHG.CO2.PC.CE.AR5', name: 'CO2 emissions per capita', unit: 't CO2e per person', topic: 'energy', note: 'Excluding land use, land-use change and forestry (LULUCF).', series: [[2005, 1.57], [2006, 1.64], [2007, 1.69], [2008, 1.65], [2009, 1.69], [2010, 1.8], [2011, 2.0], [2012, 2.0], [2013, 1.86], [2014, 1.95], [2015, 1.96], [2016, 1.92], [2017, 2.0], [2018, 2.21], [2019, 2.34], [2020, 2.17], [2021, 2.25], [2022, 2.59], [2023, 2.75], [2024, 2.87]] },
  { id: 'renew', code: 'EG.FEC.RNEW.ZS', name: 'Renewable energy consumption', unit: '% of final energy consumption', topic: 'energy', note: '', series: [[2005, 41.6], [2006, 40.1], [2007, 40.0], [2008, 41.1], [2009, 38.2], [2010, 36.0], [2011, 32.4], [2012, 30.1], [2013, 30.6], [2014, 29.3], [2015, 26.6], [2016, 27.8], [2017, 25.2], [2018, 22.0], [2019, 19.8], [2020, 21.9], [2021, 20.2]] },
  { id: 'elec', code: 'EG.ELC.ACCS.ZS', name: 'Access to electricity', unit: '% of population', topic: 'energy', note: '', series: [[2005, 84.8], [2006, 90.6], [2007, 91.1], [2008, 92.7], [2009, 93.6], [2010, 94.2], [2011, 94.8], [2012, 96.0], [2013, 96.5], [2014, 97.0], [2015, 97.5], [2016, 97.6], [2017, 98.1], [2018, 98.5], [2019, 98.8], [2020, 97.0], [2021, 99.2], [2022, 100.0], [2023, 99.4], [2024, 99.9]] },
  { id: 'forest', code: 'AG.LND.FRST.ZS', name: 'Forest area', unit: '% of land area', topic: 'energy', note: '', series: [[2005, 50.14], [2006, 50.37], [2007, 50.6], [2008, 50.83], [2009, 51.06], [2010, 51.29], [2011, 51.16], [2012, 51.02], [2013, 50.89], [2014, 50.75], [2015, 50.61], [2016, 50.67], [2017, 50.73], [2018, 50.78], [2019, 50.84], [2020, 50.9], [2021, 50.54], [2022, 50.58], [2023, 50.63], [2024, 50.67]] },
  { id: 'pm25', code: 'EN.ATM.PM25.MC.M3', name: 'PM2.5 air pollution', unit: 'µg/m³, mean annual exposure', topic: 'energy', note: '', series: [[2005, 24.89], [2006, 22.6], [2007, 20.32], [2008, 19.53], [2009, 21.15], [2010, 18.82], [2011, 19.81], [2012, 20.16], [2013, 19.35], [2014, 23.91], [2015, 25.61], [2016, 20.96], [2017, 17.8], [2018, 20.36], [2019, 23.97], [2020, 18.86], [2021, 19.99], [2022, 19.77], [2023, 20.84]] },
  // ---- Technology --------------------------------------------------------------
  { id: 'internet', code: 'IT.NET.USER.ZS', name: 'Individuals using the Internet', unit: '% of population', topic: 'technology', note: '', series: [[2005, 3.6], [2006, 4.76], [2007, 5.79], [2008, 7.92], [2009, 6.92], [2010, 10.92], [2011, 12.28], [2012, 14.52], [2013, 14.94], [2014, 17.14], [2015, 22.06], [2016, 25.45], [2017, 32.34], [2018, 39.9], [2019, 47.69], [2020, 53.73], [2021, 62.1], [2022, 66.48], [2023, 69.21], [2024, 72.78]] },
  { id: 'mobile', code: 'IT.CEL.SETS.P2', name: 'Mobile cellular subscriptions', unit: 'per 100 people', topic: 'technology', note: '', series: [[2005, 20.32], [2006, 27.27], [2007, 39.39], [2008, 58.54], [2009, 67.3], [2010, 85.78], [2011, 100.14], [2012, 111.58], [2013, 122.43], [2014, 125.77], [2015, 129.47], [2016, 145.7], [2017, 162.78], [2018, 118.33], [2019, 125.24], [2020, 129.4], [2021, 132.2], [2022, 122.87], [2023, 125.24], [2024, 122.52]] },
  { id: 'broadband', code: 'IT.NET.BBND.P2', name: 'Fixed broadband subscriptions', unit: 'per 100 people', topic: 'technology', note: '', series: [[2005, 0.05], [2006, 0.08], [2007, 0.33], [2008, 0.41], [2009, 0.77], [2010, 0.93], [2011, 1.1], [2012, 1.18], [2013, 1.27], [2014, 1.31], [2015, 1.52], [2016, 1.98], [2017, 2.33], [2018, 3.29], [2019, 3.77], [2020, 3.93], [2021, 4.49], [2022, 4.82], [2023, 4.82], [2024, 4.92]] },
  // ---- Trade & investment --------------------------------------------------------
  { id: 'cab', code: 'BN.CAB.XOKA.CD', name: 'Current account balance', unit: 'US$ billion', topic: 'trade', note: 'Balance of payments, current US dollars.', series: [[2005, 0.28], [2006, 10.86], [2007, 10.49], [2008, 0.13], [2009, 10.63], [2010, 5.14], [2011, 1.69], [2012, -24.42], [2013, -29.11], [2014, -27.51], [2015, -17.52], [2016, -16.95], [2017, -16.2], [2018, -30.63], [2019, -30.28], [2020, -4.43], [2021, 3.51], [2022, 13.22], [2023, -2.04], [2024, -8.58]] },
  { id: 'fdi', code: 'BX.KLT.DINV.CD.WD', name: 'Foreign direct investment, net inflows', unit: 'US$ billion', topic: 'trade', note: 'Balance of payments, current US dollars.', series: [[2005, 8.34], [2006, 4.91], [2007, 6.93], [2008, 9.32], [2009, 4.88], [2010, 15.29], [2011, 20.56], [2012, 21.2], [2013, 23.28], [2014, 25.12], [2015, 19.78], [2016, 4.54], [2017, 20.51], [2018, 18.91], [2019, 24.99], [2020, 19.18], [2021, 21.21], [2022, 24.7], [2023, 21.54], [2024, 24.28]] },
];

export function indicatorById(id) {
  return INDICATORS.find((d) => d.id === id) || null;
}

export function indicatorsByTopic(topicId) {
  return INDICATORS.filter((d) => d.topic === topicId);
}

export function latest(ind) {
  return ind.series[ind.series.length - 1];
}

export function earliest(ind) {
  return ind.series[0];
}
