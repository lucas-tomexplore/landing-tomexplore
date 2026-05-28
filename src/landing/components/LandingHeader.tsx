import { useEffect, useState } from "react";
import "./LandingHeader.css";

export default function LandingHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => {
      setScrolled(window.scrollY > 30);
      if (window.scrollY > 30) setMenuOpen(false);
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div
      className={`landing-header ${scrolled ? "landing-header--scrolled" : ""} ${
        menuOpen ? "landing-header--menu-open" : ""
      }`}
    >
      <div className="landing-header-pill">
        <div className="landing-header-row">
          <a href="/fr/landing" className="landing-header-brand" aria-label="TomExplore">
            <img
              src="/assets/icons/logo-full.svg"
              alt="TomExplore"
              className="landing-header-logo"
            />
          </a>

          <nav className="landing-header-nav">
            <a href="#features">Découvrir</a>
            <a href="/fr/trip">Connexion</a>
            <a href="https://pro.tomexplore.com" target="_blank" rel="noreferrer">
              Pour les pros
            </a>
          </nav>

          <a
            href="https://apps.apple.com/us/app/tomexplore-city-trip-planner/id6505037761"
            target="_blank"
            rel="noreferrer"
            className="landing-header-cta"
          >
            Télécharger
          </a>

          <button
            type="button"
            className="landing-header-burger"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="landing-header-burger-icon" data-open={menuOpen}>
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>

        <div className="landing-header-mobile-menu" aria-hidden={!menuOpen}>
          <a href="#features" onClick={() => setMenuOpen(false)}>
            Découvrir
          </a>
          <a href="/fr/trip" onClick={() => setMenuOpen(false)}>
            Connexion
          </a>
          <a
            href="https://pro.tomexplore.com"
            target="_blank"
            rel="noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            Pour les pros
          </a>
          <a
            href="https://apps.apple.com/us/app/tomexplore-city-trip-planner/id6505037761"
            target="_blank"
            rel="noreferrer"
            className="landing-header-mobile-cta"
            onClick={() => setMenuOpen(false)}
          >
            Télécharger l'app
          </a>
        </div>
      </div>
    </div>
  );
}
