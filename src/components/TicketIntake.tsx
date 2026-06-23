import { copilotSamples, defaultSample } from '../data/copilotSamples';

interface TicketIntakeProps {
  rawText: string;
  onChange: (text: string) => void;
  onAnalyze: () => void;
  onLoadSample: (sampleId: string) => void;
  disabled?: boolean;
}

export function TicketIntake({
  rawText,
  onChange,
  onAnalyze,
  onLoadSample,
  disabled = false,
}: TicketIntakeProps) {
  const charCount = rawText.trim().length;

  return (
    <div className="space-y-5">
      <div>
        <div className="mb-2 flex flex-wrap items-end justify-between gap-2">
          <label htmlFor="raw-ticket" className="text-sm font-semibold text-[var(--text)]">
            Raw ticket text
          </label>
          {charCount > 0 && (
            <span className="font-mono text-[10px] text-[var(--text-muted)]">
              {charCount.toLocaleString()} chars
            </span>
          )}
        </div>
        <p className="mb-3 text-sm leading-relaxed text-[var(--text-muted)]">
          Paste from ServiceNow, Jira, Zendesk, or email. MissionDesk parses fields locally — no
          external API calls.
        </p>
        <textarea
          id="raw-ticket"
          value={rawText}
          onChange={(e) => onChange(e.target.value)}
          rows={14}
          placeholder={`Customer: Jordan Miles\nDepartment: Accounting\nTopic: Shared mailbox not updating\nPriority: P2\nBusiness Impact: Accounting team cannot see new vendor invoices.\nWork Hindered: Yes\nDetails: Outlook desktop stale; Outlook Web shows current mail…`}
          className="w-full min-h-[280px] resize-y rounded-lg border border-[var(--border)] bg-[#fafbfc] px-4 py-3.5 font-mono text-sm leading-relaxed text-[var(--text)] shadow-inner placeholder:text-[var(--text-muted)]/55 focus:border-[var(--primary)] focus:bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/15 sm:min-h-[320px]"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <button
          type="button"
          onClick={onAnalyze}
          disabled={disabled || !rawText.trim()}
          className="btn btn-primary w-full sm:w-auto"
        >
          Analyze Ticket
        </button>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onLoadSample(defaultSample.id)}
            disabled={disabled}
            className="btn btn-secondary"
          >
            Load Sample Ticket
          </button>

          <div className="relative min-w-[160px] flex-1 sm:flex-initial">
            <label htmlFor="sample-select" className="sr-only">
              Choose sample scenario
            </label>
            <select
              id="sample-select"
              aria-label="Load sample ticket by category"
              defaultValue=""
              onChange={(e) => {
                if (e.target.value) onLoadSample(e.target.value);
                e.target.value = '';
              }}
              className="w-full appearance-none rounded-lg border border-[var(--border)] bg-[var(--surface)] py-2.5 pl-3 pr-8 text-sm font-medium text-[var(--text)] shadow-[var(--shadow-sm)] focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/15"
            >
              <option value="">All 8 samples…</option>
              {copilotSamples.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
            <span
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            >
              ▾
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
