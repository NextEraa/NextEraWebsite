import { useId, useState } from "react";
import { AnimatePresence, LayoutGroup, m } from "framer-motion";
import { ArrowUpRight, List, Moon, Sun, X } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/translations";
import { assetUrl } from "../lib/assetUrl";

interface NavbarProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const { locale, setLocale, t } = useLanguage();
  const [activeId, setActiveId] = useState<string>("katmanlar");
  const [mobileOpen, setMobileOpen] = useState(false);
  const navGroupId = useId();

  const navLinks = [
    { id: "katmanlar", href: "#katmanlar", label: t.nav.layers },
    { id: "nasil-calisir", href: "#nasil-calisir", label: t.nav.howItWorks },
    { id: "saglayicilar", href: "#saglayicilar", label: t.nav.providers },
    { id: "kurulum", href: "#kurulum", label: t.nav.install },
  ];

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-8 sm:pt-4">
      <div className="liquid-glass mx-auto flex h-[66px] max-w-5xl items-center justify-between gap-2 rounded-full px-3.5 sm:h-[76px] sm:gap-4 sm:px-6">
        <a
          href="#"
          aria-label={t.nav.homeAria}
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center overflow-visible no-underline sm:h-16 sm:w-16"
        >
          <img
            src={assetUrl("assets/nextera-logo.png")}
            alt="NextEra"
            width={64}
            height={64}
            className="h-12 w-12 scale-125 object-contain sm:h-16 sm:w-16"
          />
        </a>

        <LayoutGroup id={navGroupId}>
          <nav aria-label={t.nav.mainNavAria} className="hidden items-center gap-1.5 md:flex">
            {navLinks.map((link) => {
              const active = link.id === activeId;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setActiveId(link.id)}
                  className={`relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
                    active
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="nk-nav-active-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[var(--bg-elevated)]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>
        </LayoutGroup>

        <div className="flex items-center gap-2">
          {/* TR / EN Language Switcher */}
          <button
            type="button"
            onClick={() => setLocale(locale === "tr" ? "en" : "tr")}
            aria-label={t.nav.langSwitchAria}
            className="inline-flex h-10 cursor-pointer items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 px-3 font-mono text-xs font-semibold tracking-wide text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] active:scale-[0.95]"
          >
            <span className={locale === "tr" ? "text-[var(--text-primary)]" : "text-[var(--text-muted)]"}>
              TR
            </span>
            <span className="mx-1 text-[var(--text-muted)]">/</span>
            <span className={locale === "en" ? "text-[var(--text-primary)]" : "text-[var(--text-muted)]"}>
              EN
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? t.nav.toLight : t.nav.toDark}
            title={theme === "dark" ? t.nav.toLight : t.nav.toDark}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] active:scale-[0.95]"
          >
            {theme === "dark" ? (
              <Sun size={18} weight="regular" aria-hidden="true" />
            ) : (
              <Moon size={18} weight="regular" aria-hidden="true" />
            )}
          </button>

          <a
            href="https://github.com/NextEraa/NextEra"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[var(--accent-cta)] px-4 text-sm font-semibold text-[var(--accent-cta-fg)] transition-opacity hover:opacity-90 active:scale-[0.97] sm:px-5 sm:text-[15px]"
          >
            <span>GitHub</span>
            <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 text-[var(--text-primary)] transition-colors active:scale-[0.95] md:hidden"
          >
            {mobileOpen ? (
              <X size={18} weight="bold" aria-hidden="true" />
            ) : (
              <List size={18} weight="bold" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <m.nav
            aria-label={t.nav.mobileNavAria}
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="liquid-glass mx-auto mt-2.5 flex max-w-5xl flex-col gap-1 rounded-3xl p-3 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => {
                  setActiveId(link.id);
                  setMobileOpen(false);
                }}
                className={`rounded-2xl px-4 py-3 text-base font-medium transition-colors ${
                  activeId === link.id
                    ? "bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]/60 hover:text-[var(--text-primary)]"
                }`}
              >
                {link.label}
              </a>
            ))}
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
