import { gsap } from "gsap";
import { useScrollAnimations } from "../hooks/useScrollAnimations";
import "./Testimonials.css";

const testimonials = [
  {
    name: "Camille",
    city: "Paris → Rome",
    tone: "warm",
    quote:
      "J'ai préparé 3 jours à Rome en 20 minutes. C'est la première fois qu'une app voyage m'inspire vraiment.",
    rating: 5,
  },
  {
    name: "Thomas",
    city: "Lyon → Lisbonne",
    tone: "violet",
    quote:
      "Les itinéraires ont remplacé 4 onglets de blogs et un guide papier. Et c'est validé par des vrais voyageurs.",
    rating: 5,
  },
  {
    name: "Léa",
    city: "Marseille → Séville",
    tone: "mint",
    quote:
      "On a fait le trip à 4 amies, chacune a ajouté ses spots, et l'app a tout coordonné. Magique.",
    rating: 5,
  },
  {
    name: "Pierre",
    city: "Bordeaux → Florence",
    tone: "rose",
    quote:
      "Sobre, beau, efficace. Je suis bluffé par la qualité des recommandations.",
    rating: 5,
  },
  {
    name: "Nicolas",
    city: "Nantes → Prague",
    tone: "indigo",
    quote:
      "Enfin une app qui me fait sortir des sentiers battus sans me perdre.",
    rating: 5,
  },
  {
    name: "Baptiste",
    city: "Toulouse → Bruges",
    tone: "sunset",
    quote:
      "Le mode carte est incroyable, on visualise tout son voyage d'un coup d'œil.",
    rating: 5,
  },
];

export default function Testimonials() {
  const containerRef = useScrollAnimations(() => {
    gsap.from(".testimonials-header > *", {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".testimonials",
        start: "top 80%",
      },
    });
  }, []);

  const doubled = [...testimonials, ...testimonials];

  return (
    <section ref={containerRef} className="testimonials">
      <header className="testimonials-header">
        <span className="testimonials-eyebrow">Ils ont adopté</span>
        <h2>Le voyage, mais en mieux.</h2>
      </header>

      <div className="testimonials-marquee">
        <div className="testimonials-track">
          {doubled.map((t, i) => (
            <article key={`${t.name}-${i}`} className="testimonials-card">
              <div className="testimonials-rating">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <span key={j}>★</span>
                ))}
              </div>
              <p className="testimonials-quote">"{t.quote}"</p>
              <footer className="testimonials-author">
                <span
                  className={`testimonials-avatar testimonials-avatar--${t.tone}`}
                  aria-hidden
                >
                  {t.name[0]}
                </span>
                <div>
                  <div className="testimonials-name">{t.name}</div>
                  <div className="testimonials-route">{t.city}</div>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
