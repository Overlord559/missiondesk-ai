import { useState } from 'react';
import type { StepFeedback, StepOutcome, TroubleshootingStep } from '../types';
import { actionLogOutcomeLabel } from '../utils/styles';

interface TroubleshootingPathProps {
  steps: TroubleshootingStep[];
  stepFeedback: Record<string, StepFeedback>;
  onFeedback: (stepId: string, outcome: StepOutcome, notes: string, newInfo?: string) => void;
}

function stepCardClass(outcome: StepOutcome): string {
  switch (outcome) {
    case 'worked':
      return 'step-card step-card--worked';
    case 'failed':
      return 'step-card step-card--failed';
    case 'new_info':
      return 'step-card step-card--new_info';
    case 'skipped':
      return 'step-card step-card--skipped';
    default:
      return 'step-card step-card--pending';
  }
}

export function TroubleshootingPath({ steps, stepFeedback, onFeedback }: TroubleshootingPathProps) {
  if (steps.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-state__icon" aria-hidden="true">
          ○
        </span>
        <p className="text-sm font-medium text-[var(--text)]">No troubleshooting steps yet</p>
        <p className="text-xs text-[var(--text-muted)]">Analyze a ticket to generate a resolution path.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {steps.map((step) => (
        <StepCard
          key={step.id}
          step={step}
          feedback={stepFeedback[step.id]}
          onFeedback={onFeedback}
        />
      ))}
    </div>
  );
}

function StepCard({
  step,
  feedback,
  onFeedback,
}: {
  step: TroubleshootingStep;
  feedback?: StepFeedback;
  onFeedback: (stepId: string, outcome: StepOutcome, notes: string, newInfo?: string) => void;
}) {
  const [notes, setNotes] = useState(feedback?.notes ?? '');
  const [newInfo, setNewInfo] = useState('');
  const [showNewInfo, setShowNewInfo] = useState(false);
  const outcome = feedback?.outcome ?? 'pending';

  function submit(outcomeValue: StepOutcome) {
    if (outcomeValue === 'new_info') {
      if (!newInfo.trim()) return;
      onFeedback(step.id, 'new_info', notes, newInfo.trim());
      setNewInfo('');
      setShowNewInfo(false);
      return;
    }
    onFeedback(step.id, outcomeValue, notes);
  }

  return (
    <article className={stepCardClass(outcome)}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Step {step.stepNumber} of troubleshooting
          </p>
          <h4 className="mt-1 text-sm font-semibold leading-snug text-[var(--text)] sm:text-[15px]">
            {step.action}
          </h4>
        </div>
        {outcome !== 'pending' && (
          <span
            className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
              outcome === 'worked'
                ? 'border-[var(--success)]/35 bg-[var(--success)]/10 text-[var(--success)]'
                : outcome === 'failed'
                  ? 'border-[var(--danger)]/35 bg-[var(--danger)]/10 text-[var(--danger)]'
                  : outcome === 'new_info'
                    ? 'border-[var(--primary)]/35 bg-[var(--primary)]/10 text-[var(--primary)]'
                    : 'border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)]'
            }`}
          >
            {actionLogOutcomeLabel(outcome)}
          </span>
        )}
      </div>

      <div className="mt-3 grid gap-3 rounded-lg border border-[var(--border)]/60 bg-[var(--surface)]/80 p-3 sm:grid-cols-2">
        <div>
          <p className="field-cell__label">Why it matters</p>
          <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">{step.whyItMatters}</p>
        </div>
        <div>
          <p className="field-cell__label">Expected result</p>
          <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">{step.expectedResult}</p>
        </div>
      </div>

      <div className="mt-3">
        <label
          htmlFor={`notes-${step.id}`}
          className="field-cell__label"
        >
          Operator notes
        </label>
        <input
          id={`notes-${step.id}`}
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Optional notes for this step…"
          className="mt-1.5 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)] focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/12"
        />
      </div>

      {showNewInfo && (
        <div className="mt-3 rounded-lg border border-[var(--primary)]/25 bg-[var(--primary-soft)]/50 p-3">
          <label htmlFor={`newinfo-${step.id}`} className="field-cell__label text-[var(--primary)]">
            New information discovered
          </label>
          <textarea
            id={`newinfo-${step.id}`}
            value={newInfo}
            onChange={(e) => setNewInfo(e.target.value)}
            rows={2}
            placeholder="Describe new symptom, error code, or user feedback…"
            className="mt-1.5 w-full rounded-lg border border-[var(--primary)]/30 bg-[var(--surface)] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/15"
          />
          <button type="button" onClick={() => submit('new_info')} className="btn btn-primary mt-2 text-xs">
            Save New Info
          </button>
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--border)]/70 pt-3">
        <button type="button" onClick={() => submit('worked')} className="outcome-btn outcome-btn--success">
          ✓ Worked
        </button>
        <button type="button" onClick={() => submit('failed')} className="outcome-btn outcome-btn--danger">
          ✕ Did Not Work
        </button>
        <button
          type="button"
          onClick={() => setShowNewInfo((v) => !v)}
          className="outcome-btn outcome-btn--primary"
        >
          + New Info
        </button>
        <button type="button" onClick={() => submit('skipped')} className="outcome-btn outcome-btn--neutral">
          Skip
        </button>
      </div>
    </article>
  );
}
