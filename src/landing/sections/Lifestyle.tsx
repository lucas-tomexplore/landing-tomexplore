import { gsap } from "gsap";
import { CSSProperties } from "react";
import { useScrollAnimations } from "../hooks/useScrollAnimations";
import "./Lifestyle.css";

type PhotoTile = {
  kind: "photo";
  city: string;
  country: string;
  photo: string;
};

type ItemTile = {
  kind: "item";
  label: string;
  emoji: string;
  tone: "rose" | "sand" | "ocean" | "mint" | "amber" | "violet" | "peach";
};

type Tile = (PhotoTile | ItemTile) & {
  heightRem: number;
  offsetRem: number;
  rotate: number;
};

const tiles: Tile[] = [
  { kind: "photo", city: "Rome", country: "Italie", photo: "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?auto=format&fit=crop&w=500&h=900&q=80", heightRem: 18, offsetRem: 1.5, rotate: -2 },
  { kind: "item", label: "Passeport", emoji: "📕", tone: "rose", heightRem: 15, offsetRem: 3, rotate: 3 },
  { kind: "photo", city: "Florence", country: "Italie", photo: "https://images.unsplash.com/photo-1543429776-2782fc8e1acd?auto=format&fit=crop&w=500&h=900&q=80", heightRem: 21, offsetRem: 0, rotate: 1 },
  { kind: "item", label: "AirPods", emoji: "🎧", tone: "sand", heightRem: 16, offsetRem: 2.5, rotate: -3 },
  { kind: "photo", city: "Lisbonne", country: "Portugal", photo: "https://images.unsplash.com/photo-1585208798174-6cedd86e019a?auto=format&fit=crop&w=500&h=900&q=80", heightRem: 19, offsetRem: 0.8, rotate: 2 },
  { kind: "item", label: "Café", emoji: "☕", tone: "amber", heightRem: 15, offsetRem: 3.5, rotate: -4 },
  { kind: "photo", city: "Paris", country: "France", photo: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=500&h=900&q=80", heightRem: 21, offsetRem: 0, rotate: -1 },
  { kind: "item", label: "Lunettes", emoji: "🕶️", tone: "ocean", heightRem: 16, offsetRem: 2, rotate: 4 },
  { kind: "photo", city: "Prague", country: "Tchéquie", photo: "https://images.unsplash.com/photo-1541849546-216549ae216d?auto=format&fit=crop&w=500&h=900&q=80", heightRem: 18, offsetRem: 1.5, rotate: 2 },
  { kind: "item", label: "Billet", emoji: "🎫", tone: "mint", heightRem: 16, offsetRem: 2.5, rotate: -2 },
  { kind: "photo", city: "Amsterdam", country: "Pays-Bas", photo: "https://images.unsplash.com/photo-1459679749680-18eb1eb37418?auto=format&fit=crop&w=500&h=900&q=80", heightRem: 19, offsetRem: 0.8, rotate: -3 },
];

function TileCard({ tile, index }: { tile: Tile; index: number }) {
  const style = {
    "--tile-h": `${tile.heightRem}rem`,
    "--tile-y": `${tile.offsetRem}rem`,
    "--tile-rot": `${tile.rotate}deg`,
    "--tile-delay": `${index * 0.05}s`,
  } as CSSProperties;

  const className = `lifestyle-tile lifestyle-tile--${tile.kind}${
    tile.kind === "item" ? ` lifestyle-tile--${tile.tone}` : ""
  }`;

  return (
    <div className={className} style={style}>
      {tile.kind === "photo" ? (
        <>
          <img className="lifestyle-tile-photo" src={tile.photo} alt={tile.city} loading="lazy" draggable={false} />
          <div className="lifestyle-tile-caption">
            <span className="lifestyle-tile-city">{tile.city}</span>
            <span className="lifestyle-tile-country">{tile.country}</span>
          </div>
        </>
      ) : (
        <>
          <span className="lifestyle-tile-emoji" aria-hidden>
            {tile.emoji}
          </span>
          <span className="lifestyle-tile-itemlabel">{tile.label}</span>
        </>
      )}
    </div>
  );
}

export default function Lifestyle() {
  const containerRef = useScrollAnimations(() => {
    gsap.from(".lifestyle-tile", {
      y: 60,
      opacity: 0,
      duration: 0.9,
      stagger: { each: 0.05, from: "center" },
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".lifestyle-wall",
        start: "top 75%",
      },
      clearProps: "transform,opacity,scale,rotate,translate",
    });

    gsap.from(".lifestyle-header > *", {
      y: 40,
      opacity: 0,
      duration: 0.9,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".lifestyle-header",
        start: "top 80%",
      },
    });
  }, []);

  return (
    <section ref={containerRef} className="lifestyle">
      <div className="lifestyle-wall-wrap">
        <div className="lifestyle-wall">
          {tiles.map((tile, i) => (
            <TileCard key={`${tile.kind}-${i}`} tile={tile} index={i} />
          ))}
        </div>
      </div>

      <header className="lifestyle-header">
        <h2>L'app qui s'invite dans votre sac,<br />pas dans votre voyage.</h2>
        <p>
          Discrète au quotidien, indispensable au bon moment. TomExplore se range
          dans votre poche, à côté de tout ce qui compte vraiment.
        </p>
      </header>
    </section>
  );
}
