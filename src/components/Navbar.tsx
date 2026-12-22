import { useId, useState } from "react";
import { LayoutGroup, m } from "framer-motion";
import { ArrowUpRight, Moon, Sun } from "@phosphor-icons/react";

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
  const navGroupId = useId();

  return (
    <header className="sticky top-0 z-40 px-4 pt-4 sm:px-8">
      <div className="liquid-glass mx-auto flex h-[76px] max-w-5xl items-center justify-between gap-4 rounded-full px-4 sm:px-6">
        <a
          href="#"
          aria-label="NextEra ana sayfa"
          className="inline-flex h-16 w-16 shrink-0 items-center justify-center overflow-visible no-underline"
        >
          <img
            src="/assets/nextera-logo.png"
            alt="NextEra"
            width={64}
            height={64}
            className="h-16 w-16 scale-125 object-contain"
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

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Açık temaya geç" : "Koyu temaya geç"}
            title={theme === "dark" ? "Açık temaya geç" : "Koyu temaya geç"}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] active:scale-[0.96]"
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
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[var(--accent-cta)] px-5 text-[15px] font-semibold text-[var(--accent-cta-fg)] transition-opacity hover:opacity-90 active:scale-[0.98]"
          >
            <span>GitHub</span>
            <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
