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
