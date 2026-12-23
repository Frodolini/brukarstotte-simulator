import { TICKETS } from "../data/tickets.ts";
import type {
  Priority,
  PriorityFilter,
  ShiftState,
  StatusFilter,
  Ticket,
  TicketProgress,
  TicketStatus,
  WorkspaceTab,
} from "../types/ticket.ts";
import { computeShiftSummary, evaluateTicketScore } from "./scoring.ts";

export const STORAGE_KEY = "brukarstotte-sim-v1";
export const THEME_STORAGE_KEY = "brukarstotte-sim-tema";
const SHARED_NAME_KEY = "kode101-namn";

function loadFallbackStudentName(): string {
  try {
    return (localStorage.getItem(SHARED_NAME_KEY) ?? "").trim().slice(0, 40);
  } catch {
    return "";
  }
}

const PRIORITY_RANK: Record<Priority, number> = {
  Kritisk: 4,
  Høg: 3,
  Normal: 2,
  Låg: 1,
};

export function createInitialProgress(): TicketProgress {
  return {
    status: "ny",
    askedDialogueIds: [],
    ranToolIds: [],
    selectedResolutionId: null,
    closureNote: "",
    referencedKbId: "",
    openedAtElapsedSec: null,
    resolvedAtElapsedSec: null,
    score: null,
  };
}

export function createDefaultState(tickets: Ticket[] = TICKETS): ShiftState {
  const progressByTicket: Record<string, TicketProgress> = {};
  for (const ticket of tickets) {
    progressByTicket[ticket.id] = createInitialProgress();
  }

  const firstId = tickets[0]?.id ?? "";
  if (firstId && progressByTicket[firstId]) {
    progressByTicket[firstId].status = "paagar";
    progressByTicket[firstId].openedAtElapsedSec = 0;
  }

  return {
    version: 1,
    studentName: loadFallbackStudentName(),
    shiftStartedAtIso: new Date().toISOString(),
    elapsedSeconds: 0,
    selectedTicketId: firstId,
    activeTab: "samtale",
    statusFilter: "alle",
    priorityFilter: "Alle",
    searchQuery: "",
    progressByTicket,
  };
}

export function loadShiftState(tickets: Ticket[] = TICKETS): ShiftState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createDefaultState(tickets);
    }
    const parsed = JSON.parse(raw) as Partial<ShiftState>;
    if (parsed.version !== 1 || typeof parsed.progressByTicket !== "object" || !parsed.progressByTicket) {
      return createDefaultState(tickets);
    }

    const base = createDefaultState(tickets);
    const mergedProgress: Record<string, TicketProgress> = {};
    for (const ticket of tickets) {
      const saved = parsed.progressByTicket[ticket.id];
      if (saved && typeof saved === "object") {
        mergedProgress[ticket.id] = {
          status: isValidStatus(saved.status) ? saved.status : "ny",
          askedDialogueIds: Array.isArray(saved.askedDialogueIds) ? saved.askedDialogueIds : [],
          ranToolIds: Array.isArray(saved.ranToolIds) ? saved.ranToolIds : [],
          selectedResolutionId:
            typeof saved.selectedResolutionId === "string" ? saved.selectedResolutionId : null,
          closureNote: typeof saved.closureNote === "string" ? saved.closureNote : "",
          referencedKbId: typeof saved.referencedKbId === "string" ? saved.referencedKbId : "",
          openedAtElapsedSec:
            typeof saved.openedAtElapsedSec === "number" ? saved.openedAtElapsedSec : null,
          resolvedAtElapsedSec:
            typeof saved.resolvedAtElapsedSec === "number" ? saved.resolvedAtElapsedSec : null,
          score: saved.score ?? null,
        };
      } else {
        mergedProgress[ticket.id] = createInitialProgress();
      }
    }

    const selectedExists = tickets.some((t) => t.id === parsed.selectedTicketId);

    return {
      version: 1,
      studentName:
        typeof parsed.studentName === "string"
          ? parsed.studentName.slice(0, 40)
          : base.studentName,
      shiftStartedAtIso:
        typeof parsed.shiftStartedAtIso === "string"
          ? parsed.shiftStartedAtIso
          : base.shiftStartedAtIso,
      elapsedSeconds:
        typeof parsed.elapsedSeconds === "number" && parsed.elapsedSeconds >= 0
          ? parsed.elapsedSeconds
          : 0,
      selectedTicketId: selectedExists && parsed.selectedTicketId ? parsed.selectedTicketId : base.selectedTicketId,
      activeTab: isValidTab(parsed.activeTab) ? parsed.activeTab : "samtale",
      statusFilter: isValidStatusFilter(parsed.statusFilter) ? parsed.statusFilter : "alle",
      priorityFilter: isValidPriorityFilter(parsed.priorityFilter) ? parsed.priorityFilter : "Alle",
      searchQuery: typeof parsed.searchQuery === "string" ? parsed.searchQuery : "",
      progressByTicket: mergedProgress,
    };
  } catch {
    return createDefaultState(tickets);
  }
}

export function saveShiftState(state: ShiftState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignorer lagringsfeil dersom nettlesaren blokkerer localStorage
  }
}

function isValidStatus(value: unknown): value is TicketStatus {
  return value === "ny" || value === "paagar" || value === "ventar" || value === "loyst";
}

function isValidTab(value: unknown): value is WorkspaceTab {
  return value === "samtale" || value === "diagnose" || value === "loysing";
}

function isValidStatusFilter(value: unknown): value is StatusFilter {
  return value === "alle" || isValidStatus(value);
}

function isValidPriorityFilter(value: unknown): value is PriorityFilter {
  return (
    value === "Alle" ||
    value === "Låg" ||
    value === "Normal" ||
    value === "Høg" ||
    value === "Kritisk"
  );
}

export function ensureProgress(state: ShiftState, ticketId: string): TicketProgress {
  if (!state.progressByTicket[ticketId]) {
    state.progressByTicket[ticketId] = createInitialProgress();
  }
  return state.progressByTicket[ticketId];
}

export function selectTicket(state: ShiftState, ticketId: string): void {
  state.selectedTicketId = ticketId;
  const progress = ensureProgress(state, ticketId);
  if (progress.status === "ny") {
    progress.status = "paagar";
  }
  if (progress.openedAtElapsedSec === null) {
    progress.openedAtElapsedSec = state.elapsedSeconds;
  }
}

export function setTicketStatus(
  state: ShiftState,
  ticketId: string,
  nextStatus: Exclude<TicketStatus, "loyst">
): void {
  const progress = ensureProgress(state, ticketId);
  if (progress.status === "loyst") {
    return;
  }
  progress.status = nextStatus;
  if (nextStatus === "paagar" && progress.openedAtElapsedSec === null) {
    progress.openedAtElapsedSec = state.elapsedSeconds;
  }
}

export function askDialogueQuestion(
  state: ShiftState,
  ticketId: string,
  dialogueId: string
): void {
  const progress = ensureProgress(state, ticketId);
  if (progress.status === "ny") {
    progress.status = "paagar";
  }
  if (!progress.askedDialogueIds.includes(dialogueId)) {
    progress.askedDialogueIds.push(dialogueId);
  }
}

export function runDiagnosticTool(
  state: ShiftState,
  ticketId: string,
  toolId: string
): void {
  const progress = ensureProgress(state, ticketId);
  if (progress.status === "ny") {
    progress.status = "paagar";
  }
  if (!progress.ranToolIds.includes(toolId)) {
    progress.ranToolIds.push(toolId);
  }
}

export function selectResolution(
  state: ShiftState,
  ticketId: string,
  resolutionId: string
): void {
  const progress = ensureProgress(state, ticketId);
  if (progress.status === "loyst") {
    return;
  }
  progress.selectedResolutionId = resolutionId;
}

export function updateDocumentation(
  state: ShiftState,
  ticketId: string,
  closureNote: string,
  referencedKbId: string
): void {
  const progress = ensureProgress(state, ticketId);
  if (progress.status === "loyst") {
    return;
  }
  progress.closureNote = closureNote;
  progress.referencedKbId = referencedKbId;
}

export function resolveTicket(state: ShiftState, ticket: Ticket): boolean {
  const progress = ensureProgress(state, ticket.id);
  if (!progress.selectedResolutionId) {
    return false;
  }
  const resolvedAt = state.elapsedSeconds;
  progress.status = "loyst";
  progress.resolvedAtElapsedSec = resolvedAt;
  progress.score = evaluateTicketScore(ticket, progress, resolvedAt);
  return true;
}

export function reopenTicket(state: ShiftState, ticketId: string): void {
  const progress = ensureProgress(state, ticketId);
  if (progress.status !== "loyst") {
    return;
  }
  progress.status = "paagar";
  progress.resolvedAtElapsedSec = null;
  progress.score = null;
}

/**
 * Skiftklokka startar når eleven opnar den første saka som tel. Slik brukar ikkje
 * øvingssaka opp SLA-tida på dei andre sakene.
 */
export function shiftHasStarted(state: ShiftState, tickets: Ticket[] = TICKETS): boolean {
  return (
    state.elapsedSeconds > 0 ||
    tickets.some((t) => !t.isTraining && state.progressByTicket[t.id]?.openedAtElapsedSec !== null)
  );
}

export function setStudentName(state: ShiftState, name: string): void {
  state.studentName = name.slice(0, 40);
}

export function resetSingleTicket(state: ShiftState, ticketId: string): void {
  state.progressByTicket[ticketId] = {
    ...createInitialProgress(),
    status: "paagar",
    openedAtElapsedSec: state.elapsedSeconds,
  };
}

export function getFilteredTickets(state: ShiftState, tickets: Ticket[]): Ticket[] {
  const query = state.searchQuery.trim().toLowerCase();
  return tickets
    .filter((ticket) => {
      const progress = state.progressByTicket[ticket.id];
      const status = progress?.status ?? "ny";
      if (state.statusFilter !== "alle" && status !== state.statusFilter) {
        return false;
      }
      if (state.priorityFilter !== "Alle" && ticket.priority !== state.priorityFilter) {
        return false;
      }
      if (query) {
        const haystack =
          `${ticket.id} ${ticket.title} ${ticket.category} ${ticket.requesterName} ${ticket.device}`.toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }
      return true;
    })
    .sort((a, b) => {
      const statusA = state.progressByTicket[a.id]?.status ?? "ny";
      const statusB = state.progressByTicket[b.id]?.status ?? "ny";
      if (statusA === "loyst" && statusB !== "loyst") return 1;
      if (statusA !== "loyst" && statusB === "loyst") return -1;
      if (Boolean(a.isTraining) !== Boolean(b.isTraining)) {
        return a.isTraining ? -1 : 1;
      }
      return PRIORITY_RANK[b.priority] - PRIORITY_RANK[a.priority];
    });
}

export function getSlaRemainingSeconds(
  ticket: Ticket,
  progress: TicketProgress,
  elapsedSeconds: number
): number {
  const referenceSec =
    progress.status === "loyst" && progress.resolvedAtElapsedSec !== null
      ? progress.resolvedAtElapsedSec
      : elapsedSeconds;
  return ticket.slaMinutes * 60 - referenceSec;
}

export function formatDuration(totalSeconds: number): string {
  const sign = totalSeconds < 0 ? "-" : "";
  const abs = Math.abs(Math.floor(totalSeconds));
  const mins = Math.floor(abs / 60);
  const secs = abs % 60;
  return `${sign}${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function statusLabel(status: TicketStatus): string {
  switch (status) {
    case "ny":
      return "Ny";
    case "paagar":
      return "Pågår";
    case "ventar":
      return "Ventar";
    case "loyst":
      return "Løyst";
  }
}

export function buildShiftReportJson(state: ShiftState, tickets: Ticket[]): string {
  const summary = computeShiftSummary(tickets, state.progressByTicket);
  const report = {
    applikasjon: "Brukarstøtte-Simulatoren – IM-Stord",
    elevNamn: state.studentName.trim() || null,
    eksportertTidspunkt: new Date().toISOString(),
    skiftStart: state.shiftStartedAtIso,
    skiftTidSekund: state.elapsedSeconds,
    skiftTidFormatert: formatDuration(state.elapsedSeconds),
    oppsummering: summary,
    saker: tickets.map((ticket) => {
      const p = state.progressByTicket[ticket.id];
      const chosenRes = ticket.resolutionOptions.find(
        (r) => r.id === p?.selectedResolutionId
      );
      return {
        id: ticket.id,
        erOvingssak: Boolean(ticket.isTraining),
        tittel: ticket.title,
        kategori: ticket.category,
        prioritet: ticket.priority,
        status: p?.status ?? "ny",
        spørsmålStilt: p?.askedDialogueIds ?? [],
        verktøyKøyrt: p?.ranToolIds ?? [],
        valdLøysing: chosenRes ? chosenRes.title : null,
        erOptimalLøysing: chosenRes?.isOptimal ?? false,
        kbReferanse: p?.referencedKbId || null,
        forventaKb: ticket.kbArticleId,
        avslutningsnotat: p?.closureNote ?? "",
        poeng: p?.score ?? null,
      };
    }),
  };
  return JSON.stringify(report, null, 2);
}
