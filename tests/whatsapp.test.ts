import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizeWhatsAppNumber,
  buildWhatsAppQuoteUrl,
  formatQuoteMessage,
} from "../src/lib/whatsapp.ts";
const quote = {
  name: "Çağrı Şimşek",
  email: "demo@example.com",
  phone: "",
  company: "A&B Metal",
  service: "Büküm",
  subject: "Ölçü #1 + 2?",
  message: "5 mm sac\n10 adet & özel ölçü",
};
test("missing or malformed recipient cannot create a send link", () => {
  for (const number of ["", "05321234567", "abc905321234567", "+000123"])
    assert.equal(buildWhatsAppQuoteUrl(number, quote), null);
});
test("international recipient is preserved and punctuation is normalized", () => {
  assert.equal(normalizeWhatsAppNumber("+90 (532) 123-45-67"), "905321234567");
});
test("Turkish text, newlines and URL control characters survive the handoff", () => {
  const url = new URL(buildWhatsAppQuoteUrl("905321234567", quote)!);
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, "/905321234567");
  assert.equal(url.searchParams.get("text"), formatQuoteMessage(quote));
  assert.equal([...url.searchParams.keys()].length, 1);
});
test("optional contact fields are omitted and populated values are retained", () => {
  assert.ok(!formatQuoteMessage(quote).includes("Telefon:"));
  assert.ok(
    formatQuoteMessage({ ...quote, phone: "0500 000 00 00" }).includes(
      "Telefon: 0500 000 00 00",
    ),
  );
  assert.ok(!formatQuoteMessage({ ...quote, company: "" }).includes("Firma:"));
});
