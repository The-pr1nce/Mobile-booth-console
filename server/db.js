// ============================================================
// DATABASE MODULE (SQLite via better-sqlite3)
// This replaces the earlier in-memory store with a real, persisted
// database file (wina_bwangu.db), matching the case study's explicit
// requirement for "a database" and the four tables from the
// Exercise 1 ER diagram: Mobile Booth, Service, Booth Service
// (junction table), Transaction.
// ============================================================
const Database = require("better-sqlite3");
const fs = require("fs");
const path = require("path");

const DB_PATH = path.join(__dirname, "data", "wina_bwangu.db");
const SEED_PATH = path.join(__dirname, "data", "data.json");

const db = new Database(DB_PATH);
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

// ============================================================
// SECTION: SCHEMA — four tables, mirroring the Ex1 ER diagram
// ============================================================
db.exec(`
  CREATE TABLE IF NOT EXISTS mobile_booths (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE NOT NULL,
    location TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE NOT NULL,
    month_limit REAL NOT NULL,
    revenue_per_kwacha REAL NOT NULL
  );

  CREATE TABLE IF NOT EXISTS booth_services (
    booth_id INTEGER NOT NULL REFERENCES mobile_booths(id),
    service_id INTEGER NOT NULL REFERENCES services(id),
    PRIMARY KEY (booth_id, service_id)
  );

  CREATE TABLE IF NOT EXISTS transactions (
    id TEXT PRIMARY KEY,
    booth_id INTEGER NOT NULL REFERENCES mobile_booths(id),
    service_id INTEGER NOT NULL REFERENCES services(id),
    amount REAL NOT NULL,
    tax REAL NOT NULL,
    date_created TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

// ============================================================
// SECTION: SEEDING — load data.json once, only if the DB is empty
// ============================================================
function seedIfEmpty() {
  const boothCount = db.prepare("SELECT COUNT(*) AS n FROM mobile_booths").get().n;
  if (boothCount > 0) return; // already seeded on a previous run

  const seed = JSON.parse(fs.readFileSync(SEED_PATH, "utf-8"));
  const TAX_RATE = 0.05;

  const insertBooth = db.prepare("INSERT INTO mobile_booths (name, location) VALUES (?, ?)");
  const insertService = db.prepare("INSERT INTO services (name, month_limit, revenue_per_kwacha) VALUES (?, ?, ?)");
  const insertBoothService = db.prepare("INSERT INTO booth_services (booth_id, service_id) VALUES (?, ?)");
  const insertTransaction = db.prepare(
    "INSERT INTO transactions (id, booth_id, service_id, amount, tax) VALUES (?, ?, ?, ?, ?)"
  );

  const seedAll = db.transaction(() => {
    const boothIds = {};
    seed.booths.forEach((b) => {
      const info = insertBooth.run(b.booth, b.location);
      boothIds[b.booth] = info.lastInsertRowid;
    });

    const serviceIds = {};
    seed.services.forEach((s) => {
      const info = insertService.run(s.service, s.monthLimit, s.revenuePerKwacha);
      serviceIds[s.service] = info.lastInsertRowid;
    });

    Object.entries(seed.boothServices).forEach(([boothName, services]) => {
      services.forEach((serviceName) => {
        insertBoothService.run(boothIds[boothName], serviceIds[serviceName]);
      });
    });

    seed.transactions.forEach((t) => {
      insertTransaction.run(
        t.id,
        boothIds[t.booth],
        serviceIds[t.service],
        t.amount,
        Math.round(t.amount * TAX_RATE * 100) / 100
      );
    });
  });

  seedAll();
  console.log(`Seeded database: ${seed.booths.length} booths, ${seed.services.length} services, ${seed.transactions.length} transactions.`);
}

seedIfEmpty();

// ============================================================
// SECTION: READ — reshape SQL rows back into the plain-object shape
// calculations.js already expects, so no other file has to change.
// ============================================================
function getData() {
  const booths = db.prepare("SELECT name AS booth, location FROM mobile_booths").all();

  const services = db
    .prepare("SELECT name AS service, month_limit AS monthLimit, revenue_per_kwacha AS revenuePerKwacha FROM services")
    .all();

  const boothServiceRows = db
    .prepare(
      `SELECT mb.name AS booth, s.name AS service
       FROM booth_services bs
       JOIN mobile_booths mb ON mb.id = bs.booth_id
       JOIN services s ON s.id = bs.service_id`
    )
    .all();
  const boothServices = {};
  booths.forEach((b) => (boothServices[b.booth] = []));
  boothServiceRows.forEach((row) => boothServices[row.booth].push(row.service));

  const transactions = db
    .prepare(
      `SELECT t.id, mb.name AS booth, mb.location AS location, s.name AS service,
              s.revenue_per_kwacha AS revenuePerKwacha, t.amount, t.tax, t.date_created AS dateCreated
       FROM transactions t
       JOIN mobile_booths mb ON mb.id = t.booth_id
       JOIN services s ON s.id = t.service_id
       ORDER BY t.id`
    )
    .all();

  return { booths, services, boothServices, transactions };
}

// ============================================================
// SECTION: WRITE — insert a new transaction
// ============================================================
function addTransaction(transaction) {
  const booth = db.prepare("SELECT id FROM mobile_booths WHERE name = ?").get(transaction.booth);
  const service = db.prepare("SELECT id FROM services WHERE name = ?").get(transaction.service);
  const tax = Math.round(transaction.amount * 0.05 * 100) / 100;

  db.prepare("INSERT INTO transactions (id, booth_id, service_id, amount, tax) VALUES (?, ?, ?, ?, ?)").run(
    transaction.id,
    booth.id,
    service.id,
    transaction.amount,
    tax
  );

  return { ...transaction, tax };
}

function generateTransactionId() {
  const row = db.prepare("SELECT id FROM transactions ORDER BY id DESC LIMIT 1").get();
  const maxNum = row ? parseInt(row.id.replace("WB", ""), 10) : 0;
  return "WB" + String(maxNum + 1).padStart(7, "0");
}

module.exports = { getData, addTransaction, generateTransactionId, db };
