import { useCallback, useState } from 'react';
import { getSampleById } from '../data/copilotSamples';
import type {
  ActionLogEntry,
  CopilotSample,
  GeneratedResolution,
  KBArticle,
  ParsedTicket,
  StepFeedback,
  StepOutcome,
  TroubleshootingStep,
} from '../types';
import { parseRawTicket } from '../utils/ticketParser';
import { generateKBArticle, generateResolutionNotes } from '../utils/resolutionGenerator';
import { ActionLog } from './ActionLog';
import { KBDraft } from './KBDraft';
import { PanelCard } from './PanelCard';
import { ParsedTicketPanel } from './ParsedTicketPanel';
import { ResolutionBuilder } from './ResolutionBuilder';
import { TicketIntake } from './TicketIntake';
import { TroubleshootingPath } from './TroubleshootingPath';
import { WorkflowProgress } from './WorkflowProgress';

export function CopilotWorkspace() {
  const [rawText, setRawText] = useState('');
  const [analyzed, setAnalyzed] = useState(false);
  const [parseError, setParseError] = useState<string | null>(null);
  const [parsed, setParsed] = useState<ParsedTicket | null>(null);
  const [steps, setSteps] = useState<TroubleshootingStep[]>([]);
  const [activeSample, setActiveSample] = useState<CopilotSample | null>(null);
  const [stepFeedback, setStepFeedback] = useState<Record<string, StepFeedback>>({});
  const [actionLog, setActionLog] = useState<ActionLogEntry[]>([]);
  const [additionalContext, setAdditionalContext] = useState<string[]>([]);
  const [resolved, setResolved] = useState(false);
  const [generatedResolution, setGeneratedResolution] = useState<GeneratedResolution | null>(
    null,
  );
  const [generatedKB, setGeneratedKB] = useState<KBArticle | null>(null);

  const refreshOutputs = useCallback(
    (
      nextParsed: ParsedTicket,
      nextLog: ActionLogEntry[],
      nextSample: CopilotSample | null,
      nextResolved: boolean,
      nextContext: string[],
    ) => {
      setGeneratedResolution(
        generateResolutionNotes(nextParsed, nextLog, nextSample, nextResolved, nextContext),
      );
      setGeneratedKB(generateKBArticle(nextParsed, nextLog, nextSample));
    },
    [],
  );

  function handleAnalyze() {
    try {
      setParseError(null);
      const result = parseRawTicket(rawText);
      const sample = result.sampleId ? getSampleById(result.sampleId) ?? null : null;

      setParsed(result.parsed);
      setSteps(result.steps);
      setActiveSample(sample);
      setStepFeedback({});
      setActionLog([]);
      setAdditionalContext([]);
      setResolved(false);
      setAnalyzed(true);

      refreshOutputs(result.parsed, [], sample, false, []);
    } catch (err) {
      setParseError(err instanceof Error ? err.message : 'Failed to parse ticket.');
    }
  }

  function handleLoadSample(sampleId: string) {
    const sample = getSampleById(sampleId);
    if (!sample) return;
    setRawText(sample.rawTicketText);
    setParseError(null);
  }

  function handleStepFeedback(
    stepId: string,
    outcome: StepOutcome,
    notes: string,
    newInfo?: string,
  ) {
    if (!parsed) return;

    const step = steps.find((s) => s.id === stepId);
    if (!step) return;

    setStepFeedback((prev) => ({
      ...prev,
      [stepId]: { stepId, outcome, notes, newInfo },
    }));

    let nextContext = additionalContext;
    if (outcome === 'new_info' && newInfo) {
      nextContext = [...additionalContext, newInfo];
      setAdditionalContext(nextContext);
    }

    const entry: ActionLogEntry = {
      id: `${stepId}-${Date.now()}`,
      timestamp: new Date().toISOString(),
      stepNumber: step.stepNumber,
      action: step.action,
      outcome,
      notes: outcome === 'new_info' && newInfo ? `${notes ? notes + ' — ' : ''}${newInfo}` : notes,
    };

    setActionLog((prev) => {
      const filtered = prev.filter((e) => e.stepNumber !== step.stepNumber);
      const nextLog = [...filtered, entry].sort((a, b) => a.stepNumber - b.stepNumber);
      refreshOutputs(parsed, nextLog, activeSample, resolved, nextContext);
      return nextLog;
    });
  }

  function handleConfirmResolved() {
    if (!parsed) return;
    setResolved(true);
    refreshOutputs(parsed, actionLog, activeSample, true, additionalContext);
  }

  function handleReset() {
    setRawText('');
    setAnalyzed(false);
    setParseError(null);
    setParsed(null);
    setSteps([]);
    setActiveSample(null);
    setStepFeedback({});
    setActionLog([]);
    setAdditionalContext([]);
    setResolved(false);
    setGeneratedResolution(null);
    setGeneratedKB(null);
  }

  const ticketLoaded = rawText.trim().length > 0;
  const notesReady = analyzed && generatedResolution !== null;

  return (
    <div id="screenshot-copilot" className="space-y-5 sm:space-y-6">
      <WorkflowProgress
        ticketLoaded={ticketLoaded}
        parsed={analyzed}
        stepsActive={actionLog.length > 0}
        resolved={resolved}
        notesReady={notesReady}
      />

      <PanelCard
        stepLabel="Step 1 · Paste / Load Ticket"
        title="Raw Ticket Intake"
        subtitle="Paste unstructured ticket text or load one of 8 sample scenarios"
      >
        <TicketIntake
          rawText={rawText}
          onChange={setRawText}
          onAnalyze={handleAnalyze}
          onLoadSample={handleLoadSample}
        />
        {parseError && (
          <p className="mt-3 rounded-lg border border-[var(--danger)]/30 bg-[var(--danger-soft)] px-3 py-2 text-sm text-[var(--danger)]" role="alert">
            {parseError}
          </p>
        )}
      </PanelCard>

      {analyzed && parsed && (
        <>
          <PanelCard
            stepLabel="Step 2 · Analyze"
            title="Parsed Ticket"
            subtitle="Structured fields extracted from raw intake — verify before troubleshooting"
          >
            <ParsedTicketPanel parsed={parsed} additionalContext={additionalContext} />
          </PanelCard>

          <div className="grid gap-5 lg:grid-cols-3 lg:gap-6">
            <div className="min-w-0 lg:col-span-2">
              <PanelCard
                stepLabel="Step 3 · Troubleshoot"
                title="Resolution Path"
                subtitle="Mark each step as you work the ticket — outcomes feed the action log"
              >
                <TroubleshootingPath
                  steps={steps}
                  stepFeedback={stepFeedback}
                  onFeedback={handleStepFeedback}
                />
                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-4">
                  <button type="button" onClick={handleConfirmResolved} className="btn btn-success">
                    Confirm Resolved
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      refreshOutputs(parsed, actionLog, activeSample, false, additionalContext)
                    }
                    className="btn btn-secondary"
                  >
                    Refresh Draft Notes
                  </button>
                  <button type="button" onClick={handleReset} className="btn btn-ghost">
                    Reset Session
                  </button>
                  {resolved && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[var(--success)]/35 bg-[var(--success-soft)] px-3 py-1 text-xs font-bold text-[var(--success)]">
                      <span aria-hidden="true">✓</span> Resolved
                    </span>
                  )}
                </div>
              </PanelCard>
            </div>

            <div className="min-w-0">
              <PanelCard
                title="Action Log"
                subtitle="Timeline updated from step feedback"
                className="lg:sticky lg:top-[4.5rem]"
              >
                <ActionLog entries={actionLog} />
              </PanelCard>
            </div>
          </div>

          {generatedResolution && (
            <PanelCard
              id="screenshot-resolution-builder"
              stepLabel="Step 4 · Generate Notes"
              title="Resolution Builder"
              subtitle="ServiceNow-ready closure notes from ticket context and action log"
            >
              <ResolutionBuilder resolution={generatedResolution} resolved={resolved} />
            </PanelCard>
          )}

          {generatedKB && (
            <PanelCard
              id="screenshot-kb-draft"
              stepLabel="Step 5 · Copy KB"
              title="KB Draft"
              subtitle="Knowledge base article draft for post-resolution publishing"
            >
              <KBDraft kb={generatedKB} />
            </PanelCard>
          )}
        </>
      )}

      {!analyzed && (
        <div className="empty-state mx-auto max-w-lg">
          <span className="empty-state__icon" aria-hidden="true">
            →
          </span>
          <p className="text-sm font-semibold text-[var(--text)]">Ready when you are</p>
          <p className="text-xs leading-relaxed text-[var(--text-muted)]">
            Paste a ticket or load a sample, then click <strong>Analyze Ticket</strong> to start the
            guided resolution path.
          </p>
        </div>
      )}
    </div>
  );
}
