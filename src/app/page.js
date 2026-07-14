import Navbar from "../components/ui/Navbar";
import Hero from "../components/landing/Hero";
import WiseMethod from "../components/landing/WiseMethod";
import LiveInvestigations from "../components/landing/LiveInvestigations";
import Stats from "../components/landing/Stats";
import Footer from "../components/landing/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <WiseMethod />
      <LiveInvestigations />
      <Stats />
      <Footer />
    </>
  );
}