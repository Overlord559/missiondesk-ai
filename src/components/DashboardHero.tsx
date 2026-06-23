import { AppHeader } from './AppHeader';
import { MissionDeskVisual } from './MissionDeskVisual';
import type { AppView } from '../types';

const WORKFLOW = [
  'Paste ticket',
  'Analyze',
  'Troubleshoot',
  'Confirm resolved',
  'Copy notes / KB',
] as const;

interface DashboardHeroProps {
  view: AppView;
  onViewChange: (view: AppView) => void;
}

export function DashboardHero({ view, onViewChange }: DashboardHeroProps) {
  return (
    <div id="screenshot-hero">
      <AppHeader view={view} onViewChange={onViewChange} />

      <section className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto max-w-[var(--maxw)] px-4 py-5 sm:px-8 sm:py-8 lg:py-9">
          <div className="grid items-center gap-6 lg:grid-cols-[1fr_minmax(280px,360px)] lg:gap-10">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
                IT support operations
              </p>
              <h1 className="mt-1 font-display text-2xl font-semibold leading-tight tracking-tight text-[var(--text)] sm:text-3xl">
                Ticket Resolution Copilot
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15px]">
                Paste a raw ServiceNow-style ticket, follow guided troubleshooting, log what worked,
                and generate closure notes plus KB drafts — all locally with rule-based logic.
              </p>

              <ol
                className="mt-4 flex flex-wrap gap-x-1 gap-y-2 text-xs font-medium text-[var(--text-muted)] sm:text-sm"
                aria-label="Primary workflow"
              >
                {WORKFLOW.map((step, i) => (
                  <li key={step} className="inline-flex items-center gap-1">
                    <span className="inline-grid h-5 w-5 place-items-center rounded-full bg-[var(--primary-soft)] font-mono text-[10px] font-bold text-[var(--primary)]">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                    {i < WORKFLOW.length - 1 && (
                      <span className="mx-1 hidden text-[var(--border-strong)] sm:inline" aria-hidden="true">
                        →
                      </span>
                    )}
                  </li>
                ))}
              </ol>

              <p
                role="note"
                className="mt-4 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2.5 text-xs text-[var(--text-muted)] sm:text-sm"
              >
                <span className="font-semibold text-[var(--text)]">Demo mode.</span> No real user
                data, no ticketing-system API, no external AI calls.
              </p>
            </div>

            <div className="hidden sm:block lg:pt-1">
              <MissionDeskVisual />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
