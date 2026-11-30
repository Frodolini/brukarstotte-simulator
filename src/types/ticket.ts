export type TicketStatus = "ny" | "paagar" | "ventar" | "loyst";

export type Priority = "Lav" | "Normal" | "Høg" | "Kritisk";

export type WorkspaceTab = "samtale" | "diagnose" | "loysing";

export type StatusFilter = "alle" | TicketStatus;

export type PriorityFilter = "Alle" | Priority;

export type DiagnosticCategory =
  | "Nettverk"
  | "Utskrift"
  | "System"
  | "Identitet"
  | "Tryggleik"
  | "Maskinvare";

export interface DialogueOption {
  id: string;
  label: string;
  agentMessage: string;
  userReply: string;
  helpful: boolean;
  feedback: string;
}

export interface DiagnosticTool {
  id: string;
  command: string;
  title: string;
  category: DiagnosticCategory;
  output: string;
  keyFinding: boolean;
  summaryHint: string;
}

export interface ResolutionOption {
  id: string;
  title: string;
  description: string;
  isOptimal: boolean;
  feedback: string;
}

export interface Ticket {
  id: string;
  isTraining?: boolean;
  title: string;
  category: string;
  priority: Priority;
  slaMinutes: number;
  requesterName: string;
  requesterRole: string;
  device: string;
  reportedAt: string;
  initialMessage: string;
  kbArticleId: string;
  dialogueOptions: DialogueOption[];
  diagnosticTools: DiagnosticTool[];
  resolutionOptions: ResolutionOption[];
}

export interface KbArticle {
  id: string;
  title: string;
  category: string;
  tags: string[];
  summary: string;
  symptoms: string[];
  steps: string[];
  prevention: string;
}

export interface TicketScore {
  total: number;
  dialoguePoints: number;
  diagnosticPoints: number;
  resolutionPoints: number;
  documentationPoints: number;
  slaOnTime: boolean;
  feedback: string[];
}

export interface TicketProgress {
  status: TicketStatus;
  askedDialogueIds: string[];
  ranToolIds: string[];
  selectedResolutionId: string | null;
  closureNote: string;
  referencedKbId: string;
  openedAtElapsedSec: number | null;
  resolvedAtElapsedSec: number | null;
  score: TicketScore | null;
}

export interface ShiftState {
  version: 1;
  studentName: string;
  shiftStartedAtIso: string;
  elapsedSeconds: number;
  selectedTicketId: string;
  activeTab: WorkspaceTab;
  statusFilter: StatusFilter;
  priorityFilter: PriorityFilter;
  searchQuery: string;
  progressByTicket: Record<string, TicketProgress>;
}
