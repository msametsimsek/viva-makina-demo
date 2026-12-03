import Icon from "../ui/Icon";
import { Link } from "react-router";
export default function ContactCta() {
  return (
    <section className="viva-cta">
      <div className="container py-5 d-flex flex-wrap justify-content-between align-items-center gap-4">
        <div>
          <p className="eyebrow">BİRLİKTE ÜRETELİM</p>
          <h2 className="text-white">Aklınızdaki işi konuşalım.</h2>
          <p className="mb-0">
            Ölçülerinizi, çiziminizi veya ihtiyacınızı paylaşarak başlayın.
          </p>
        </div>
        <Link to="/contact" className="btn btn-primary px-4 py-3">
          Projenizi Anlatın <Icon name="arrow-up-right" />
        </Link>
      </div>
    </section>
  );
}
