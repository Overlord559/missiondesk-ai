import { MissionDeskVisual } from './MissionDeskVisual';
import { PortfolioNav } from './PortfolioNav';
import { SectionHead } from './SectionHead';

const PROOF_STRIP = [
  '1,000+ ServiceNow-style incidents modeled',
  'Microsoft 365 / Windows / AD workflows',
  'SOP + KB automation',
  'Human-in-the-loop AI',
  'Audit-ready support operations',
] as const;

export function DashboardHero() {
  return (
    <div id="screenshot-hero">
      <PortfolioNav />

      <section className="relative overflow-hidden border-b border-[var(--line)]">
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--navy)]/80 via-[var(--obsidian)] to-[var(--obsidian)]"
          aria-hidden
        />

        <div className="relative mx-auto max-w-[var(--maxw)] px-5 py-10 sm:px-8 sm:py-14 lg:py-16">
          <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="min-w-0">
              <p className="mb-4 inline-flex items-center gap-2 font-mono text-xs tracking-wide text-[var(--haze)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--signal)] shadow-[0_0_8px_var(--signal-glow)]" />
                Decision cockpit · Portfolio project 04
              </p>

              <SectionHead index="01" title="Overview" tag="Operator" className="mb-5" />

              <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[var(--paper)] sm:text-4xl lg:text-[2.65rem]">
                MissionDesk AI
              </h1>
              <p className="mt-2 font-display text-lg text-[var(--signal)] sm:text-xl">
                AI Service Desk Cockpit
              </p>

              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[var(--haze)] sm:text-base">
                MissionDesk AI turns IT support tickets into triage, fixes, SOP drafts, escalation
                decisions, metrics, and audit trails — built from real Tier 1 workflows across
                Microsoft 365, Windows, Active Directory, VPN, printers, and knowledge-base
                operations.
              </p>

              <div
                role="note"
                className="mt-6 rounded border border-[var(--signal)]/30 bg-[var(--signal-soft)] px-4 py-3"
              >
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--signal)]">
                  Local mock-data demo
                </p>
                <p className="mt-1 text-sm text-[var(--paper)]/85">
                  No real user data. No external AI calls. No API keys.
                </p>
              </div>

              <ul className="proof-strip mt-6" aria-label="Capabilities demonstrated">
                {PROOF_STRIP.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="relative lg:pt-6">
              <MissionDeskVisual />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
