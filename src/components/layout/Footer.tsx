import Icon from "../ui/Icon";
import { Link } from "react-router";
import { navigation } from "../../data/company";
import { services } from "../../data/services";
import { asset } from "../../lib/assets";
export default function Footer() {
  return (
    <footer>
      <div className="container-fluid bg-dark footer py-5">
        <div className="container py-4">
          <div className="row g-4">
            <div className="col-lg-4">
              <Link to="/" className="brand text-white">
                VIVA MAKİNA
              </Link>
              <p className="mt-3">
                Fason imalat, kaynak, büküm ve talebe özel makine üretimi.
              </p>
              <p>Projenizin ihtiyacına göre şekillenen üretim çözümleri.</p>
              <Link to="/contact" className="btn btn-primary mt-2">
                İletişim
              </Link>
            </div>
            <div className="col-lg-3 col-md-6">
              <h2 className="footer-heading text-light mb-4">
                Hızlı Bağlantılar
              </h2>
              <nav aria-label="Alt bilgi gezinme menüsü">
                {navigation.map(([url, label]) => (
                  <Link className="btn btn-link" to={url} key={url}>
                    {label}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="col-lg-5 col-md-6">
              <h2 className="footer-heading text-light mb-4">
                İmalat Alanları
              </h2>
              <div className="row g-2">
                {services.slice(0, 6).map((service) => (
                  <div className="col-4" key={service.id}>
                    <Link
                      to={`/services/${service.id}`}
                      aria-label={`${service.title} hizmetini görüntüle`}
                    >
                      <img
                        className="img-fluid"
                        src={asset(service.image)}
                        alt={service.title}
                        loading="lazy"
                      />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="demo-disclosure">
        <div className="container">
          Demo sunumu · Görseller temsilidir. İletişim bilgileri işletme
          onayıyla eklenecektir.
        </div>
      </div>
      <div className="container-fluid copyright py-4">
        <div className="container d-flex flex-wrap justify-content-between gap-3">
          <span>
            © <Link to="/">Viva Makina</Link>, tüm hakları saklıdır.
          </span>
          <span>
            <a
              className="megriva-signature"
              href="https://megriva.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Dijitalde Megriva imzası — Megriva web sitesini aç"
            >
              <span className="megriva-signature-mark" aria-hidden="true">
                m<Icon name="arrow-up-right" />
              </span>
              <span>
                Dijitalde <strong>Megriva</strong> imzası.
              </span>
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
