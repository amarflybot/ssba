import { DatabaseSync } from "node:sqlite";
import { resolve } from "node:path";
import { existsSync } from "node:fs";
const path = resolve(process.env.ENQUIRY_DB_PATH || ".data/enquiries.sqlite");
if (!existsSync(path)) {
  console.error("No enquiry database exists yet.");
  process.exit(1);
}
const db = new DatabaseSync(path, { readOnly: true });
try {
  console.log(
    JSON.stringify(
      db.prepare("SELECT * FROM enquiries ORDER BY created_at DESC").all(),
      null,
      2,
    ),
  );
} finally {
  db.close();
}
