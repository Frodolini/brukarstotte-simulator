import "./style.css";
import { KNOWLEDGE_BASE } from "./data/knowledgeBase.ts";
import { TICKETS } from "./data/tickets.ts";
import {
  THEME_STORAGE_KEY,
  askDialogueQuestion,
  buildShiftReportJson,
  createDefaultState,
  formatDuration,
  loadShiftState,
  reopenTicket,
  resetSingleTicket,
  resolveTicket,
  runDiagnosticTool,
  saveShiftState,
  selectResolution,
  selectTicket,
  setStudentName,
  setTicketStatus,
  shiftHasStarted,
  updateDocumentation,
} from "./engine/state.ts";
import { renderKbModal, type KbModalState } from "./ui/kbModal.ts";
import { renderQueuePanel, updateQueueSlaTimers } from "./ui/queuePanel.ts";
import { renderSummaryModal } from "./ui/summaryModal.ts";
import { renderTicketDetail, updateDetailSlaTimer } from "./ui/ticketDetail.ts";

type ThemePref = "light" | "dark" | "auto";

function loadThemePreference(): ThemePref {
  try {
    const val = localStorage.getItem(THEME_STORAGE_KEY);
    if (val === "light" || val === "dark") return val;
  } catch {
    // Ignorer
  }
  return "auto";
}

function isEffectiveDark(pref: ThemePref): boolean {
  if (pref === "dark") return true;
  if (pref === "light") return false;
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
}

function applyTheme(pref: ThemePref): void {
  const root = document.documentElement;
  if (pref === "light" || pref === "dark") {
    root.setAttribute("data-theme", pref);
  } else {
    root.removeAttribute("data-theme");
  }
}

const appRoot = document.querySelector<HTMLElement>("#app");
if (!appRoot) {
  throw new Error("Fann ikkje #app-elementet i DOM-en.");
}

let state = loadShiftState(TICKETS);
let themePref = loadThemePreference();
applyTheme(themePref);

const kbModalState: KbModalState = {
  isOpen: false,
  query: "",
  selectedArticleId: KNOWLEDGE_BASE[0]?.id ?? "",
};
let isSummaryOpen = false;

appRoot.innerHTML = `
  <header class="topbar">
    <div class="topbar-brand">
      <a class="topbar-back" href="https://imstord.no/">← Sandkassa</a>
      <div class="brand-mark" aria-hidden="true">IM</div>
      <div>
        <div class="brand-title">Brukarstøtte-Simulatoren</div>
        <div class="brand-subtitle">IM-Stord · Vg2 Førstelinje-øving</div>
      </div>
    </div>
    <div class="topbar-actions">
      <span class="shift-clock-pill" id="shift-clock-pill" title="Tid brukt på skiftet">
        Skifttid: 00:00
      </span>
      <button type="button" class="topbar-btn" id="open-kb-btn">Kunnskapsbase</button>
      <button type="button" class="topbar-btn" id="open-summary-btn">Skiftrapport</button>
      <button type="button" class="topbar-btn" id="toggle-theme-btn" aria-label="Byt fargetema">
        Tema
      </button>
    </div>
  </header>

  <main class="helpdesk-layout">
    <aside class="queue-panel" id="queue-panel" aria-label="Sakskø"></aside>
    <section class="ticket-workspace" id="ticket-workspace" aria-label="Arbeidsområde for vald sak"></section>
  </main>

  <div id="kb-modal-root" hidden></div>
  <div id="summary-modal-root" hidden></div>
`;

const queueEl = document.querySelector<HTMLElement>("#queue-panel")!;
const workspaceEl = document.querySelector<HTMLElement>("#ticket-workspace")!;
const kbModalEl = document.querySelector<HTMLElement>("#kb-modal-root")!;
const summaryModalEl = document.querySelector<HTMLElement>("#summary-modal-root")!;
const shiftClockEl = document.querySelector<HTMLElement>("#shift-clock-pill")!;
const themeBtn = document.querySelector<HTMLButtonElement>("#toggle-theme-btn")!;

function updateThemeButtonLabel(): void {
  const dark = isEffectiveDark(themePref);
  themeBtn.textContent = dark ? "Lyst tema" : "Mørkt tema";
}

function updateClockDisplay(): void {
  shiftClockEl.textContent = shiftHasStarted(state)
    ? `Skifttid: ${formatDuration(state.elapsedSeconds)}`
    : "Klokka startar med første sak";
}

function getSelectedTicket() {
  return TICKETS.find((t) => t.id === state.selectedTicketId) ?? TICKETS[0];
}

function renderQueue(restoreSearchFocus = false): void {
  const activeEl = document.activeElement;
  const shouldRestore =
    restoreSearchFocus || activeEl?.id === "queue-search-input";
  const selectionStart =
    shouldRestore && activeEl instanceof HTMLInputElement
      ? activeEl.selectionStart
      : null;

  renderQueuePanel(queueEl, state, TICKETS, {
    onSelectTicket: (ticketId) => {
      selectTicket(state, ticketId);
      saveShiftState(state);
      updateClockDisplay();
      renderQueue();
      renderWorkspace();
      // På mobil ligg saka under køen, så vis ho med ein gong
      if (window.matchMedia("(max-width: 960px)").matches) {
        workspaceEl.scrollIntoView({ block: "start" });
      }
    },
    onStatusFilterChange: (filter) => {
      state.statusFilter = filter;
      saveShiftState(state);
      renderQueue();
    },
    onPriorityFilterChange: (filter) => {
      state.priorityFilter = filter;
      saveShiftState(state);
      renderQueue();
    },
    onSearchChange: (query) => {
      state.searchQuery = query;
      saveShiftState(state);
      renderQueue(true);
    },
  });

  if (shouldRestore) {
    const input = queueEl.querySelector<HTMLInputElement>("#queue-search-input");
    if (input) {
      input.focus();
      if (selectionStart !== null) {
        input.setSelectionRange(selectionStart, selectionStart);
      }
    }
  }
}

const FOCUS_ATTRS = ["data-tab", "data-ask-dialogue", "data-run-tool", "value", "id"];

/** Arbeidsområdet blir teikna på nytt etter kvart val. Hugs kva som hadde fokus. */
function focusSelector(): string | null {
  const active = document.activeElement;
  if (!active || !workspaceEl.contains(active)) return null;
  const attr = FOCUS_ATTRS.find((name) => active.getAttribute(name));
  return attr ? `[${attr}="${CSS.escape(active.getAttribute(attr) ?? "")}"]` : ".workspace-panel";
}

function renderWorkspace(): void {
  const refocus = focusSelector();
  drawWorkspace();
  if (!refocus) return;
  const next = workspaceEl.querySelector<HTMLElement>(`${refocus}:not(:disabled)`);
  const panel = workspaceEl.querySelector<HTMLElement>(".workspace-panel");
  if (!next && panel) panel.tabIndex = -1;
  (next ?? panel)?.focus({ preventScroll: true });
}

function drawWorkspace(): void {
  const ticket = getSelectedTicket();
  renderTicketDetail(workspaceEl, state, ticket, KNOWLEDGE_BASE, {
    onTabChange: (tab) => {
      state.activeTab = tab;
      saveShiftState(state);
      renderWorkspace();
    },
    onStatusChange: (ticketId, status) => {
      setTicketStatus(state, ticketId, status);
      saveShiftState(state);
      renderQueue();
      renderWorkspace();
    },
    onAskDialogue: (ticketId, dialogueId) => {
      askDialogueQuestion(state, ticketId, dialogueId);
      saveShiftState(state);
      renderQueue();
      renderWorkspace();
    },
    onRunTool: (ticketId, toolId) => {
      runDiagnosticTool(state, ticketId, toolId);
      saveShiftState(state);
      renderQueue();
      renderWorkspace();
    },
    onSelectResolution: (ticketId, resolutionId) => {
      selectResolution(state, ticketId, resolutionId);
      saveShiftState(state);
      renderWorkspace();
    },
    onUpdateDocumentation: (ticketId, closureNote, kbId) => {
      updateDocumentation(state, ticketId, closureNote, kbId);
      saveShiftState(state);
    },
    onResolveTicket: (ticketId) => {
      const target = TICKETS.find((t) => t.id === ticketId);
      if (!target) return;
      if (resolveTicket(state, target)) {
        saveShiftState(state);
        renderQueue();
        renderWorkspace();
      }
    },
    onReopenTicket: (ticketId) => {
      reopenTicket(state, ticketId);
      saveShiftState(state);
      renderQueue();
      renderWorkspace();
    },
    onResetTrainingTicket: (ticketId) => {
      resetSingleTicket(state, ticketId);
      state.activeTab = "samtale";
      saveShiftState(state);
      renderQueue();
      renderWorkspace();
    },
    onOpenKb: (articleId) => {
      if (articleId) {
        kbModalState.selectedArticleId = articleId;
      }
      kbModalState.isOpen = true;
      renderKb();
    },
  });
}

function renderKb(restoreSearchFocus = false): void {
  const activeEl = document.activeElement;
  const shouldRestore =
    restoreSearchFocus || activeEl?.id === "kb-search-input";
  const selectionStart =
    shouldRestore && activeEl instanceof HTMLInputElement
      ? activeEl.selectionStart
      : null;

  const currentTicket = getSelectedTicket();
  const isLocked = currentTicket
    ? state.progressByTicket[currentTicket.id]?.status === "loyst"
    : true;

  renderKbModal(
    kbModalEl,
    kbModalState,
    KNOWLEDGE_BASE,
    currentTicket?.id,
    isLocked,
    {
      onClose: () => {
        kbModalState.isOpen = false;
        renderKb();
      },
      onSearchChange: (query) => {
        kbModalState.query = query;
        renderKb(true);
      },
      onSelectArticle: (articleId) => {
        kbModalState.selectedArticleId = articleId;
        renderKb();
      },
      onLinkToCurrentTicket: (articleId) => {
        if (!currentTicket) return;
        const progress = state.progressByTicket[currentTicket.id];
        updateDocumentation(state, currentTicket.id, progress.closureNote, articleId);
        state.activeTab = "loysing";
        kbModalState.isOpen = false;
        saveShiftState(state);
        renderKb();
        renderWorkspace();
      },
    }
  );

  if (shouldRestore && kbModalState.isOpen) {
    const input = kbModalEl.querySelector<HTMLInputElement>("#kb-search-input");
    if (input) {
      input.focus();
      if (selectionStart !== null) {
        input.setSelectionRange(selectionStart, selectionStart);
      }
    }
  }
}

function downloadShiftReport(): void {
  const json = buildShiftReportJson(state, TICKETS);
  const blob = new Blob([json], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-");
  anchor.href = url;
  anchor.download = `brukarstotte-skiftrapport-${stamp}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function renderSummary(): void {
  renderSummaryModal(summaryModalEl, isSummaryOpen, state, TICKETS, {
    onClose: () => {
      isSummaryOpen = false;
      renderSummary();
    },
    onStudentNameChange: (name) => {
      setStudentName(state, name);
      saveShiftState(state);
    },
    onPrintReport: () => {
      window.print();
    },
    onDownloadReport: downloadShiftReport,
    onResetShift: () => {
      const confirmed = window.confirm(
        "Er du sikker på at du vil nullstille heile skiftet og starte på nytt?"
      );
      if (!confirmed) return;
      state = createDefaultState(TICKETS);
      saveShiftState(state);
      isSummaryOpen = false;
      updateClockDisplay();
      renderSummary();
      renderQueue();
      renderWorkspace();
    },
  });
}

document.querySelector("#open-kb-btn")?.addEventListener("click", () => {
  kbModalState.isOpen = true;
  renderKb();
});

document.querySelector("#open-summary-btn")?.addEventListener("click", () => {
  isSummaryOpen = true;
  renderSummary();
});

themeBtn.addEventListener("click", () => {
  const next: ThemePref = isEffectiveDark(themePref) ? "light" : "dark";
  themePref = next;
  applyTheme(themePref);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, themePref);
  } catch {
    // Ignorer
  }
  updateThemeButtonLabel();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (kbModalState.isOpen) {
      kbModalState.isOpen = false;
      renderKb();
    } else if (isSummaryOpen) {
      isSummaryOpen = false;
      renderSummary();
    }
  }
});

// Initial render
updateThemeButtonLabel();
updateClockDisplay();
renderQueue();
renderWorkspace();

// 1-second shift timer
window.setInterval(() => {
  if (!shiftHasStarted(state)) return;
  state.elapsedSeconds += 1;
  if (state.elapsedSeconds % 5 === 0) {
    saveShiftState(state);
  }
  updateClockDisplay();
  updateQueueSlaTimers(queueEl, state, TICKETS);
  updateDetailSlaTimer(workspaceEl, state, getSelectedTicket());
}, 1000);
