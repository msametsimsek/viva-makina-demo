export const navigation = [
  ["/", "Ana Sayfa"],
  ["/services", "Hizmetlerimiz"],
  ["/about", "Viva Makina"],
  ["/contact", "Projenizi Anlatın"],
] as const;
export const contactInfo = { address: "", phone: "", email: "" } as const;

// İşletmenin onaylı WhatsApp numarası: ülke koduyla, ör. 90 + 10 haneli numara.
// Numara verilene kadar boş bırakılır; gönder butonu güvenli şekilde pasiftir.
export const whatsappNumber: string = "";
