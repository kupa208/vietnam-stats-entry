// views.js — one function per page. Each returns the page's HTML as a
// string; main.js drops it into <main> and then wires the controls
// that page carries. All numbers come from data.js, all charts from
// charts.js.

import {
  GLANCE, POP_SERIES, POP_FACTS, PYRAMID, TFR_SERIES,
  REGIONS, CITIES, GDP_GROWTH, ECONOMY_2024, GDP_SECTORS_2024,
  SOCIETY, POVERTY_SERIES,
} from './data.js';
import { lineChart, barChart, hbarChart, donut, pyramid, fmtM, fmtPct } from './charts.js';

const tile = (value, label, sub = '') =>
  `<div class="tile"><div class="tile-value">${value}</div><div class="tile-label">${label}</div>${sub ? `<div class="tile-sub">${sub}</div>` : ''}</div>`;

const card = (title, body, link = '') =>
  `<section class="card"><h2>${title}</h2>${body}${link}</section>`;

// A stylised outline of the country with its three great cities —
// drawn for this site, a shape to recognise, not a survey map.
function vietnamOutline() {
  return `<svg viewBox="0 0 200 400" class="vn-map" role="img" aria-label="Stylised outline of Vietnam">
    <path d="M38 8 L96 2 L148 14 L168 34 L160 62 L146 84 L142 108 L128 132 L112 158 L108 186 L122 214 L134 244 L128 272 L142 296 L150 318 L128 336 L96 344 L66 372 L58 344 L66 316 L54 288 L48 250 L56 214 L44 178 L34 140 L28 96 L30 48 Z"
      fill="#f3e3c2" stroke="#b3282d" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="126" cy="52" r="5" fill="#b3282d"/><text x="136" y="56" class="map-label">Hanoi</text>
    <circle cx="122" cy="206" r="4" fill="#b3282d"/><text x="132" y="210" class="map-label">Da Nang</text>
    <circle cx="130" cy="310" r="5" fill="#b3282d"/><text x="120" y="314" text-anchor="end" class="map-label">Ho Chi Minh City</text>
    <circle cx="94" cy="340" r="4" fill="#b3282d"/><text x="104" y="344" class="map-label">Can Tho</text>
  </svg>`;
}

export function home() {
  const pop = lineChart({ points: POP_SERIES, fmt: fmtM });
  return `
  <section class="hero">
    <div class="hero-text">
      <p class="kicker">National statistics · Vietnam</p>
      <h1>Vietnam in Numbers</h1>
      <p class="lede">One hundred and one million people, one long S-shaped
      country, and an economy that has grown almost every year for four
      decades. This is the country told through its official figures —
      population, economy, society and regions, each on its own page.</p>
      <div class="hero-big"><span class="hero-num">101.0M</span>
      <span class="hero-cap">people in 2024 — the 15th most populous country on Earth</span></div>
    </div>
    <div class="hero-map">${vietnamOutline()}</div>
  </section>

  <section class="tiles">
    ${tile('101.0M', 'Population, 2024', 'GSO mid-year estimate')}
    ${tile('331,212', 'Area, km²', '3,260 km of coastline')}
    ${tile('305', 'People per km²', 'Among the denser countries of Asia')}
    ${tile('$476.3B', 'GDP, 2024', 'Up 7.09% on 2023')}
    ${tile('74.7', 'Life expectancy, years', 'Up from 73.6 in 2019')}
    ${tile('54', 'Ethnic groups', 'Kinh the largest, at 85.3%')}
  </section>

  ${card('A hundred million, and counting',
    `<p>Vietnam counted 52.7 million people in its first modern census in
     1979. In April 2023 it welcomed its 100 millionth citizen; by the end
     of 2024 the estimate stood at 101.0 million.</p>${pop}
     <p class="src">Census counts 1979–2019; GSO mid-year estimates after. Full series and the age pyramid on the Population page.</p>`,
    `<p><a class="more" href="#/population">Explore population →</a></p>`)}

  <section class="grid2">
    ${card('The economy in one view',
      `<p>Growth of <strong>7.09%</strong> in 2024, exports of
       <strong>$405.5 billion</strong> against imports of $380.8 billion,
       and services now the largest slice of output at 42.4%.</p>`,
      `<p><a class="more" href="#/economy">Explore the economy →</a></p>`)}
    ${card('Six regions, one country',
      `<p>From the Red River Delta’s 22.5 million people to the Central
       Highlands’ 5.8 million, the six socio-economic regions could hardly
       differ more. Compare them side by side.</p>`,
      `<p><a class="more" href="#/regions">Compare the regions →</a></p>`)}
  </section>

  ${card('Milestones in the count',
    `<ul class="miles">
      <li><strong>1979</strong> — First modern census: 52.7 million people.</li>
      <li><strong>2019</strong> — Fifth census: 96.2 million; median age 32.5; literacy 95.8%.</li>
      <li><strong>2023</strong> — The 100 million mark is passed in April.</li>
      <li><strong>2024</strong> — 101.0 million people; GDP per head about $4,700.</li>
      <li><strong>2025</strong> — Provincial map redrawn: 34 provinces and municipalities.</li>
    </ul>`)}
  `;
}

export function population() {
  const chart = lineChart({ points: POP_SERIES, fmt: fmtM, pick: POP_SERIES.length - 1 });
  const tfr = lineChart({ points: TFR_SERIES, fmt: (v) => v.toFixed(2), h: 220 });
  const pyr = pyramid({ rows: PYRAMID });
  return `
  <p class="kicker">Population</p>
  <h1 class="page-title">A young country, growing older</h1>
  <p class="lede">Vietnam’s population has doubled since 1979. The growth
  is slowing — fertility fell below replacement in 2023 — and the age
  pyramid is starting to narrow at its base.</p>

  ${card('The year explorer',
    `<p>Drag the year and watch the count. Figures between the marked
     years are straight-line estimates from the series below.</p>
     <div class="explorer">
       <input type="range" id="yr" min="1979" max="2024" step="1" value="2024" aria-label="Year">
       <div class="explorer-out">
         <div><span class="ex-num" id="ex-year">2024</span><span class="ex-cap">year</span></div>
         <div><span class="ex-num" id="ex-pop">101.0M</span><span class="ex-cap">people</span></div>
         <div><span class="ex-num" id="ex-den">305</span><span class="ex-cap">per km²</span></div>
         <div><span class="ex-num" id="ex-add">+48.3M</span><span class="ex-cap">added since 1979</span></div>
       </div>
     </div>
     ${chart}
     <p class="src">Census counts 1979–2019; GSO mid-year estimates 2020–2024.</p>`)}

  <section class="tiles">
    ${tile('74.7', 'Life expectancy, 2024', '73.6 in 2019')}
    ${tile('1.91', 'Children per woman, 2023', 'Below replacement level')}
    ${tile('32.5', 'Median age, 2019', 'Half the country is younger')}
    ${tile('99.1', 'Men per 100 women, 2019', 'Near-perfect balance')}
    ${tile('38.1%', 'Live in towns & cities, 2023', 'Rising every census')}
    ${tile('68.2%', 'Aged 15–64, 2019', 'The working-age share')}
  </section>

  <section class="grid2">
    ${card('The age pyramid, 2019',
      `<p>Share of the whole population in each five-year band.</p>${pyr}
       <p class="legend"><span class="sw male"></span> Men <span class="sw female"></span> Women</p>
       <p class="src">Population & Housing Census 2019, structure.</p>`)}
    <div>
      ${card('Fertility: below replacement',
        `<p>Children per woman fell to <strong>1.91</strong> in 2023 — under
         the 2.1 replacement level for the first time.</p>${tfr}`)}
      ${card('Who lives where',
        `<p>About <strong>38%</strong> of Vietnamese live in urban areas;
         the rest in the countryside — though the line moves every year as
         villages are reclassified and workers move to the industrial
         provinces around Ho Chi Minh City and Hanoi.</p>
         <p>Age shares, 2019: 0–14 years <strong>24.1%</strong> ·
         15–64 <strong>68.2%</strong> · 65 and over <strong>7.7%</strong>.</p>`)}
    </div>
  </section>`;
}

export function economy() {
  const growth = barChart({
    items: GDP_GROWTH.map(([y, v]) => ({ label: String(y), value: v })),
    fmt: (v) => `${v.toFixed(2)}%`,
  });
  const sectors = donut({ slices: GDP_SECTORS_2024, centre: 'GDP 2024' });
  const legend = GDP_SECTORS_2024.map((s) =>
    `<li><span class="sw" style="background:${s.colour}"></span>${s.label} — <strong>${s.share.toFixed(2)}%</strong></li>`).join('');
  const trade = hbarChart({
    items: [
      { label: 'Exports', value: ECONOMY_2024.exportsUsdBn, colour: '#1f7a6d' },
      { label: 'Imports', value: ECONOMY_2024.importsUsdBn, colour: '#e8a33d' },
      { label: 'Surplus', value: ECONOMY_2024.tradeSurplusUsdBn, colour: '#b3282d' },
    ],
    fmt: (v) => `$${v.toFixed(1)}B`,
  });
  const e = ECONOMY_2024;
  return `
  <p class="kicker">Economy</p>
  <h1 class="page-title">The workshop grows up</h1>
  <p class="lede">Four decades after Đổi Mới, Vietnam is one of the
  world’s great trading economies: exports are worth 85% of GDP, and
  growth in 2024 — 7.09% — was among the fastest in Asia.</p>

  <section class="tiles">
    ${tile('$476.3B', 'GDP, 2024', 'At current prices')}
    ${tile('$4,700', 'GDP per person, 2024', '')}
    ${tile('7.09%', 'Growth, 2024', '5.05% in 2023')}
    ${tile('$405.5B', 'Exports, 2024', 'Phones, electronics, garments')}
    ${tile('2.24%', 'Unemployment, 2024', 'Of the labour force')}
    ${tile('3.63%', 'Inflation, 2024', 'CPI, year on year')}
  </section>

  ${card('Ten years of growth',
    `<p>GDP growth, percent per year. The pandemic dip of 2020–21 and the
     8.02% rebound of 2022 stand out against a decade near 7%.</p>${growth}
     <p class="src">General Statistics Office, annual releases.</p>`)}

  <section class="grid2">
    ${card('What the economy is made of',
      `<div class="donut-wrap">${sectors}<ul class="legend-list">${legend}</ul></div>
       <p class="src">Shares of GDP at current prices, 2024.</p>`)}
    ${card('Trade: a surplus nation',
      `<p>Vietnam sells more than it buys — a surplus of
       <strong>$24.8 billion</strong> in 2024, on exports of $405.5B and
       imports of $380.8B.</p>${trade}
       <p>Foreign factories anchor the trade: disbursed foreign direct
       investment reached <strong>$25.4 billion</strong> in 2024.</p>`)}
  </section>

  ${card('Work',
    `<p>The labour force counts <strong>52.5 million</strong> people aged 15
     and over. Unemployment is low — 2.24% in 2024 — but much work is
     informal: street trade, family farms and workshops sit outside the
     payroll economy the headline rate measures.</p>`)}
  `;
}

export function society() {
  const poverty = lineChart({ points: POVERTY_SERIES, fmt: (v) => `${v.toFixed(1)}%`, h: 240 });
  const s = SOCIETY;
  return `
  <p class="kicker">Society</p>
  <h1 class="page-title">Longer lives, fuller classrooms</h1>
  <p class="lede">The social figures tell the same story as the economic
  ones: a poor, war-torn country of the 1980s has become a literate,
  connected, middle-income society — with poverty nearly eliminated on
  the national measure.</p>

  <section class="tiles">
    ${tile('95.8%', 'Can read & write, 2019', 'Adults aged 15 and over')}
    ${tile('0.726', 'Human Development Index', 'UNDP 2022 — “high” band')}
    ${tile('78.4M', 'People online, 2024', 'Out of 101 million')}
    ${tile('74.7', 'Life expectancy, 2024', 'Years at birth')}
    ${tile('85.3%', 'Are ethnic Kinh, 2019', '53 other groups share 14.7%')}
    ${tile('2.93%', 'Households in poverty, 2023', 'Multidimensional measure')}
  </section>

  ${card('Poverty: the steepest fall',
    `<p>Multidimensional poverty — households lacking in income, housing,
     water, schooling or health — has fallen every measured year.</p>${poverty}
     <p class="src">Ministry of Labour, Invalids and Social Affairs series.</p>`)}

  <section class="grid2">
    ${card('Fifty-four peoples',
      `<p>The Kinh majority is 85.3% of the population. The other 53
       recognised groups — Tay, Thai, Muong, Khmer, Hmong and more — are
       concentrated in the mountains of the north and the Central
       Highlands, and keep their own languages, dress and festivals.</p>`)}
    ${card('A connected country',
      `<p>With <strong>78.4 million</strong> people online in 2024 and more
       mobile subscriptions than people, Vietnam leapfrogged the desktop
       era: banking, shopping and government paperwork all happen on
       phones first.</p>`)}
  </section>`;
}

export function regionChart(metric) {
  const rows = REGIONS.map((r) => ({
    label: r.name,
    value: metric === 'pop' ? r.pop : metric === 'share'
      ? (r.pop / 96.2) * 100 : Math.round((r.pop * 1e6) / r.area),
  })).sort((a, b) => b.value - a.value);
  const fmt = metric === 'pop' ? fmtM : metric === 'share' ? fmtPct : (v) => `${v}/km²`;
  return hbarChart({ items: rows, fmt });
}

export function regions() {
  const regionRows = REGIONS.map((r) => `
    <tr><td data-k="name">${r.name}</td><td data-k="pop">${r.pop.toFixed(2)}</td>
    <td data-k="share">${((r.pop / 96.2) * 100).toFixed(1)}%</td>
    <td data-k="density">${Math.round((r.pop * 1e6) / r.area)}</td>
    <td data-k="hub">${r.hub}</td></tr>`).join('');
  const cityRows = CITIES.map((c) => `
    <tr><td>${c.name}</td><td>${c.pop.toFixed(2)}</td><td class="note-cell">${c.note}</td></tr>`).join('');
  const notes = REGIONS.map((r) =>
    `<li><strong>${r.name}.</strong> ${r.note}</li>`).join('');
  return `
  <p class="kicker">Regions</p>
  <h1 class="page-title">Six regions, six Vietnams</h1>
  <p class="lede">Statistics in Vietnam are gathered across six
  socio-economic regions. Pick a measure to rank them, search the table,
  or sort it by any column.</p>

  ${card('Rank the regions',
    `<div class="seg" role="group" aria-label="Measure">
       <button class="seg-btn active" data-metric="pop">Population</button>
       <button class="seg-btn" data-metric="share">Share of country</button>
       <button class="seg-btn" data-metric="density">Density</button>
     </div>
     <div id="region-chart">${regionChart('pop')}</div>
     <p class="src">Population & Housing Census 2019. Density is people per km² of land area.</p>`)}

  ${card('The regions in a table',
    `<p><input type="search" id="region-search" placeholder="Search regions or hub cities…" aria-label="Search regions"></p>
     <div class="table-wrap"><table id="region-table">
       <thead><tr>
         <th data-sort="name">Region</th><th data-sort="pop">People (M)</th>
         <th data-sort="share">Share</th><th data-sort="density">Per km²</th>
         <th data-sort="hub">Hub city</th>
       </tr></thead>
       <tbody>${regionRows}</tbody>
     </table></div>
     <p class="src">Click a column heading to sort. All six regions, 2019 census.</p>`)}

  <section class="grid2">
    ${card('The five great cities',
      `<div class="table-wrap"><table>
        <thead><tr><th>City</th><th>People (M)</th><th>Known for</th></tr></thead>
        <tbody>${cityRows}</tbody></table></div>
       <p class="src">Centrally governed municipalities, 2019 census.</p>`)}
    ${card('Reading the regions', `<ul class="miles">${notes}</ul>`)}
  </section>`;
}
