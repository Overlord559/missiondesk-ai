import { useState } from 'react';
import { AITriage } from './components/AITriage';
import { AuditTrail } from './components/AuditTrail';
import { DashboardHero } from './components/DashboardHero';
import { EscalationEngine } from './components/EscalationEngine';
import { PanelCard } from './components/PanelCard';
import { ResolutionDraft } from './components/ResolutionDraft';
import { SOPBuilder } from './components/SOPBuilder';
import { SupportMetrics } from './components/SupportMetrics';
import { TicketDetail } from './components/TicketDetail';
import { TicketList } from './components/TicketList';
import { supportMetrics, tickets } from './data/tickets';

function App() {
  const [selectedId, setSelectedId] = useState(tickets[0].id);
  const selectedTicket = tickets.find((t) => t.id === selectedId) ?? tickets[0];

  return (
    <div className="min-h-screen bg-[#0a0f1a]">
      <DashboardHero />

      <main
        id="screenshot-full-dashboard"
        className="mx-auto max-w-[1600px] space-y-5 px-4 pb-8 pt-5 sm:space-y-6 sm:px-6 sm:pt-6 lg:px-8"
      >
        <SupportMetrics metrics={supportMetrics} />

        <PanelCard
          id="screenshot-command-center"
          title="Ticket Command Center"
          subtitle="Select a ticket — triage, resolution, SOP, escalation, and audit panels update together"
        >
          <div className="grid gap-5 lg:grid-cols-12 lg:gap-4">
            <div className="lg:col-span-3">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Queue · {tickets.length} open
              </p>
              <TicketList
                tickets={tickets}
                selectedId={selectedId}
                onSelect={setSelectedId}
              />
            </div>
            <div className="lg:col-span-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Ticket detail
              </p>
              <div className="rounded-lg border border-slate-800/80 bg-slate-950/30 p-4">
                <TicketDetail ticket={selectedTicket} />
              </div>
            </div>
            <div id="screenshot-ai-triage" className="lg:col-span-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                AI Triage
              </p>
              <div className="rounded-lg border border-blue-500/15 bg-blue-500/[0.03] p-4 ring-1 ring-blue-500/10">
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
            title="SOP Builder"
            subtitle="Standard operating procedure generated from ticket pattern"
          >
            <SOPBuilder ticket={selectedTicket} />
          </PanelCard>
        </div>

        <div
          id="screenshot-sop-audit"
          className="grid gap-5 sm:gap-6 lg:grid-cols-2"
        >
          <PanelCard title="Escalation Engine" subtitle="Recommended routing path with policy-aware options">
            <EscalationEngine ticket={selectedTicket} />
          </PanelCard>
          <PanelCard title="Audit Trail" subtitle="Human-in-the-loop lifecycle — every AI step logged">
            <AuditTrail ticket={selectedTicket} />
          </PanelCard>
        </div>
      </main>

      <footer className="border-t border-slate-800 py-4">
        <p className="text-center text-xs text-slate-600">
          MissionDesk AI · portfolio demo by Edward Stone · local mock data only
        </p>
      </footer>
    </div>
  );
}

export default App;
