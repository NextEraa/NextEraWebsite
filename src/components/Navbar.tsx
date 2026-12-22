import { useId, useState } from "react";
import { LayoutGroup, m } from "framer-motion";
import { ArrowUpRight, Moon, Sun } from "lucide-react";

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
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 rounded-full border border-[var(--border-default)] bg-[color-mix(in_srgb,var(--bg-surface)_80%,transparent)] px-3.5 shadow-[var(--shadow-card)] backdrop-blur-xl sm:px-5">
        <a
          href="#"
          className="inline-flex items-center gap-2.5 text-[var(--text-primary)] no-underline"
        >
          <img
            src="/assets/nextera-logo.png"
            alt=""
            width={28}
            height={28}
            className="h-7 w-7 object-contain"
          />
          <span className="font-display text-base font-semibold tracking-tight">NextEra</span>
        </a>

        <LayoutGroup id={navGroupId}>
          <nav aria-label="Ana gezinme" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const active = link.id === activeId;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setActiveId(link.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="nk-nav-active-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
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
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {theme === "dark" ? (
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <a
            href="https://github.com/NextEraa/NextEra"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-8 items-center gap-1 rounded-full bg-[var(--accent-cta)] px-3.5 text-xs font-semibold text-[var(--accent-cta-fg)] transition-opacity hover:opacity-90"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
