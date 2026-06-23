export function PortfolioNav() {
  return (
    <header className="site-header sticky top-0 z-50 border-b border-[var(--line)] bg-[rgba(10,14,20,0.88)] backdrop-blur-[14px]">
      <nav
        className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8"
        aria-label="Primary"
      >
        <a
          className="nav-brand group inline-flex items-center gap-3"
          href="https://overlord559.github.io/Edward.website/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="nav-mark font-mono" aria-hidden="true">
            ES
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-base font-semibold text-[var(--paper)] group-hover:text-[var(--signal)] transition-colors">
              Edward Stone
            </span>
            <span className="font-mono text-[0.68rem] tracking-wide text-[var(--haze-dim)]">
              Developer · AI Builder
            </span>
          </span>
        </a>

        <div className="flex flex-wrap items-center gap-2">
          <span className="eyebrow-chip font-mono">Shipped</span>
          <span className="eyebrow-chip font-mono border-[var(--signal)]/40 text-[var(--signal)]">
            Mock AI Demo
          </span>
        </div>
      </nav>
    </header>
  );
}
