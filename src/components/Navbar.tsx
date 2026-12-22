import { useId, useState } from "react";
import { AnimatePresence, LayoutGroup, m } from "framer-motion";
import { ArrowUpRight, List, Moon, Sun, X } from "@phosphor-icons/react";

interface NavbarProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { id: "katmanlar", href: "#katmanlar", label: "Katmanlar" },
  { id: "nasil-calisir", href: "#nasil-calisir", label: "Nasıl çalışır" },
  { id: "saglayicilar", href: "#saglayicilar", label: "Sağlayıcılar" },
  { id: "kurulum", href: "#kurulum", label: "Kurulum" },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [activeId, setActiveId] = useState<string>("katmanlar");
  const [mobileOpen, setMobileOpen] = useState(false);
  const navGroupId = useId();

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-8 sm:pt-4">
      <div className="liquid-glass mx-auto flex h-[66px] max-w-5xl items-center justify-between gap-2 rounded-full px-3.5 sm:h-[76px] sm:gap-4 sm:px-6">
        <a
          href="#"
          aria-label="NextEra ana sayfa"
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center overflow-visible no-underline sm:h-16 sm:w-16"
        >
          <img
            src="/assets/nextera-logo.png"
            alt="NextEra"
            width={64}
            height={64}
            className="h-12 w-12 scale-125 object-contain sm:h-16 sm:w-16"
          />
        </a>

        <LayoutGroup id={navGroupId}>
          <nav aria-label="Ana gezinme" className="hidden items-center gap-1.5 md:flex">
            {NAV_LINKS.map((link) => {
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
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Açık temaya geç" : "Koyu temaya geç"}
            title={theme === "dark" ? "Açık temaya geç" : "Koyu temaya geç"}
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
            aria-label={mobileOpen ? "Menüyü kapat" : "Menüyü aç"}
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

      {/* Animated mobile dropdown menu */}
      <AnimatePresence>
        {mobileOpen && (
          <m.nav
            aria-label="Mobil gezinme"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="liquid-glass mx-auto mt-2.5 flex max-w-5xl flex-col gap-1 rounded-3xl p-3 md:hidden"
          >
            {NAV_LINKS.map((link) => (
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
