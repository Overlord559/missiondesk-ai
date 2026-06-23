import type { AppView } from '../types';

interface AppHeaderProps {
  view: AppView;
  onViewChange: (view: AppView) => void;
}

export function AppHeader({ view, onViewChange }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--surface)]/97 shadow-[var(--shadow-sm)] backdrop-blur-md">
      <nav
        className="mx-auto flex max-w-[var(--maxw)] items-center justify-between gap-2 px-4 py-2.5 sm:gap-3 sm:px-8 sm:py-3"
        aria-label="Primary"
      >
        <div className="inline-flex min-w-0 items-center gap-2.5 sm:gap-3">
          <span className="product-mark font-mono shrink-0" aria-hidden="true">
            MD
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate font-display text-sm font-semibold text-[var(--text)] sm:text-base">
              MissionDesk AI
            </span>
            <span className="truncate text-[0.68rem] text-[var(--text-muted)] sm:text-[0.72rem]">
              IT Ticket Resolution Copilot
            </span>
          </span>
        </div>

        <div className="flex shrink-0 flex-wrap items-center justify-end gap-1.5 sm:gap-2">
          <div
            className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-0.5"
            role="tablist"
            aria-label="App views"
          >
            <ViewTab
              active={view === 'copilot'}
              onClick={() => onViewChange('copilot')}
              label="Resolve Ticket"
            />
            <ViewTab
              active={view === 'dashboard'}
              onClick={() => onViewChange('dashboard')}
              label="Ops Dashboard"
            />
          </div>
          <span className="status-pill status-pill--demo hidden sm:inline-flex">
            Local Demo
          </span>
          <span className="status-pill status-pill--pages hidden md:inline-flex">
            GitHub Pages
          </span>
          <span className="status-pill status-pill--mock hidden lg:inline-flex">
            Mock Data
          </span>
        </div>
      </nav>
    </header>
  );
}

function ViewTab({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`rounded-md px-2.5 py-1.5 text-[0.7rem] font-semibold transition-colors sm:px-3 sm:text-xs ${
        active
          ? 'bg-[var(--surface)] text-[var(--primary)] shadow-[var(--shadow-sm)] ring-1 ring-[var(--border)]'
          : 'text-[var(--text-muted)] hover:text-[var(--text)]'
      }`}
    >
      {label}
    </button>
  );
}
