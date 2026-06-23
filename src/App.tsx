import { useState } from 'react';
import { AITriage } from './components/AITriage';
import { AuditTrail } from './components/AuditTrail';
import { DashboardHero } from './components/DashboardHero';
import { EscalationEngine } from './components/EscalationEngine';
import { PanelCard } from './components/PanelCard';
import { ResolutionDraft } from './components/ResolutionDraft';
import { SectionHead } from './components/SectionHead';
import { SOPBuilder } from './components/SOPBuilder';
import { SupportMetrics } from './components/SupportMetrics';
import { TicketDetail } from './components/TicketDetail';
import { TicketList } from './components/TicketList';
import { supportMetrics, tickets } from './data/tickets';

function App() {
  const [selectedId, setSelectedId] = useState(tickets[0].id);
  const selectedTicket = tickets.find((t) => t.id === selectedId) ?? tickets[0];

  return (
    <div className="min-h-screen bg-[var(--obsidian)]">
      <DashboardHero />

      <main
        id="screenshot-full-dashboard"
        className="mx-auto max-w-[var(--maxw)] space-y-6 px-5 pb-10 pt-8 sm:px-8"
      >
        <section id="screenshot-metrics">
          <SectionHead index="05" title="Metrics / Audit" tag="Decision cockpit" className="mb-4" />
          <SupportMetrics metrics={supportMetrics} />
        </section>

        <PanelCard
          id="screenshot-command-center"
          sectionIndex="02"
          sectionTag="Operator"
          title="Ticket Command Center"
          subtitle="Select a ticket — triage, resolution, SOP, escalation, and audit panels update together"
        >
          <div className="grid gap-5 lg:grid-cols-12 lg:gap-4">
            <div className="lg:col-span-3">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--haze-dim)]">
                Queue · {tickets.length} open
              </p>
              <TicketList
                tickets={tickets}
                selectedId={selectedId}
                onSelect={setSelectedId}
              />
            </div>
            <div className="lg:col-span-5">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--haze-dim)]">
                Ticket detail
              </p>
              <div className="rounded border border-[var(--line)] bg-[var(--steel)]/30 p-4">
                <TicketDetail ticket={selectedTicket} />
              </div>
            </div>
            <div id="screenshot-ai-triage" className="lg:col-span-4">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--signal)]">
                03 — AI Triage
              </p>
              <div className="rounded border border-[var(--signal)]/25 bg-[var(--signal-soft)] p-4 ring-1 ring-[var(--signal)]/10">
                <AITriage ticket={selectedTicket} />
              </div>
            </div>
          </div>
        </PanelCard>

        <div className="grid gap-5 sm:gap-6 lg:grid-cols-2">
          <PanelCard
            title="Resolution Draft"
            subtitle="End-user instructions paired with technician runbook notes"
          >
            <ResolutionDraft ticket={selectedTicket} />
          </PanelCard>
          <PanelCard
            id="screenshot-sop-builder"
            sectionIndex="04"
            sectionTag="Shipped"
            title="SOP Builder"
            subtitle="Standard operating procedure generated from ticket pattern"
          >
            <SOPBuilder ticket={selectedTicket} />
          </PanelCard>
        </div>

        <div id="screenshot-sop-audit" className="grid gap-5 sm:gap-6 lg:grid-cols-2">
          <PanelCard
            title="Escalation Engine"
            subtitle="Recommended routing path with policy-aware options"
          >
            <EscalationEngine ticket={selectedTicket} />
          </PanelCard>
          <PanelCard
            title="Audit Trail"
            subtitle="Human-in-the-loop lifecycle — every AI step logged"
          >
            <AuditTrail ticket={selectedTicket} />
          </PanelCard>
        </div>
      </main>

      <footer className="border-t border-[var(--line)] py-5">
        <p className="text-center font-mono text-[11px] tracking-wide text-[var(--haze-dim)]">
          MissionDesk AI · Edward Stone · portfolio demo · local mock data only
        </p>
      </footer>
    </div>
  );
}

export default App;
