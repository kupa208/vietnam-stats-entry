// data.js — every figure on the site, in one place.
//
// Sources, named the way the site names them: Vietnam's General
// Statistics Office (GSO) releases and the Population & Housing
// Censuses of 1979–2019, the UNDP Human Development Report, and the
// Ministry of Labour's multidimensional poverty series. Figures are
// the published headline numbers; where a series is a mid-year
// estimate rather than a census count, the label on the page says so.

// ---- The country at a glance -------------------------------------------

export const GLANCE = {
  officialName: 'Socialist Republic of Vietnam',
  capital: 'Hanoi',
  largestCity: 'Ho Chi Minh City',
  areaKm2: 331212,
  coastlineKm: 3260,
  provinces: 34, // since the 2025 consolidation of provincial units
  ethnicGroups: 54,
  currency: 'Vietnamese đồng (VND)',
  population2024: 101.0, // million, GSO mid-year estimate
  density2024: 305, // people per km²
};

// ---- Population --------------------------------------------------------

export const POP_SERIES = [
  // [year, millions] — census counts to 2019, GSO estimates after.
  [1979, 52.7], [1989, 64.4], [1999, 76.3], [2009, 85.8],
  [2015, 91.7], [2019, 96.2], [2020, 97.6], [2021, 98.5],
  [2022, 99.5], [2023, 100.3], [2024, 101.0],
];

export const POP_FACTS = {
  lifeExpectancy2024: 74.7, // years, GSO
  lifeExpectancy2019: 73.6,
  medianAge2019: 32.5,
  sexRatio2019: 99.1, // males per 100 females, 2019 census
  urbanShare2023: 38.1, // percent
  ageShares2019: [
    { label: '0–14 years', share: 24.1 },
    { label: '15–64 years', share: 68.2 },
    { label: '65 and over', share: 7.7 },
  ],
};

// Age pyramid, 2019 census structure: share of the whole population
// in each five-year band, men on the left, women on the right.
export const PYRAMID = [
  // [band, male %, female %]
  ['80+', 0.7, 1.2], ['75–79', 0.9, 1.3], ['70–74', 1.2, 1.6],
  ['65–69', 1.7, 2.0], ['60–64', 2.3, 2.5], ['55–59', 2.7, 2.9],
  ['50–54', 3.0, 3.1], ['45–49', 3.3, 3.4], ['40–44', 3.6, 3.6],
  ['35–39', 4.1, 4.0], ['30–34', 4.4, 4.3], ['25–29', 4.6, 4.5],
  ['20–24', 4.2, 4.1], ['15–19', 3.9, 3.8], ['10–14', 4.0, 3.8],
  ['5–9', 4.3, 4.1], ['0–4', 4.2, 3.9],
];

export const TFR_SERIES = [
  // children per woman, GSO
  [2019, 2.09], [2021, 2.11], [2022, 2.01], [2023, 1.91],
];

// ---- Regions and cities (2019 census frame) ----------------------------

export const REGIONS = [
  { name: 'Red River Delta', pop: 22.54, area: 21278, hub: 'Hanoi',
    note: 'The capital region: the Red River plain, the densest farmland in the country.' },
  { name: 'North Central & Central Coast', pop: 20.22, area: 95876, hub: 'Da Nang',
    note: 'A long coastal strip of fishing ports, lagoons and the old imperial capital, Hue.' },
  { name: 'South East', pop: 17.83, area: 23551, hub: 'Ho Chi Minh City',
    note: 'The industrial engine: Ho Chi Minh City, Bien Hoa and the deep-water ports of Vung Tau.' },
  { name: 'Mekong Delta', pop: 17.27, area: 40816, hub: 'Can Tho',
    note: 'The rice bowl: river branches, orchards and floating markets at the river’s end.' },
  { name: 'Northern Midlands & Mountains', pop: 12.53, area: 95222, hub: 'Thai Nguyen',
    note: 'Tea hills and high border ranges, home to many of Vietnam’s ethnic minority peoples.' },
  { name: 'Central Highlands', pop: 5.84, area: 54641, hub: 'Buon Ma Thuot',
    note: 'Coffee country: red basalt plateaus above 500 metres, the least dense region.' },
];

export const CITIES = [
  // The five centrally governed cities, 2019 census, millions.
  { name: 'Ho Chi Minh City', pop: 8.99, note: 'Largest city; the southern commercial capital.' },
  { name: 'Hanoi', pop: 8.05, note: 'The capital; a thousand years old in 2010.' },
  { name: 'Hai Phong', pop: 2.03, note: 'The north’s main seaport.' },
  { name: 'Can Tho', pop: 1.24, note: 'The Mekong Delta’s river metropolis.' },
  { name: 'Da Nang', pop: 1.13, note: 'The central coast’s port and resort city.' },
];

// ---- Economy -------------------------------------------------------------

export const GDP_GROWTH = [
  // percent per year, GSO
  [2015, 6.68], [2016, 6.21], [2017, 6.81], [2018, 7.08], [2019, 7.02],
  [2020, 2.91], [2021, 2.56], [2022, 8.02], [2023, 5.05], [2024, 7.09],
];

export const ECONOMY_2024 = {
  gdpUsdBn: 476.3,
  gdpPerCapitaUsd: 4700,
  exportsUsdBn: 405.5,
  importsUsdBn: 380.8,
  tradeSurplusUsdBn: 24.8,
  fdiDisbursedUsdBn: 25.4,
  cpiChange: 3.63, // percent
  unemployment: 2.24, // percent
  labourForceM: 52.5, // million people aged 15+
};

export const GDP_SECTORS_2024 = [
  { label: 'Services', share: 42.36, colour: '#b3282d' },
  { label: 'Industry & construction', share: 37.64, colour: '#e8a33d' },
  { label: 'Agriculture, forestry & fishing', share: 11.86, colour: '#1f7a6d' },
  { label: 'Product taxes less subsidies', share: 8.14, colour: '#5b6472' },
];

// ---- Society -------------------------------------------------------------

export const SOCIETY = {
  literacy2019: 95.8, // percent of people aged 15+, 2019 census
  kinhShare2019: 85.3, // percent; the other 53 groups share the rest
  hdi2022: 0.726, // UNDP, "high human development"
  internetUsers2024M: 78.4, // million people online
};

export const POVERTY_SERIES = [
  // multidimensional poverty, percent of households, MOLISA
  [2016, 9.2], [2018, 6.8], [2020, 4.8], [2022, 3.6], [2023, 2.93],
];
