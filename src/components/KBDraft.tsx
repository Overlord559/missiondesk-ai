import type { KBArticle } from '../types';
import { formatKBArticleText } from '../utils/resolutionGenerator';
import { CopyButton } from './CopyButton';

interface KBDraftProps {
  kb: KBArticle;
}

export function KBDraft({ kb }: KBDraftProps) {
  const fullText = formatKBArticleText(kb);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-[var(--text-muted)]">
          Copy/paste-ready knowledge base draft — not published to any ticketing system.
        </p>
        <CopyButton text={fullText} label="Copy KB Draft" />
      </div>

      <div className="rounded-md border border-[var(--border)] bg-[var(--surface-alt)] p-4 space-y-4">
        <section>
          <h4 className="text-[10px] font-medium uppercase tracking-wide text-[var(--text-muted)]">
            Title
          </h4>
          <p className="mt-1 text-sm font-medium text-[var(--text)]">{kb.title}</p>
        </section>

        <section>
          <h4 className="text-[10px] font-medium uppercase tracking-wide text-[var(--text-muted)]">
            Applies To
          </h4>
          <p className="mt-1 text-sm text-[var(--text)]">{kb.appliesTo}</p>
        </section>

        <section>
          <h4 className="text-[10px] font-medium uppercase tracking-wide text-[var(--text-muted)]">
            Symptoms
          </h4>
          <ul className="mt-1 list-inside list-disc space-y-1 text-sm text-[var(--text-muted)]">
            {kb.symptoms.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>

        <section>
          <h4 className="text-[10px] font-medium uppercase tracking-wide text-[var(--text-muted)]">
            Resolution Steps
          </h4>
          <ol className="mt-1 list-inside list-decimal space-y-1 text-sm text-[var(--text-muted)]">
            {kb.resolutionSteps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </section>

        <section className="rounded-md border border-[var(--warning)]/25 bg-[var(--warning-soft)] p-3">
          <h4 className="text-[10px] font-medium uppercase tracking-wide text-[var(--warning)]">
            Escalation Trigger
          </h4>
          <p className="mt-1 text-sm text-[var(--text)]">{kb.escalationTrigger}</p>
        </section>

        <section className="rounded-md border border-[var(--success)]/25 bg-[var(--success-soft)] p-3">
          <h4 className="text-[10px] font-medium uppercase tracking-wide text-[var(--success)]">
            Prevention
          </h4>
          <p className="mt-1 text-sm text-[var(--text)]">{kb.prevention}</p>
        </section>
      </div>
    </div>
  );
}
