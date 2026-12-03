import { Link } from "react-router";
import type { Service } from "../../types/service";
import { asset } from "../../lib/assets";
import Icon from "../ui/Icon";
export default function ServiceGrid({ items }: { items: readonly Service[] }) {
  return (
    <div className="service-grid service">
      {items.map((service) => (
        <article className="service-item" key={service.id}>
          <div className="service-inner pb-4">
            <img
              src={asset(service.image)}
              className="img-fluid w-100"
              alt={service.title}
              loading="lazy"
              decoding="async"
              width={400}
              height={300}
            />
            <div className="service-text px-4 pt-4">
              <h3 className="h5">{service.title}</h3>
              <p>{service.description}</p>
            </div>
            <Link
              className="btn btn-light px-3"
              to={`/services/${service.id}`}
              aria-label={`${service.title} hizmetinin ayrıntılarını oku`}
            >
              Ayrıntıları gör <Icon name="arrow-right" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
