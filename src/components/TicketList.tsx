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
                ? 'border-blue-500/50 bg-blue-500/10 ring-1 ring-blue-500/30'
                : 'border-slate-800 bg-slate-950/50 hover:border-slate-700 hover:bg-slate-900/80'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="font-mono text-xs text-slate-500">{ticket.id}</span>
              <span
                className={`shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide ${urgencyStyles(ticket.urgency)}`}
              >
                {ticket.urgency}
              </span>
            </div>
            <p className="mt-1 text-sm font-medium text-slate-100">{ticket.title}</p>
            <p className="mt-0.5 text-xs text-slate-500">
              {ticket.user} · {ticket.department}
            </p>
            <p className="mt-1 font-mono text-[10px] text-slate-600">
              {formatTimestamp(ticket.submittedAt)}
            </p>
          </button>
        );
      })}
    </div>
  );
}
