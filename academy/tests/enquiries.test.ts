import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { validateEnquiry } from "../src/lib/validation.ts";
import { saveEnquiry } from "../src/lib/enquiry-store.ts";
const good = {
  name: "QA Player",
  phone: "+91 90000 00123",
  email: "player@example.test",
  centre: "kharadi",
  programme: "beginner",
  preference: "flexible",
  message: "A local test only.",
  type: "trial",
  consent: true,
};
test("normalizes a usable enquiry without requiring an email", () => {
  const r = validateEnquiry({ ...good, email: "" });
  assert.ok(r.ok);
  if (r.ok) {
    assert.equal(r.data.phone, "+919000000123");
    assert.equal(r.data.email, "");
  }
});
test("rejects invalid numbers, missing permission and invalid programme selections", () => {
  const r = validateEnquiry({
    ...good,
    phone: "abc",
    consent: false,
    centre: "fake",
    programme: "not-a-programme",
  });
  assert.ok(!r.ok);
  if (!r.ok)
    for (const k of ["phone", "consent", "centre", "programme"])
      assert.ok(r.errors[k]);
});
test("rejects malformed payloads, bot field and overlong messages", () => {
  assert.equal(validateEnquiry(null).ok, false);
  assert.equal(validateEnquiry([]).ok, false);
  assert.equal(validateEnquiry({ ...good, website: "bot.example" }).ok, false);
  assert.equal(
    validateEnquiry({ ...good, message: "x".repeat(1501) }).ok,
    false,
  );
  assert.equal(
    validateEnquiry({ ...good, email: "a@example.test\nBcc:foo@bar.test" }).ok,
    false,
  );
  assert.equal(
    validateEnquiry({ ...good, name: "<script>alert(1)</script>" }).ok,
    false,
  );
});
test("persists requests, deduplicates retries and safely stores punctuation", () => {
  const dir = mkdtempSync(join(tmpdir(), "ssba-unit-"));
  try {
    const path = join(dir, "requests.sqlite");
    const v = validateEnquiry({
      ...good,
      message: "Robert'); DROP TABLE enquiries; --",
    });
    assert.ok(v.ok);
    if (!v.ok) return;
    const a = saveEnquiry(v.data, path);
    const b = saveEnquiry(v.data, path);
    assert.equal(a.duplicate, false);
    assert.equal(b.duplicate, true);
    assert.equal(a.id, b.id);
    const db = new DatabaseSync(path);
    assert.equal(db.prepare("SELECT count(*) AS n FROM enquiries").get()?.n, 1);
    assert.equal(
      db.prepare("SELECT message FROM enquiries").get()?.message,
      v.data.message,
    );
    db.close();
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
test("removes expired website records when processing a new request", () => {
  const dir = mkdtempSync(join(tmpdir(), "ssba-retention-"));
  try {
    const path = join(dir, "requests.sqlite");
    const v = validateEnquiry(good);
    assert.ok(v.ok);
    if (!v.ok) return;
    saveEnquiry(v.data, path);
    const db = new DatabaseSync(path);
    db.prepare("UPDATE enquiries SET created_at=?").run(
      new Date(Date.now() - 91 * 86400000).toISOString(),
    );
    db.close();
    saveEnquiry({ ...v.data, phone: "+919000000124" }, path);
    const reopened = new DatabaseSync(path);
    assert.equal(
      reopened.prepare("SELECT count(*) AS n FROM enquiries").get()?.n,
      1,
    );
    assert.equal(
      reopened.prepare("SELECT phone FROM enquiries").get()?.phone,
      "+919000000124",
    );
    reopened.close();
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
