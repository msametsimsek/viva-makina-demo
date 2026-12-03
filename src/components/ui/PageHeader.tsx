import { Link } from "react-router";
import Seo from "./Seo";
export default function PageHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="container-fluid page-header pt-6 pb-6">
      <Seo title={title} description={description} />
      <div className="container">
        <h1 className="display-4 text-uppercase text-white mb-3">{title}</h1>
        <p className="text-white page-intro">{description}</p>
        <nav aria-label="Sayfa konumu">
          <ol className="breadcrumb mb-0">
            <li className="breadcrumb-item">
              <Link to="/">Ana Sayfa</Link>
            </li>
            <li className="breadcrumb-item text-white" aria-current="page">
              {title}
            </li>
          </ol>
        </nav>
      </div>
    </section>
  );
}
