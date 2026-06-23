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
import { SectionHead } from './SectionHead';
import { TicketIntake } from './TicketIntake';
import { TroubleshootingPath } from './TroubleshootingPath';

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

  return (
    <div id="screenshot-copilot" className="space-y-5">
      <SectionHead
        index="Resolve"
        title="Ticket Resolution Copilot"
        tag="Primary workflow"
        className="mb-1"
      />

      <PanelCard
        title="Raw Ticket Intake"
        subtitle="Paste a ticket from any system — MissionDesk parses and guides resolution locally"
      >
        <TicketIntake
          rawText={rawText}
          onChange={setRawText}
          onAnalyze={handleAnalyze}
          onLoadSample={handleLoadSample}
        />
        {parseError && (
          <p className="mt-3 text-sm text-[var(--danger)]" role="alert">
            {parseError}
          </p>
        )}
      </PanelCard>

      {analyzed && parsed && (
        <>
          <PanelCard
            title="Parsed Ticket"
            subtitle="Structured fields extracted from raw intake"
          >
            <ParsedTicketPanel parsed={parsed} additionalContext={additionalContext} />
          </PanelCard>

          <div className="grid gap-5 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <PanelCard
                title="Resolution Path"
                subtitle="Guided troubleshooting — mark each step as you work the ticket"
              >
                <TroubleshootingPath
                  steps={steps}
                  stepFeedback={stepFeedback}
                  onFeedback={handleStepFeedback}
                />
                <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
                  <button
                    type="button"
                    onClick={handleConfirmResolved}
                    className="rounded-md bg-[var(--success)] px-4 py-2 text-sm font-medium text-white hover:opacity-90"
                  >
                    Confirm Resolved
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      refreshOutputs(parsed, actionLog, activeSample, false, additionalContext)
                    }
                    className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text)] hover:bg-[var(--surface-alt)]"
                  >
                    Refresh Draft Notes
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-md border border-[var(--border)] px-4 py-2 text-sm text-[var(--text-muted)] hover:bg-[var(--surface-alt)]"
                  >
                    Reset Session
                  </button>
                  {resolved && (
                    <span className="inline-flex items-center rounded-full border border-[var(--success)]/30 bg-[var(--success-soft)] px-3 py-1 text-xs font-semibold text-[var(--success)]">
                      Resolved
                    </span>
                  )}
                </div>
              </PanelCard>
            </div>

            <div>
              <PanelCard title="Action Log" subtitle="Auto-updated from step feedback">
                <ActionLog entries={actionLog} />
              </PanelCard>
            </div>
          </div>

          {generatedResolution && (
            <PanelCard
              id="screenshot-resolution-builder"
              title="Resolution Builder"
              subtitle="ServiceNow-ready notes generated from ticket context and action log"
            >
              <ResolutionBuilder resolution={generatedResolution} resolved={resolved} />
            </PanelCard>
          )}

          {generatedKB && (
            <PanelCard
              id="screenshot-kb-draft"
              title="KB Draft"
              subtitle="Knowledge base article draft for post-resolution publishing"
            >
              <KBDraft kb={generatedKB} />
            </PanelCard>
          )}
        </>
      )}
    </div>
  );
}
