import Icon from "../ui/Icon";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { asset } from "../../lib/assets";
const slides = [
  {
    image: "carousel-1.webp",
    label: "Fason İmalat",
    eyebrow: "İHTİYACINIZA GÖRE ÜRETİM",
    title: "İhtiyacınız şekillenir.",
    accent: "Biz üretiriz.",
    body: "Bir parçadan özel bir makineye; talebinize göre şekillenen imalat çözümleri.",
    to: "/services/fason-imalat",
  },
  {
    image: "carousel-3.webp",
    label: "Kaynak & Büküm",
    eyebrow: "PARÇADAN BÜTÜNE",
    title: "Ölçüsüne göre şekillenir.",
    accent: "İşinize uyum sağlar.",
    body: "Kaynak ve büküm ihtiyaçlarınızı malzeme, ölçü ve kullanım amacına göre birlikte değerlendirelim.",
    to: "/services/kaynakli-imalat",
  },
  {
    image: "carousel-2.webp",
    label: "Özel Makine",
    eyebrow: "TALEBE ÖZEL ÇÖZÜMLER",
    title: "Her ihtiyacın çözümü",
    accent: "standart değildir.",
    body: "Üretim ihtiyacınızı anlatın; özel makine talebinizi birlikte şekillendirelim.",
    to: "/services/ozel-makine",
  },
];
export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    const visibility = () => setVisible(!document.hidden);
    update();
    visibility();
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      media.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  useEffect(() => {
    if (paused || hovered || focused || reduced || !visible) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      6500,
    );
    return () => clearInterval(timer);
  }, [paused, hovered, focused, reduced, visible, index]);
  const slide = slides[index];
  return (
    <section
      className="hero-carousel viva-hero viva-slider"
      aria-roledescription="slayt gösterisi"
      aria-label="Viva Makina imalat çözümleri"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
    >
      <div className="slider-images" aria-hidden="true">
        {slides.map((s, i) => (
          <img
            key={s.image}
            className={`hero-image${i === index ? " is-active" : ""}`}
            src={asset(s.image)}
            alt=""
            fetchPriority={i === 0 ? "high" : "auto"}
          />
        ))}
      </div>
      <div className="hero-overlay">
        <div className="container">
          <div className="hero-copy" key={index}>
            <p className="eyebrow">{slide.eyebrow}</p>
            <h1>
              {slide.title}
              <br />
              <span>{slide.accent}</span>
            </h1>
            <p className="hero-description">{slide.body}</p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary px-4 py-3">
                Projenizi Anlatın <Icon name="arrow-up-right" />
              </Link>
              <Link to={slide.to} className="hero-secondary">
                Çözümü İnceleyin <Icon name="arrow-right" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="slider-bottom container">
        <div className="slide-tabs" role="group" aria-label="Slayt seçimi">
          {slides.map((s, i) => (
            <button
              type="button"
              key={s.label}
              aria-label={`${i + 1}. slayt: ${s.label}`}
              aria-pressed={i === index}
              onClick={() => {
                setIndex(i);
                setPaused(true);
              }}
            >
              <span className="slide-number">0{i + 1}</span>
              <span>{s.label}</span>
              <i aria-hidden="true" />
            </button>
          ))}
        </div>
        <button
          type="button"
          className="slider-pause"
          onClick={() => setPaused((v) => !v)}
          aria-label={
            paused ? "Otomatik geçişi başlat" : "Otomatik geçişi duraklat"
          }
        >
          <Icon name={paused ? "play" : "pause"} />
        </button>
      </div>
    </section>
  );
}
