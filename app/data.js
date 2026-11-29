// Japan in Numbers — the figures behind the site.
//
// Real figures for Japan, approximate, drawn from the Statistics Bureau of
// Japan, the IMF World Economic Outlook and the World Bank, 2023–2024.
// Every number on the site comes from this file; nothing is a placeholder.

export const COUNTRY = {
  name: "Japan",
  japanese: "日本",
  capital: "Tokyo",
  areaKm2: 377975,
  population: 124_000_000,      // 2024 estimate
  populationYear: 2024,
  gdpUsd: 4.03e12,               // 2024, nominal, IMF
  gdpPerCapitaUsd: 32500,       // 2024, IMF
  unemploymentPct: 2.5,         // 2024
  lifeExpectancy: 84.0,         // 2023
  inflationPct: 2.7,            // 2024 CPI
  fertilityRate: 1.20,          // 2023
  medianAge: 49.1,              // 2024
  urbanPct: 91.8,               // 2023
  currency: "Yen (JPY)",
  language: "Japanese",
  government: "Constitutional monarchy",
};

// Population by year (millions), 2010–2024. Japan's population has fallen
// every year since its 2008 peak.
export const POPULATION_TREND = [
  { year: 2010, pop: 128.1 },
  { year: 2012, pop: 127.6 },
  { year: 2014, pop: 127.2 },
  { year: 2016, pop: 126.9 },
  { year: 2018, pop: 126.4 },
  { year: 2020, pop: 126.1 },
  { year: 2022, pop: 125.1 },
  { year: 2024, pop: 124.0 },
];

// Age structure, 2024 (% of population).
export const AGE_STRUCTURE = [
  { group: "0–14", pct: 11.4 },
  { group: "15–24", pct: 9.3 },
  { group: "25–54", pct: 36.6 },
  { group: "55–64", pct: 13.6 },
  { group: "65+", pct: 29.1 },
];

// Nominal GDP by year (US$ trillion), IMF.
export const GDP_TREND = [
  { year: 2010, gdp: 5.76 },
  { year: 2012, gdp: 6.27 },
  { year: 2014, gdp: 4.90 },
  { year: 2016, gdp: 5.00 },
  { year: 2018, gdp: 5.04 },
  { year: 2020, gdp: 5.04 },
  { year: 2022, gdp: 4.26 },
  { year: 2024, gdp: 4.03 },
];

// GDP by sector, 2023 (% of GDP).
export const GDP_SECTORS = [
  { sector: "Services", pct: 70.9 },
  { sector: "Industry", pct: 28.1 },
  { sector: "Agriculture", pct: 1.0 },
];

// Unemployment rate by year (%).
export const UNEMPLOYMENT_TREND = [
  { year: 2010, rate: 5.1 },
  { year: 2012, rate: 4.3 },
  { year: 2014, rate: 3.6 },
  { year: 2016, rate: 3.1 },
  { year: 2018, rate: 2.4 },
  { year: 2020, rate: 2.8 },
  { year: 2022, rate: 2.6 },
  { year: 2024, rate: 2.5 },
];

// Trade, 2023 (US$ billion).
export const TRADE = {
  exports: 717,
  imports: 786,
  topExports: [
    { item: "Cars", value: 103 },
    { item: "Integrated circuits", value: 36 },
    { item: "Vehicle parts", value: 33 },
    { item: "Machinery", value: 28 },
    { item: "Refined petroleum", value: 14 },
  ],
  topPartners: [
    { partner: "United States", share: 19.8 },
    { partner: "China", share: 17.6 },
    { partner: "South Korea", share: 7.1 },
    { partner: "Taiwan", share: 6.1 },
    { partner: "Thailand", share: 4.2 },
  ],
};

// Society indicators.
export const SOCIETY = {
  lifeExpectancy: { male: 81.1, female: 87.1, total: 84.0 },
  literacyPct: 99.0,
  tertiaryEducationPct: 64.0,   // share of 25–34 year olds with tertiary education
  internetUsersPct: 84.9,
  physiciansPer1000: 2.6,
  hospitalBedsPer1000: 12.6,
  homicidePer100k: 0.2,
  co2PerCapitaT: 8.5,
  renewableSharePct: 22.7,      // share of electricity from renewables, 2023
};

// The 12 most populous prefectures, 2024 estimates (millions).
export const PREFECTURES = [
  { name: "Tokyo", pop: 14.1, area: 2194, capital: "Shinjuku" },
  { name: "Kanagawa", pop: 9.2, area: 2416, capital: "Yokohama" },
  { name: "Osaka", pop: 8.8, area: 1905, capital: "Osaka" },
  { name: "Aichi", pop: 7.5, area: 5172, capital: "Nagoya" },
  { name: "Saitama", pop: 7.3, area: 3798, capital: "Saitama" },
  { name: "Chiba", pop: 6.3, area: 5158, capital: "Chiba" },
  { name: "Hyogo", pop: 5.4, area: 8401, capital: "Kobe" },
  { name: "Hokkaido", pop: 5.1, area: 83424, capital: "Sapporo" },
  { name: "Fukuoka", pop: 5.1, area: 4986, capital: "Fukuoka" },
  { name: "Shizuoka", pop: 3.6, area: 7777, capital: "Shizuoka" },
  { name: "Ibaraki", pop: 2.8, area: 6097, capital: "Mito" },
  { name: "Hiroshima", pop: 2.7, area: 8479, capital: "Hiroshima" },
];

// Key events in Japan's statistical history (for the timeline).
export const TIMELINE = [
  { year: 1871, text: "First national census taken; population 34.8 million." },
  { year: 1920, text: "First modern census; population 55.9 million." },
  { year: 1947, text: "Statistics Act enacted; the Statistics Bureau is founded." },
  { year: 1968, text: "Japan becomes the world's second-largest economy." },
  { year: 2008, text: "Population peaks at 128.1 million, then begins to fall." },
  { year: 2011, text: "Great East Japan Earthquake; population and GDP take a sharp hit." },
  { year: 2020, text: "Census records 126.1 million; 65+ share passes 28%." },
  { year: 2024, text: "Population 124.0 million; births fall below 720,000." },
];
