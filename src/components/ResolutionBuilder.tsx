import type { GeneratedResolution } from '../types';
import { CopyButton } from './CopyButton';

interface ResolutionBuilderProps {
  resolution: GeneratedResolution;
  resolved: boolean;
}

export function ResolutionBuilder({ resolution, resolved }: ResolutionBuilderProps) {
  const sections: { title: string; content: string; copyLabel: string }[] = [
    {
      title: 'ServiceNow Resolution Note',
      content: resolution.serviceNowNote,
      copyLabel: 'Copy Resolution Note',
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
    });
  }

  return (
    <div className="space-y-4">
      {!resolved && (
        <p className="rounded-md border border-[var(--warning)]/25 bg-[var(--warning-soft)] px-3 py-2 text-sm text-[var(--warning)]">
          Draft notes — confirm resolution to finalize closure copy.
        </p>
      )}
      {sections.map(({ title, content, copyLabel }) => (
        <div
          key={title}
          className="rounded-md border border-[var(--border)] bg-[var(--surface-alt)] p-4"
        >
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-semibold text-[var(--text)]">{title}</h4>
            <CopyButton text={content} label={copyLabel} />
          </div>
          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[var(--text-muted)]">
            {content}
          </pre>
        </div>
      ))}
    </div>
  );
}
