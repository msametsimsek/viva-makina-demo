import Icon from "../components/ui/Icon";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router";
import { services } from "../data/services";
import PageHeader from "../components/ui/PageHeader";
import { whatsappNumber } from "../data/company";
import {
  buildWhatsAppQuoteUrl,
  normalizeWhatsAppNumber,
  type QuoteRequest,
} from "../lib/whatsapp";
type Preview = QuoteRequest;
export default function ContactPage() {
  const canSend = Boolean(normalizeWhatsAppNumber(whatsappNumber));
  const [handoff, setHandoff] = useState(false);
  const [params] = useSearchParams();
  const selected = params.get("service") ?? "";
  const initial = services.some((s) => s.id === selected) ? selected : "";
  const [service, setService] = useState(initial);
  const [preview, setPreview] = useState<Preview | null>(null);
  const previewHeading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    setService(initial);
    setPreview(null);
    setHandoff(false);
  }, [initial]);
  useEffect(() => {
    if (preview) previewHeading.current?.focus({ preventScroll: false });
  }, [preview]);
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const quote: QuoteRequest = {
      name: value("name"),
      email: value("email"),
      phone: value("phone"),
      company: value("company"),
      service: services.find((s) => s.id === service)?.title ?? "Genel talep",
      subject: value("subject"),
      message: value("message"),
    };
    if (!quote.name || !quote.subject || !quote.message) {
      const target = !quote.name
        ? "contact-name"
        : !quote.subject
          ? "contact-subject"
          : "contact-message";
      const input = document.getElementById(target) as
        HTMLInputElement | HTMLTextAreaElement;
      input.setCustomValidity("Lütfen bu alanı doldurun.");
      input.reportValidity();
      input.addEventListener("input", () => input.setCustomValidity(""), {
        once: true,
      });
      return;
    }
    const submitter = (e.nativeEvent as SubmitEvent)
      .submitter as HTMLButtonElement | null;
    if (submitter?.value === "whatsapp") {
      const url = buildWhatsAppQuoteUrl(whatsappNumber, quote);
      if (!url) return;
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.click();
      setHandoff(true);
    } else {
      setPreview(quote);
      setHandoff(false);
    }
  }
  return (
    <>
      <PageHeader
        title="Projenizi birlikte şekillendirelim."
        description="Fason imalat, kaynak, büküm veya özel makine ihtiyacınızı anlatın."
      />
      <section className="quote-section">
        <div className="container quote-layout">
          <aside className="quote-aside">
            <p className="eyebrow text-primary">TEKLİF TALEBİ</p>
            <h2>
              İyi bir üretim,
              <br />
              doğru sorularla başlar.
            </h2>
            <p>
              İhtiyacınızı birkaç bilgiyle özetleyin. İşin kapsamını birlikte
              değerlendirmek için bir başlangıç oluşturalım.
            </p>
            <div className="quote-guide">
              <h3>Neleri paylaşabilirsiniz?</h3>
              <ul>
                <li>Parçanın veya makinenin kullanım amacı</li>
                <li>Malzeme, temel ölçüler ve ihtiyaç adedi</li>
                <li>Beklediğiniz teslim zamanı</li>
              </ul>
            </div>
            <div className="quote-demo">
              <span className="quote-demo-tag">
                {canSend ? "WHATSAPP İLE İLETİŞİM" : "DEMO ÖNİZLEME"}
              </span>
              <p>
                {canSend
                  ? "Gönder düğmesi işletmenin WhatsApp sohbetini hazır mesajla açar. Mesajı WhatsApp içinde göndererek tamamlarsınız."
                  : "İşletmenin WhatsApp bilgisi henüz eklenmedi. Talebinizi bu sayfada önizleyebilirsiniz."}
              </p>
            </div>
          </aside>
          <div className="quote-card">
            <div className="quote-card-intro">
              <span className="eyebrow text-primary">BİRLİKTE ÜRETELİM</span>
              <h2>Proje talep formu</h2>
              <p>Zorunlu alanlar * ile işaretlenmiştir.</p>
            </div>
            <form
              className="quote-form"
              onChange={() => {
                setPreview(null);
                setHandoff(false);
              }}
              onSubmit={handleSubmit}
            >
              <fieldset>
                <legend>
                  <span>01</span> İletişim bilgileriniz
                </legend>
                <div className="quote-fields">
                  <div className="quote-field">
                    <label htmlFor="contact-name">
                      Ad soyad <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      required
                      maxLength={120}
                    />
                  </div>
                  <div className="quote-field">
                    <label htmlFor="contact-company">
                      Firma adı <small>İsteğe bağlı</small>
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      autoComplete="organization"
                      maxLength={160}
                    />
                  </div>
                  <div className="quote-field">
                    <label htmlFor="contact-email">
                      E-posta <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      required
                      maxLength={254}
                    />
                  </div>
                  <div className="quote-field">
                    <label htmlFor="contact-phone">
                      Telefon <small>İsteğe bağlı</small>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      maxLength={40}
                    />
                  </div>
                </div>
              </fieldset>
              <fieldset>
                <legend>
                  <span>02</span> Projenizin detayları
                </legend>
                <div className="quote-fields">
                  <div className="quote-field quote-full">
                    <label htmlFor="contact-service">
                      İlgilendiğiniz hizmet
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                    >
                      <option value="">
                        Genel talep / Birlikte değerlendirelim
                      </option>
                      {services.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="quote-field quote-full">
                    <label htmlFor="contact-subject">
                      Projenin konusu <span aria-hidden="true">*</span>
                    </label>
                    <p className="field-hint" id="subject-hint">
                      Örneğin: Belirli ölçülerde kaynaklı parça imalatı
                    </p>
                    <input
                      id="contact-subject"
                      name="subject"
                      aria-describedby="subject-hint"
                      required
                      maxLength={200}
                    />
                  </div>
                  <div className="quote-field quote-full">
                    <label htmlFor="contact-message">
                      İhtiyacınızı anlatın <span aria-hidden="true">*</span>
                    </label>
                    <p className="field-hint" id="message-hint">
                      Varsa malzeme, ölçü, adet ve teslim beklentinizi ekleyin.
                    </p>
                    <textarea
                      id="contact-message"
                      name="message"
                      aria-describedby="message-hint"
                      rows={5}
                      required
                      maxLength={5000}
                    />
                  </div>
                </div>
              </fieldset>
              <div className="quote-submit quote-submit-whatsapp">
                <p id="whatsapp-help">
                  {canSend
                    ? "Bilgileriniz WhatsApp’a aktarılır. Gönderimi açılan sohbette tamamlarsınız."
                    : "WhatsApp bilgisi eklendiğinde gönderim açılacak. Şimdilik talebinizi önizleyebilirsiniz."}
                </p>
                <div className="quote-actions">
                  <button
                    type="submit"
                    name="action"
                    value="preview"
                    className="btn btn-outline-primary"
                  >
                    Talebi önizle
                  </button>
                  <button
                    type="submit"
                    name="action"
                    value="whatsapp"
                    className="btn btn-primary"
                    disabled={!canSend}
                    aria-describedby="whatsapp-help"
                  >
                    WhatsApp’tan Gönder <Icon name="arrow-up-right" />
                  </button>
                </div>
              </div>
              {handoff && (
                <p className="form-notice" role="status">
                  Mesajı göndermek için açılan WhatsApp sohbetinde gönder
                  düğmesine dokunun. Bu sayfa mesajın gönderildiğini
                  doğrulayamaz.
                </p>
              )}
            </form>
            {preview && (
              <section
                className="quote-preview"
                aria-labelledby="preview-heading"
              >
                <h3 id="preview-heading" ref={previewHeading} tabIndex={-1}>
                  Talebinizin önizlemesi
                </h3>
                <p className="preview-note">
                  Mesaj gönderilmedi. Bilgilerinizi aşağıdan kontrol
                  edebilirsiniz.
                </p>
                <dl>
                  {[
                    ["Ad soyad", preview.name],
                    ["Firma", preview.company],
                    ["E-posta", preview.email],
                    ["Telefon", preview.phone],
                    ["Hizmet", preview.service],
                    ["Konu", preview.subject],
                    ["Proje detayları", preview.message],
                  ]
                    .filter(([, value]) => value)
                    .map(([label, value]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                </dl>
                {canSend && (
                  <a
                    className="btn btn-primary preview-whatsapp"
                    href={
                      buildWhatsAppQuoteUrl(whatsappNumber, preview) ??
                      undefined
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp’tan Gönder <Icon name="arrow-up-right" />
                  </a>
                )}
                <button
                  type="button"
                  className="preview-edit"
                  onClick={() => {
                    setPreview(null);
                    document.getElementById("contact-name")?.focus();
                  }}
                >
                  Bilgileri düzenle <Icon name="arrow-up" />
                </button>
              </section>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
