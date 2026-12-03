import { useSearchParams } from "react-router";
import PageHeader from "../components/ui/PageHeader";
import ServiceGrid from "../components/sections/ServiceGrid";
import ContactCta from "../components/sections/ContactCta";
import { services } from "../data/services";
const normalize = (value: string) =>
  value
    .toLocaleLowerCase("tr-TR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i");
export default function ServicesPage() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const category = params.get("category") ?? "all";
  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (!value || value === "all") next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };
  const needle = normalize(q.trim());
  const items = services.filter(
    (s) =>
      (category === "all" || s.category === category) &&
      normalize(`${s.title} ${s.description}`).includes(needle),
  );
  return (
    <>
      <PageHeader
        title="Hizmetlerimiz"
        description="Fason imalat, kaynak, büküm ve özel makine talepleriniz için hizmetlerimizi inceleyin."
      />
      <section className="container pt-6 pb-6">
        <div className="catalog-toolbar">
          <div>
            <label htmlFor="service-search">Hizmetlerde ara</label>
            <input
              id="service-search"
              type="search"
              maxLength={100}
              value={q}
              onChange={(e) => update("q", e.target.value)}
              placeholder="Hizmet adı veya açıklaması"
            />
          </div>
          <div>
            <label htmlFor="service-category">Hizmet kategorisi</label>
            <select
              id="service-category"
              value={category}
              onChange={(e) => update("category", e.target.value)}
            >
              <option value="all">Tüm hizmetler</option>
              <option value="metal">Fason imalat ve büküm</option>
              <option value="steel">Kaynaklı imalat</option>
              <option value="custom">Özel makine</option>
            </select>
          </div>
        </div>
        <p role="status" className="mt-4 mb-0">
          {items.length} hizmet bulundu
        </p>
        {items.length ? (
          <ServiceGrid items={items} />
        ) : (
          <div className="empty-state">
            <h2>Hizmet bulunamadı</h2>
            <p>Başka bir ifade deneyin veya filtreleri sıfırlayın.</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setParams({})}
            >
              Filtreleri sıfırla
            </button>
          </div>
        )}
      </section>
      <ContactCta />
    </>
  );
}
