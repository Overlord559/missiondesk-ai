export function AppHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--surface)]/95 shadow-[var(--shadow-sm)] backdrop-blur-md">
      <nav
        className="mx-auto flex max-w-[var(--maxw)] items-center justify-between gap-4 px-5 py-3 sm:px-8"
        aria-label="Primary"
      >
        <div className="inline-flex items-center gap-3">
          <span className="product-mark font-mono" aria-hidden="true">
            MD
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-base font-semibold text-[var(--text)]">
              MissionDesk AI
            </span>
            <span className="text-[0.72rem] text-[var(--text-muted)]">
              AI Service Desk Cockpit
            </span>
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2">
          <span className="status-pill status-pill--demo font-mono">Mock Data Demo</span>
          <span className="status-pill status-pill--live font-mono">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" aria-hidden />
            Live Triage
          </span>
          <span className="status-pill status-pill--preview font-mono hidden sm:inline-flex">
            Internal Preview
          </span>
        </div>
      </nav>
    </header>
  );
}
