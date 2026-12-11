import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";

const dbRelativePath = process.env.SQLITE_DB_PATH || "data/cotizaciones.db";
const dbAbsolutePath = path.isAbsolute(dbRelativePath)
  ? dbRelativePath
  : path.join(process.cwd(), dbRelativePath);

fs.mkdirSync(path.dirname(dbAbsolutePath), { recursive: true });

const db = new Database(dbAbsolutePath);

db.exec(`
  CREATE TABLE IF NOT EXISTS cotizaciones (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    telefono TEXT NOT NULL,
    correo TEXT,
    tipo_cliente TEXT NOT NULL,
    servicio TEXT NOT NULL,
    cobertura TEXT NOT NULL,
    mensaje TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
  );
`);

export default db;
