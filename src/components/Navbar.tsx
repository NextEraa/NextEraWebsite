import { Moon, Sun, ArrowUpRight } from "lucide-react";

type NavbarProps = {
  theme: "dark" | "light";
  onToggleTheme: () => void;
};

const navLinks = [
  { href: "#katmanlar", label: "Katmanlar" },
  { href: "#nasil-calisir", label: "Nasıl çalışır" },
  { href: "#saglayicilar", label: "Sağlayıcılar" },
  { href: "#kurulum", label: "Kurulum" },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const isLight = theme === "light";

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--bg-canvas)_84%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#"
          className="inline-flex items-center gap-2.5 text-[var(--text-primary)] no-underline"
        >
          <img
            src="/assets/nextera-logo.png"
            alt=""
            width={30}
            height={30}
            className="h-7.5 w-7.5 object-contain"
          />
          <span className="font-display text-lg font-bold tracking-tight">NextEra</span>
        </a>

        <nav aria-label="Ana gezinme" className="hidden items-center gap-6 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isLight ? "Koyu temaya geç" : "Açık temaya geç"}
            title={isLight ? "Koyu temaya geç" : "Açık temaya geç"}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {isLight ? <Moon className="h-4 w-4" aria-hidden="true" /> : <Sun className="h-4 w-4" aria-hidden="true" />}
          </button>

          <a
            href="https://github.com/NextEraa/NextEra"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] px-3.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
