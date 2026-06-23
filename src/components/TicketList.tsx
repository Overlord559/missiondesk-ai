import type { Ticket } from '../types';
import { formatTimestamp, urgencyStyles } from '../utils/styles';

interface TicketListProps {
  tickets: Ticket[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function TicketList({ tickets, selectedId, onSelect }: TicketListProps) {
  return (
    <div className="flex max-h-[420px] flex-col gap-2 overflow-y-auto pr-1 lg:max-h-[520px]">
      {tickets.map((ticket) => {
        const isSelected = ticket.id === selectedId;
        return (
          <button
            key={ticket.id}
            type="button"
            onClick={() => onSelect(ticket.id)}
            className={`w-full rounded-lg border px-3 py-3 text-left transition-all ${
              isSelected
                ? 'border-[var(--primary)]/45 bg-[var(--primary-soft)] shadow-[var(--shadow-sm)] ring-1 ring-[var(--primary)]/15'
                : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-alt)] hover:shadow-[var(--shadow-sm)]'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="font-mono text-[11px] font-medium text-[var(--text-muted)]">
                {ticket.id}
              </span>
              <span
                className={`shrink-0 rounded-md border px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide ${urgencyStyles(ticket.urgency)}`}
              >
                {ticket.urgency}
              </span>
            </div>
            <p className="mt-1.5 text-sm font-semibold leading-snug text-[var(--text)]">
              {ticket.title}
            </p>
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">
              {ticket.user} · {ticket.department}
            </p>
            <p className="mt-1 font-mono text-[10px] text-[var(--text-muted)]">
              {formatTimestamp(ticket.submittedAt)}
            </p>
          </button>
        );
      })}
    </div>
  );
}
