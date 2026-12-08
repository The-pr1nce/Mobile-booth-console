// ============================================================
// API ROUTES
// One Express router covering every endpoint the client's Ajax
// calls need. Kept thin: routes only handle HTTP concerns
// (params, status codes) and delegate all business logic to
// calculations.js and store.js.
// ============================================================
const express = require("express");
const router = express.Router();
const calc = require("../calculations");
const store = require("../store");

// --- SECTION: bootstrap — everything the client needs on first load ---
router.get("/bootstrap", (req, res) => {
  const data = store.getData();
  res.json({
    booths: data.booths,
    services: data.services,
    boothServices: data.boothServices,
    transactions: data.transactions,
  });
});

// --- SECTION: transactions (list + create) -----------------------------
router.get("/transactions", (req, res) => {
  res.json(store.getData().transactions);
});

router.post("/transactions", (req, res) => {
  const data = store.getData();
  const input = req.body;

  // Server-side validation — never trust the client alone
  const errors = calc.validateTransactionInput(input, data.services, data.boothServices, data.transactions);
  if (errors.length > 0) {
    return res.status(400).json({ message: errors[0], errors });
  }

  const boothInfo = data.booths.find((b) => b.booth === input.booth);
  const serviceInfo = data.services.find((s) => s.service === input.service);

  const transaction = {
    id: store.generateTransactionId(),
    booth: input.booth,
    location: boothInfo.location,
    service: input.service,
    revenuePerKwacha: serviceInfo.revenuePerKwacha,
    amount: input.amount,
  };

  store.addTransaction(transaction);
  res.status(201).json(transaction);
});

// --- SECTION: dashboard aggregates --------------------------------------
router.get("/dashboard", (req, res) => {
  const data = store.getData();
  res.json({
    serviceTotals: calc.computeServiceTotals(data.services, data.transactions),
    boothRevenue: calc.computeBoothRevenue(data.booths, data.transactions),
    serviceFrequency: calc.computeServiceFrequency(data.booths, data.services, data.transactions),
    grandTotals: calc.computeGrandTotals(data.services, data.transactions),
  });
});

module.exports = router;
