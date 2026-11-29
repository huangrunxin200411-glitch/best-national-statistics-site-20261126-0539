// Japan in Numbers — the site's behaviour.
//
// Five pages (Overview, Population, Economy, Society, Regions), each
// reached by a nav link. Charts are drawn on <canvas> from the figures in
// data.js — no library, no network. The Regions page has a sortable,
// filterable table of the twelve largest prefectures. Everything on the
// page is real data; nothing is a placeholder.

import {
  AGE_STRUCTURE, COUNTRY, GDP_SECTORS, GDP_TREND, POPULATION_TREND,
  PREFECTURES, SOCIETY, TIMELINE, TRADE, UNEMPLOYMENT_TREND,
} from "./data.js";

const $ = (s) => document.querySelector(s);
const fmt = (n) => n.toLocaleString("en-US");
const fmtM = (n) => `${(n / 1e6).toFixed(1)}m`;

// ---- navigation ------------------------------------------------------------
const nav = $("#nav");
nav.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-page]");
  if (!btn) return;
  showPage(btn.dataset.page);
});
function showPage(page) {
  document.querySelectorAll(".nav button").forEach((b) => b.classList.toggle("active", b.dataset.page === page));
  document.querySelectorAll(".page").forEach((p) => p.classList.toggle("active", p.id === `page-${page}`));
  window.scrollTo({ top: 0 });
}

// ---- KPI cards ---------------------------------------------------------------
function kpi(value, label, detail) {
  const el = document.createElement("div");
  el.className = "kpi";
  el.innerHTML = `<div class="v">${value}</div><div class="l">${label}</div><div class="d">${detail}</div>`;
  return el;
}
$("#kpi-cards").append(
  kpi(fmtM(COUNTRY.population), "Population", `${COUNTRY.populationYear} · down 0.7%/yr`),
  kpi(`$${COUNTRY.gdpUsd / 1e12}tn`, "GDP, nominal", "4th largest in the world"),
  kpi(`$${fmt(COUNTRY.gdpPerCapitaUsd)}`, "GDP per person", "2024, IMF"),
  kpi(`${COUNTRY.unemploymentPct}%`, "Unemployment", "lowest in the G7"),
  kpi(`${COUNTRY.lifeExpectancy}`, "Life expectancy", "years · longest on earth"),
  kpi(fmt(COUNTRY.areaKm2), "Area (km²)", "47 prefectures"),
);

// ---- charts ------------------------------------------------------------------
// A small line/bar chart drawer. `series` is [{x, y}] or [{label, value}];
// `kind` is "line" or "bar". Axes and labels are drawn on the canvas.
function drawChart(id, { series, kind = "line", yLabel = "", yFmt = (v) => v }) {
  const cv = document.getElementById(id);
  if (!cv) return;
  const ctx = cv.getContext("2d");
  const W = cv.width, H = cv.height;
  const padL = 52, padR = 14, padT = 14, padB = 30;
  const iw = W - padL - padR, ih = H - padT - padB;
  const vals = series.map((s) => s.y);
  let min = Math.min(...vals), max = Math.max(...vals);
  if (kind === "bar") min = Math.min(0, min);
  const span = max - min || 1;
  min -= span * 0.08; max += span * 0.08;
  const x = (i) => padL + (iw * i) / (series.length - 1 || 1);
  const y = (v) => padT + ih - ((v - min) / (max - min)) * ih;
  ctx.clearRect(0, 0, W, H);
  ctx.font = "12px sans-serif";
  // gridlines + y labels
  ctx.strokeStyle = "#e5e0d5"; ctx.fillStyle = "#6b7280"; ctx.textAlign = "right";
  for (let g = 0; g <= 4; g++) {
    const v = min + ((max - min) * g) / 4;
    const yy = y(v);
    ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(W - padR, yy); ctx.stroke();
    ctx.fillText(yFmt(Math.round(v * 10) / 10), padL - 8, yy + 4);
  }
  // x labels
  ctx.textAlign = "center";
  series.forEach((s, i) => {
    if (i % 2 === 0 || series.length <= 6) ctx.fillText(String(s.x), x(i), H - 10);
  });
  if (kind === "line") {
    ctx.strokeStyle = "#8b1a1a"; ctx.lineWidth = 2.5; ctx.beginPath();
    series.forEach((s, i) => (i === 0 ? ctx.moveTo(x(i), y(s.y)) : ctx.lineTo(x(i), y(s.y))));
    ctx.stroke();
    ctx.fillStyle = "#8b1a1a";
    series.forEach((s, i) => { ctx.beginPath(); ctx.arc(x(i), y(s.y), 3.5, 0, Math.PI * 2); ctx.fill(); });
  } else {
    const bw = Math.min(44, (iw / series.length) * 0.62);
    series.forEach((s, i) => {
      ctx.fillStyle = i === series.length - 1 ? "#8b1a1a" : "#c27070";
      const h = y(0) - y(s.y);
      ctx.fillRect(x(i) - bw / 2, y(s.y), bw, h);
      ctx.fillStyle = "#1f2937";
      ctx.fillText(yFmt(s.y), x(i), y(s.y) - 6);
    });
  }
  if (yLabel) { ctx.fillStyle = "#6b7280"; ctx.textAlign = "left"; ctx.fillText(yLabel, padL, 12); }
}

drawChart("chart-pop", { series: POPULATION_TREND.map((d) => ({ x: d.year, y: d.pop })), yFmt: (v) => `${v}m` });
drawChart("chart-pop2", { series: POPULATION_TREND.map((d) => ({ x: d.year, y: d.pop })), yFmt: (v) => `${v}m` });
drawChart("chart-gdp", { series: GDP_TREND.map((d) => ({ x: d.year, y: d.gdp })), yFmt: (v) => `$${v}tn` });
drawChart("chart-gdp2", { series: GDP_TREND.map((d) => ({ x: d.year, y: d.gdp })), yFmt: (v) => `$${v}tn` });
drawChart("chart-unemp", { series: UNEMPLOYMENT_TREND.map((d) => ({ x: d.year, y: d.rate })), yFmt: (v) => `${v}%` });
drawChart("chart-age", { series: AGE_STRUCTURE.map((d) => ({ x: d.group, y: d.pct })), kind: "bar", yFmt: (v) => `${v}%` });
drawChart("chart-sector", { series: GDP_SECTORS.map((d) => ({ x: d.sector, y: d.pct })), kind: "bar", yFmt: (v) => `${v}%` });

// ---- trade bars --------------------------------------------------------------
function barList(el, items, max, unit) {
  el.innerHTML = items.map((it) => `
    <li><span>${it.label}</span>
      <span class="track"><span class="fill" style="display:block;width:${Math.round((it.value / max) * 100)}%"></span></span>
      <span class="num">${it.value}${unit}</span></li>`).join("");
}
barList($("#exports"), TRADE.topExports.map((e) => ({ label: e.item, value: e.value })), 103, "");
barList($("#partners"), TRADE.topPartners.map((p) => ({ label: p.partner, value: p.share })), 20, "%");

// ---- society cards -----------------------------------------------------------
$("#society-cards").append(
  kpi(`${SOCIETY.lifeExpectancy.total}`, "Life expectancy (years)", `men ${SOCIETY.lifeExpectancy.male} · women ${SOCIETY.lifeExpectancy.female}`),
  kpi(`${SOCIETY.literacyPct}%`, "Adult literacy", "one of the highest in the world"),
  kpi(`${SOCIETY.tertiaryEducationPct}%`, "Tertiary education", "of 25–34 year olds"),
  kpi(`${SOCIETY.homicidePer100k}`, "Homicides per 100,000", "among the lowest anywhere"),
  kpi(`${SOCIETY.internetUsersPct}%`, "Internet users", "of the population"),
  kpi(`${SOCIETY.renewableSharePct}%`, "Renewable electricity", "2023, rising fast"),
);

// ---- timeline ------------------------------------------------------------------
$("#timeline").innerHTML = TIMELINE.map((t) => `<li><span class="y">${t.year}</span>${t.text}</li>`).join("");

// ---- prefecture table ----------------------------------------------------------
const rows = PREFECTURES.map((p) => ({
  ...p,
  density: Math.round((p.pop * 1e6) / p.area),
}));
let sortKey = "pop", sortDir = -1, filterText = "";
const tbody = $("#pref-body");
const countEl = $("#pref-count");

function renderTable() {
  const q = filterText.trim().toLowerCase();
  let list = rows.filter((r) => !q || r.name.toLowerCase().includes(q) || r.capital.toLowerCase().includes(q));
  list = [...list].sort((a, b) => {
    const av = a[sortKey], bv = b[sortKey];
    return (av < bv ? -1 : av > bv ? 1 : 0) * sortDir;
  });
  tbody.innerHTML = list.map((r) => `
    <tr><td>${r.name}</td><td class="num">${r.pop.toFixed(1)}</td><td class="num">${fmt(r.area)}</td>
    <td class="num">${fmt(r.density)}</td><td>${r.capital}</td></tr>`).join("");
  countEl.textContent = list.length === rows.length
    ? `${rows.length} prefectures`
    : `${list.length} of ${rows.length} prefectures`;
}
document.querySelectorAll("#pref-table th").forEach((th) => {
  th.addEventListener("click", () => {
    const key = th.dataset.key;
    if (sortKey === key) sortDir = -sortDir;
    else { sortKey = key; sortDir = key === "name" || key === "capital" ? 1 : -1; }
    renderTable();
  });
});
$("#pref-filter").addEventListener("input", (e) => { filterText = e.target.value; renderTable(); });
renderTable();
