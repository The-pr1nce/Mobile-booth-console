// ============================================================
// SECTION 1: APPLICATION STATE
// A mutable working copy of the case-study data. Starts from the
// hard-coded data.js, but is replaced by live server data if the
// Ajax bootstrap call in Section 9 succeeds (i.e. Exercise 3's
// backend is running). Everything below reads from `state`, so the
// rest of the app doesn't care which source it came from.
// ============================================================
const state = {
  booths: BOOTHS,
  services: SERVICES,
  boothServices: BOOTH_SERVICES,
  transactions: [...TRANSACTIONS],
  usingServer: false,
};

// ============================================================
// SECTION 2: TOAST / ALERT FEEDBACK SYSTEM
// A single reusable function for all validation & success feedback
// across the app, so every form gives consistent visual feedback.
// ============================================================
function showToast(type, title, message, duration = 4000) {
  const region = document.getElementById("toast-region");

  const toast = document.createElement("div");
  toast.className = `toast ${type}`; // type: "success" | "error" | "warning"
  toast.innerHTML = `<strong>${title}</strong>${message}`;

  region.appendChild(toast);

  // Auto-dismiss after `duration`ms so toasts never pile up forever
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transition = "opacity 200ms ease";
    setTimeout(() => toast.remove(), 200);
  }, duration);
}

// ============================================================
// SECTION 3: FLUID NAVIGATION
// Swaps which <section class="page"> is visible without a page
// reload, and toggles the active nav button state.
// ============================================================
function setupNavigation() {
  const buttons = document.querySelectorAll(".nav-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = "page-" + btn.dataset.page;

      document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
      document.getElementById(targetId).classList.add("active");

      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      // Refresh whichever page just became visible so figures are current
      if (btn.dataset.page === "dashboard") renderDashboard();
      if (btn.dataset.page === "transactions") renderTransactionsLog();
      if (btn.dataset.page === "new-transaction") resetTransactionForm();
    });
  });
}

// ============================================================
// SECTION 4: TRANSACTION ID GENERATION
// IDs follow the case study's WB0000001 pattern: "WB" + a 7-digit
// zero-padded sequence number, one higher than the current max.
// ============================================================
function generateTransactionId() {
  const maxNum = state.transactions.reduce((max, t) => {
    const num = parseInt(t.id.replace("WB", ""), 10);
    return Number.isFinite(num) && num > max ? num : max;
  }, 0);
  const next = maxNum + 1;
  return "WB" + String(next).padStart(7, "0");
}

// ============================================================
// SECTION 5: CASCADING DROPDOWNS (Booth -> Location, Service -> Rate)
// ============================================================
function populateBoothDropdown() {
  const select = document.getElementById("txn-booth");
  select.innerHTML = '<option value="">Select a booth…</option>';
  state.booths.forEach((b) => {
    const opt = document.createElement("option");
    opt.value = b.booth;
    opt.textContent = `${b.booth} — ${b.location}`;
    select.appendChild(opt);
  });
}

function onBoothChange() {
  const boothCode = document.getElementById("txn-booth").value;
  const locationField = document.getElementById("txn-location");
  const serviceSelect = document.getElementById("txn-service");
  const rateField = document.getElementById("txn-revenue-rate");

  // Reset dependent fields whenever the booth changes
  rateField.value = "";
  serviceSelect.innerHTML = "";

  if (!boothCode) {
    locationField.value = "";
    serviceSelect.disabled = true;
    serviceSelect.innerHTML = '<option value="">Select a booth first…</option>';
    return;
  }

  const booth = state.booths.find((b) => b.booth === boothCode);
  locationField.value = booth ? booth.location : "";

  // Only show services this specific booth actually offers
  const offered = state.boothServices[boothCode] || [];
  serviceSelect.disabled = false;
  serviceSelect.innerHTML = '<option value="">Select a service…</option>';
  offered.forEach((serviceName) => {
    const opt = document.createElement("option");
    opt.value = serviceName;
    opt.textContent = serviceName;
    serviceSelect.appendChild(opt);
  });
}

function onServiceChange() {
  const serviceName = document.getElementById("txn-service").value;
  const rateField = document.getElementById("txn-revenue-rate");
  const service = state.services.find((s) => s.service === serviceName);
  rateField.value = service ? service.revenuePerKwacha.toFixed(3) : "";
  recalculateTax();
  updateFeasibilityIndicator();
}

// ============================================================
// SECTION 6: TAX CALCULATION (live preview as the user types)
// ============================================================
function recalculateTax() {
  const amountField = document.getElementById("txn-amount");
  const taxField = document.getElementById("txn-tax");
  const amount = parseFloat(amountField.value);

  if (!Number.isFinite(amount) || amount <= 0) {
    taxField.value = "";
    return;
  }
  const afterTax = amount * (1 - TAX_RATE);
  taxField.value = `K${afterTax.toFixed(2)} (tax: K${(amount * TAX_RATE).toFixed(2)})`;
  updateFeasibilityIndicator();
}

// ============================================================
// SECTION 6b: CHECK CREDIT AVAILABILITY (use case: "Check credit
// availability" / "Display transaction feasibility")
// Runs live as the service or amount changes — separate from the
// hard block at submit time in Section 7, this just informs the
// user before they hit submit.
// ============================================================
function updateFeasibilityIndicator() {
  const indicator = document.getElementById("feasibility-indicator");
  const service = document.getElementById("txn-service").value;
  const amount = parseFloat(document.getElementById("txn-amount").value);

  indicator.classList.remove("ok", "no", "idle");

  if (!service || !Number.isFinite(amount) || amount <= 0) {
    indicator.classList.add("idle");
    indicator.textContent = "Select a service and enter an amount to check.";
    return;
  }

  const totals = computeServiceTotals();
  const serviceTotal = totals.find((s) => s.service === service);

  if (serviceTotal.remaining >= amount) {
    indicator.classList.add("ok");
    indicator.textContent = `Feasible — K${serviceTotal.remaining.toFixed(2)} available on ${service} before this transaction.`;
  } else {
    indicator.classList.add("no");
    indicator.textContent = `Not feasible — only K${serviceTotal.remaining.toFixed(2)} left on ${service} this month.`;
  }
}

// ============================================================
// SECTION 7: FORM VALIDATION
// Returns { valid, errors } — used by the submit handler to both
// block bad submissions and drive the inline + toast feedback.
// ============================================================
function validateTransactionForm() {
  const booth = document.getElementById("txn-booth").value;
  const service = document.getElementById("txn-service").value;
  const amount = parseFloat(document.getElementById("txn-amount").value);

  const errors = { booth: "", service: "", amount: "" };
  let valid = true;

  if (!booth) {
    errors.booth = "Please select a mobile booth.";
    valid = false;
  }
  if (!service) {
    errors.service = "Please select a service.";
    valid = false;
  }
  if (!Number.isFinite(amount) || amount <= 0) {
    errors.amount = "Enter a transaction amount greater than 0.";
    valid = false;
  }

  // Business rule (case study point f): don't let a transaction push a
  // service over its monthly credit limit.
  if (valid) {
    const totals = computeServiceTotals();
    const serviceTotal = totals.find((s) => s.service === service);
    if (serviceTotal && serviceTotal.remaining < amount) {
      errors.amount = `Insufficient available credit — only K${serviceTotal.remaining.toFixed(2)} left on ${service} this month.`;
      valid = false;
    }
  }

  return { valid, errors };
}

function showFieldErrors(errors) {
  document.getElementById("err-booth").textContent = errors.booth;
  document.getElementById("err-service").textContent = errors.service;
  document.getElementById("err-amount").textContent = errors.amount;
}

// ============================================================
// SECTION 8: FORM SUBMIT — creates the transaction
// ============================================================
async function handleTransactionSubmit(event) {
  event.preventDefault();

  const { valid, errors } = validateTransactionForm();
  showFieldErrors(errors);

  if (!valid) {
    const firstError = errors.booth || errors.service || errors.amount;
    showToast("error", "Couldn't record transaction", firstError);
    return;
  }

  const booth = document.getElementById("txn-booth").value;
  const service = document.getElementById("txn-service").value;
  const amount = parseFloat(document.getElementById("txn-amount").value);
  const boothInfo = state.booths.find((b) => b.booth === booth);
  const serviceInfo = state.services.find((s) => s.service === service);

  const newTransaction = {
    id: document.getElementById("txn-id").value,
    booth,
    location: boothInfo.location,
    service,
    revenuePerKwacha: serviceInfo.revenuePerKwacha,
    amount,
  };

  // If a backend is available (Exercise 3), persist there via Ajax;
  // otherwise fall back to the in-memory array (Exercise 2 standalone).
  if (state.usingServer) {
    try {
      await postTransactionToServer(newTransaction);
    } catch (err) {
      showToast("error", "Server error", "Could not save to the server. Saved locally instead.");
      state.transactions.push(newTransaction);
    }
  } else {
    state.transactions.push(newTransaction);
  }

  showToast("success", "Transaction recorded", `${newTransaction.id} — K${amount.toFixed(2)} at ${booth}.`);
  resetTransactionForm();
  renderDashboard();
}

function resetTransactionForm() {
  document.getElementById("transaction-form").reset();
  document.getElementById("txn-id").value = generateTransactionId();
  document.getElementById("txn-location").value = "";
  document.getElementById("txn-revenue-rate").value = "";
  document.getElementById("txn-tax").value = "";
  document.getElementById("txn-service").disabled = true;
  document.getElementById("txn-service").innerHTML = '<option value="">Select a booth first…</option>';
  showFieldErrors({ booth: "", service: "", amount: "" });
  updateFeasibilityIndicator();
}

// ============================================================
// SECTION 9: DASHBOARD CALCULATIONS
// Pure functions — no DOM access — so they're easy to unit test
// (see server/tests/calculations.test.js for the Exercise 3 tests
// that exercise the same logic on the backend).
// ============================================================
function computeServiceTotals() {
  return state.services.map((s) => {
    const cumulative = state.transactions
      .filter((t) => t.service === s.service)
      .reduce((sum, t) => sum + t.amount, 0);
    return {
      service: s.service,
      monthLimit: s.monthLimit,
      cumulative,
      remaining: s.monthLimit - cumulative,
      percentUsed: (cumulative / s.monthLimit) * 100,
    };
  });
}

function computeBoothRevenue() {
  return state.booths.map((b) => {
    const boothTxns = state.transactions.filter((t) => t.booth === b.booth);
    const revenue = boothTxns.reduce((sum, t) => sum + t.amount * t.revenuePerKwacha, 0);
    return { booth: b.booth, location: b.location, count: boothTxns.length, revenue };
  });
}

function computeServiceFrequency() {
  // matrix: { [booth]: { [service]: count } }
  const matrix = {};
  state.booths.forEach((b) => {
    matrix[b.booth] = {};
    state.services.forEach((s) => (matrix[b.booth][s.service] = 0));
  });
  state.transactions.forEach((t) => {
    if (matrix[t.booth] && t.service in matrix[t.booth]) {
      matrix[t.booth][t.service] += 1;
    }
  });
  return matrix;
}

function computeGrandTotals() {
  const totalRevenue = state.transactions.reduce((sum, t) => sum + t.amount * t.revenuePerKwacha, 0);
  const totalCapital = state.services.reduce((sum, s) => sum + s.monthLimit, 0);
  return { totalRevenue, totalCapital, totalTransactions: state.transactions.length };
}

// ============================================================
// SECTION 10: RENDERING — Dashboard page
// ============================================================
function renderSummaryTiles() {
  const { totalRevenue, totalCapital, totalTransactions } = computeGrandTotals();
  const avg = totalTransactions ? totalRevenue / totalTransactions : 0;

  document.getElementById("summary-tiles").innerHTML = `
    <div class="tile"><div class="label">Total Revenue</div><div class="value accent">K${totalRevenue.toFixed(2)}</div></div>
    <div class="tile"><div class="label">Total Capital (credit required)</div><div class="value">K${totalCapital.toLocaleString()}</div></div>
    <div class="tile"><div class="label">Total Transactions</div><div class="value">${totalTransactions}</div></div>
    <div class="tile"><div class="label">Avg. Revenue / Transaction</div><div class="value good">K${avg.toFixed(2)}</div></div>
  `;
}

function renderLimitBars() {
  const totals = computeServiceTotals();
  const container = document.getElementById("limit-bars");
  container.innerHTML = totals
    .map((s) => {
      const pct = Math.min(s.percentUsed, 100);
      const barClass = s.percentUsed >= 100 ? "over" : s.percentUsed >= 80 ? "warn" : "";
      return `
        <div class="limit-row">
          <div class="meta">
            <span>${s.service}</span>
            <span class="amt">K${s.cumulative.toFixed(0)} / K${s.monthLimit.toLocaleString()} · K${s.remaining.toFixed(0)} left</span>
          </div>
          <div class="bar-track"><div class="bar-fill ${barClass}" style="width:${pct}%"></div></div>
        </div>`;
    })
    .join("");
}

// Requirement (d): "Transaction Amounts after Tax and data bars showing
// the performance of the Tax obligations". This is deliberately a
// separate panel/function from renderLimitBars() above — that one
// tracks credit *limit* usage (requirement f), this one tracks how
// much tax has accrued per service, which is a different obligation.
function renderTaxBars() {
  const taxByService = state.services.map((s) => {
    const serviceTxns = state.transactions.filter((t) => t.service === s.service);
    const totalAmount = serviceTxns.reduce((sum, t) => sum + t.amount, 0);
    const totalTax = totalAmount * TAX_RATE;
    return { service: s.service, totalTax, totalAmount };
  });
  const maxTax = Math.max(...taxByService.map((s) => s.totalTax), 1);

  document.getElementById("tax-bars").innerHTML = taxByService
    .map((s) => {
      const pct = (s.totalTax / maxTax) * 100;
      return `
        <div class="limit-row">
          <div class="meta">
            <span>${s.service}</span>
            <span class="amt">K${s.totalTax.toFixed(2)} tax accrued (on K${s.totalAmount.toFixed(0)} transacted)</span>
          </div>
          <div class="bar-track"><div class="bar-fill" style="width:${pct}%; background: var(--accent);"></div></div>
        </div>`;
    })
    .join("");
}

const PIE_COLORS = ["#e8a33d", "#3fb68b", "#5b8def", "#e5484d", "#a06cd5"];

function renderPieChart() {
  const totals = computeServiceTotals();
  // Revenue contribution per service (amount * rate), used as the pie's slices
  const revenueByService = state.services.map((s) => {
    const revenue = state.transactions
      .filter((t) => t.service === s.service)
      .reduce((sum, t) => sum + t.amount * t.revenuePerKwacha, 0);
    return { service: s.service, revenue };
  });
  const grandTotal = revenueByService.reduce((sum, s) => sum + s.revenue, 0) || 1;

  const canvas = document.getElementById("pie-canvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const radius = Math.min(cx, cy) - 8;
  let startAngle = -Math.PI / 2;

  revenueByService.forEach((slice, i) => {
    const sliceAngle = (slice.revenue / grandTotal) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, startAngle, startAngle + sliceAngle);
    ctx.closePath();
    ctx.fillStyle = PIE_COLORS[i % PIE_COLORS.length];
    ctx.fill();
    startAngle += sliceAngle;
  });

  document.getElementById("pie-legend").innerHTML = revenueByService
    .map((s, i) => {
      const pct = ((s.revenue / grandTotal) * 100).toFixed(1);
      return `<div class="legend-item"><span class="legend-swatch" style="background:${PIE_COLORS[i % PIE_COLORS.length]}"></span>${s.service} — ${pct}%</div>`;
    })
    .join("");
}

function renderBoothRevenue() {
  const rows = computeBoothRevenue();
  document.getElementById("booth-revenue-body").innerHTML = rows
    .map((r) => `<tr><td>${r.booth}</td><td>${r.location}</td><td>${r.count}</td><td class="mono">K${r.revenue.toFixed(2)}</td></tr>`)
    .join("");
}

function renderFrequencyTable() {
  const matrix = computeServiceFrequency();
  const head = document.getElementById("frequency-head");
  head.innerHTML = "<th>Booth</th>" + state.services.map((s) => `<th>${s.service}</th>`).join("");

  document.getElementById("frequency-body").innerHTML = state.booths
    .map((b) => {
      const cells = state.services.map((s) => `<td class="mono">${matrix[b.booth][s.service]}</td>`).join("");
      return `<tr><td>${b.booth}</td>${cells}</tr>`;
    })
    .join("");
}

function renderDashboard() {
  renderSummaryTiles();
  renderLimitBars();
  renderTaxBars();
  renderPieChart();
  renderBoothRevenue();
  renderFrequencyTable();
}

// ============================================================
// SECTION 11: RENDERING — Transactions Log page (with search)
// ============================================================
function renderTransactionsLog() {
  const query = (document.getElementById("txn-search").value || "").toLowerCase();
  const rows = state.transactions.filter(
    (t) => t.id.toLowerCase().includes(query) || t.booth.toLowerCase().includes(query) || t.service.toLowerCase().includes(query)
  );

  document.getElementById("transactions-count").textContent = `${rows.length} of ${state.transactions.length} transactions shown`;

  document.getElementById("transactions-body").innerHTML = rows
    .map((t) => {
      const afterTax = t.amount * (1 - TAX_RATE);
      return `<tr>
        <td class="mono">${t.id}</td><td>${t.booth}</td><td>${t.location}</td>
        <td>${t.service}</td><td class="mono">${t.revenuePerKwacha}</td>
        <td class="mono">${t.amount.toFixed(2)}</td><td class="mono">${afterTax.toFixed(2)}</td>
      </tr>`;
    })
    .join("");
}

// ============================================================
// SECTION 11b: EXPORT TRANSACTION DATA (use case: Generate reports)
// Builds a CSV client-side from whatever's currently in state
// (local or server-sourced) and triggers a browser download —
// no server round-trip needed for this use case.
// ============================================================
function exportTransactionsToCSV() {
  const header = ["Transaction ID", "Booth", "Location", "Service", "Revenue per Kwacha", "Amount", "Amount after Tax"];
  const rows = state.transactions.map((t) => [
    t.id,
    t.booth,
    t.location,
    t.service,
    t.revenuePerKwacha,
    t.amount.toFixed(2),
    (t.amount * (1 - TAX_RATE)).toFixed(2),
  ]);

  const csv = [header, ...rows].map((row) => row.map(csvEscape).join(",")).join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `wina-bwangu-transactions-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  showToast("success", "Export ready", `${state.transactions.length} transactions exported to CSV.`);
}

function csvEscape(value) {
  const str = String(value);
  return /[",\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
}

// ============================================================
// SECTION 12: RENDERING — Reference page
// ============================================================
function renderReferencePage() {
  document.getElementById("service-catalogue-body").innerHTML = state.services
    .map((s) => `<tr><td>${s.service}</td><td class="mono">${s.monthLimit.toLocaleString()}</td><td class="mono">${s.revenuePerKwacha}</td></tr>`)
    .join("");

  document.getElementById("booth-offerings-body").innerHTML = state.booths
    .map((b) => `<tr><td>${b.booth}</td><td>${b.location}</td><td>${(state.boothServices[b.booth] || []).join(", ")}</td></tr>`)
    .join("");
}

// ============================================================
// SECTION 13: AJAX BOOTSTRAP (talks to the Exercise 3 server, if any)
// This is what upgrades the prototype from "hard-coded client data"
// to a real client/server split. If no server responds (e.g. the
// HTML file is just opened directly in a browser), the app quietly
// keeps using the local data.js copy — no error shown to the user.
// ============================================================
async function tryLoadFromServer() {
  try {
    const res = await fetch("/api/bootstrap");
    if (!res.ok) return;
    const data = await res.json();

    state.booths = data.booths;
    state.services = data.services;
    state.boothServices = data.boothServices;
    state.transactions = data.transactions;
    state.usingServer = true;

    document.getElementById("data-source-tag").textContent = "source: server (Ajax)";
  } catch (err) {
    // No server running — that's fine, stay on local data.js
  }
}

async function postTransactionToServer(transaction) {
  const res = await fetch("/api/transactions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(transaction),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || "Server rejected the transaction");
  }
  const saved = await res.json();
  state.transactions.push(saved);
}

// ============================================================
// SECTION 14: INIT
// ============================================================
async function init() {
  await tryLoadFromServer(); // may upgrade state.transactions etc.

  setupNavigation();
  populateBoothDropdown();

  document.getElementById("txn-booth").addEventListener("change", onBoothChange);
  document.getElementById("txn-service").addEventListener("change", onServiceChange);
  document.getElementById("txn-amount").addEventListener("input", recalculateTax);
  document.getElementById("transaction-form").addEventListener("submit", handleTransactionSubmit);
  document.getElementById("txn-search").addEventListener("input", renderTransactionsLog);
  document.getElementById("export-btn").addEventListener("click", exportTransactionsToCSV);

  resetTransactionForm();
  renderDashboard();
  renderTransactionsLog();
  renderReferencePage();
}

document.addEventListener("DOMContentLoaded", init);
