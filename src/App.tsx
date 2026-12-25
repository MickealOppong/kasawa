import { AboutSection } from "./components/AboutSection";
import { HeroSection } from "./components/HeroSection";
import { OperatorSection } from "./components/OperatorSection";
import { BusinessModelSection } from "./components/BusinessModelSection";
import { PaymentSection } from "./components/PaymentSection";
import { PlatformSection } from "./components/PlatformSection";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import "./styles/kasawa.css";

export default function App() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <OperatorSection />
        <AboutSection />
        <BusinessModelSection />
        <PaymentSection />
        <PlatformSection />
      </main>
      <SiteFooter />
    </>
  );
}
