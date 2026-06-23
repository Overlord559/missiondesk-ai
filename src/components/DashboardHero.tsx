import { AppHeader } from './AppHeader';
import { MissionDeskVisual } from './MissionDeskVisual';

const CAPABILITIES = [
  'Structured triage & escalation',
  'SOP generation & audit trails',
  'Microsoft 365 / Windows / AD workflows',
  'Human-in-the-loop review',
] as const;

export function DashboardHero() {
  return (
    <div id="screenshot-hero">
      <AppHeader />

      <section className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto max-w-[var(--maxw)] px-5 py-8 sm:px-8 sm:py-10 lg:py-12">
          <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-10">
            <div className="min-w-0">
              <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[var(--text)] sm:text-4xl">
                MissionDesk AI
              </h1>
              <p className="mt-1 text-lg font-medium text-[var(--primary)] sm:text-xl">
                AI Service Desk Cockpit
              </p>

              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[var(--text)] sm:text-base">
                MissionDesk AI turns IT support tickets into structured triage, resolution steps,
                SOP drafts, escalation decisions, support metrics, and audit trails.
              </p>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
                Built as a portfolio-grade product demo modeled on real Tier 1 support workflows
                across Microsoft 365, Windows, Active Directory, VPN, printers, and
                knowledge-base operations.
              </p>

              <div
                role="note"
                className="mt-5 rounded-md border border-[var(--primary)]/20 bg-[var(--primary-soft)] px-4 py-3"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--primary)]">
                  Mock-data demo only
                </p>
                <p className="mt-1 text-sm text-[var(--text)]">
                  No real user data. No external AI calls. No API keys.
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
