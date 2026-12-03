import Icon from "../ui/Icon";
import { Link } from "react-router";
import { asset } from "../../lib/assets";
export default function AboutContent() {
  return (
    <section className="container pt-6 pb-6">
      <div className="row g-5 align-items-center">
        <div className="col-lg-6">
          <figure className="viva-about-image">
            <img
              className="img-fluid w-100"
              src={asset("about.webp")}
              alt="Temsili metal imalat ve kaynak çalışması"
              loading="lazy"
              decoding="async"
              width={600}
              height={500}
            />
            <figcaption>İhtiyaçtan üretime, birlikte.</figcaption>
          </figure>
        </div>
        <div className="col-lg-6">
          <p className="eyebrow text-primary">VIVA MAKİNA</p>
          <h2 className="display-6 mb-4">
            Her işin ihtiyacı farklı.
            <br />
            Üretim yaklaşımımız da.
          </h2>
          <p>
            Viva Makina; fason imalat, kaynak, büküm ve talebe özel makine
            işleri için müşterilerinin ihtiyaçları doğrultusunda üretim yapar.
          </p>
          <p>
            İster belirli ölçülerde bir parça ister özel bir makine talebiniz
            olsun; işe ihtiyacınızı anlayarak başlarız. İşin kapsamını
            netleştirir, üretimi kararlaştırılan gereksinimlere göre
            şekillendiririz.
          </p>
          <Link className="viva-text-link" to="/contact">
            Birlikte neler üretebiliriz? <Icon name="arrow-up-right" />
          </Link>
        </div>
      </div>
    </section>
  );
}
