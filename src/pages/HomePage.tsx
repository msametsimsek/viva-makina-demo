import Seo from "../components/ui/Seo";
import Hero from "../components/sections/Hero";
import AboutContent from "../components/sections/AboutContent";
import ServiceGrid from "../components/sections/ServiceGrid";
import ContactCta from "../components/sections/ContactCta";
import Process from "../components/sections/Process";
import { services } from "../data/services";
export default function HomePage() {
  return (
    <>
      <Seo
        title="Talebe Özel İmalat"
        description="Viva Makina: fason imalat, kaynak, büküm ve talebe özel makine imalatı."
      />
      <Hero />
      <div className="viva-band">
        <div className="container">
          <span>Fason imalat</span>
          <span>Kaynaklı imalat</span>
          <span>Büküm işleri</span>
          <span>Özel makine</span>
        </div>
      </div>
      <section className="container pt-6 pb-6">
        <div className="viva-section-heading">
          <div>
            <p className="eyebrow text-primary">NELER YAPIYORUZ?</p>
            <h2 className="display-6">İşinize uygun imalat çözümleri.</h2>
          </div>
          <p>
            Hazır bir ürüne uymak yerine,
            <br />
            ihtiyacınıza göre üretelim.
          </p>
        </div>
        <ServiceGrid items={services} />
      </section>
      <AboutContent />
      <Process />
      <ContactCta />
    </>
  );
}
