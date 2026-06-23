import { AppHeader } from './AppHeader';
import { MissionDeskVisual } from './MissionDeskVisual';
import type { AppView } from '../types';

const CAPABILITIES = [
  'Ticket parser',
  'Guided troubleshooting',
  'Operator action log',
  'Resolution note writer',
  'KB draft generator',
  'Escalation summary',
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
        <div className="mx-auto max-w-[var(--maxw)] px-5 py-8 sm:px-8 sm:py-10 lg:py-12">
          <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-10">
            <div className="min-w-0">
              <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[var(--text)] sm:text-4xl">
                MissionDesk AI
              </h1>
              <p className="mt-1 text-lg font-medium text-[var(--primary)] sm:text-xl">
                IT Ticket Resolution Copilot
              </p>

              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[var(--text)] sm:text-base">
                Paste a support ticket, follow a guided troubleshooting path, capture what was
                tried, and generate ServiceNow-ready resolution notes plus KB drafts.
              </p>

              <div
                role="note"
                className="mt-5 rounded-md border border-[var(--primary)]/20 bg-[var(--primary-soft)] px-4 py-3"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--primary)]">
                  Local mock-data demo
                </p>
                <p className="mt-1 text-sm text-[var(--text)]">
                  No real user data. No ticketing-system integration. No external AI calls. No API
                  keys.
                </p>
              </div>

              <ul className="capability-strip mt-5" aria-label="Product capabilities">
                {CAPABILITIES.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="relative lg:pt-2">
              <MissionDeskVisual />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
