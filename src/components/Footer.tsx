export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-8">
        <div className="flex items-center gap-2.5">
          <img
            src="/assets/nextera-logo.png"
            alt="NextEra"
            className="h-5 w-5 rounded object-contain"
          />
          <span className="font-display font-medium text-[var(--text-primary)]">NextEra</span>
          <span>·</span>
          <span>Apache-2.0 lisansı</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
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
    </footer>
  );
}
