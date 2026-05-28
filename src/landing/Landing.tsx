import { useLenisScroll } from "./hooks/useLenisScroll";
import HeroSky from "./sections/HeroSky";
import BentoFeatures from "./sections/BentoFeatures";
import TripleMockup from "./sections/TripleMockup";
import Orbits from "./sections/Orbits";
import Stats from "./sections/Stats";
import Lifestyle from "./sections/Lifestyle";
import Testimonials from "./sections/Testimonials";
import FinalCTA from "./sections/FinalCTA";
import Footer from "./sections/Footer";
import QrCodePopup from "./components/QrCodePopup";
import LandingHeader from "./components/LandingHeader";
import "./Landing.css";

export default function Landing() {
  useLenisScroll();

  return (
    <div className="landing-page">
      <main className="landing-content landing-main">
        <LandingHeader />
        <HeroSky />
        <BentoFeatures />
        <TripleMockup />
        <Orbits />
        <Stats />
        <Lifestyle />
        <Testimonials />
        <FinalCTA />
        <Footer />
        <QrCodePopup />
      </main>
    </div>
  );
}
