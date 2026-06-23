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
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3.5 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="doc-badge doc-badge--kb">KB-ready</span>
          <p className="text-xs text-[var(--text-muted)]">
            Copy/paste draft — not published to any ticketing system.
          </p>
        </div>
        <CopyButton text={fullText} label="Copy KB Draft" />
      </div>

      <div className="doc-block">
        <div className="doc-block__header">
          <h4 className="text-sm font-semibold text-[var(--text)]">{kb.title}</h4>
        </div>
        <div className="doc-block__body space-y-5 !whitespace-normal">
          <section>
            <p className="field-cell__label">Applies To</p>
            <p className="mt-1 text-sm text-[var(--text)]">{kb.appliesTo}</p>
          </section>

          <section>
            <p className="field-cell__label">Symptoms</p>
            <ul className="mt-2 space-y-1.5">
              {kb.symptoms.map((s) => (
                <li key={s} className="flex gap-2 text-sm text-[var(--text-muted)]">
                  <span className="text-[var(--danger)]" aria-hidden="true">
                    •
                  </span>
                  {s}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <p className="field-cell__label">Resolution Steps</p>
            <ol className="mt-2 space-y-2">
              {kb.resolutionSteps.map((s, i) => (
                <li key={s} className="flex gap-2.5 text-sm text-[var(--text)]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--primary-soft)] font-mono text-[10px] font-bold text-[var(--primary)]">
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
          </section>

          <section className="rounded-lg border border-[var(--warning)]/30 bg-[var(--warning-soft)] p-3.5">
            <p className="field-cell__label text-[var(--warning)]">Escalation Trigger</p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--text)]">{kb.escalationTrigger}</p>
          </section>

          <section className="rounded-lg border border-[var(--success)]/30 bg-[var(--success-soft)] p-3.5">
            <p className="field-cell__label text-[var(--success)]">Prevention</p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--text)]">{kb.prevention}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
