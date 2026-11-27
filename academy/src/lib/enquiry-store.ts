import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { randomUUID } from "node:crypto";
import type { Enquiry } from "./validation.ts";
export function saveEnquiry(
  data: Enquiry,
  dbPath = process.env.ENQUIRY_DB_PATH || ".data/enquiries.sqlite",
) {
  const path = resolve(/* turbopackIgnore: true */ dbPath);
  mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(path);
  try {
    db.exec(
      `PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS enquiries (id TEXT PRIMARY KEY,created_at TEXT NOT NULL,name TEXT NOT NULL,phone TEXT NOT NULL,email TEXT NOT NULL,centre TEXT NOT NULL,programme TEXT NOT NULL,preference TEXT NOT NULL,message TEXT NOT NULL,type TEXT NOT NULL,notified INTEGER NOT NULL DEFAULT 0); CREATE INDEX IF NOT EXISTS phone_created ON enquiries(phone,created_at);`,
    );
    db.prepare("DELETE FROM enquiries WHERE created_at < ?").run(
      new Date(Date.now() - 90 * 86400000).toISOString(),
    );
    const recent = db
      .prepare(
        "SELECT id FROM enquiries WHERE phone=? AND created_at>? LIMIT 1",
      )
      .get(data.phone, new Date(Date.now() - 60000).toISOString());
    if (recent) return { duplicate: true, id: String(recent.id) };
    const id = randomUUID();
    db.prepare(
      "INSERT INTO enquiries(id,created_at,name,phone,email,centre,programme,preference,message,type) VALUES(?,?,?,?,?,?,?,?,?,?)",
    ).run(
      id,
      new Date().toISOString(),
      data.name,
      data.phone,
      data.email,
      data.centre,
      data.programme,
      data.preference,
      data.message,
      data.type,
    );
    return { duplicate: false, id };
  } finally {
    db.close();
  }
}
export function markNotified(id: string) {
  const db = new DatabaseSync(
    resolve(
      /* turbopackIgnore: true */ process.env.ENQUIRY_DB_PATH ||
        ".data/enquiries.sqlite",
    ),
  );
  try {
    db.prepare("UPDATE enquiries SET notified=1 WHERE id=?").run(id);
  } finally {
    db.close();
  }
}
