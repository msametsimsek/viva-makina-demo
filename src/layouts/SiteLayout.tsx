import { useEffect, useRef, useState, Suspense } from "react";
import { Outlet, useLocation } from "react-router";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Icon from "../components/ui/Icon";
export default function SiteLayout() {
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 300);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    if (!first.current) main.current?.focus({ preventScroll: true });
    first.current = false;
  }, [pathname]);
  return (
    <>
      <a className="skip-link" href="#main-content">
        İçeriğe geç
      </a>
      <Header />
      <main ref={main} tabIndex={-1} id="main-content">
        <Suspense
          fallback={
            <div className="route-loading" role="status">
              Sayfa yükleniyor…
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      {scrolled && (
        <button
          type="button"
          aria-label="Başa dön"
          className="btn btn-primary btn-lg-square back-to-top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                .matches
                ? "instant"
                : "smooth",
            })
          }
        >
          <Icon name="arrow-up" />
        </button>
      )}
    </>
  );
}
