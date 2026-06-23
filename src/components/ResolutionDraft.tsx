import type { Ticket } from '../types';

interface ResolutionDraftProps {
  ticket: Ticket;
}

export function ResolutionDraft({ ticket }: ResolutionDraftProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div>
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          User-facing instructions
        </h3>
        <ol className="space-y-2">
          {ticket.userInstructions.map((step, i) => (
            <li
              key={i}
              className="flex gap-3 rounded-lg border border-slate-800 bg-slate-950/40 px-3 py-2.5 text-sm text-slate-300"
            >
              <span className="font-mono text-xs text-blue-400">{i + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
      <div>
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Technician notes
        </h3>
        <ul className="space-y-2">
          {ticket.technicianNotes.map((note, i) => (
            <li
              key={i}
              className="rounded-lg border border-slate-800 bg-slate-950/40 px-3 py-2.5 text-sm text-slate-400"
            >
              {note}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
