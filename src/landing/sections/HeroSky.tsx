import { gsap } from "gsap";
import PhoneMockup from "../components/PhoneMockup";
import { useScrollAnimations } from "../hooks/useScrollAnimations";
import "./HeroSky.css";

export default function HeroSky() {
  const containerRef = useScrollAnimations(() => {
    gsap.from(".hero-sky-itinerary-path", {
      opacity: 0,
      duration: 1.6,
      ease: "power2.out",
      delay: 0.3,
    });

    gsap.to(".hero-sky-itinerary-path", {
      strokeDashoffset: -22,
      duration: 1.6,
      repeat: -1,
      ease: "none",
    });

    gsap.from(".hero-sky-pin", {
      scale: 0,
      opacity: 0,
      duration: 0.6,
      stagger: 0.4,
      ease: "back.out(2)",
      delay: 0.7,
      clearProps: "transform,opacity,scale,rotate,translate",
    });

    gsap.from(".hero-sky-title-word", {
      y: 40,
      opacity: 0,
      duration: 0.9,
      stagger: 0.05,
      ease: "power4.out",
      delay: 0.2,
    });

    gsap.from(".hero-sky-subtitle", {
      y: 20,
      opacity: 0,
      duration: 0.7,
      ease: "power3.out",
      delay: 0.5,
    });

    gsap.from(".hero-sky-cta-wrap > *", {
      y: 20,
      opacity: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: "power3.out",
      delay: 0.6,
    });

    gsap.from(".hero-sky-rating", {
      y: 15,
      opacity: 0,
      duration: 0.5,
      ease: "power3.out",
      delay: 0.75,
    });

    gsap.from(".hero-sky-phone", {
      y: 80,
      opacity: 0,
      scale: 0.94,
      duration: 1.2,
      ease: "power3.out",
      delay: 0.45,
    });

    gsap.from(".hero-sky-floating-card", {
      opacity: 0,
      scale: 0.7,
      duration: 0.8,
      stagger: 0.15,
      ease: "back.out(1.6)",
      delay: 0.95,
      clearProps: "transform,opacity,scale,rotate,translate",
    });

    gsap.from(".hero-sky-sticker", {
      opacity: 0,
      scale: 0.6,
      duration: 0.7,
      stagger: 0.18,
      ease: "back.out(1.8)",
      delay: 1.2,
      clearProps: "transform,opacity,scale,rotate,translate",
    });
  }, []);

  return (
    <section ref={containerRef} className="hero-sky">
      <div className="hero-sky-bg">
        <div className="hero-sky-grid" />
        <div className="hero-sky-blob hero-sky-blob-1" />
        <div className="hero-sky-blob hero-sky-blob-2" />
        <div className="hero-sky-blob hero-sky-blob-3" />
        <div className="hero-sky-aurora" />
        <div className="hero-sky-aurora-streaks" />

        <svg
          className="hero-sky-itinerary"
          viewBox="0 0 1200 700"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            className="hero-sky-itinerary-path"
            d="M 40 660 C 120 320, 360 580, 540 440 C 720 300, 800 600, 1160 80"
            fill="none"
            stroke="#70bec6"
            strokeWidth="5"
            strokeDasharray="10 14"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div className="hero-sky-pin hero-sky-pin-1">
          <span className="hero-sky-pin-photo hero-sky-pin-photo-departure" />
          <span className="hero-sky-pin-label">Départ</span>
        </div>
        <div className="hero-sky-pin hero-sky-pin-2">
          <span className="hero-sky-pin-photo hero-sky-pin-photo-rome" />
          <span className="hero-sky-pin-label">Rome</span>
        </div>
        <div className="hero-sky-pin hero-sky-pin-3">
          <span className="hero-sky-pin-photo hero-sky-pin-photo-paris" />
          <span className="hero-sky-pin-label">Paris</span>
        </div>
        <div className="hero-sky-pin hero-sky-pin-4 hero-sky-pin-destination">
          <span className="hero-sky-pin-photo hero-sky-pin-photo-lisbonne" />
          <span className="hero-sky-pin-label">Lisbonne</span>
          <span className="hero-sky-pin-pulse" />
        </div>
      </div>

      <div className="hero-sky-content">
        <h1 className="hero-sky-title">
          <span className="hero-sky-title-line">
            <span className="hero-sky-title-word">L'Europe,</span>
          </span>
          <span className="hero-sky-title-line">
            <span className="hero-sky-title-word">une ville à la fois.</span>
          </span>
        </h1>

        <p className="hero-sky-subtitle">
          Découvrez les meilleurs lieux des plus belles villes d'Europe.
          Un itinéraire taillé pour vous, en quelques minutes.
        </p>

        <div className="hero-sky-cta-wrap">
          <a
            href="https://apps.apple.com/us/app/tomexplore-city-trip-planner/id6505037761"
            target="_blank"
            rel="noreferrer"
            className="hero-sky-primary-cta"
          >
            <svg
              viewBox="0 0 24 24"
              fill="#0f172a"
              aria-hidden
              className="hero-sky-primary-cta-icon"
            >
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
            </svg>
            <span>Télécharger sur iOS</span>
          </a>

          <a
            href="https://play.google.com/store/apps/details?id=com.tomexplore.app61316&hl=fr"
            target="_blank"
            rel="noreferrer"
            className="hero-sky-primary-cta"
          >
            <img
              src="/assets/img/google-play-icon.svg"
              alt=""
              aria-hidden
              className="hero-sky-primary-cta-icon"
            />
            <span>Télécharger sur Android</span>
          </a>
        </div>

        <div className="hero-sky-rating">
          <span className="hero-sky-rating-stars">★★★★★</span>
          <span className="hero-sky-rating-text">
            <strong>4,8</strong> / 12 400 avis voyageurs
          </span>
        </div>
      </div>

      <div className="hero-sky-stage">
        <div className="hero-sky-floating-card hero-sky-floating-card-left">
          <div className="hero-floating-card-row">
            <span className="hero-floating-card-thumb hero-floating-card-thumb-place" />
            <div>
              <div className="hero-floating-card-label">Favoris</div>
              <div className="hero-floating-card-value">
                <strong>143 lieux</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-sky-phone">
          <PhoneMockup tone="light">
            <img
              src="/assets/img/landing/mockup-home.png"
              alt="Accueil TomExplore avec prochain voyage à Amsterdam"
              loading="eager"
            />
          </PhoneMockup>
        </div>

        <div className="hero-sky-floating-card hero-sky-floating-card-right">
          <div className="hero-floating-card-row">
            <span className="hero-floating-card-thumbs">
              <span className="hero-floating-card-thumb-mini hero-floating-card-thumb-paris" />
              <span className="hero-floating-card-thumb-mini hero-floating-card-thumb-rome" />
              <span className="hero-floating-card-thumb-mini hero-floating-card-thumb-lisbonne" />
            </span>
            <div>
              <div className="hero-floating-card-label">Itinéraire</div>
              <div className="hero-floating-card-value">
                <strong>3 jours</strong>
              </div>
            </div>
          </div>
        </div>

      </div>

      <div className="hero-sky-sticker hero-sky-sticker-review">
        <div className="hero-sticker-review-stars">★★★★★</div>
        <p className="hero-sticker-review-quote">
          « Une trattoria magique en plein cœur de Rome »
        </p>
        <span className="hero-sticker-review-author">— Léa, à Rome</span>
      </div>

      <div className="hero-sky-sticker hero-sky-sticker-polaroid hero-sky-sticker-suitcase">
        <span className="hero-sticker-polaroid-photo hero-sticker-polaroid-photo-rome" />
        <div className="hero-sticker-polaroid-caption">
          <span className="hero-sticker-polaroid-pin" aria-hidden>📍</span>
          <span>Rome · 3 jours</span>
        </div>
      </div>

      <svg
        className="hero-sky-sticker hero-sky-sticker-plane hero-sky-sticker-search"
        viewBox="0 0 80 80"
        aria-hidden
      >
        <path
          d="M 76 4 L 4 36 L 26 44 L 34 68 L 76 4 Z"
          fill="#70bec6"
        />
        <path
          d="M 26 44 L 76 4"
          stroke="#0e7490"
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
          opacity="0.5"
        />
        <path
          d="M 34 68 L 76 4"
          stroke="rgba(255, 255, 255, 0.55)"
          strokeWidth="0.8"
          fill="none"
        />
      </svg>

      <div className="hero-sky-fade" />
    </section>
  );
}
