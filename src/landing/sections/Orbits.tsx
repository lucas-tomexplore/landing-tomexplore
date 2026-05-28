import { gsap } from "gsap";
import PhoneMockup from "../components/PhoneMockup";
import { useScrollAnimations } from "../hooks/useScrollAnimations";
import "./Orbits.css";

const flags = [
  { name: "Italie", emoji: "🇮🇹", ring: 1, angle: 45 },
  { name: "France", emoji: "🇫🇷", ring: 1, angle: 135 },
  { name: "Espagne", emoji: "🇪🇸", ring: 1, angle: 225 },
  { name: "Portugal", emoji: "🇵🇹", ring: 1, angle: 315 },
  { name: "Allemagne", emoji: "🇩🇪", ring: 2, angle: 22 },
  { name: "Pays-Bas", emoji: "🇳🇱", ring: 2, angle: 112 },
  { name: "Croatie", emoji: "🇭🇷", ring: 2, angle: 202 },
  { name: "Grèce", emoji: "🇬🇷", ring: 2, angle: 292 },
  { name: "Suisse", emoji: "🇨🇭", ring: 3, angle: 0 },
  { name: "Autriche", emoji: "🇦🇹", ring: 3, angle: 90 },
  { name: "Royaume-Uni", emoji: "🇬🇧", ring: 3, angle: 180 },
  { name: "Suède", emoji: "🇸🇪", ring: 3, angle: 270 },
];

export default function Orbits() {
  const containerRef = useScrollAnimations(() => {
    gsap.from(".orbits-text > *", {
      x: 60,
      opacity: 0,
      duration: 0.9,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".orbits",
        start: "top 75%",
      },
    });

    gsap.from(".orbits-phone", {
      x: -60,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".orbits",
        start: "top 75%",
      },
    });

    gsap.from(".orbits-flag", {
      scale: 0,
      opacity: 0,
      duration: 0.7,
      stagger: 0.05,
      ease: "back.out(1.5)",
      scrollTrigger: {
        trigger: ".orbits",
        start: "top 70%",
      },
    });

    gsap.to(".orbits-ring-1", {
      rotation: 360,
      duration: 40,
      repeat: -1,
      ease: "none",
      transformOrigin: "center center",
    });
    gsap.to(".orbits-ring-2", {
      rotation: -360,
      duration: 60,
      repeat: -1,
      ease: "none",
      transformOrigin: "center center",
    });
    gsap.to(".orbits-ring-3", {
      rotation: 360,
      duration: 90,
      repeat: -1,
      ease: "none",
      transformOrigin: "center center",
    });

    gsap.to(".orbits-stage", {
      scale: 1.05,
      ease: "none",
      scrollTrigger: {
        trigger: ".orbits",
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });
  }, []);

  return (
    <section ref={containerRef} className="orbits">
      <div className="orbits-inner">
        <div className="orbits-stage">
          <div className="orbits-circle orbits-circle-1" />
          <div className="orbits-circle orbits-circle-2" />
          <div className="orbits-circle orbits-circle-3" />

          {[1, 2, 3].map((ringIndex) => (
            <div
              key={ringIndex}
              className={`orbits-ring orbits-ring-${ringIndex}`}
            >
              {flags
                .filter((f) => f.ring === ringIndex)
                .map((flag) => (
                  <span
                    key={flag.name}
                    className="orbits-flag"
                    style={{
                      transform: `rotate(${flag.angle}deg) translateX(var(--orbits-ring-${ringIndex})) rotate(${-flag.angle}deg)`,
                    }}
                    aria-label={flag.name}
                  >
                    {flag.emoji}
                  </span>
                ))}
            </div>
          ))}

          <div className="orbits-phone">
            <PhoneMockup tone="light">
              <video
                src="/assets/img/landing/orbits-map.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                aria-hidden
                onLoadedMetadata={(e) => {
                  e.currentTarget.playbackRate = 0.6;
                }}
                onPlay={(e) => {
                  e.currentTarget.playbackRate = 0.6;
                }}
              />
            </PhoneMockup>
          </div>
        </div>

        <div className="orbits-text">
          <span className="orbits-eyebrow">L'Europe en un seul geste</span>
          <h2>Une seule app, toutes les destinations.</h2>
          <p>
            De Rome à Reykjavik, de Porto à Prague — explorez ce que les guides
            locaux recommandent vraiment. Aucune frontière, aucun téléchargement
            en plus.
          </p>
          <ul className="orbits-list">
            <li>
              <span className="orbits-tick">✓</span> 500+ villes en continuelle
              expansion
            </li>
            <li>
              <span className="orbits-tick">✓</span> Contenus vérifiés par des
              passionnés
            </li>
            <li>
              <span className="orbits-tick">✓</span> Mises à jour saisonnières
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
