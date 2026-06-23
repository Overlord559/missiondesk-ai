import type { AppView } from '../types';

interface AppHeaderProps {
  view: AppView;
  onViewChange: (view: AppView) => void;
}

export function AppHeader({ view, onViewChange }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--surface)]/95 shadow-[var(--shadow-sm)] backdrop-blur-md">
      <nav
        className="mx-auto flex max-w-[var(--maxw)] flex-col gap-3 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-8"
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
              IT Ticket Resolution Copilot
            </span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="inline-flex rounded-md border border-[var(--border)] bg-[var(--surface-alt)] p-0.5"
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
          <span className="status-pill status-pill--demo font-mono hidden md:inline-flex">
            Mock Data Demo
          </span>
          <span className="status-pill status-pill--preview font-mono hidden lg:inline-flex">
            Rule-Based Engine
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
      className={`rounded px-3 py-1.5 text-xs font-medium transition-colors ${
        active
          ? 'bg-[var(--surface)] text-[var(--primary)] shadow-[var(--shadow-sm)]'
          : 'text-[var(--text-muted)] hover:text-[var(--text)]'
      }`}
    >
      {label}
    </button>
  );
}
