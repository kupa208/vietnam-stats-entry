// charts.js — small hand-rolled SVG charts. Every chart is a string
// of SVG built from the numbers in data.js: no library, no canvas,
// nothing fetched. Each takes a plain options object and returns
// markup the views drop into the page.

const INK = '#454c5c';
const GRID = '#e3ddd0';

function esc(n) {
  return String(n);
}

// A line-and-area chart over [x, y] points. `pick` is the index of a
// point to ring and label; the first and last points are always
// labelled. `fmt` formats y values for labels.
export function lineChart({ points, w = 720, h = 300, colour = '#b3282d', fmt = (v) => esc(v), pick = -1, yPad = 0.12 }) {
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs);
  let yMin = Math.min(...ys), yMax = Math.max(...ys);
  const span = (yMax - yMin) || 1;
  yMin -= span * yPad; yMax += span * yPad;
  const L = 46, R = 14, T = 16, B = 30;
  const X = (x) => L + ((x - x0) / (x1 - x0)) * (w - L - R);
  const Y = (y) => T + (1 - (y - yMin) / (yMax - yMin)) * (h - T - B);
  let grid = '';
  for (let i = 0; i <= 4; i++) {
    const v = yMin + ((yMax - yMin) * i) / 4;
    const y = Y(v);
    grid += `<line x1="${L}" y1="${y}" x2="${w - R}" y2="${y}" stroke="${GRID}"/>` +
      `<text x="${L - 8}" y="${y + 4}" text-anchor="end" class="ch-axis">${fmt(v)}</text>`;
  }
  const path = points.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ');
  const area = `${path} L${X(x1).toFixed(1)},${Y(yMin)} L${X(x0).toFixed(1)},${Y(yMin)} Z`;
  let dots = '';
  points.forEach((p, i) => {
    const labelled = i === 0 || i === points.length - 1 || i === pick;
    const r = i === pick ? 6 : 3.5;
    dots += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="${r}" fill="${i === pick ? '#e8a33d' : colour}" stroke="#fff" stroke-width="1.5"/>`;
    dots += `<text x="${X(p[0])}" y="${h - 10}" text-anchor="middle" class="ch-axis">${p[0]}</text>`;
    if (labelled) {
      const anchor = i === points.length - 1 ? 'end' : i === 0 ? 'start' : 'middle';
      dots += `<text x="${X(p[0])}" y="${Y(p[1]) - 12}" text-anchor="${anchor}" class="ch-val">${fmt(p[1])}</text>`;
    }
  });
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img"><path d="${area}" fill="${colour}" opacity="0.10"/><path d="${path}" fill="none" stroke="${colour}" stroke-width="2.5" stroke-linejoin="round"/>${grid}${dots}</svg>`;
}

// Vertical bars, one per item, values on top.
export function barChart({ items, w = 720, h = 300, colour = '#b3282d', fmt = (v) => esc(v), pick = -1 }) {
  const max = Math.max(...items.map((d) => d.value)) * 1.15;
  const L = 10, R = 10, T = 22, B = 30;
  const bw = (w - L - R) / items.length;
  let out = '';
  items.forEach((d, i) => {
    const bh = ((h - T - B) * d.value) / max;
    const x = L + i * bw + bw * 0.18;
    const y = h - B - bh;
    out += `<rect x="${x}" y="${y}" width="${bw * 0.64}" height="${bh}" rx="3" fill="${i === pick ? '#e8a33d' : colour}"/>` +
      `<text x="${x + bw * 0.32}" y="${y - 7}" text-anchor="middle" class="ch-val">${fmt(d.value)}</text>` +
      `<text x="${x + bw * 0.32}" y="${h - 10}" text-anchor="middle" class="ch-axis">${d.label}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img">${out}</svg>`;
}

// Horizontal bars for ranked lists (regions, cities).
export function hbarChart({ items, w = 720, colour = '#b3282d', fmt = (v) => esc(v) }) {
  const rowH = 34;
  const h = items.length * rowH + 8;
  const max = Math.max(...items.map((d) => d.value));
  const labelW = 218;
  let out = '';
  items.forEach((d, i) => {
    const y = 6 + i * rowH;
    const bw = ((w - labelW - 70) * d.value) / max;
    out += `<text x="${labelW - 10}" y="${y + 17}" text-anchor="end" class="ch-name">${d.label}</text>` +
      `<rect x="${labelW}" y="${y + 4}" width="${Math.max(bw, 2)}" height="17" rx="3" fill="${d.colour || colour}"/>` +
      `<text x="${labelW + bw + 8}" y="${y + 17}" class="ch-val">${fmt(d.value)}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img">${out}</svg>`;
}

// A donut of shares that sum to 100, with a hole label in the middle.
export function donut({ slices, size = 260, centre = '' }) {
  const r = size / 2 - 6;
  const inner = r * 0.62;
  const cx = size / 2, cy = size / 2;
  let a = -Math.PI / 2;
  let out = '';
  for (const s of slices) {
    const a2 = a + (s.share / 100) * Math.PI * 2;
    const large = a2 - a > Math.PI ? 1 : 0;
    const p = (ang, rad) => `${(cx + rad * Math.cos(ang)).toFixed(1)},${(cy + rad * Math.sin(ang)).toFixed(1)}`;
    out += `<path d="M${p(a, r)} A${r},${r} 0 ${large} 1 ${p(a2, r)} L${p(a2, inner)} A${inner},${inner} 0 ${large} 0 ${p(a, inner)} Z" fill="${s.colour}"/>`;
    a = a2;
  }
  const mid = `<text x="${cx}" y="${cy + 5}" text-anchor="middle" class="ch-centre">${centre}</text>`;
  return `<svg viewBox="0 0 ${size} ${size}" class="chart donut" role="img">${out}${mid}</svg>`;
}

// The population pyramid: rows of [band, male %, female %], with the
// age band labelled in a clear gutter down the middle.
export function pyramid({ rows, w = 720 }) {
  const rowH = 21;
  const h = rows.length * rowH + 10;
  const mid = w / 2;
  const gutter = 30; // half-width of the centre strip holding the band label
  const max = Math.max(...rows.flatMap((r) => [r[1], r[2]]));
  const scale = (mid - gutter - 46) / max;
  let out = '';
  rows.forEach((r, i) => {
    const y = 5 + i * rowH;
    const mw = r[1] * scale, fw = r[2] * scale;
    out += `<rect x="${mid - gutter - mw}" y="${y}" width="${mw}" height="${rowH - 6}" rx="2" fill="#38618c"/>` +
      `<rect x="${mid + gutter}" y="${y}" width="${fw}" height="${rowH - 6}" rx="2" fill="#b3282d"/>` +
      `<text x="${mid - gutter - mw - 6}" y="${y + 12}" text-anchor="end" class="ch-axis">${r[1].toFixed(1)}</text>` +
      `<text x="${mid + gutter + fw + 6}" y="${y + 12}" class="ch-axis">${r[2].toFixed(1)}</text>` +
      `<text x="${mid}" y="${y + 12}" text-anchor="middle" class="ch-band">${r[0]}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img">${out}</svg>`;
}

export const fmtM = (v) => `${v.toFixed(1)}M`;
export const fmtPct = (v) => `${v.toFixed(1)}%`;
export const fmtInt = (v) => `${Math.round(v)}`;
