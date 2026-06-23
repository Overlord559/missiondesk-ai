interface WorkflowProgressProps {
  ticketLoaded: boolean;
  parsed: boolean;
  stepsActive: boolean;
  resolved: boolean;
  notesReady: boolean;
}

const FLOW_STEPS = [
  { id: 'load', label: 'Paste / Load', short: '1' },
  { id: 'analyze', label: 'Analyze', short: '2' },
  { id: 'troubleshoot', label: 'Troubleshoot', short: '3' },
  { id: 'notes', label: 'Generate Notes', short: '4' },
  { id: 'kb', label: 'Copy KB', short: '5' },
] as const;

const STATUS_ITEMS = [
  { key: 'ticketLoaded', label: 'Ticket loaded' },
  { key: 'parsed', label: 'Parsed' },
  { key: 'stepsActive', label: 'Steps active' },
  { key: 'resolved', label: 'Resolved' },
  { key: 'notesReady', label: 'Notes ready' },
] as const;

export function WorkflowProgress({
  ticketLoaded,
  parsed,
  stepsActive,
  resolved,
  notesReady,
}: WorkflowProgressProps) {
  const flags = { ticketLoaded, parsed, stepsActive, resolved, notesReady };

  const flowComplete = [
    ticketLoaded,
    parsed,
    stepsActive || parsed,
    notesReady,
    resolved && notesReady,
  ];

  return (
    <div className="workflow-shell">
      <div className="workflow-guide" aria-label="Resolution workflow steps">
        {FLOW_STEPS.map((step, i) => {
          const done = flowComplete[i];
          const active =
            (i === 0 && ticketLoaded && !parsed) ||
            (i === 1 && ticketLoaded && !parsed) ||
            (i === 2 && parsed && !resolved) ||
            (i === 3 && parsed && notesReady && !resolved) ||
            (i === 4 && resolved);

          return (
            <div key={step.id} className="workflow-guide__step">
              <span
                className={`workflow-guide__dot ${done ? 'workflow-guide__dot--done' : active ? 'workflow-guide__dot--active' : ''}`}
                aria-hidden="true"
              >
                {done ? '✓' : step.short}
              </span>
              <span
                className={`workflow-guide__label ${done ? 'workflow-guide__label--done' : active ? 'workflow-guide__label--active' : ''}`}
              >
                {step.label}
              </span>
              {i < FLOW_STEPS.length - 1 && (
                <span
                  className={`workflow-guide__connector ${done ? 'workflow-guide__connector--done' : ''}`}
                  aria-hidden="true"
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="workflow-status" aria-label="Session status">
        {STATUS_ITEMS.map(({ key, label }) => {
          const on = flags[key];
          return (
            <span
              key={key}
              className={`workflow-status__pill ${on ? 'workflow-status__pill--on' : ''}`}
            >
              <span className="workflow-status__indicator" aria-hidden="true" />
              {label}
            </span>
          );
        })}
      </div>
    </div>
  );
}
