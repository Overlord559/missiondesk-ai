import type { Ticket } from '../types';
import { formatTimestamp, statusStyles, urgencyStyles } from '../utils/styles';

interface TicketDetailProps {
  ticket: Ticket;
}

export function TicketDetail({ ticket }: TicketDetailProps) {
  return (
    <div className="space-y-4">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs font-medium text-[var(--primary)]">{ticket.id}</span>
          <span
            className={`rounded border px-2 py-0.5 text-xs font-medium ${urgencyStyles(ticket.urgency)}`}
          >
            {ticket.urgency}
          </span>
          <span
            className={`rounded border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide ${statusStyles(ticket.status)}`}
          >
            {ticket.status}
          </span>
        </div>
        <h3 className="mt-2 font-display text-lg font-semibold text-[var(--text)]">
          {ticket.title}
        </h3>
        <p className="mt-1 text-sm text-[var(--text-muted)]">{ticket.issue}</p>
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
    <div className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2">
      <dt className="text-[10px] font-medium uppercase tracking-wide text-[var(--text-muted)]">
        {label}
      </dt>
      <dd className="mt-0.5 text-sm text-[var(--text)]">{value}</dd>
    </div>
  );
}
