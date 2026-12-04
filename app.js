// app.js
const byId = (id) => document.getElementById(id);
let isPaused = false;
let flashCrashApplied = false;
let pnlMillions = 1.7;
let tickRate = 297;
let chartPoints = Array.from({ length: 55 }, (_, index) =>
  45 + Math.sin(index / 7) * 24 + index * 1.4 + (Math.random() - 0.5) * 20
);

const formatMillions = (value) =>
  `${value < 0 ? "−" : ""}$${Math.abs(value).toFixed(1)}M`;

function renderLineChart() {
  const min = Math.min(...chartPoints);
  const max = Math.max(...chartPoints);
  const span = max - min || 1;
  const path = chartPoints.map((value, index) => {
    const x = (index / (chartPoints.length - 1)) * 600;
    const y = 210 - ((value - min) / span) * 175;
    return `${index === 0 ? "M" : "L"} ${x} ${y}`;
  }).join(" ");
  byId("pnl-line").setAttribute("d", path);
}

function renderHistogram() {
  const heights = [55, 100, 65, 28, 17, 11, 7, 5, 3, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
  const container = byId("histogram");
  container.querySelectorAll(".histogram-bar").forEach((bar) => bar.remove());
  heights.forEach((height, index) => {
    const bar = document.createElement("span");
    bar.className = `histogram-bar${index > 9 ? " tail" : ""}`;
    bar.style.height = `${height * 1.9}px`;
    container.appendChild(bar);
  });
}

function updateLiveFeed() {
  if (isPaused) return;
  tickRate = Math.max(80, Math.round(260 + Math.random() * 90));
  byId("ticks").textContent = tickRate;

  if (!flashCrashApplied) {
    pnlMillions += (Math.random() - 0.47) * 0.08;
    chartPoints.push(chartPoints[chartPoints.length - 1] + (Math.random() - 0.48) * 12);
    chartPoints.shift();
  }
  byId("pnl").textContent = formatMillions(pnlMillions);
  byId("pnl").classList.toggle("positive", pnlMillions >= 0);
  renderLineChart();
}

function applyFlashCrash() {
  if (flashCrashApplied) {
    byId("status-message").textContent = "Flash-crash scenario is already applied. Reload the page to reset the demo.";
    return;
  }
  flashCrashApplied = true;
  pnlMillions -= 15;
  chartPoints = chartPoints.map((value) => value - 45);

  byId("pnl").textContent = formatMillions(pnlMillions);
  byId("pnl").classList.remove("positive");
  byId("required-margin").textContent = "$62.8M";
  byId("collateral").textContent = "Collateral after P&L $45.8M";
  byId("coverage").textContent = "73% covered";
  byId("coverage-badge").textContent = "Shortfall";
  byId("coverage-badge").style.background = "#4b1e2b";
  byId("coverage-badge").style.color = "var(--red)";
  byId("progress-fill").style.width = "55%";
  byId("progress-fill").style.background = "var(--red)";
  byId("margin-note").textContent = "Flash-crash scenario applied. Demo values only.";
  byId("status-message").textContent = "Flash crash injected: simulated portfolio loss increased and margin coverage fell.";
  byId("flash-loss").textContent = "$30.0M";
  byId("var-99").textContent = "$38.2M";
  byId("cvar-99").textContent = "$62.8M";
  byId("worst-scenario").textContent = "$151.0M";
  renderLineChart();
}

function runStressTest() {
  const cvar = flashCrashApplied ? 62.8 : RiskEngine.INITIAL_RISK.cvar99;
  const namedLosses = flashCrashApplied ? [30, 30, 27.4, -4.5, 151] : [15, 30, 27.4, -4.5, 136];
  const requiredMargin = RiskEngine.calculateRequiredMargin(cvar, namedLosses);
  byId("status-message").textContent =
    `Stress test complete. Estimated CVaR 99%: ${formatMillions(cvar)}. Required margin by demo rule: ${formatMillions(requiredMargin)}.`;
  byId("margin-note").textContent = "Stress test completed using the current simulated scenario.";
}

byId("pause-feed").addEventListener("click", () => {
  isPaused = !isPaused;
  byId("pause-feed").textContent = isPaused ? "Resume feed" : "Pause feed";
  byId("status-message").textContent = isPaused
    ? "Live simulation paused."
    : "Simulation feed resumed.";
});
byId("flash-crash").addEventListener("click", applyFlashCrash);
byId("run-stress").addEventListener("click", runStressTest);

renderLineChart();
renderHistogram();
window.setInterval(updateLiveFeed, 1000);