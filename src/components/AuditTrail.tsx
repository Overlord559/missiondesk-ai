import type { Ticket } from '../types';
import { formatTimestamp } from '../utils/styles';

interface AuditTrailProps {
  ticket: Ticket;
}

export function AuditTrail({ ticket }: AuditTrailProps) {
  return (
    <div className="relative">
      <div className="absolute bottom-2 left-[7px] top-2 w-px bg-slate-800" aria-hidden />
      <ul className="space-y-4">
        {ticket.auditTrail.map((event, index) => (
          <li key={event.id} className="relative pl-6">
            <span
              className={`absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 ${
                index === ticket.auditTrail.length - 1
                  ? 'border-blue-500 bg-blue-500/30'
                  : 'border-slate-600 bg-slate-900'
              }`}
            />
            <div className="rounded-lg border border-slate-800 bg-slate-950/40 px-3 py-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-medium text-slate-200">{event.action}</p>
                <time className="font-mono text-[10px] text-slate-600">
                  {formatTimestamp(event.timestamp)}
                </time>
              </div>
              <p className="mt-0.5 text-xs text-slate-500">{event.actor}</p>
              <p className="mt-1 text-sm text-slate-400">{event.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
