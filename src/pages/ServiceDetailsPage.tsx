import Icon from "../components/ui/Icon";
import { Link, useParams } from "react-router";
import { services } from "../data/services";
import { asset } from "../lib/assets";
import Seo from "../components/ui/Seo";
import ServiceGrid from "../components/sections/ServiceGrid";
import NotFoundPage from "./NotFoundPage";

export default function ServiceDetailsPage() {
  const { id } = useParams();
  const service = services.find((item) => item.id === id);
  if (!service) return <NotFoundPage />;
  const related = services.filter((item) => item.id !== id);
  return (
    <>
      <Seo title={service.title} description={service.description} />
      <section className="service-detail-page">
        <div className="container">
          <nav className="service-detail-breadcrumb" aria-label="Sayfa konumu">
            <ol>
              <li>
                <Link to="/">Ana Sayfa</Link>
              </li>
              <li>
                <Link to="/services">Hizmetlerimiz</Link>
              </li>
              <li aria-current="page">{service.title}</li>
            </ol>
          </nav>
          <div className="service-detail-layout">
            <figure className="service-detail-media">
              <img
                src={asset(service.image)}
                alt={`${service.title} için temsili imalat görseli`}
                width={500}
                height={400}
                fetchPriority="high"
              />
              <figcaption>Temsili imalat görseli</figcaption>
            </figure>
            <div className="service-detail-copy">
              <p className="eyebrow">VIVA MAKİNA</p>
              <h1>{service.title}</h1>
              <p className="service-detail-description">
                {service.description}
              </p>
              <Link
                to={`/contact?service=${service.id}`}
                className="btn btn-primary service-detail-quote"
              >
                Teklif Al <Icon name="arrow-up-right" />
              </Link>
            </div>
          </div>
          <section
            className="service-detail-related"
            aria-labelledby="related-services-heading"
          >
            <h2 id="related-services-heading">Diğer hizmetlerimiz</h2>
            <ServiceGrid items={related} />
          </section>
        </div>
      </section>
    </>
  );
}
