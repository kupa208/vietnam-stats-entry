// main.js — the router and the wiring. Pages are hash routes so the
// whole site works from static files with no server logic: #/ is the
// overview, #/population, #/economy, #/society and #/regions the four
// sections. After a page renders, this file finds its controls and
// makes them do what they say.

import { POP_SERIES, GLANCE } from './data.js';
import { home, population, economy, society, regions, regionChart } from './views.js';

const app = document.getElementById('app');

const ROUTES = {
  '/': home,
  '/population': population,
  '/economy': economy,
  '/society': society,
  '/regions': regions,
};

function currentPath() {
  const h = location.hash.replace(/^#/, '');
  return ROUTES[h] ? h : '/';
}

function render() {
  const path = currentPath();
  app.innerHTML = ROUTES[path]();
  document.querySelectorAll('.nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${path}`);
  });
  window.scrollTo(0, 0);
  if (path === '/population') wireExplorer();
  if (path === '/regions') wireRegions();
}

// ---- Population: the year explorer --------------------------------------

function popAt(year) {
  const s = POP_SERIES;
  if (year <= s[0][0]) return s[0][1];
  for (let i = 1; i < s.length; i++) {
    if (year <= s[i][0]) {
      const [x0, y0] = s[i - 1];
      const [x1, y1] = s[i];
      return y0 + ((y1 - y0) * (year - x0)) / (x1 - x0);
    }
  }
  return s[s.length - 1][1];
}

function wireExplorer() {
  const slider = document.getElementById('yr');
  const out = {
    year: document.getElementById('ex-year'),
    pop: document.getElementById('ex-pop'),
    den: document.getElementById('ex-den'),
    add: document.getElementById('ex-add'),
  };
  const update = () => {
    const year = Number(slider.value);
    const pop = popAt(year);
    out.year.textContent = String(year);
    out.pop.textContent = `${pop.toFixed(1)}M`;
    out.den.textContent = String(Math.round((pop * 1e6) / GLANCE.areaKm2));
    const added = pop - POP_SERIES[0][1];
    out.add.textContent = `${added >= 0 ? '+' : ''}${added.toFixed(1)}M`;
  };
  slider.addEventListener('input', update);
  update();
}

// ---- Regions: metric switch, search, sorting -----------------------------

function wireRegions() {
  const chartBox = document.getElementById('region-chart');
  document.querySelectorAll('.seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      chartBox.innerHTML = regionChart(btn.dataset.metric);
    });
  });

  const table = document.getElementById('region-table');
  const tbody = table.querySelector('tbody');
  const search = document.getElementById('region-search');
  search.addEventListener('input', () => {
    const q = search.value.trim().toLowerCase();
    tbody.querySelectorAll('tr').forEach((tr) => {
      tr.style.display = tr.textContent.toLowerCase().includes(q) ? '' : 'none';
    });
  });

  let lastKey = null;
  let ascending = true;
  table.querySelectorAll('th[data-sort]').forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.dataset.sort;
      ascending = key === lastKey ? !ascending : true;
      lastKey = key;
      const rows = [...tbody.querySelectorAll('tr')];
      const numeric = key === 'pop' || key === 'share' || key === 'density';
      const value = (tr) => {
        const cell = tr.querySelector(`td[data-k="${key}"]`);
        const raw = cell ? cell.textContent.trim() : '';
        return numeric ? parseFloat(raw.replace(/[^0-9.]/g, '')) : raw.toLowerCase();
      };
      rows.sort((a, b) => {
        const va = value(a), vb = value(b);
        const cmp = typeof va === 'number' && typeof vb === 'number'
          ? va - vb : String(va).localeCompare(String(vb));
        return ascending ? cmp : -cmp;
      });
      rows.forEach((tr) => tbody.appendChild(tr));
      table.querySelectorAll('th').forEach((h) => h.classList.remove('sorted'));
      th.classList.add('sorted');
      th.textContent = th.textContent.replace(/ [▲▼]$/, '') + (ascending ? ' ▲' : ' ▼');
    });
  });
}

window.addEventListener('hashchange', render);
render();
