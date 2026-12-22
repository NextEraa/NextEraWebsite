import { useLanguage } from "../i18n/translations";
import { assetUrl } from "../lib/assetUrl";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative overflow-hidden border-t border-[var(--border-subtle)] pt-12">
      <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-4 px-5 text-sm text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-8">
        <div className="flex items-center gap-4">
          <img
            src={assetUrl("assets/nextera-logo.png")}
            alt="NextEra"
            width={56}
            height={56}
            className="h-14 w-14 scale-125 object-contain"
          />
          <span>{t.footer.rights}</span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href="https://github.com/NextEraa/NextEra"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--text-primary)]"
          >
            {t.footer.repo}
          </a>
          <a
            href="https://github.com/NextEraa/next-kit"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--text-primary)]"
          >
            {t.footer.kit}
          </a>
          <a
            href="https://github.com/NextEraa/NextEra/releases"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--text-primary)]"
          >
            {t.footer.releases}
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto mt-10 max-w-[1400px] select-none px-4 text-center sm:mt-14 sm:px-8"
      >
        <p className="font-display text-[clamp(4.5rem,18vw,14.5rem)] font-bold leading-[0.82] tracking-[-0.045em] text-[var(--text-primary)]/[0.06] [mask-image:linear-gradient(to_bottom,black_38%,transparent_100%)]">
          NextEra
        </p>
      </div>
    </footer>
  );
}
