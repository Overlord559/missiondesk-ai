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
            className={`w-full rounded border px-3 py-3 text-left transition-all ${
              isSelected
                ? 'border-[var(--signal)]/45 bg-[var(--signal-soft)] ring-1 ring-[var(--signal)]/25'
                : 'border-[var(--line)] bg-[var(--obsidian)]/50 hover:border-[var(--line-strong)] hover:bg-[var(--steel)]/40'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="font-mono text-xs text-[var(--haze-dim)]">{ticket.id}</span>
              <span
                className={`shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide ${urgencyStyles(ticket.urgency)}`}
              >
                {ticket.urgency}
              </span>
            </div>
            <p className="mt-1 text-sm font-medium text-[var(--paper)]">{ticket.title}</p>
            <p className="mt-0.5 text-xs text-[var(--haze-dim)]">
              {ticket.user} · {ticket.department}
            </p>
            <p className="mt-1 font-mono text-[10px] text-[var(--haze-dim)]">
              {formatTimestamp(ticket.submittedAt)}
            </p>
          </button>
        );
      })}
    </div>
  );
}
