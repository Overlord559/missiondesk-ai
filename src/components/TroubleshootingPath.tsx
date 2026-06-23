import { useState } from 'react';
import type { StepFeedback, StepOutcome, TroubleshootingStep } from '../types';
import { stepOutcomeBadge, stepOutcomeStyles } from '../utils/styles';

interface TroubleshootingPathProps {
  steps: TroubleshootingStep[];
  stepFeedback: Record<string, StepFeedback>;
  onFeedback: (stepId: string, outcome: StepOutcome, notes: string, newInfo?: string) => void;
}

export function TroubleshootingPath({ steps, stepFeedback, onFeedback }: TroubleshootingPathProps) {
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
    <article
      className={`rounded-lg border p-4 transition-colors ${stepOutcomeStyles(outcome)}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h4 className="text-sm font-semibold text-[var(--text)]">
          Step {step.stepNumber}: {step.action}
        </h4>
        {outcome !== 'pending' && (
          <span
            className={`text-[10px] font-semibold uppercase tracking-wide ${stepOutcomeBadge(outcome)}`}
          >
            {outcome === 'worked'
              ? 'Worked'
              : outcome === 'failed'
                ? 'Did Not Work'
                : outcome === 'new_info'
                  ? 'New Info'
                  : 'Skipped'}
          </span>
        )}
      </div>

      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-wide text-[var(--text-muted)]">
            Why it matters
          </p>
          <p className="mt-0.5 text-sm text-[var(--text-muted)]">{step.whyItMatters}</p>
        </div>
        <div>
          <p className="text-[10px] font-medium uppercase tracking-wide text-[var(--text-muted)]">
            Expected result
          </p>
          <p className="mt-0.5 text-sm text-[var(--text-muted)]">{step.expectedResult}</p>
        </div>
      </div>

      <div className="mt-3">
        <label className="text-[10px] font-medium uppercase tracking-wide text-[var(--text-muted)]">
          Operator notes
        </label>
        <input
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Optional notes for this step…"
          className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)] focus:border-[var(--primary)] focus:outline-none focus:ring-1 focus:ring-[var(--primary)]/20"
        />
      </div>

      {showNewInfo && (
        <div className="mt-2">
          <label className="text-[10px] font-medium uppercase tracking-wide text-[var(--primary)]">
            New information discovered
          </label>
          <textarea
            value={newInfo}
            onChange={(e) => setNewInfo(e.target.value)}
            rows={2}
            placeholder="Describe new symptom, error code, or user feedback…"
            className="mt-1 w-full rounded-md border border-[var(--primary)]/30 bg-[var(--surface)] px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[var(--primary)]/20"
          />
          <button
            type="button"
            onClick={() => submit('new_info')}
            className="mt-2 rounded-md bg-[var(--primary)] px-3 py-1.5 text-xs font-medium text-white"
          >
            Save New Info
          </button>
        </div>
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        <OutcomeButton label="Worked" variant="success" onClick={() => submit('worked')} />
        <OutcomeButton label="Did Not Work" variant="danger" onClick={() => submit('failed')} />
        <OutcomeButton
          label="New Info"
          variant="primary"
          onClick={() => setShowNewInfo((v) => !v)}
        />
        <OutcomeButton label="Skip" variant="neutral" onClick={() => submit('skipped')} />
      </div>
    </article>
  );
}

function OutcomeButton({
  label,
  variant,
  onClick,
}: {
  label: string;
  variant: 'success' | 'danger' | 'primary' | 'neutral';
  onClick: () => void;
}) {
  const styles = {
    success:
      'border-[var(--success)]/30 bg-[var(--success-soft)] text-[var(--success)] hover:bg-[var(--success)]/15',
    danger:
      'border-[var(--danger)]/30 bg-[var(--danger-soft)] text-[var(--danger)] hover:bg-[var(--danger)]/15',
    primary:
      'border-[var(--primary)]/30 bg-[var(--primary-soft)] text-[var(--primary)] hover:bg-[var(--primary)]/15',
    neutral:
      'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:bg-[var(--surface-alt)]',
  }[variant];

  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${styles}`}
    >
      {label}
    </button>
  );
}
