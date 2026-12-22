export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[var(--border-subtle)] pt-12">
      <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-4 px-5 text-sm text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-8">
        <div className="flex items-center gap-2.5">
          <img
            src="/assets/nextera-logo.png"
            alt="NextEra"
            className="h-6 w-6 rounded object-contain"
          />
          <span className="font-display font-semibold text-[var(--text-primary)]">NextEra</span>
          <span>·</span>
          <span>Apache-2.0 lisansı</span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href="https://github.com/NextEraa/NextEra"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--text-primary)]"
          >
            NextEra Repo
          </a>
          <a
            href="https://github.com/NextEraa/next-kit"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--text-primary)]"
          >
            next-kit
          </a>
          <a
            href="https://github.com/NextEraa/NextEra/releases"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--text-primary)]"
          >
            Sürümler
          </a>
        </div>
      </div>

      {/* Giant architectural Soft Humanist brand watermark across the bottom */}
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
