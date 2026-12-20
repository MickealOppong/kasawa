import React from "react";
import { SiteHeader } from "./components/SiteHeader";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { OperatorSection } from "./components/OperatorSection";
import { PlatformSection } from "./components/PlatformSection";
import { SiteFooter } from "./components/SiteFooter";
import "./styles/kasawa.css";

export default function App() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <OperatorSection />
        <PlatformSection />
      </main>
      <SiteFooter />
    </>
  );
}
