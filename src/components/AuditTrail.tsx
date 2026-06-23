import type { Ticket } from '../types';
import { auditStageStyles, formatTimestamp } from '../utils/styles';

interface AuditTrailProps {
  ticket: Ticket;
}

export function AuditTrail({ ticket }: AuditTrailProps) {
  return (
    <div className="relative">
      <div className="absolute bottom-2 left-[7px] top-2 w-px bg-[var(--border)]" aria-hidden />
      <ul className="space-y-4">
        {ticket.auditTrail.map((event, index) => {
          const isCurrent = index === ticket.auditTrail.length - 1;
          const isComplete = !isCurrent;
          return (
            <li key={event.id} className="relative pl-6">
              <span
                className={`absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 ${auditStageStyles(isComplete, isCurrent)}`}
              />
              <div className="rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-medium text-[var(--text)]">{event.action}</p>
                  <time className="font-mono text-[10px] text-[var(--text-muted)]">
                    {formatTimestamp(event.timestamp)}
                  </time>
                </div>
                <p className="mt-0.5 text-[10px] font-medium text-[var(--text-muted)]">
                  {event.actor}
                </p>
                <p className="mt-1 text-sm text-[var(--text-muted)]">{event.detail}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
