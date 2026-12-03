import PageHeader from "../components/ui/PageHeader";
import AboutContent from "../components/sections/AboutContent";
import ContactCta from "../components/sections/ContactCta";
import Process from "../components/sections/Process";
import Seo from "../components/ui/Seo";
export default function AboutPage() {
  return (
    <>
      <Seo
        title="Viva Makina"
        description="Müşteri ihtiyacına göre fason imalat, kaynak, büküm ve özel makine üretimi."
      />
      <PageHeader
        title="İhtiyacınıza göre üretim."
        description="Viva Makina ile tanışın."
      />
      <AboutContent />
      <Process />
      <ContactCta />
    </>
  );
}
