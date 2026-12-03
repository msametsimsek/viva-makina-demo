import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { navigation } from "../../data/company";
import Icon from "../ui/Icon";

function NavigationLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      {navigation.map(([url, label]) => (
        <NavLink
          key={url}
          to={url}
          end={url === "/"}
          className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
          onClick={onNavigate}
        >
          {label}
        </NavLink>
      ))}
    </>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const compactRef = useRef(false);
  const frameRef = useRef<number | null>(null);
  const { pathname } = useLocation();
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const initialScrollY = window.scrollY;
    const closeOnPageScroll = () => {
      if (
        window.matchMedia("(max-width: 991.98px)").matches &&
        Math.abs(window.scrollY - initialScrollY) > 2
      ) {
        setOpen(false);
      }
    };
    window.addEventListener("scroll", closeOnPageScroll, { passive: true });
    return () => window.removeEventListener("scroll", closeOnPageScroll);
  }, [open]);

  useEffect(() => {
    const styles = getComputedStyle(document.documentElement);
    const enterAt =
      Number.parseFloat(styles.getPropertyValue("--header-scroll-enter")) || 88;
    const exitAt =
      Number.parseFloat(styles.getPropertyValue("--header-scroll-exit")) || 40;

    const sampleScroll = () => {
      frameRef.current = null;
      const y = window.scrollY;
      const next = compactRef.current ? y > exitAt : y >= enterAt;
      if (next !== compactRef.current) {
        compactRef.current = next;
        setCompact(next);
      }
    };

    const onScroll = () => {
      if (frameRef.current === null)
        frameRef.current = window.requestAnimationFrame(sampleScroll);
    };

    const initialY = window.scrollY;
    compactRef.current = initialY >= enterAt;
    setCompact(compactRef.current);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frameRef.current !== null)
        window.cancelAnimationFrame(frameRef.current);
    };
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 992px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  const closeMenu = () => {
    setOpen(false);
    toggle.current?.focus();
  };

  return (
    <>
      <div className="viva-topline">
        <div className="container">
          <span>Fason imalat · Kaynak · Büküm · Özel makine</span>
          <Link to="/contact">
            İhtiyacınıza özel üretim <Icon name="arrow-up-right" />
          </Link>
        </div>
      </div>
      <header className="site-header" data-scrolled={compact}>
        <div
          className="container header-inner"
          onKeyDown={(event) => {
            if (event.key === "Escape" && open) closeMenu();
          }}
        >
          <Link
            to="/"
            className="brand header-brand"
            aria-label="Viva Makina ana sayfa"
          >
            <span className="brand-emblem" aria-hidden="true">
              V
            </span>
            <span className="brand-wordmark">
              VIVA<span>MAKİNA</span>
            </span>
          </Link>
          <nav className="header-nav viva-main-nav" aria-label="Ana gezinme">
            {navigation.slice(0, 3).map(([url, label]) => (
              <NavLink
                key={url}
                to={url}
                end={url === "/"}
                className={({ isActive }) =>
                  `nav-link${isActive ? " active" : ""}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <Link to="/contact" className="btn btn-primary header-quote">
            Teklif Al <Icon name="arrow-up-right" />
          </Link>
          <button
            ref={toggle}
            className="header-menu-toggle"
            type="button"
            aria-controls="main-menu"
            aria-expanded={open}
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
          <nav
            id="main-menu"
            hidden={!open}
            className={`mobile-menu${open ? " is-open" : ""}`}
            aria-label="Ana gezinme"
          >
            <NavigationLinks onNavigate={closeMenu} />
          </nav>
        </div>
      </header>
    </>
  );
}
