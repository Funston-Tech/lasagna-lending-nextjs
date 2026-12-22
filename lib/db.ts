import Database from "better-sqlite3";
import path from "node:path";

const globalForDatabase = globalThis as typeof globalThis & {
  lasagnaLendingDb?: Database.Database;
};

export function getDb(): Database.Database {
  if (!globalForDatabase.lasagnaLendingDb) {
    const db = new Database(path.join(process.cwd(), "lasagna-lending.db"));

    db.pragma("foreign_keys = ON");
    db.pragma("journal_mode = WAL");
    db.pragma("busy_timeout = 5000");
    db.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        phone_number TEXT NOT NULL UNIQUE,
        first_name TEXT NOT NULL,
        last_name TEXT NOT NULL,
        dob TEXT NOT NULL,
        address_line1 TEXT NOT NULL,
        city TEXT NOT NULL,
        state TEXT NOT NULL,
        postal_code TEXT NOT NULL,
        ssn_last4 TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS applications (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        requested_amount INTEGER NOT NULL CHECK (requested_amount > 0),
        status TEXT NOT NULL DEFAULT 'pending',
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users (id)
      );

      CREATE INDEX IF NOT EXISTS applications_user_id_idx
        ON applications (user_id);
    `);

    globalForDatabase.lasagnaLendingDb = db;
  }

  return globalForDatabase.lasagnaLendingDb;
}
