import { CSSProperties, Fragment, useEffect, useRef, useState, MouseEvent } from "react";
import { gsap } from "gsap";
import { MapContainer, Marker, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useScrollAnimations } from "../hooks/useScrollAnimations";
import "./BentoFeatures.css";

const CITIES = ["Rome", "Lisbonne", "Bruges", "Séville", "Prague", "Florence"];

const CITY_COORDS: Record<string, { lat: number; lng: number }> = {
  Rome: { lat: 41.9028, lng: 12.4964 },
  Lisbonne: { lat: 38.7223, lng: -9.1393 },
  Bruges: { lat: 51.2093, lng: 3.2247 },
  Séville: { lat: 37.3886, lng: -5.9823 },
  Prague: { lat: 50.0755, lng: 14.4378 },
  Florence: { lat: 43.7696, lng: 11.2558 },
};

function createPinIcon(city: string, isActive: boolean) {
  return L.divIcon({
    className: `bento-leaflet-pin${isActive ? " is-active" : ""}`,
    html: `<span class="bento-leaflet-pin-dot"></span><span class="bento-leaflet-pin-label">${city}</span>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
}

function CityFlyTo({ city }: { city: string }) {
  const map = useMap();
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const coords = CITY_COORDS[city];
    if (coords) {
      map.flyTo([coords.lat, coords.lng], 5, { duration: 0.9 });
    }
  }, [city, map]);
  return null;
}

type Offer = { name: string; meta: string; photo: string };

const CITY_OFFERS: Record<string, Offer[]> = {
  Rome: [
    {
      name: "Colisée",
      meta: "★ 4,8 · Histoire",
      photo: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=160&h=160&q=80",
    },
    {
      name: "Place Navone",
      meta: "★ 4,7 · Baroque",
      photo: "https://images.unsplash.com/photo-1531572753322-ad063cecc140?auto=format&fit=crop&w=160&h=160&q=80",
    },
  ],
  Lisbonne: [
    {
      name: "Belém",
      meta: "★ 4,7 · Patrimoine",
      photo: "https://images.unsplash.com/photo-1585208798174-6cedd86e019a?auto=format&fit=crop&w=160&h=160&q=80",
    },
    {
      name: "Alfama",
      meta: "★ 4,6 · Quartier",
      photo: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=160&h=160&q=80",
    },
  ],
  Bruges: [
    {
      name: "Markt",
      meta: "★ 4,8 · Place",
      photo: "https://images.unsplash.com/photo-1559924928-95d4c0c5fef3?auto=format&fit=crop&w=160&h=160&q=80",
    },
    {
      name: "Beguinage",
      meta: "★ 4,7 · Couvent",
      photo: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=160&h=160&q=80",
    },
  ],
  Séville: [
    {
      name: "Alcázar",
      meta: "★ 4,9 · Palais",
      photo: "https://images.unsplash.com/photo-1559564484-0c3ae1cd87fe?auto=format&fit=crop&w=160&h=160&q=80",
    },
    {
      name: "Cathédrale",
      meta: "★ 4,8 · Gothique",
      photo: "https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=160&h=160&q=80",
    },
  ],
  Prague: [
    {
      name: "Pont Charles",
      meta: "★ 4,9 · Pont",
      photo: "https://images.unsplash.com/photo-1541849546-216549ae216d?auto=format&fit=crop&w=160&h=160&q=80",
    },
    {
      name: "Château",
      meta: "★ 4,8 · Forteresse",
      photo: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=160&h=160&q=80",
    },
  ],
  Florence: [
    {
      name: "Duomo",
      meta: "★ 4,9 · Cathédrale",
      photo: "https://images.unsplash.com/photo-1543429776-2782fc8e1acd?auto=format&fit=crop&w=160&h=160&q=80",
    },
    {
      name: "Galerie Uffizi",
      meta: "★ 4,8 · Musée",
      photo: "https://images.unsplash.com/photo-1567459169668-95d355371bda?auto=format&fit=crop&w=160&h=160&q=80",
    },
  ],
};

const PLANNING_DAY = {
  day: "Jour 2",
  date: "Dim. 16 Août",
  summary: "4,1 km · 8 lieux",
};

const PLANNING_STEPS = [
  {
    num: 1,
    photo: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=160&h=160&q=80",
    moment: "BRUNCH",
    name: "Residenza di Ripetta",
    category: "Restaurant Bar",
    rating: "4,5",
    duration: "1h",
  },
  {
    num: 2,
    photo: "https://images.unsplash.com/photo-1531572753322-ad063cecc140?auto=format&fit=crop&w=160&h=160&q=80",
    moment: "MATIN",
    name: "Piazza del Popolo",
    category: "Lieu touristique",
    rating: "4,7",
    duration: "1h",
  },
  {
    num: 3,
    photo: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=160&h=160&q=80",
    moment: "MATIN",
    name: "Museo dell'Ara Pacis",
    category: "Lieu touristique",
    rating: "4,5",
    duration: "45 min",
  },
];

const PLANNING_WALKS = ["3 min · 257 m", "7 min · 551 m"];

const PASSPORT_FLAGS = ["🇮🇹", "🇫🇷", "🇵🇹", "🇪🇸"];

const LISTS = [
  { emoji: "🌅", label: "Matins lents", count: 12 },
  { emoji: "🍷", label: "Tables d'auteurs", count: 24 },
  { emoji: "📷", label: "Spots photo", count: 18 },
];

export default function BentoFeatures() {
  const [activeCity, setActiveCity] = useState("Florence");

  const containerRef = useScrollAnimations(() => {
    gsap.from(".bento-features-eyebrow", {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".bento-features-header",
        start: "top 80%",
      },
    });

    gsap.from(".bento-features-title", {
      y: 40,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      delay: 0.1,
      scrollTrigger: {
        trigger: ".bento-features-header",
        start: "top 80%",
      },
    });

    gsap.from(".bento-card", {
      y: 60,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".bento-features-grid",
        start: "top 80%",
      },
    });
  }, []);

  const handleCardMouseMove = (event: MouseEvent<HTMLElement>) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    card.style.setProperty("--bento-mx", `${px * 100}%`);
    card.style.setProperty("--bento-my", `${py * 100}%`);
    card.style.setProperty("--bento-tilt-x", `${(0.5 - py) * 4}deg`);
    card.style.setProperty("--bento-tilt-y", `${(px - 0.5) * 4}deg`);
  };

  const handleCardMouseLeave = (event: MouseEvent<HTMLElement>) => {
    const card = event.currentTarget;
    card.style.setProperty("--bento-tilt-x", "0deg");
    card.style.setProperty("--bento-tilt-y", "0deg");
  };

  return (
    <section ref={containerRef} className="bento-features">
      <div className="bento-features-header">
        <span className="bento-features-eyebrow">Tout en un</span>
        <h2 className="bento-features-title">
          Plus besoin de jongler entre 10 apps pour préparer un voyage.
        </h2>
      </div>

      <div className="bento-features-grid">
        <article
          className="bento-card bento-card-cities"
          onMouseMove={handleCardMouseMove}
          onMouseLeave={handleCardMouseLeave}
        >
          <div className="bento-card-shine" aria-hidden="true" />
          <div className="bento-card-text">
            <h3>Toute l'Europe à portée</h3>
            <p>
              Des centaines de villes, sélectionnées pour leur âme. Choisissez,
              on s'occupe du reste.
            </p>
            <span className="bento-cities-hint">
              On vous emmène à <strong>{activeCity}</strong>
            </span>
          </div>
          <div className="bento-cities-interactive">
            <div className="bento-cities-map">
              <MapContainer
                className="bento-leaflet"
                center={[CITY_COORDS[activeCity].lat, CITY_COORDS[activeCity].lng]}
                zoom={5}
                zoomControl={false}
                scrollWheelZoom={false}
                dragging={false}
                doubleClickZoom={false}
                touchZoom={false}
                boxZoom={false}
                keyboard={false}
                attributionControl={false}
              >
                <TileLayer
                  url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                  subdomains={["a", "b", "c", "d"]}
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
                />
                <CityFlyTo city={activeCity} />
                {CITIES.map((city) => {
                  const coords = CITY_COORDS[city];
                  if (!coords) return null;
                  const isActive = activeCity === city;
                  return (
                    <Marker
                      key={`${city}-${isActive ? "a" : "d"}`}
                      position={[coords.lat, coords.lng]}
                      icon={createPinIcon(city, isActive)}
                      eventHandlers={{
                        click: () => setActiveCity(city),
                      }}
                      zIndexOffset={isActive ? 1000 : 0}
                    />
                  );
                })}
              </MapContainer>
            </div>

            <div className="bento-cities-offers">
              {(CITY_OFFERS[activeCity] ?? []).map((offer, idx) => (
                <div
                  key={`${activeCity}-${offer.name}`}
                  className="bento-cities-offer"
                  style={{ "--offer-delay": `${idx * 0.08}s` } as CSSProperties}
                >
                  <span
                    className="bento-cities-offer-thumb"
                    style={{ backgroundImage: `url(${offer.photo})` }}
                    aria-hidden
                  />
                  <div className="bento-cities-offer-info">
                    <div className="bento-cities-offer-name">{offer.name}</div>
                    <div className="bento-cities-offer-meta">{offer.meta}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bento-card-visual bento-card-cities-visual">
            {CITIES.map((city) => {
              const isActive = activeCity === city;
              return (
                <button
                  key={city}
                  type="button"
                  className={`bento-city-chip${isActive ? " bento-city-chip-active" : ""}`}
                  onClick={() => setActiveCity(city)}
                  aria-pressed={isActive}
                >
                  <span className="bento-city-dot" />
                  {city}
                </button>
              );
            })}
          </div>
        </article>

        <article
          className="bento-card bento-card-algo"
          onMouseMove={handleCardMouseMove}
          onMouseLeave={handleCardMouseLeave}
        >
          <div className="bento-card-shine" aria-hidden="true" />
          <div className="bento-card-text">
            <h3>Un algo maison, des vrais voyageurs</h3>
            <p>
              Nos itinéraires sont calculés par notre algorithme, puis vérifiés
              par une communauté de voyageurs passionnés.
            </p>
          </div>
          <div className="bento-card-visual bento-card-algo-visual">
            <div className="bento-planning">
              <div className="bento-planning-header">
                <div className="bento-planning-heading">
                  <span className="bento-planning-day">{PLANNING_DAY.day}</span>
                  <span className="bento-planning-date">{PLANNING_DAY.date}</span>
                </div>
                <span className="bento-planning-summary">{PLANNING_DAY.summary}</span>
              </div>

              <ol className="bento-planning-list">
                {PLANNING_STEPS.map((step, idx) => (
                  <Fragment key={step.num}>
                    <li className="bento-planning-card">
                      <div
                        className="bento-planning-thumb"
                        style={{ backgroundImage: `url(${step.photo})` }}
                        aria-hidden
                      >
                        <span className="bento-planning-num">{step.num}</span>
                      </div>
                      <div className="bento-planning-info">
                        <div className="bento-planning-moment">
                          <span className="bento-planning-moment-icon" aria-hidden>☼</span>
                          <span>{step.moment}</span>
                        </div>
                        <div className="bento-planning-name">{step.name}</div>
                        <div className="bento-planning-detail">
                          <span className="bento-planning-rating">★ {step.rating}</span>
                          <span className="bento-planning-dot">·</span>
                          <span>{step.duration}</span>
                        </div>
                      </div>
                    </li>
                    {idx < PLANNING_WALKS.length && (
                      <li className="bento-planning-walk">
                        <span className="bento-planning-walk-icon" aria-hidden>🚶</span>
                        <span>{PLANNING_WALKS[idx]}</span>
                      </li>
                    )}
                  </Fragment>
                ))}
              </ol>
            </div>
          </div>
        </article>

        <article
          className="bento-card bento-card-share"
          onMouseMove={handleCardMouseMove}
          onMouseLeave={handleCardMouseLeave}
        >
          <div className="bento-card-shine" aria-hidden="true" />
          <div className="bento-card-text">
            <h3>Un passeport à partager</h3>
            <p>
              Votre carnet TomExplore. Vos villes, vos pays — un visuel à
              partager à vos proches.
            </p>
          </div>
          <div className="bento-card-visual bento-card-share-visual">
            <div className="bento-passport">
              <div className="bento-passport-section bento-passport-section-top">
                <div className="bento-passport-header">
                  <span className="bento-passport-icon" aria-hidden>✈</span>
                  <span className="bento-passport-label">EMBARQUEMENT</span>
                  <span className="bento-passport-ref">TX · 2026 · 4558</span>
                </div>
                <div className="bento-passport-passenger">
                  <span className="bento-passport-avatar">L</span>
                  <div>
                    <div className="bento-passport-passenger-label">PASSAGER</div>
                    <div className="bento-passport-name">Lucas_Torres</div>
                    <div className="bento-passport-role">Citoyen du monde</div>
                  </div>
                </div>
              </div>

              <div className="bento-passport-notch" aria-hidden />

              <div className="bento-passport-section bento-passport-section-stats">
                <div className="bento-passport-stat">
                  <div className="bento-passport-stat-value">12</div>
                  <div className="bento-passport-stat-label">VILLES</div>
                </div>
                <div className="bento-passport-stat-sep" aria-hidden />
                <div className="bento-passport-stat">
                  <div className="bento-passport-stat-value">7</div>
                  <div className="bento-passport-stat-label">PAYS</div>
                </div>
              </div>

              <div className="bento-passport-notch" aria-hidden />

              <div className="bento-passport-section bento-passport-section-bottom">
                <div className="bento-passport-destinations">
                  <span className="bento-passport-destinations-label">DESTINATIONS</span>
                  <span className="bento-passport-destinations-count">7 pays</span>
                </div>
                <div className="bento-passport-flags" aria-hidden>
                  {PASSPORT_FLAGS.map((flag) => (
                    <span key={flag} className="bento-passport-flag">
                      {flag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </article>

        <article
          className="bento-card bento-card-lists"
          onMouseMove={handleCardMouseMove}
          onMouseLeave={handleCardMouseLeave}
        >
          <div className="bento-card-shine" aria-hidden="true" />
          <div className="bento-card-text">
            <h3>Organisé par envie</h3>
            <p>Listes thématiques : matins lents, vues à couper le souffle…</p>
          </div>
          <div className="bento-card-visual bento-card-lists-visual">
            {LISTS.map((item) => (
              <div key={item.label} className="bento-list-row">
                <span className="bento-list-emoji">{item.emoji}</span>
                <span className="bento-list-label">{item.label}</span>
                <span className="bento-list-count">{item.count}</span>
              </div>
            ))}
          </div>
        </article>

        <article
          className="bento-card bento-card-map"
          onMouseMove={handleCardMouseMove}
          onMouseLeave={handleCardMouseLeave}
        >
          <div className="bento-card-shine" aria-hidden="true" />
          <div className="bento-card-text">
            <h3>Tout sur la carte</h3>
            <p>
              Vos lieux, vos itinéraires, vos coups de cœur — d'un seul coup
              d'œil, depuis n'importe où.
            </p>
          </div>
          <div className="bento-card-visual bento-card-map-visual">
            <img
              src="/assets/img/landing/map-apple.png"
              alt=""
              className="bento-map-img"
              aria-hidden
              loading="lazy"
            />
          </div>
        </article>
      </div>
    </section>
  );
}
