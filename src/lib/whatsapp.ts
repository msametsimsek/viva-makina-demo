export type QuoteRequest = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  subject: string;
  message: string;
};
/** International format only; never silently guess a country code. */
export function normalizeWhatsAppNumber(value: string): string | null {
  if (!/^[+\d\s().-]*$/.test(value)) return null;
  const digits = value.replace(/[^\d]/g, "");
  return /^[1-9]\d{7,14}$/.test(digits) ? digits : null;
}
export function formatQuoteMessage(quote: QuoteRequest): string {
  const lines = [
    "VIVA MAKİNA | TEKLİF TALEBİ",
    "",
    "Merhaba, aşağıdaki proje için teklif almak istiyorum.",
    "",
    `Ad soyad: ${quote.name}`,
  ];
  if (quote.company) lines.push(`Firma: ${quote.company}`);
  lines.push(`E-posta: ${quote.email}`);
  if (quote.phone) lines.push(`Telefon: ${quote.phone}`);
  lines.push(
    `Hizmet: ${quote.service}`,
    `Konu: ${quote.subject}`,
    "",
    "Proje detayları:",
    quote.message,
    "",
    "Kaynak: Viva Makina web sitesi",
  );
  return lines.join("\n");
}
export function buildWhatsAppQuoteUrl(
  number: string,
  quote: QuoteRequest,
): string | null {
  const recipient = normalizeWhatsAppNumber(number);
  return recipient
    ? `https://wa.me/${recipient}?text=${encodeURIComponent(formatQuoteMessage(quote))}`
    : null;
}
