import { useState } from 'react';
import { AITriage } from './components/AITriage';
import { AuditTrail } from './components/AuditTrail';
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
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-1 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600/20 ring-1 ring-blue-500/30">
                <svg className="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
              </div>
              <div>
                <h1 className="text-lg font-semibold tracking-tight text-slate-100">
                  MissionDesk AI
                </h1>
                <p className="text-xs text-slate-500">
                  IT service desk operations cockpit
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 sm:flex">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-xs text-slate-400">AI triage online</span>
            </div>
            <span className="rounded border border-slate-700 bg-slate-800/50 px-2 py-1 font-mono text-xs text-slate-400">
              Demo mode
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1600px] space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <SupportMetrics metrics={supportMetrics} />

        <PanelCard
          title="Ticket Command Center"
          subtitle="Select a ticket to update triage, resolution, SOP, escalation, and audit panels"
        >
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Queue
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
              <TicketDetail ticket={selectedTicket} />
            </div>
            <div className="lg:col-span-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                AI Triage
              </p>
              <AITriage ticket={selectedTicket} />
            </div>
          </div>
        </PanelCard>

        <div className="grid gap-6 lg:grid-cols-2">
          <PanelCard title="Resolution Draft" subtitle="User instructions and technician notes">
            <ResolutionDraft ticket={selectedTicket} />
          </PanelCard>
          <PanelCard title="SOP Builder" subtitle="Standard operating procedure generated from ticket pattern">
            <SOPBuilder ticket={selectedTicket} />
          </PanelCard>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <PanelCard title="Escalation Engine" subtitle="Recommended routing path">
            <EscalationEngine ticket={selectedTicket} />
          </PanelCard>
          <PanelCard title="Audit Trail" subtitle="Full ticket lifecycle timeline">
            <AuditTrail ticket={selectedTicket} />
          </PanelCard>
        </div>
      </main>

      <footer className="border-t border-slate-800 py-4">
        <p className="text-center text-xs text-slate-600">
          MissionDesk AI — portfolio demo · local mock data only · Edward Stone
        </p>
      </footer>
    </div>
  );
}

export default App;
