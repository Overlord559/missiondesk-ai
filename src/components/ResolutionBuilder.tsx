import type { GeneratedResolution } from '../types';
import { CopyButton } from './CopyButton';

interface ResolutionBuilderProps {
  resolution: GeneratedResolution;
  resolved: boolean;
}

export function ResolutionBuilder({ resolution, resolved }: ResolutionBuilderProps) {
  const sections: {
    title: string;
    content: string;
    copyLabel: string;
    badge?: string;
  }[] = [
    {
      title: 'ServiceNow Resolution Note',
      content: resolution.serviceNowNote,
      copyLabel: 'Copy Resolution Note',
      badge: 'ServiceNow-ready',
    },
    {
      title: 'Internal Work Notes',
      content: resolution.internalWorkNotes,
      copyLabel: 'Copy Work Notes',
    },
    {
      title: 'Customer Closure Note',
      content: resolution.customerClosureNote,
      copyLabel: 'Copy Closure Note',
    },
  ];

  if (resolution.escalationSummary) {
    sections.push({
      title: 'Escalation Summary',
      content: resolution.escalationSummary,
      copyLabel: 'Copy Escalation Summary',
      badge: 'Escalation',
    });
  }

  return (
    <div className="space-y-4">
      {!resolved && (
        <p className="flex items-start gap-2 rounded-lg border border-[var(--warning)]/30 bg-[var(--warning-soft)] px-3.5 py-2.5 text-sm text-[var(--warning)]">
          <span aria-hidden="true">⚠</span>
          <span>
            <strong className="font-semibold">Draft mode.</strong> Confirm resolution to finalize
            customer closure copy.
          </span>
        </p>
      )}
      {resolved && (
        <p className="flex items-center gap-2 rounded-lg border border-[var(--success)]/30 bg-[var(--success-soft)] px-3.5 py-2.5 text-sm text-[var(--success)]">
          <span aria-hidden="true">✓</span>
          <span className="font-semibold">Resolution confirmed — notes ready to copy.</span>
        </p>
      )}

      {sections.map(({ title, content, copyLabel, badge }) => (
        <div key={title} className="doc-block">
          <div className="doc-block__header">
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <h4 className="text-sm font-semibold text-[var(--text)]">{title}</h4>
              {badge && (
                <span className={`doc-badge ${badge === 'ServiceNow-ready' ? 'doc-badge--snow' : 'doc-badge--kb'}`}>
                  {badge}
                </span>
              )}
            </div>
            <CopyButton text={content} label={copyLabel} />
          </div>
          <div className="doc-block__body">{content}</div>
        </div>
      ))}
    </div>
  );
}
