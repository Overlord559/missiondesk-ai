import type { ParsedTicket } from '../types';

interface ParsedTicketPanelProps {
  parsed: ParsedTicket;
  additionalContext?: string[];
}

const FIELDS: { key: keyof ParsedTicket; label: string; boolean?: boolean }[] = [
  { key: 'requester', label: 'Customer / requester' },
  { key: 'department', label: 'Department' },
  { key: 'topic', label: 'Topic' },
  { key: 'affectedSystem', label: 'Affected system' },
  { key: 'priority', label: 'Priority' },
  { key: 'businessImpact', label: 'Business impact' },
  { key: 'workHindered', label: 'Work hindered', boolean: true },
  { key: 'symptoms', label: 'Symptoms' },
  { key: 'userAlreadyTried', label: 'User already tried' },
  { key: 'likelyCategory', label: 'Likely category' },
  { key: 'missingInformation', label: 'Missing information' },
  { key: 'urgencyRationale', label: 'Urgency rationale' },
];

export function ParsedTicketPanel({ parsed, additionalContext = [] }: ParsedTicketPanelProps) {
  return (
    <div className="space-y-3">
      <p className="text-xs text-[var(--text-muted)]">
        Rule-based parser output — structured fields extracted from raw ticket text.
      </p>
      <dl className="grid gap-2 sm:grid-cols-2">
        {FIELDS.map(({ key, label, boolean }) => (
          <div
            key={key}
            className="rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2.5"
          >
            <dt className="text-[10px] font-medium uppercase tracking-wide text-[var(--text-muted)]">
              {label}
            </dt>
            <dd className="mt-0.5 text-sm text-[var(--text)]">
              {boolean ? (
                <span
                  className={
                    parsed.workHindered
                      ? 'font-medium text-[var(--danger)]'
                      : 'text-[var(--text-muted)]'
                  }
                >
                  {parsed.workHindered ? 'Yes' : 'No'}
                </span>
              ) : (
                String(parsed[key])
              )}
            </dd>
          </div>
        ))}
      </dl>

      {additionalContext.length > 0 && (
        <div className="rounded-md border border-[var(--primary)]/20 bg-[var(--primary-soft)] px-3 py-2.5">
          <p className="text-[10px] font-medium uppercase tracking-wide text-[var(--primary)]">
            Operator-added context
          </p>
          <ul className="mt-1 space-y-1">
            {additionalContext.map((item, i) => (
              <li key={i} className="text-sm text-[var(--text)]">
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
