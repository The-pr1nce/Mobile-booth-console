# Test Plan — Wina Bwangu Web App (Server-Side Prototype)

## 1. Scope
This plan covers the calculation and validation logic in `calculations.js`,
exercised through:
- **Unit tests** (`tests/calculations.test.js`) — small, hand-picked fixtures
  that isolate one function at a time.
- **Regression tests** (`tests/regression.test.js`) — the same functions run
  against the *full* 308-transaction case-study dataset, to check invariants
  that must hold no matter how the data changes.

Run both with:
```
npm test
```
which runs `node --test tests/` (Node's built-in test runner — no extra
dependencies to install).

## 2. Unit test cases

| # | Function | Input | Expected result |
|---|----------|-------|------------------|
| 1 | `calculateAfterTax` | amount = 1000 | tax = 50, afterTax = 950 |
| 2 | `calculateAfterTax` | amount = "not a number" | throws `TypeError` |
| 3 | `computeServiceTotals` | 2 Airtel transactions (200, 300) against a 1000 limit | cumulative = 500, remaining = 500 |
| 4 | `computeServiceTotals` | no transactions | cumulative = 0, remaining = full limit |
| 5 | `computeBoothRevenue` | Wina1 transactions of 200 (Airtel @0.05) and 100 (MTN @0.06) | revenue = 16 |
| 6 | `computeServiceFrequency` | 3 fixture transactions across 2 booths | matrix counts match exactly |
| 7 | `computeGrandTotals` | fixture set | totalRevenue and totalCapital match hand-calculated values |
| 8 | `validateTransactionInput` | empty object `{}` | errors include "booth is required." and "service is required." |
| 9 | `validateTransactionInput` | booth that doesn't offer the chosen service | error mentions "does not offer" |
| 10 | `validateTransactionInput` | amount greater than remaining credit | error mentions "Insufficient available credit" |
| 11 | `validateTransactionInput` | valid booth/service/amount within limit | no errors returned |

**Result at time of writing: 11/11 pass.**

## 3. Regression test cases

Regression tests re-check the above logic against the real dataset after any
code change, to catch anything the narrow unit tests might miss.

| # | Check | Why it matters |
|---|-------|-----------------|
| 1 | Dataset still has exactly 308 transactions | Confirms Appendix 1 wasn't accidentally truncated/duplicated when loaded |
| 2 | Every transaction references a real booth and service | Catches typos or bad joins between the three source tables |
| 3 | Sum of per-booth revenue ≈ grand total revenue | Cross-checks two independently-computed aggregates agree |
| 4 | Service frequency matrix total = transaction count | Confirms no transaction is double-counted or dropped when building the matrix |
| 5 | Total Capital = 350,000 + 160,000 + 70,000 + 80,000 + 80,000 | Confirms the fixed capital figure doesn't drift as transactions are added |
| 6 | No service's cumulative usage is negative | Sanity check on the subtraction logic |

**Result at time of writing: 6/6 pass.**

### Regression finding (documented, not a bug)
Test #3 originally used a strict `assert.equal()` and failed by 2 ngwee
(K32,033.71 vs K32,033.69). Each booth's revenue is rounded to 2 decimal
places *before* being summed across 6 booths, while the grand total is
rounded once after summing every transaction — rounding six already-rounded
numbers can drift slightly from rounding one long sum. This is expected
floating-point behaviour, not a calculation error, so the test was changed
to an epsilon-tolerant comparison (`< 0.05` difference) rather than changing
the calculation logic itself. This is worth mentioning in the report as an
example of what regression testing is for: catching an assumption (exact
equality) that doesn't hold once real-world rounding is involved.

## 4. Manual / integration test cases (API level)
Performed with `curl` against the running server:

| # | Request | Expected |
|---|---------|----------|
| 1 | `POST /api/transactions` with a valid booth/service/amount | `201`, returns the new transaction with an auto-generated `WB000031x` ID |
| 2 | `POST /api/transactions` with a service the booth doesn't offer (e.g. Wina4 + Zanaco) | `400`, message: "Wina4 does not offer Zanaco." |
| 3 | `POST /api/transactions` with an amount exceeding remaining credit | `400`, message states exact remaining balance |
| 4 | `GET /api/dashboard` | `200`, returns serviceTotals, boothRevenue, serviceFrequency, grandTotals |

All four passed manually during development (see terminal transcript in the
report appendix).

## 5. How to re-run everything
```bash
cd server
npm install
npm test          # unit + regression tests
npm start         # then open http://localhost:3000 in a browser
```
