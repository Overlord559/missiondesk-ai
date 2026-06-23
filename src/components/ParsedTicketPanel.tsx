import type { ParsedTicket } from '../types';

interface ParsedTicketPanelProps {
  parsed: ParsedTicket;
  additionalContext?: string[];
}

const FIELDS: { key: keyof ParsedTicket; label: string; boolean?: boolean; highlight?: boolean }[] =
  [
    { key: 'requester', label: 'Customer / requester' },
    { key: 'department', label: 'Department' },
    { key: 'topic', label: 'Topic', highlight: true },
    { key: 'affectedSystem', label: 'Affected system' },
    { key: 'priority', label: 'Priority', highlight: true },
    { key: 'businessImpact', label: 'Business impact' },
    { key: 'workHindered', label: 'Work hindered', boolean: true },
    { key: 'symptoms', label: 'Symptoms' },
    { key: 'userAlreadyTried', label: 'User already tried' },
    { key: 'likelyCategory', label: 'Likely category', highlight: true },
    { key: 'missingInformation', label: 'Missing information' },
    { key: 'urgencyRationale', label: 'Urgency rationale' },
  ];

function priorityClass(priority: string): string {
  if (priority.startsWith('P1')) return 'text-[var(--danger)] font-semibold';
  if (priority.startsWith('P2')) return 'text-[var(--warning)] font-semibold';
  return 'text-[var(--text)] font-medium';
}

export function ParsedTicketPanel({ parsed, additionalContext = [] }: ParsedTicketPanelProps) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--text-muted)]">
        Structured fields extracted by the local rule-based parser — review before troubleshooting.
      </p>

      <dl className="field-grid">
        {FIELDS.map(({ key, label, boolean, highlight }) => (
          <div
            key={key}
            className={`field-cell ${highlight ? 'field-cell--highlight' : ''}`}
          >
            <dt className="field-cell__label">{label}</dt>
            <dd className="field-cell__value">
              {boolean ? (
                <span
                  className={
                    parsed.workHindered
                      ? 'inline-flex items-center rounded-full border border-[var(--danger)]/30 bg-[var(--danger-soft)] px-2 py-0.5 text-xs font-semibold text-[var(--danger)]'
                      : 'inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-xs font-medium text-[var(--text-muted)]'
                  }
                >
                  {parsed.workHindered ? 'Yes — work blocked' : 'No'}
                </span>
              ) : key === 'priority' ? (
                <span className={priorityClass(String(parsed[key]))}>{String(parsed[key])}</span>
              ) : (
                String(parsed[key])
              )}
            </dd>
          </div>
        ))}
      </dl>

      {additionalContext.length > 0 && (
        <div className="rounded-lg border border-[var(--primary)]/25 bg-[var(--primary-soft)] px-3.5 py-3">
          <p className="field-cell__label text-[var(--primary)]">Operator-added context</p>
          <ul className="mt-2 space-y-1.5">
            {additionalContext.map((item, i) => (
              <li key={i} className="flex gap-2 text-sm text-[var(--text)]">
                <span className="text-[var(--primary)]" aria-hidden="true">
                  +
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
