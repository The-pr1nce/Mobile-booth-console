// ============================================================
// SERVER ENTRY POINT
// Exercise 3: Server-side prototype for the Wina Bwangu Web App.
// Responsibilities:
//   1. Serve the Exercise 2 client as static files
//   2. Expose the JSON API the client calls via Ajax (routes/api.js)
//   3. Own the "database" tier (store.js) and enforce validation
//      server-side, independent of whatever the client already did
// ============================================================
const express = require("express");
const path = require("path");
const apiRouter = require("./routes/api");

const app = express();
const PORT = process.env.PORT || 3000;

// --- SECTION: middleware -------------------------------------------------
app.use(express.json()); // parse JSON bodies for POST /api/transactions

app.use((req, res, next) => {
  // Minimal request log — useful during marking/demo to show Ajax calls landing
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

// --- SECTION: static client (Exercise 2 output) ---------------------------
app.use(express.static(path.join(__dirname, "..", "client")));

// --- SECTION: API routes ---------------------------------------------------
app.use("/api", apiRouter);

// --- SECTION: centralised error handler ------------------------------------
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Unexpected server error." });
});

// --- SECTION: start -----------------------------------------------------
app.listen(PORT, () => {
  console.log(`Wina Bwangu server running: http://localhost:${PORT}`);
});

module.exports = app;
