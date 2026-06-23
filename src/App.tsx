import { useState } from 'react';
import { AITriage } from './components/AITriage';
import { AuditTrail } from './components/AuditTrail';
import { CopilotWorkspace } from './components/CopilotWorkspace';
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
import type { AppView } from './types';

function App() {
  const [view, setView] = useState<AppView>('copilot');
  const [selectedId, setSelectedId] = useState(tickets[0].id);
  const selectedTicket = tickets.find((t) => t.id === selectedId) ?? tickets[0];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--background)]">
      <DashboardHero view={view} onViewChange={setView} />

      <main className="mx-auto max-w-[var(--maxw)] space-y-5 px-4 pb-10 pt-5 sm:space-y-6 sm:px-8 sm:pt-6">
        {view === 'copilot' ? (
          <CopilotWorkspace />
        ) : (
          <div id="screenshot-full-dashboard" className="space-y-5 sm:space-y-6">
            <SectionHead
              index="Ops"
              title="Operations Dashboard"
              tag="Supporting views"
              className="mb-1"
            />

            <section id="screenshot-metrics">
              <SectionHead index="01" title="Support Metrics" tag="7-day window" className="mb-3" />
              <SupportMetrics metrics={supportMetrics} />
            </section>

            <PanelCard
              id="screenshot-command-center"
              sectionIndex="02"
              sectionTag="Active queue"
              title="Ticket Command Center"
              subtitle="Select a ticket — triage, resolution, SOP, escalation, and audit panels update together"
            >
              <div className="grid gap-4 lg:grid-cols-12">
                <div className="min-w-0 lg:col-span-3">
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-[var(--text-muted)]">
                    Queue · {tickets.length} open
                  </p>
                  <TicketList
                    tickets={tickets}
                    selectedId={selectedId}
                    onSelect={setSelectedId}
                  />
                </div>
                <div className="min-w-0 lg:col-span-5">
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-[var(--text-muted)]">
                    Ticket detail
                  </p>
                  <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-4 shadow-[var(--shadow-sm)]">
                    <TicketDetail ticket={selectedTicket} />
                  </div>
                </div>
                <div id="screenshot-ai-triage" className="min-w-0 lg:col-span-4">
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-[var(--primary)]">
                    AI Triage
                  </p>
                  <div className="rounded-lg border border-[var(--primary)]/20 bg-[var(--primary-soft)] p-4 shadow-[var(--shadow-sm)] ring-1 ring-[var(--primary)]/10">
                    <AITriage ticket={selectedTicket} />
                  </div>
                </div>
              </div>
            </PanelCard>

            <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
              <PanelCard
                title="Resolution Draft"
                subtitle="End-user instructions paired with technician runbook notes"
              >
                <ResolutionDraft ticket={selectedTicket} />
              </PanelCard>
              <PanelCard
                id="screenshot-sop-builder"
                sectionIndex="03"
                sectionTag="Knowledge base"
                title="SOP Builder"
                subtitle="Standard operating procedure generated from ticket pattern"
              >
                <SOPBuilder ticket={selectedTicket} />
              </PanelCard>
            </div>

            <div id="screenshot-sop-audit" className="grid gap-5 lg:grid-cols-2 lg:gap-6">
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
          </div>
        )}
      </main>

      <footer className="border-t border-[var(--border)] bg-[var(--surface)] py-4">
        <p className="px-4 text-center text-xs text-[var(--text-muted)]">
          MissionDesk AI · IT Ticket Resolution Copilot · Mock data only · No external services
        </p>
      </footer>
    </div>
  );
}

export default App;
