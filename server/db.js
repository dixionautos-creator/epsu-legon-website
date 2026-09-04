// EPSU Legon – Database layer (SQLite via better-sqlite3)
import Database from 'better-sqlite3';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Allow the DB file path to be overridden via environment variable
const DB_PATH = process.env.DB_PATH
  ? path.resolve(process.env.DB_PATH)
  : path.join(__dirname, 'data', 'epsulegon.db');

// Ensure the data directory exists before opening the database
fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });

const db = new Database(DB_PATH);

// Enable WAL mode for better concurrent read performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// ---------------------------------------------------------------------------
// Schema Initialization (synchronous — runs once at startup)
// ---------------------------------------------------------------------------
export function initSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS submissions (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      type        TEXT NOT NULL,
      name        TEXT NOT NULL,
      email       TEXT,
      phone       TEXT,
      hall        TEXT,
      level       TEXT,
      interest    TEXT,
      message     TEXT,
      prayer_request TEXT,
      status      TEXT NOT NULL DEFAULT 'new',
      created_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%d %H:%M:%S', 'now'))
    );

    CREATE TABLE IF NOT EXISTS content (
      section    TEXT PRIMARY KEY,
      payload    TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%d %H:%M:%S', 'now'))
    );

    CREATE TABLE IF NOT EXISTS counters (
      id     INTEGER PRIMARY KEY,
      visits INTEGER NOT NULL DEFAULT 0
    );

    INSERT OR IGNORE INTO counters (id, visits) VALUES (1, 0);
  `);
}

// ---------------------------------------------------------------------------
// Seed Content (called at startup — always updates to keep DB in sync with churchData.js)
// ---------------------------------------------------------------------------
export function seedContent(events, sermons) {
  const stmt = db.prepare(`
    INSERT INTO content (section, payload, updated_at)
    VALUES (?, ?, strftime('%Y-%m-%d %H:%M:%S', 'now'))
    ON CONFLICT(section) DO UPDATE SET
      payload    = excluded.payload,
      updated_at = excluded.updated_at
  `);
  stmt.run('events', JSON.stringify(events));
  stmt.run('sermons', JSON.stringify(sermons));
}

// ---------------------------------------------------------------------------
// Submissions
// ---------------------------------------------------------------------------
export function addSubmission(fields) {
  const stmt = db.prepare(`
    INSERT INTO submissions
      (type, name, email, phone, hall, level, interest, message, prayer_request)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(
    fields.type        ?? null,
    fields.name        ?? null,
    fields.email       ?? null,
    fields.phone       ?? null,
    fields.hall        ?? null,
    fields.level       ?? null,
    fields.interest    ?? null,
    fields.message     ?? null,
    fields.prayerRequest ?? null,
  );
  return getSubmission(result.lastInsertRowid);
}

export function getSubmission(id) {
  return db.prepare('SELECT * FROM submissions WHERE id = ?').get(id) ?? null;
}

export function listSubmissions({ type = null, q = null, limit = 100, offset = 0 } = {}) {
  const parsedLimit  = Math.min(Math.max(parseInt(limit,  10) || 100, 1), 500);
  const parsedOffset = Math.max(parseInt(offset, 10) || 0, 0);
  const like = q ? `%${q}%` : null;

  let where = '1=1';
  const params = [];

  if (type) {
    where += ' AND type = ?';
    params.push(type);
  }

  if (like) {
    where += ' AND (name LIKE ? OR email LIKE ? OR phone LIKE ? OR message LIKE ? OR prayer_request LIKE ?)';
    params.push(like, like, like, like, like);
  }

  const rows  = db.prepare(`SELECT * FROM submissions WHERE ${where} ORDER BY id DESC LIMIT ? OFFSET ?`)
                  .all(...params, parsedLimit, parsedOffset);
  const total = db.prepare(`SELECT COUNT(*) AS total FROM submissions WHERE ${where}`)
                  .get(...params).total;

  return { rows, total };
}

export function updateSubmission(id, { status }) {
  db.prepare('UPDATE submissions SET status = ? WHERE id = ?').run(status, id);
  return getSubmission(id);
}

export function deleteSubmission(id) {
  const result = db.prepare('DELETE FROM submissions WHERE id = ?').run(id);
  return result.changes > 0;
}

export function getStats() {
  const row = db.prepare(`
    SELECT
      COUNT(*)                                        AS total,
      SUM(CASE WHEN status = 'new'     THEN 1 ELSE 0 END) AS unread,
      SUM(CASE WHEN type   = 'connect' THEN 1 ELSE 0 END) AS connect,
      SUM(CASE WHEN type   = 'contact' THEN 1 ELSE 0 END) AS contact
    FROM submissions
  `).get();
  return {
    total:   Number(row?.total)   || 0,
    unread:  Number(row?.unread)  || 0,
    connect: Number(row?.connect) || 0,
    contact: Number(row?.contact) || 0,
  };
}

// ---------------------------------------------------------------------------
// Content (Events / Sermons)
// ---------------------------------------------------------------------------
export function getContent(section) {
  const row = db.prepare('SELECT payload, updated_at FROM content WHERE section = ?').get(section);
  if (!row) return { items: [], updatedAt: null };
  try {
    return { items: JSON.parse(row.payload), updatedAt: row.updated_at };
  } catch {
    return { items: [], updatedAt: row.updated_at };
  }
}

export function saveContent(section, items) {
  db.prepare(`
    INSERT INTO content (section, payload, updated_at)
    VALUES (?, ?, strftime('%Y-%m-%d %H:%M:%S', 'now'))
    ON CONFLICT(section) DO UPDATE SET
      payload    = excluded.payload,
      updated_at = excluded.updated_at
  `).run(section, JSON.stringify(items));
  return getContent(section);
}

// ---------------------------------------------------------------------------
// Visitor Counter
// ---------------------------------------------------------------------------
export function registerVisit() {
  db.prepare('UPDATE counters SET visits = visits + 1 WHERE id = 1').run();
  return getVisitCount();
}

export function getVisitCount() {
  const row = db.prepare('SELECT visits FROM counters WHERE id = 1').get();
  return row ? Number(row.visits) : 0;
}

export default db;
