import Database, { Database as DatabaseType } from "better-sqlite3";
import fs from "fs";
import path from "path";

const DB_PATH = path.resolve(process.cwd(), "todo.db");
const MIGRATIONS_PATH = path.resolve(__dirname, "migrations.sql");

const db: DatabaseType = new Database(DB_PATH);

db.pragma("journal_mode = WAL");

const migration = fs.readFileSync(MIGRATIONS_PATH, "utf-8");
db.exec(migration);

export default db;
