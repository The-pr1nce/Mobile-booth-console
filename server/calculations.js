// ============================================================
// CALCULATIONS MODULE
// Pure, framework-free functions that turn raw transactions into
// the dashboard figures required by the case study. Kept separate
// from server.js so they can be unit-tested in isolation (see
// tests/calculations.test.js) without spinning up an HTTP server.
// ============================================================

const TAX_RATE = 0.05;

// --- Section: tax --------------------------------------------------
function calculateAfterTax(amount) {
  if (typeof amount !== "number" || Number.isNaN(amount)) {
    throw new TypeError("amount must be a number");
  }
  return {
    tax: round2(amount * TAX_RATE),
    afterTax: round2(amount * (1 - TAX_RATE)),
  };
}

// --- Section: per-service cumulative totals / remaining credit -----
function computeServiceTotals(services, transactions) {
  return services.map((s) => {
    const cumulative = round2(
      transactions.filter((t) => t.service === s.service).reduce((sum, t) => sum + t.amount, 0)
    );
    return {
      service: s.service,
      monthLimit: s.monthLimit,
      cumulative,
      remaining: round2(s.monthLimit - cumulative),
      percentUsed: round2((cumulative / s.monthLimit) * 100),
    };
  });
}

// --- Section: per-booth cumulative revenue --------------------------
function computeBoothRevenue(booths, transactions) {
  return booths.map((b) => {
    const boothTxns = transactions.filter((t) => t.booth === b.booth);
    const revenue = round2(boothTxns.reduce((sum, t) => sum + t.amount * t.revenuePerKwacha, 0));
    return { booth: b.booth, location: b.location, count: boothTxns.length, revenue };
  });
}

// --- Section: service frequency matrix -------------------------------
function computeServiceFrequency(booths, services, transactions) {
  const matrix = {};
  booths.forEach((b) => {
    matrix[b.booth] = {};
    services.forEach((s) => (matrix[b.booth][s.service] = 0));
  });
  transactions.forEach((t) => {
    if (matrix[t.booth] && t.service in matrix[t.booth]) {
      matrix[t.booth][t.service] += 1;
    }
  });
  return matrix;
}

// --- Section: grand totals (Total Revenue / Total Capital) -----------
function computeGrandTotals(services, transactions) {
  const totalRevenue = round2(transactions.reduce((sum, t) => sum + t.amount * t.revenuePerKwacha, 0));
  const totalCapital = services.reduce((sum, s) => sum + s.monthLimit, 0);
  return { totalRevenue, totalCapital, totalTransactions: transactions.length };
}

// --- Section: validation (mirrors the client-side rules server-side,
// since a client-side check alone can always be bypassed) ------------
function validateTransactionInput(input, services, boothServices, existingTransactions) {
  const errors = [];

  if (!input || typeof input !== "object") {
    return ["Request body must be a JSON object."];
  }
  if (!input.booth) errors.push("booth is required.");
  if (!input.service) errors.push("service is required.");
  if (typeof input.amount !== "number" || !Number.isFinite(input.amount) || input.amount <= 0) {
    errors.push("amount must be a positive number.");
  }
  if (input.booth && input.service && boothServices[input.booth] && !boothServices[input.booth].includes(input.service)) {
    errors.push(`${input.booth} does not offer ${input.service}.`);
  }

  if (errors.length === 0) {
    const serviceInfo = services.find((s) => s.service === input.service);
    if (serviceInfo) {
      const cumulative = existingTransactions
        .filter((t) => t.service === input.service)
        .reduce((sum, t) => sum + t.amount, 0);
      const remaining = serviceInfo.monthLimit - cumulative;
      if (input.amount > remaining) {
        errors.push(`Insufficient available credit — only ${remaining.toFixed(2)} left on ${input.service} this month.`);
      }
    }
  }

  return errors;
}

// --- helper -----------------------------------------------------------
function round2(n) {
  return Math.round(n * 100) / 100;
}

module.exports = {
  TAX_RATE,
  calculateAfterTax,
  computeServiceTotals,
  computeBoothRevenue,
  computeServiceFrequency,
  computeGrandTotals,
  validateTransactionInput,
  round2,
};
