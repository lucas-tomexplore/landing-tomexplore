import "./Footer.css";

type Social = {
  name: string;
  href: string;
  brand: "instagram" | "tiktok" | "linkedin" | "facebook";
  path: string;
};

const socials: Social[] = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/tomexplore",
    brand: "instagram",
    path:
      "M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.69 3.69 0 0 1-1.38-.9 3.69 3.69 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.21 8.8 2.2 12 2.2zm0 1.8c-3.14 0-3.51.01-4.75.07-.96.04-1.48.2-1.83.34-.46.18-.79.39-1.13.74-.35.34-.56.67-.74 1.13-.14.35-.3.87-.34 1.83-.06 1.24-.07 1.61-.07 4.75s.01 3.51.07 4.75c.04.96.2 1.48.34 1.83.18.46.39.79.74 1.13.34.35.67.56 1.13.74.35.14.87.3 1.83.34 1.24.06 1.61.07 4.75.07s3.51-.01 4.75-.07c.96-.04 1.48-.2 1.83-.34.46-.18.79-.39 1.13-.74.35-.34.56-.67.74-1.13.14-.35.3-.87.34-1.83.06-1.24.07-1.61.07-4.75s-.01-3.51-.07-4.75c-.04-.96-.2-1.48-.34-1.83a3.03 3.03 0 0 0-.74-1.13 3.03 3.03 0 0 0-1.13-.74c-.35-.14-.87-.3-1.83-.34C15.51 4.01 15.14 4 12 4zm0 3.06A4.94 4.94 0 1 1 7.06 12 4.94 4.94 0 0 1 12 7.06zm0 1.8A3.14 3.14 0 1 0 15.14 12 3.14 3.14 0 0 0 12 8.86zm5.13-2.95a1.15 1.15 0 1 1-1.15 1.15 1.15 1.15 0 0 1 1.15-1.15z",
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@tomexplore",
    brand: "tiktok",
    path:
      "M19.6 6.3a5.4 5.4 0 0 1-3.3-1.1 5.4 5.4 0 0 1-2-3.2h-3.1v12.4a2.5 2.5 0 1 1-2.5-2.5c.3 0 .5 0 .8.1V8.8a5.6 5.6 0 1 0 4.8 5.5V9.4a8.4 8.4 0 0 0 5.3 1.8z",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/tomexplore",
    brand: "linkedin",
    path:
      "M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.56v11.45zM22.22 0H1.78A1.76 1.76 0 0 0 0 1.74v20.52A1.76 1.76 0 0 0 1.78 24h20.44A1.76 1.76 0 0 0 24 22.26V1.74A1.76 1.76 0 0 0 22.22 0z",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/tomexplore",
    brand: "facebook",
    path:
      "M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.38 11.01 10.13 11.93v-8.43H7.08v-3.5h3.05V9.4c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.69.24 2.69.24v2.97h-1.52c-1.5 0-1.96.94-1.96 1.9v2.27h3.34l-.53 3.5h-2.81V24C19.62 23.08 24 18.09 24 12.07z",
  },
];

export default function Footer() {
  return (
    <footer className="landing-footer">
      <div className="landing-footer-aurora" aria-hidden />

      <div className="landing-footer-inner">
        <div className="landing-footer-top">
          <div className="landing-footer-brand">
            <img
              src="/assets/img/landing/logo-white.png"
              alt="TomExplore"
              className="landing-footer-logo"
            />
            <p className="landing-footer-tagline">
              À très vite, et bon voyage <span aria-hidden>👋</span>
            </p>
          </div>

          <div className="landing-footer-socials" aria-label="Suivez TomExplore">
            {socials.map((s) => (
              <a
                key={s.brand}
                href={s.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={s.name}
                className={`landing-footer-social landing-footer-social--${s.brand}`}
              >
                <svg viewBox="0 0 24 24" aria-hidden focusable="false">
                  <path d={s.path} fill="currentColor" />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <nav className="landing-footer-nav">
          <div className="landing-footer-col">
            <h4>Produit</h4>
            <a href="/fr/trip">L'app</a>
            <a href="/fr/feed">Découvrir</a>
            <a href="/fr/blog">Blog</a>
          </div>
          <div className="landing-footer-col">
            <h4>Société</h4>
            <a href="mailto:hello@tomexplore.com">Contact</a>
            <a href="https://pro.tomexplore.com" target="_blank" rel="noreferrer">
              Pour les pros
            </a>
          </div>
          <div className="landing-footer-col">
            <h4>Légal</h4>
            <a href="/fr/legal/privacy">Confidentialité</a>
            <a href="/fr/legal/terms">CGU</a>
            <a href="/fr/legal/mentions">Mentions légales</a>
          </div>
        </nav>
      </div>

      <div className="landing-footer-bottom">
        <span>© {new Date().getFullYear()} TomExplore</span>
        <span className="landing-footer-made">Fait à Vannes</span>
      </div>
    </footer>
  );
}
