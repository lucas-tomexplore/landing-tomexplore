import { gsap } from "gsap";
import StoreBadge from "../components/StoreBadge";
import { useScrollAnimations } from "../hooks/useScrollAnimations";
import "./FinalCTA.css";

export default function FinalCTA() {
  const containerRef = useScrollAnimations(() => {
    gsap.from(".final-cta-content > *", {
      y: 50,
      opacity: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".final-cta",
        start: "top 75%",
      },
    });

    gsap.to(".final-cta-blob-1", {
      xPercent: 8,
      yPercent: -10,
      ease: "none",
      scrollTrigger: {
        trigger: ".final-cta",
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });
    gsap.to(".final-cta-blob-2", {
      xPercent: -10,
      yPercent: 8,
      ease: "none",
      scrollTrigger: {
        trigger: ".final-cta",
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });
  }, []);

  return (
    <section ref={containerRef} className="final-cta">
      <div className="final-cta-card">
        <div className="final-cta-blob final-cta-blob-1" />
        <div className="final-cta-blob final-cta-blob-2" />

        <div className="final-cta-content">
          <h2 className="final-cta-title">
            Le monde n'attend pas.
            <span className="final-cta-title-em"> Et vous ?</span>
          </h2>
          <p className="final-cta-subtitle">
            Téléchargez TomExplore et préparez votre prochaine évasion en
            quelques minutes.
          </p>
          <div className="final-cta-buttons">
            <StoreBadge
              store="apple"
              href="https://apps.apple.com/us/app/tomexplore-city-trip-planner/id6505037761"
            />
            <StoreBadge
              store="google"
              href="https://play.google.com/store/apps/details?id=com.tomexplore.app61316&hl=fr"
            />
          </div>
          <div className="final-cta-trust">
            <div className="final-cta-stars">★★★★★</div>
            <span>4.9 / 5 — Sur les stores</span>
          </div>
        </div>
      </div>
    </section>
  );
}
