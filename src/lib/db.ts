import Database from "better-sqlite3";
import path from "path";

const dbPath = path.join(process.cwd(), "data", "blog.db");
const db = new Database(dbPath);

db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    content TEXT NOT NULL DEFAULT '',
    excerpt TEXT,
    published INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now')),
    tags TEXT
  );
`);

// Seed admin user if not exists
const seed = db.prepare("SELECT COUNT(*) as count FROM users").get() as { count: number };
if (seed.count === 0) {
  db.prepare("INSERT INTO users (username, password) VALUES (?, ?)").run(
    "admin",
    "admin123"
  );
  console.log("✓ Admin user seeded (admin / admin123)");
}

export default db;
