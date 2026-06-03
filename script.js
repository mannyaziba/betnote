const positions = [
  { sport: "NBA",    match: "Lakers vs Celtics",     league: "Western Conference",   round: "Q4 — 2:14",   odds: "2.10",  status: "WIN" },
  { sport: "EPL",    match: "Arsenal vs Chelsea",    league: "Matchday 34",          round: "FT",          odds: "1.82",  status: "LOSS" },
  { sport: "UCL",    match: "Madrid vs Bayern",      league: "Semi-Final 2nd Leg",   round: "2H — 61'",    odds: "3.04",  status: "PENDING" },
  { sport: "F1",     match: "Monaco Grand Prix",     league: "Round 8",              round: "Lap 42 / 78", odds: "1.44",  status: "WIN" },
  { sport: "Tennis", match: "Alcaraz vs Djokovic",   league: "Roland Garros SF",     round: "Set 3",       odds: "2.75",  status: "PENDING" },
  { sport: "NBA",    match: "Warriors vs Nuggets",   league: "Playoff R2",           round: "HT",          odds: "1.95",  status: "PUSH" },
  { sport: "EPL",    match: "Liverpool vs Man City", league: "Matchday 34",          round: "FT",          odds: "3.20",  status: "WIN" },
  { sport: "UCL",    match: "Inter vs Atlético",     league: "Quarter-Final 1st",    round: "FT",          odds: "2.48",  status: "LOSS" },
  { sport: "Tennis", match: "Swiatek vs Gauff",      league: "Roland Garros QF",     round: "FT",          odds: "1.60",  status: "WIN" },
  { sport: "F1",     match: "Spanish Grand Prix",    league: "Round 7",              round: "FT",          odds: "2.10",  status: "LOSS" },
  { sport: "NBA",    match: "Bucks vs Heat",         league: "Playoff R1",           round: "FT",          odds: "1.78",  status: "WIN" },
  { sport: "EPL",    match: "Tottenham vs Everton",  league: "Matchday 34",          round: "Q3 — 71'",    odds: "1.55",  status: "PUSH" },
];

let activeFilter = "all";

function statusClass(status) {
  return status.toLowerCase();
}

function renderRows(data) {
  const container = document.getElementById("positions");
  container.innerHTML = "";

  if (!data.length) {
    container.innerHTML = `<div class="no-results">No positions match this filter.</div>`;
    updateFooter(0);
    updateRowCount(0);
    return;
  }

  data.forEach((item, i) => {
    const row = document.createElement("div");
    row.className = "row";
    row.style.animationDelay = `${i * 40}ms`;

    const sc = statusClass(item.status);

    row.innerHTML = `
      <span><span class="col-sport-badge">${item.sport}</span></span>
      <span>
        <div class="col-match-text">${item.match}</div>
        <div class="col-match-league">${item.league}</div>
      </span>
      <span class="col-round-text">${item.round}</span>
      <span class="col-odds-text">${item.odds}</span>
      <span>
        <span class="status-pill ${sc}">
          <span class="pill-dot"></span>${item.status}
        </span>
      </span>
    `;

    container.appendChild(row);
  });

  updateFooter(data.length);
  updateRowCount(data.length);
}

function updateFooter(count) {
  const label = document.getElementById("footer-label");
  label.textContent = `${count} position${count !== 1 ? "s" : ""} displayed`;
}

function updateRowCount(count) {
  const el = document.getElementById("row-count");
  el.textContent = `${count} result${count !== 1 ? "s" : ""}`;
}

function applyFilter(filter) {
  activeFilter = filter;
  const filtered = filter === "all"
    ? positions
    : positions.filter(p => p.sport === filter);
  renderRows(filtered);
}

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    applyFilter(btn.dataset.filter);
  });
});

function animateCount(el, target, isFloat, prefix) {
  const duration = 1200;
  const start = performance.now();
  const update = (now) => {
    const p = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    const value = isFloat
      ? (ease * target).toFixed(2)
      : Math.round(ease * target);
    el.textContent = (prefix || "") + value;
    if (p < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

function initCounters() {
  document.querySelectorAll(".stat-value[data-target]").forEach(el => {
    animateCount(el, parseInt(el.dataset.target), false, null);
  });
  document.querySelectorAll(".stat-value[data-target-float]").forEach(el => {
    animateCount(el, parseFloat(el.dataset.targetFloat), true, el.dataset.prefix || "");
  });
}

function initClock() {
  const el = document.getElementById("live-clock");
  const tick = () => {
    const now = new Date();
    el.textContent = now.toUTCString().slice(17, 25) + " UTC";
  };
  tick();
  setInterval(tick, 1000);
}

renderRows(positions);
initCounters();
initClock();
