import { useEffect, useState } from "react";
import "./QrCodePopup.css";

const STORAGE_KEY = "landing-qr-popup-dismissed";

export default function QrCodePopup() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem(STORAGE_KEY) === "1";
    if (!dismissed) {
      const timer = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // sessionStorage may be unavailable (private mode) — silently ignore
    }
  };

  if (!visible) return null;

  return (
    <aside className="qr-code-popup" role="complementary" aria-label="Télécharger l'app">
      <button
        type="button"
        className="qr-code-popup-close"
        onClick={handleClose}
        aria-label="Fermer"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
      <img
        src="/assets/img/share/qr-app.png"
        alt="QR code de téléchargement"
        className="qr-code-popup-code"
      />
      <div className="qr-code-popup-text">
        <strong>Télécharger l'app</strong>
        <span>Scannez pour démarrer gratuitement</span>
      </div>
    </aside>
  );
}
