import type { SQLiteDatabase } from "expo-sqlite";

export async function initDb(db: SQLiteDatabase) {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      done INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS habits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      streak INTEGER NOT NULL DEFAULT 0,
      last_done TEXT
    );
    CREATE TABLE IF NOT EXISTS journal (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      body TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      amount REAL NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);
  const count = await db.getFirstAsync<{ count: number }>("SELECT COUNT(*) as count FROM habits");
  if (!count?.count) {
    await db.runAsync("INSERT INTO habits (title) VALUES (?), (?), (?)", "Read 10 pages", "Drink water", "Move for 20 minutes");
  }
  const tasks = await db.getFirstAsync<{ count: number }>("SELECT COUNT(*) as count FROM tasks");
  if (!tasks?.count) {
    await db.runAsync("INSERT INTO tasks (title) VALUES (?), (?)", "Plan your day", "Take a mindful break");
  }
}

export type Task = { id: number; title: string; done: number };
export type Habit = { id: number; title: string; streak: number; last_done: string | null };
export type JournalEntry = { id: number; body: string; created_at: string };
export type Expense = { id: number; title: string; amount: number; created_at: string };

export const todayKey = () => new Date().toISOString().slice(0, 10);
