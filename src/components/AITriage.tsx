import type { Ticket } from '../types';
import { confidenceColor, confidenceRingColor } from '../utils/styles';

interface AITriageProps {
  ticket: Ticket;
}

export function AITriage({ ticket }: AITriageProps) {
  const fields = [
    { label: 'Category', value: ticket.category },
    { label: 'Urgency', value: ticket.urgency },
    { label: 'Affected system', value: ticket.system },
    { label: 'Probable cause', value: ticket.likelyCause },
    { label: 'Recommended next action', value: ticket.recommendedAction },
  ];

  const ringColor = confidenceRingColor(ticket.confidence);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-4 rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-wide text-[var(--text-muted)]">
            Confidence score
          </p>
          <p
            className={`font-mono text-2xl font-bold tabular-nums ${confidenceColor(ticket.confidence)}`}
          >
            {ticket.confidence}%
          </p>
        </div>
        <div className="h-14 w-14 shrink-0" aria-hidden>
          <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
            <circle cx="18" cy="18" r="15.5" fill="none" stroke="var(--border)" strokeWidth="3" />
            <circle
              cx="18"
              cy="18"
              r="15.5"
              fill="none"
              stroke={ringColor}
              strokeWidth="3"
              strokeDasharray={`${ticket.confidence * 0.97} ${100 - ticket.confidence * 0.97}`}
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      <ul className="space-y-1.5">
        {fields.map(({ label, value }) => (
          <li
            key={label}
            className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2"
          >
            <p className="text-[10px] font-medium uppercase tracking-wide text-[var(--text-muted)]">
              {label}
            </p>
            <p className="mt-0.5 text-sm leading-snug text-[var(--text)]">{value}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
