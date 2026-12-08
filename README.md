
# Wina Bwangu: Mobile Booth Console

A web app for managing mobile money booth transactions. It records transactions, enforces monthly credit limits, calculates tax and shows live totals and charts. It was built for a university case study in two stages:

1. **Client prototype**: a front end that runs entirely in the browser
2. **Server prototype**: an Express and SQLite back end that the same front end switches to automatically

## Features

- Navigation between four pages without page reloads: **Dashboard**, **New Transaction**, **Transactions Log** and **Booths & Services**
- New Transaction form with cascading dropdowns: choosing a booth fills in its location and filters the available services, and choosing a service fills in its revenue rate
- Auto-generated transaction IDs
- Tax and amount after tax calculated as you type, with data bars
- Cumulative totals per service and the remaining monthly limit, shown as bars
- Revenue per booth, service frequency per booth, total revenue and total capital
- Canvas pie chart of revenue share by service
- Pre-loaded with the 308 transactions from the case study
- Validation with toast messages and inline errors. The server re-validates every transaction.
- Responsive layout: the sidebar becomes a top bar below 720 px

## Project structure

```
client/                 Front end
  index.html            All four pages
  css/style.css         Styles, toasts, responsive rules
  js/data.js            Case-study data (used when no server is running)
  js/app.js             App logic
server/                 Back end
  server.js             Express entry point (static files, API, error handling)
  routes/api.js         API routes
  db.js                 SQLite schema, seeding and queries
  store.js              Thin wrapper over the database
  calculations.js       Pure calculation and validation functions
  data/data.json        Seed data
  tests/                Unit and regression tests
  TEST_PLAN.md          Written test plan
```

## Running

**Client only** (no install): open `client/index.html` in a browser. The sidebar shows `source: local`.

**Client and server** (recommended):

```bash
cd server
npm install
npm start
```

Open <http://localhost:3000>. The client detects the server and switches to it, and the sidebar shows `source: server (Ajax)`. New transactions are then POSTed to the server, validated and saved in SQLite. The database file `server/data/wina_bwangu.db` is created on first run. Set the `PORT` environment variable to use a different port.

Requires Node.js. `better-sqlite3` is a native module, so installation may need build tools on some systems.

## API

| Method | Route | Description |
|---|---|---|
| GET | `/api/bootstrap` | Everything the client needs on load: booths, services, booth-to-service mapping and transactions |
| GET | `/api/transactions` | All transactions |
| POST | `/api/transactions` | Validate and add a transaction |
| GET | `/api/dashboard` | Totals, per-booth revenue and service frequency |

## Testing

```bash
cd server
npm test
```

Runs 17 tests with Node's built-in test runner and no extra dependencies:

- 11 unit tests for tax, totals, booth revenue, frequency, grand totals and input validation
- 6 regression tests that check the same logic against the full 308-transaction dataset

See [`server/TEST_PLAN.md`](server/TEST_PLAN.md) for the full plan.

## Case study requirements

| Requirement | Implementation |
|---|---|
| Auto-generated transaction ID | `generateTransactionId()` (client and server) |
| Booth dropdown fills location | `onBoothChange()` |
| Service dropdown filtered by booth, with revenue rate | `onBoothChange()`, `onServiceChange()` |
| Amount after tax and data bars | `recalculateTax()`, `renderTaxBars()` |
| 308 transactions pre-loaded | `data.json` seeded into SQLite |
| Cumulative totals and remaining monthly limit | `computeServiceTotals()`, `renderLimitBars()` |
| Cumulative revenue per booth | `computeBoothRevenue()` |
| Service frequency per booth | `computeServiceFrequency()` |
| Total revenue and total capital | `computeGrandTotals()` |
| Pie chart | `renderPieChart()` |

## Assumptions

- **Tax rate** is a flat 5%. The case study doesn't give one.
- **Total capital** is the sum of the five services' fixed monthly limits, not a figure derived from transactions.
- **The pie chart** shows revenue share by service rather than revenue against capital, because those two numbers are orders of magnitude apart and wouldn't make a useful chart.

## Tech

JavaScript (vanilla front end), Node.js, Express, SQLite (`better-sqlite3`), HTML and CSS.