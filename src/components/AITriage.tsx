import type { Ticket } from '../types';
import { confidenceColor } from '../utils/styles';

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

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/40 px-4 py-3">
        <div>
          <p className="text-xs text-slate-500">Confidence score</p>
          <p className={`font-mono text-2xl font-bold ${confidenceColor(ticket.confidence)}`}>
            {ticket.confidence}%
          </p>
        </div>
        <div className="h-12 w-12">
          <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
            <circle cx="18" cy="18" r="15.5" fill="none" stroke="#1e293b" strokeWidth="3" />
            <circle
              cx="18"
              cy="18"
              r="15.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeDasharray={`${ticket.confidence} ${100 - ticket.confidence}`}
              className={confidenceColor(ticket.confidence)}
            />
          </svg>
        </div>
      </div>

      <ul className="space-y-2">
        {fields.map(({ label, value }) => (
          <li
            key={label}
            className="rounded-lg border border-slate-800 bg-slate-950/30 px-3 py-2.5"
          >
            <p className="text-xs text-slate-500">{label}</p>
            <p className="mt-0.5 text-sm text-slate-200">{value}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
