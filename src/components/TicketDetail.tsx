import type { Ticket } from '../types';
import { formatTimestamp, urgencyStyles } from '../utils/styles';

interface TicketDetailProps {
  ticket: Ticket;
}

export function TicketDetail({ ticket }: TicketDetailProps) {
  return (
    <div className="space-y-4">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-blue-400">{ticket.id}</span>
          <span
            className={`rounded border px-2 py-0.5 text-xs font-medium ${urgencyStyles(ticket.urgency)}`}
          >
            {ticket.urgency}
          </span>
          <span className="rounded border border-slate-700 bg-slate-800/50 px-2 py-0.5 text-xs text-slate-400">
            {ticket.status}
          </span>
        </div>
        <h3 className="mt-2 text-lg font-semibold text-slate-100">{ticket.title}</h3>
        <p className="mt-1 text-sm text-slate-400">{ticket.issue}</p>
      </div>

      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <DetailItem label="Requester" value={`${ticket.user} (${ticket.department})`} />
        <DetailItem label="System" value={ticket.system} />
        <DetailItem label="Category" value={ticket.category} />
        <DetailItem label="Submitted" value={formatTimestamp(ticket.submittedAt)} />
      </dl>
    </div>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-800 bg-slate-950/40 px-3 py-2">
      <dt className="text-xs text-slate-500">{label}</dt>
      <dd className="mt-0.5 text-sm text-slate-200">{value}</dd>
    </div>
  );
}
