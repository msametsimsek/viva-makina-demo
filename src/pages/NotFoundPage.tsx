import { Link } from "react-router";
import PageHeader from "../components/ui/PageHeader";
export default function NotFoundPage() {
  return (
    <>
      <PageHeader
        title="Sayfa bulunamadı"
        description="Aradığınız sayfa veya hizmet bulunamadı."
      />
      <section className="container text-center pt-6 pb-6">
        <p className="display-1 text-primary fw-bold">404</p>
        <h2>Aradığınız sayfaya ulaşamadık</h2>
        <p>Hizmetleri inceleyebilir veya ana sayfaya dönebilirsiniz.</p>
        <Link to="/" className="btn btn-primary py-3 px-4 me-3">
          Ana Sayfa
        </Link>
        <Link to="/services" className="btn btn-outline-primary py-3 px-4">
          Hizmetlerimiz
        </Link>
      </section>
    </>
  );
}
