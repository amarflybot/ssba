import { test } from "node:test";
import assert from "node:assert/strict";
import { enquiryWhatsAppLink } from "../src/lib/enquiry-message.ts";

test("WhatsApp enquiry includes optional details and safely encodes punctuation and Unicode", () => {
  const url = new URL(
    enquiryWhatsAppLink({
      name: "Parent & Player",
      phone: "+919000000999",
      email: "parent@example.test",
      centre: "kharadi",
      programme: "beginner",
      preference: "weekday-evening",
      message: "मराठी + coaching? #1",
      type: "trial",
      consent: true,
    }),
  );
  assert.equal(url.origin + url.pathname, "https://wa.me/919579957977");
  const message = url.searchParams.get("text")!;
  for (const value of [
    "Parent & Player",
    "+919000000999",
    "parent@example.test",
    "Arya Sports Hub",
    "Beginner",
    "Weekday evenings",
    "मराठी + coaching? #1",
    "trial enquiry",
  ]) {
    assert.ok(message.includes(value), value);
  }
  assert.equal(url.searchParams.size, 1);
});

test("WhatsApp enquiry preserves undecided choices without inventing saved references", () => {
  const url = new URL(
    enquiryWhatsAppLink({
      name: "QA Parent",
      phone: "9000000999",
      email: "",
      centre: "not-sure",
      programme: "not-sure",
      preference: "flexible",
      message: "",
      type: "general",
      consent: true,
    }),
  );
  const message = url.searchParams.get("text")!;
  assert.ok(message.includes("Help me choose a centre"));
  assert.ok(message.includes("Help me choose a programme"));
  assert.ok(message.includes("I'm flexible"));
  assert.doesNotMatch(message, /undefined|Email:|Message:|Reference:/);
});
