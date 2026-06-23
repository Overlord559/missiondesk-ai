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
  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="raw-ticket" className="mb-2 block text-sm font-medium text-[var(--text)]">
          Raw ticket text
        </label>
        <p className="mb-2 text-xs text-[var(--text-muted)]">
          Paste from ServiceNow, Jira, Zendesk, email, or any ticketing system. MissionDesk parses
          fields locally — no external API calls.
        </p>
        <textarea
          id="raw-ticket"
          value={rawText}
          onChange={(e) => onChange(e.target.value)}
          rows={10}
          placeholder={`Customer: Sarah Kim\nDepartment: Finance\nTopic: Outlook won't open\nPriority: P2\nBusiness Impact: User cannot access finance inbox before payroll cutoff.\nWork Hindered: Yes\nDetails: Outlook crashes immediately after launch on Windows 11...`}
          className="w-full resize-y rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-3 font-mono text-sm leading-relaxed text-[var(--text)] placeholder:text-[var(--text-muted)]/60 focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onAnalyze}
          disabled={disabled || !rawText.trim()}
          className="rounded-md bg-[var(--primary)] px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Analyze Ticket
        </button>
        <button
          type="button"
          onClick={() => onLoadSample(defaultSample.id)}
          disabled={disabled}
          className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-alt)] disabled:opacity-50"
        >
          Load Sample Ticket
        </button>
        <select
          aria-label="Load sample ticket by category"
          defaultValue=""
          onChange={(e) => {
            if (e.target.value) onLoadSample(e.target.value);
            e.target.value = '';
          }}
          className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text-muted)]"
        >
          <option value="">More samples…</option>
          {copilotSamples.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
