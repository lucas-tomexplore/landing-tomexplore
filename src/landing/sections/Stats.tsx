import { gsap } from "gsap";
import CountUp from "../components/CountUp";
import { useScrollAnimations } from "../hooks/useScrollAnimations";
import "./Stats.css";

const STATS = [
  {
    to: 520,
    suffix: "+",
    label: "villes en Europe",
    emoji: "🌍",
    tone: "cyan" as const,
  },
  {
    to: 18000,
    suffix: "+",
    label: "lieux référencés",
    emoji: "📍",
    tone: "violet" as const,
  },
  {
    to: 10000,
    suffix: "+",
    label: "voyageurs séduits",
    emoji: "🧳",
    tone: "rose" as const,
  },
];

export default function Stats() {
  const containerRef = useScrollAnimations(() => {
    gsap.from(".stats-eyebrow", {
      y: 20,
      opacity: 0,
      duration: 0.6,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".stats",
        start: "top 80%",
      },
    });

    gsap.from(".stats-card", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".stats-grid",
        start: "top 80%",
      },
    });
  }, []);

  return (
    <section ref={containerRef} className="stats">
      <div className="stats-inner">
        <span className="stats-eyebrow">Une communauté qui grandit</span>

        <div className="stats-grid">
          {STATS.map((stat) => (
            <article key={stat.label} className={`stats-card stats-card-${stat.tone}`}>
              <span className="stats-icon" aria-hidden>
                {stat.emoji}
              </span>
              <span className="stats-number">
                <CountUp to={stat.to} suffix={stat.suffix} />
              </span>
              <span className="stats-label">{stat.label}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
