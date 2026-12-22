import { useEffect, useState } from "react";
import { ScrollProgressBar } from "./components/kit/ScrollProgressBar";
import { KineticMarquee } from "./components/kit/KineticMarquee";
import { AccordionFAQ } from "./components/kit/AccordionFAQ";
import { CTASection } from "./components/kit/CTASection";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { InteractiveShowcaseSection } from "./components/InteractiveShowcaseSection";
import { OverlayAnatomyStage } from "./components/OverlayAnatomyStage";
import { HowToUseSection } from "./components/HowToUseSection";
import { ProvidersSection } from "./components/ProvidersSection";
import { PrivacyAndInstallSection } from "./components/PrivacyAndInstallSection";
import { Footer } from "./components/Footer";

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof window === "undefined") return "dark";
    return localStorage.getItem("nextera-web-theme") === "light" ? "light" : "dark";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("nextera-web-theme", theme);
  }, [theme]);

  return (
    <div className="min-h-[100svh] bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <ScrollProgressBar />
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
      />
      <main>
        <Hero />
        <KineticMarquee />
        <InteractiveShowcaseSection />
        <OverlayAnatomyStage />
        <HowToUseSection />
        <ProvidersSection />
        <PrivacyAndInstallSection />
        <AccordionFAQ />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
