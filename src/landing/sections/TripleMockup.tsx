import { gsap } from "gsap";
import PhoneMockup from "../components/PhoneMockup";
import { useScrollAnimations } from "../hooks/useScrollAnimations";
import "./TripleMockup.css";

type Card = {
  title: string;
  body: string;
  label: string;
  image?: { src: string; alt: string };
};

const cards: Card[] = [
  {
    title: "Découvrez",
    body:
      "Une ville européenne, des lieux choisis avec soin. Pas de listes interminables — l'essentiel, bien posé.",
    label: "Découverte",
    image: {
      src: "/assets/img/landing/mockup-decouvrir.png",
      alt: "Page Madrid avec présentation de la ville et incontournables",
    },
  },
  {
    title: "Planifiez",
    body:
      "Glissez vos lieux préférés dans votre journée. L'app calcule les trajets, les horaires, les pauses.",
    label: "Planning",
    image: {
      src: "/assets/img/landing/mockup-planifier.png",
      alt: "Plan de voyage Porto avec itinéraire et moments forts",
    },
  },
  {
    title: "Inspirez-vous",
    body:
      "Stories de villes, top adresses, articles signés. Un magazine vivant pour rêver avant, prolonger après.",
    label: "Inspi",
    image: {
      src: "/assets/img/landing/mockup-inspi.png",
      alt: "Onglet Inspi avec stories de villes et articles voyage",
    },
  },
];

export default function TripleMockup() {
  const containerRef = useScrollAnimations(() => {
    gsap.from(".triple-mockup-card", {
      y: 80,
      opacity: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".triple-mockup-grid",
        start: "top 80%",
      },
    });
  }, []);

  return (
    <section ref={containerRef} className="triple-mockup">
      <div className="triple-mockup-grid">
        {cards.map((card) => (
          <article key={card.title} className="triple-mockup-card">
            <div className="triple-mockup-card-inner">
              <header className="triple-mockup-card-header">
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </header>
              <div className="triple-mockup-card-phone-wrap">
                <PhoneMockup label={card.image ? undefined : card.label}>
                  {card.image && (
                    <img src={card.image.src} alt={card.image.alt} loading="lazy" />
                  )}
                </PhoneMockup>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
