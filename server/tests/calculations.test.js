// ============================================================
// UNIT TESTS
// Run with: npm test   (uses Node's built-in test runner, no
// extra dependencies needed). Each test isolates one function
// from calculations.js with small, hand-picked fixture data —
// not the full 308-row dataset — so failures point at the exact
// piece of logic that broke.
// ============================================================
const test = require("node:test");
const assert = require("node:assert/strict");
const calc = require("../calculations");

// --- fixtures shared across tests ------------------------------------
const services = [
  { service: "Airtel Money", monthLimit: 1000, revenuePerKwacha: 0.05 },
  { service: "MTN Money", monthLimit: 500, revenuePerKwacha: 0.06 },
];
const booths = [
  { booth: "Wina1", location: "Lusaka CPD" },
  { booth: "Wina2", location: "Libala" },
];
const boothServices = {
  Wina1: ["Airtel Money", "MTN Money"],
  Wina2: ["Airtel Money"],
};
const transactions = [
  { id: "WB0000001", booth: "Wina1", location: "Lusaka CPD", service: "Airtel Money", revenuePerKwacha: 0.05, amount: 200 },
  { id: "WB0000002", booth: "Wina1", location: "Lusaka CPD", service: "MTN Money", revenuePerKwacha: 0.06, amount: 100 },
  { id: "WB0000003", booth: "Wina2", location: "Libala", service: "Airtel Money", revenuePerKwacha: 0.05, amount: 300 },
];

// --- SECTION: tax calculation ------------------------------------------
test("calculateAfterTax computes 5% tax correctly", () => {
  const result = calc.calculateAfterTax(1000);
  assert.equal(result.tax, 50);
  assert.equal(result.afterTax, 950);
});

test("calculateAfterTax rejects non-numeric input", () => {
  assert.throws(() => calc.calculateAfterTax("not a number"), TypeError);
});

// --- SECTION: service totals / remaining credit -------------------------
test("computeServiceTotals sums cumulative amount per service", () => {
  const totals = calc.computeServiceTotals(services, transactions);
  const airtel = totals.find((s) => s.service === "Airtel Money");
  assert.equal(airtel.cumulative, 500); // 200 + 300
  assert.equal(airtel.remaining, 500); // 1000 - 500
});

test("computeServiceTotals returns full limit as remaining when no transactions exist", () => {
  const totals = calc.computeServiceTotals(services, []);
  const mtn = totals.find((s) => s.service === "MTN Money");
  assert.equal(mtn.cumulative, 0);
  assert.equal(mtn.remaining, 500);
});

// --- SECTION: booth revenue ------------------------------------------------
test("computeBoothRevenue sums amount*rate per booth", () => {
  const rows = calc.computeBoothRevenue(booths, transactions);
  const wina1 = rows.find((b) => b.booth === "Wina1");
  // (200*0.05) + (100*0.06) = 10 + 6 = 16
  assert.equal(wina1.revenue, 16);
  assert.equal(wina1.count, 2);
});

// --- SECTION: service frequency matrix -------------------------------------
test("computeServiceFrequency counts transactions per booth per service", () => {
  const matrix = calc.computeServiceFrequency(booths, services, transactions);
  assert.equal(matrix.Wina1["Airtel Money"], 1);
  assert.equal(matrix.Wina1["MTN Money"], 1);
  assert.equal(matrix.Wina2["Airtel Money"], 1);
  assert.equal(matrix.Wina2["MTN Money"], 0);
});

// --- SECTION: grand totals ---------------------------------------------------
test("computeGrandTotals sums revenue and fixed capital", () => {
  const totals = calc.computeGrandTotals(services, transactions);
  assert.equal(totals.totalRevenue, 16 + 15); // Wina1(16) + Wina2 airtel(300*0.05=15)
  assert.equal(totals.totalCapital, 1500); // 1000 + 500
  assert.equal(totals.totalTransactions, 3);
});

// --- SECTION: validation -----------------------------------------------------
test("validateTransactionInput rejects missing fields", () => {
  const errors = calc.validateTransactionInput({}, services, boothServices, transactions);
  assert.ok(errors.includes("booth is required."));
  assert.ok(errors.includes("service is required."));
});

test("validateTransactionInput rejects a service the booth doesn't offer", () => {
  const errors = calc.validateTransactionInput(
    { booth: "Wina2", service: "MTN Money", amount: 10 },
    services,
    boothServices,
    transactions
  );
  assert.ok(errors.some((e) => e.includes("does not offer")));
});

test("validateTransactionInput rejects an amount over the remaining credit limit", () => {
  // MTN Money limit is 500, already has 100 used -> 400 remaining
  const errors = calc.validateTransactionInput(
    { booth: "Wina1", service: "MTN Money", amount: 450 },
    services,
    boothServices,
    transactions
  );
  assert.ok(errors.some((e) => e.includes("Insufficient available credit")));
});

test("validateTransactionInput accepts a valid transaction within limits", () => {
  const errors = calc.validateTransactionInput(
    { booth: "Wina1", service: "MTN Money", amount: 50 },
    services,
    boothServices,
    transactions
  );
  assert.deepEqual(errors, []);
});
