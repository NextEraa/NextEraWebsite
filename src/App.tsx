import { useEffect, useState } from "react";
import { LanguageContext, TRANSLATIONS, type Locale } from "./i18n/translations";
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

  const [locale, setLocale] = useState<Locale>(() => {
    if (typeof window === "undefined") return "tr";
    return localStorage.getItem("nextera-web-lang") === "en" ? "en" : "tr";
  });

  const t = TRANSLATIONS[locale];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("nextera-web-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.pageTitle;
    localStorage.setItem("nextera-web-lang", locale);
  }, [locale, t.pageTitle]);

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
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
    </LanguageContext.Provider>
  );
}
