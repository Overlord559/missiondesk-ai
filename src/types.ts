export type Urgency = 'Low' | 'Medium' | 'High';

export type EscalationAction =
  | 'Resolve now'
  | 'Request more info'
  | 'Escalate to Tier 2'
  | 'Security review';

export interface SOP {
  title: string;
  symptoms: string[];
  resolutionSteps: string[];
  escalationTrigger: string;
  preventionNote: string;
}

export interface AuditEvent {
  id: string;
  timestamp: string;
  action: string;
  actor: string;
  detail: string;
}

export interface Ticket {
  id: string;
  title: string;
  user: string;
  department: string;
  system: string;
  urgency: Urgency;
  issue: string;
  likelyCause: string;
  category: string;
  confidence: number;
  recommendedAction: EscalationAction;
  userInstructions: string[];
  technicianNotes: string[];
  sop: SOP;
  auditTrail: AuditEvent[];
  status: 'Open' | 'In Progress' | 'Pending Review';
  submittedAt: string;
}

export interface SupportMetrics {
  openTickets: number;
  avgResolutionTime: string;
  repeatedIssuesThisWeek: number;
  ticketsAutoTriaged: number;
  topIssueCategory: string;
  escalationRate: string;
}

/* ---------- Copilot workflow types ---------- */

export type StepOutcome = 'pending' | 'worked' | 'failed' | 'skipped' | 'new_info';

export interface ParsedTicket {
  requester: string;
  department: string;
  topic: string;
  affectedSystem: string;
  priority: string;
  businessImpact: string;
  workHindered: boolean;
  symptoms: string;
  userAlreadyTried: string;
  likelyCategory: string;
  missingInformation: string;
  urgencyRationale: string;
}

export interface TroubleshootingStep {
  id: string;
  stepNumber: number;
  action: string;
  whyItMatters: string;
  expectedResult: string;
}

export interface StepFeedback {
  stepId: string;
  outcome: StepOutcome;
  notes: string;
  newInfo?: string;
}

export interface ActionLogEntry {
  id: string;
  timestamp: string;
  stepNumber: number;
  action: string;
  outcome: StepOutcome;
  notes: string;
}

export interface GeneratedResolution {
  serviceNowNote: string;
  internalWorkNotes: string;
  customerClosureNote: string;
  escalationSummary?: string;
}

export interface KBArticle {
  title: string;
  appliesTo: string;
  symptoms: string[];
  resolutionSteps: string[];
  escalationTrigger: string;
  prevention: string;
}

export interface CopilotSample {
  id: string;
  ticketId: string;
  label: string;
  rawTicketText: string;
  parsed: ParsedTicket;
  troubleshootingSteps: TroubleshootingStep[];
  kbTemplate: KBArticle;
  likelyResolution: string;
}

export interface ParseResult {
  parsed: ParsedTicket;
  sampleId: string | null;
  steps: TroubleshootingStep[];
  kbTemplate: KBArticle | null;
  likelyResolution: string | null;
}

export type AppView = 'copilot' | 'dashboard';
