// ============================================================
// REGRESSION TESTS
// Where calculations.test.js checks logic in isolation with small
// fixtures, this file re-runs the same functions against the FULL
// real dataset (all 308 case-study transactions) and checks
// invariants that must always hold. Run this after any change to
// calculations.js, store.js, or data.json to catch anything the
// unit tests alone might miss.
// ============================================================
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const calc = require("../calculations");

const data = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "data", "data.json"), "utf-8"));

test("REGRESSION: dataset still has exactly 308 transactions (Appendix 1)", () => {
  assert.equal(data.transactions.length, 308);
});

test("REGRESSION: every transaction references a real booth and service", () => {
  const boothCodes = data.booths.map((b) => b.booth);
  const serviceNames = data.services.map((s) => s.service);
  for (const t of data.transactions) {
    assert.ok(boothCodes.includes(t.booth), `Unknown booth: ${t.booth}`);
    assert.ok(serviceNames.includes(t.service), `Unknown service: ${t.service}`);
  }
});

test("REGRESSION: service cumulative totals across all booths sum to the grand revenue total", () => {
  // NOTE: this test originally used assert.equal() and failed by 2 ngwee
  // (32033.71 vs 32033.69) — each booth's revenue is rounded to 2dp
  // BEFORE being summed, so rounding 6 already-rounded numbers can drift
  // slightly from rounding one long sum. That's expected floating-point
  // behaviour, not a calculation bug, so the fix is an epsilon-tolerant
  // comparison here rather than changing calculations.js. Documented in
  // the test plan as a regression finding.
  const serviceTotals = calc.computeServiceTotals(data.services, data.transactions);
  const boothRevenue = calc.computeBoothRevenue(data.booths, data.transactions);
  const grand = calc.computeGrandTotals(data.services, data.transactions);

  const revenueFromBooths = calc.round2(boothRevenue.reduce((sum, b) => sum + b.revenue, 0));
  assert.ok(
    Math.abs(revenueFromBooths - grand.totalRevenue) < 0.05,
    `Expected ~${grand.totalRevenue}, got ${revenueFromBooths}`
  );

  const cumulativeAcrossServices = serviceTotals.reduce((sum, s) => sum + s.cumulative, 0);
  assert.equal(cumulativeAcrossServices, data.transactions.reduce((sum, t) => sum + t.amount, 0));
});

test("REGRESSION: service frequency matrix totals match the transaction count", () => {
  const matrix = calc.computeServiceFrequency(data.booths, data.services, data.transactions);
  let total = 0;
  for (const booth of Object.keys(matrix)) {
    for (const service of Object.keys(matrix[booth])) {
      total += matrix[booth][service];
    }
  }
  assert.equal(total, data.transactions.length);
});

test("REGRESSION: total capital always equals the sum of the five fixed monthly limits", () => {
  const grand = calc.computeGrandTotals(data.services, data.transactions);
  assert.equal(grand.totalCapital, 350000 + 160000 + 70000 + 80000 + 80000);
});

test("REGRESSION: no service's cumulative usage is negative", () => {
  const totals = calc.computeServiceTotals(data.services, data.transactions);
  totals.forEach((s) => assert.ok(s.cumulative >= 0));
});
