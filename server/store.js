// ============================================================
// DATA STORE — now backed by a real SQLite database (db.js).
// Kept as its own file so routes/api.js doesn't need to know or
// care whether the data lives in SQLite, another DB, or memory —
// it just calls getData()/addTransaction()/generateTransactionId().
// ============================================================
module.exports = require("./db");
