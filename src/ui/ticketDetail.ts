import {
  formatDuration,
  getSlaRemainingSeconds,
  statusLabel,
} from "../engine/state.ts";
import type {
  KbArticle,
  ShiftState,
  Ticket,
  TicketProgress,
  TicketStatus,
  WorkspaceTab,
} from "../types/ticket.ts";
import { esc, formatInlineCode } from "./escape.ts";

export interface TicketDetailCallbacks {
  onTabChange: (tab: WorkspaceTab) => void;
  onStatusChange: (ticketId: string, status: Exclude<TicketStatus, "loyst">) => void;
  onAskDialogue: (ticketId: string, dialogueId: string) => void;
  onRunTool: (ticketId: string, toolId: string) => void;
  onSelectResolution: (ticketId: string, resolutionId: string) => void;
  onUpdateDocumentation: (ticketId: string, closureNote: string, kbId: string) => void;
  onResolveTicket: (ticketId: string) => void;
  onReopenTicket: (ticketId: string) => void;
  onResetTrainingTicket: (ticketId: string) => void;
  onOpenKb: (articleId?: string) => void;
}

/**
 * Viser svaralternativa i tilfeldig rekkjefølgje, så rett svar ikkje står fast på same plass.
 * Rekkjefølgja er stabil til sida blir lasta på nytt. Lagra svar brukar id, ikkje plass.
 */
const shuffleCache = new Map<string, string[]>();
function shuffled<T extends { id: string }>(cacheKey: string, items: T[]): T[] {
  let order = shuffleCache.get(cacheKey);
  if (!order) {
    order = items.map((item) => item.id);
    for (let i = order.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    shuffleCache.set(cacheKey, order);
  }
  const rank = order;
  return [...items].sort((a, b) => rank.indexOf(a.id) - rank.indexOf(b.id));
}

function renderDialogueTab(
  ticket: Ticket,
  progress: TicketProgress
): string {
  const isLocked = progress.status === "loyst";
  const askedOptions = progress.askedDialogueIds
    .map((id) => ticket.dialogueOptions.find((o) => o.id === id))
    .filter((o): o is NonNullable<typeof o> => Boolean(o));

  const remainingOptions = shuffled(`${ticket.id}-d`, ticket.dialogueOptions).filter(
    (o) => !progress.askedDialogueIds.includes(o.id)
  );

  const threadHtml = askedOptions
    .map(
      (opt) => `
      <div class="chat-msg chat-agent">
        <div class="chat-author">Du (IT-Brukarstøtte)</div>
        <div class="chat-bubble">${formatInlineCode(opt.agentMessage)}</div>
      </div>
      <div class="chat-msg chat-user">
        <div class="chat-author">
          ${esc(ticket.requesterName)}
          <span class="chat-hint-pill ${opt.helpful ? "is-helpful" : "is-neutral"}">
            ${opt.helpful ? "Nyttig avklaring" : "Lite relevant"}
          </span>
        </div>
        <div class="chat-bubble">${formatInlineCode(opt.userReply)}</div>
        <div class="chat-pedagogy">${formatInlineCode(opt.feedback)}</div>
      </div>
    `
    )
    .join("");

  const questionButtons =
    remainingOptions.length === 0
      ? `<p class="muted-note">Alle spørsmål i denne saka er stilte.</p>`
      : remainingOptions
          .map(
            (opt) => `
            <button
              type="button"
              class="dialogue-choice-btn"
              data-ask-dialogue="${esc(opt.id)}"
              ${isLocked ? "disabled" : ""}
            >
              <span class="dialogue-choice-prefix">Tema:</span>
              <span>${esc(opt.label)}</span>
            </button>
          `
          )
          .join("");

  return `
    <div class="tab-section">
      <div class="chat-thread" aria-live="polite">
        <div class="chat-msg chat-user">
          <div class="chat-author">${esc(ticket.requesterName)} · kl. ${esc(ticket.reportedAt)}</div>
          <div class="chat-bubble">${formatInlineCode(ticket.initialMessage)}</div>
        </div>
        ${threadHtml}
      </div>

      <div class="question-picker">
        <h3>Vel kva du vil avklare med brukaren</h3>
        <p class="section-lead">Vel eit tema under – chatten viser korleis du formulerer spørsmålet høfleg og tydeleg til brukaren.</p>
        <div class="question-list">
          ${questionButtons}
        </div>
      </div>
    </div>
  `;
}

function renderDiagnoseTab(
  ticket: Ticket,
  progress: TicketProgress
): string {
  const isLocked = progress.status === "loyst";
  const ranCount = progress.ranToolIds.length;

  const toolsHtml = shuffled(`${ticket.id}-t`, ticket.diagnosticTools)
    .map((tool) => {
      const hasRun = progress.ranToolIds.includes(tool.id);
      return `
        <article class="tool-card ${hasRun ? "is-ran" : ""}">
          <div class="tool-card-head">
            <div>
              <span class="tool-cat-badge">${esc(tool.category)}</span>
              <h3>${esc(tool.title)}</h3>
              <code class="tool-command">${esc(tool.command)}</code>
            </div>
            <button
              type="button"
              class="btn ${hasRun ? "btn-secondary" : "btn-primary"}"
              data-run-tool="${esc(tool.id)}"
              ${hasRun || isLocked ? "disabled" : ""}
            >
              ${hasRun ? "Køyrd" : "Køyr sjekk"}
            </button>
          </div>
          ${
            hasRun
              ? `
            <pre class="terminal-output" tabindex="0"><code>${esc(tool.output)}</code></pre>
            <div class="tool-finding ${tool.keyFinding ? "is-key" : ""}">
              <strong>${tool.keyFinding ? "Viktig funn:" : "Observasjon:"}</strong>
              <span>${formatInlineCode(tool.summaryHint)}</span>
            </div>
          `
              : ""
          }
        </article>
      `;
    })
    .join("");

  return `
    <div class="tab-section">
      <div class="diagnose-intro">
        <div>
          <h3>Diagnoseverktøy og loggar</h3>
          <p class="section-lead">Køyr relevante kommandoar for å stadfeste rotårsaka før du lukkar saka (${esc(ranCount)}/${esc(ticket.diagnosticTools.length)} køyrde).</p>
        </div>
      </div>
      <div class="tool-grid">
        ${toolsHtml}
      </div>
    </div>
  `;
}

function renderScoreSummary(
  ticket: Ticket,
  progress: TicketProgress
): string {
  const score = progress.score;
  if (!score) return "";

  const isOptimal = score.resolutionPoints === 40;
  return `
    <section class="score-card ${isOptimal ? "score-good" : "score-warn"}" aria-label="Resultat for saka">
      <div class="score-card-top">
        <div>
          <span class="score-eyebrow">${ticket.isTraining ? "Øvingssaka er lukka og vurdert (tel ikkje i skiftrapport)" : "Saka er lukka og vurdert"}</span>
          <h3>Resultat for ${esc(ticket.id)}: ${esc(score.total)} / 100 poeng</h3>
        </div>
        <div class="score-card-actions">
          ${
            ticket.isTraining
              ? `<button type="button" class="btn btn-secondary" data-reset-training="${esc(ticket.id)}">Nullstill øvingssak</button>`
              : ""
          }
          <button type="button" class="btn btn-secondary" data-reopen-ticket="true">
            Opne sak på nytt
          </button>
        </div>
      </div>

      <div class="score-breakdown">
        <div class="score-metric">
          <span>Samtale</span>
          <strong>${esc(score.dialoguePoints)} / 20</strong>
        </div>
        <div class="score-metric">
          <span>Diagnose</span>
          <strong>${esc(score.diagnosticPoints)} / 25</strong>
        </div>
        <div class="score-metric">
          <span>Tiltak / Løysing</span>
          <strong>${esc(score.resolutionPoints)} / 40</strong>
        </div>
        <div class="score-metric">
          <span>Dokumentasjon &amp; KB</span>
          <strong>${esc(score.documentationPoints)} / 15</strong>
        </div>
        <div class="score-metric">
          <span>${ticket.isTraining ? "Øving" : `SLA-mål (${esc(ticket.slaMinutes)} min)`}</span>
          <strong>${ticket.isTraining ? "Tel ikkje" : score.slaOnTime ? "Innanfor" : "Overskriden"}</strong>
        </div>
      </div>

      <ul class="score-feedback-list">
        ${score.feedback.map((item) => `<li>${formatInlineCode(item)}</li>`).join("")}
      </ul>
    </section>
  `;
}

function renderResolutionTab(
  ticket: Ticket,
  progress: TicketProgress,
  kbArticles: KbArticle[]
): string {
  const isLocked = progress.status === "loyst";

  const resolutionCards = shuffled(`${ticket.id}-r`, ticket.resolutionOptions)
    .map((opt) => {
      const checked = progress.selectedResolutionId === opt.id;
      return `
        <label class="resolution-card ${checked ? "is-chosen" : ""} ${isLocked ? "is-disabled" : ""}">
          <input
            type="radio"
            name="resolution-${esc(ticket.id)}"
            value="${esc(opt.id)}"
            ${checked ? "checked" : ""}
            ${isLocked ? "disabled" : ""}
          />
          <div class="resolution-body">
            <div class="resolution-title">${formatInlineCode(opt.title)}</div>
            <div class="resolution-desc">${formatInlineCode(opt.description)}</div>
          </div>
        </label>
      `;
    })
    .join("");

  const kbOptions = kbArticles
    .map(
      (kb) =>
        `<option value="${esc(kb.id)}" ${progress.referencedKbId === kb.id ? "selected" : ""}>${esc(kb.id)} – ${esc(kb.title)}</option>`
    )
    .join("");

  const canResolve = Boolean(progress.selectedResolutionId) && !isLocked;

  return `
    <div class="tab-section">
      ${isLocked ? renderScoreSummary(ticket, progress) : ""}

      <div class="resolution-section">
        <h3>1. Vel løysingstiltak</h3>
        <p class="section-lead">Vel tiltaket som løyser sjølve rotårsaka på ein trygg og varig måte.</p>
        <div class="resolution-list">
          ${resolutionCards}
        </div>
      </div>

      <div class="documentation-section">
        <h3>2. Dokumenter løysinga og lenkje til kunnskapsbasen</h3>
        <div class="doc-grid">
          <div class="form-field">
            <label for="kb-reference-select">Referanse til intern kunnskapsbase (KB)</label>
            <div class="kb-select-row">
              <select id="kb-reference-select" class="input-control" ${isLocked ? "disabled" : ""}>
                <option value="">— Vel passande KB-artikkel —</option>
                ${kbOptions}
              </select>
              <button type="button" class="btn btn-secondary" data-preview-kb="true">
                Les KB
              </button>
            </div>
          </div>

          <div class="form-field">
            <label for="closure-note-input">Avslutningsnotat (skildra rotårsak og kva du gjorde)</label>
            <textarea
              id="closure-note-input"
              class="input-control textarea-control"
              rows="3"
              placeholder="Døme: Fann at skrivaren brukte WSD-port og fekk ny DHCP-IP etter helga. Reserverte IP i DHCP og la om til Standard TCP/IP-port."
              ${isLocked ? "disabled" : ""}
            >${esc(progress.closureNote)}</textarea>
          </div>
        </div>

        ${
          isLocked
            ? ""
            : `
          <div class="resolve-actions">
            <button
              type="button"
              id="resolve-ticket-btn"
              class="btn btn-primary btn-lg"
              ${canResolve ? "" : "disabled"}
            >
              Lukk og vurder sak
            </button>
            <span class="resolve-hint">
              ${
                canResolve
                  ? "Klar til lukking! Du kan framleis opne saka på nytt etterpå om du vil øve meir."
                  : "Vel eitt løysingstiltak ovanfor før du kan lukke saka."
              }
            </span>
          </div>
        `
        }
      </div>
    </div>
  `;
}

export function renderTicketDetail(
  container: HTMLElement,
  state: ShiftState,
  ticket: Ticket | undefined,
  kbArticles: KbArticle[],
  callbacks: TicketDetailCallbacks
): void {
  if (!ticket) {
    container.innerHTML = `
      <div class="empty-workspace">
        <h2>Ingen sak vald</h2>
        <p>Vel ei sak frå sakskøen til venstre for å starte feilsøkinga.</p>
      </div>
    `;
    return;
  }

  const progress = state.progressByTicket[ticket.id];
  const slaRemaining = getSlaRemainingSeconds(
    ticket,
    progress,
    state.elapsedSeconds
  );
  const slaClass =
    progress.status === "loyst"
      ? progress.score?.slaOnTime
        ? "sla-ok"
        : "sla-breach"
      : slaRemaining < 0
      ? "sla-breach"
      : slaRemaining <= 180
      ? "sla-warn"
      : "sla-ok";

  let tabContent = "";
  if (state.activeTab === "samtale") {
    tabContent = renderDialogueTab(ticket, progress);
  } else if (state.activeTab === "diagnose") {
    tabContent = renderDiagnoseTab(ticket, progress);
  } else {
    tabContent = renderResolutionTab(ticket, progress, kbArticles);
  }

  const askedHelpfulCount = ticket.dialogueOptions.filter(
    (o) => o.helpful && progress.askedDialogueIds.includes(o.id)
  ).length;

  const trainingBanner = ticket.isTraining
    ? `
      <div class="training-banner" role="note">
        <strong>Øvingssak – prøv deg trygt fram!</strong>
        <span>Denne saka tel ikkje på skiftpoenga. Prøv flyten: <b>1. Samtale</b> → <b>2. Diagnose</b> → <b>3. Løysing + KB + notat</b> → <b>Lukk sak</b>.</span>
      </div>
    `
    : "";

  container.innerHTML = `
    <div class="ticket-header-card">
      <div class="ticket-header-top">
        <div class="ticket-breadcrumbs">
          <span class="ticket-id-lg">${esc(ticket.id)}</span>
          ${ticket.isTraining ? `<span class="badge badge-training">Øvingssak</span>` : ""}
          <span class="badge">${esc(ticket.category)}</span>
          ${ticket.isTraining ? "" : `<span class="badge prio-badge">${esc(ticket.priority)} prioritet</span>`}
          <span class="badge status-badge status-${esc(progress.status)}">${esc(statusLabel(progress.status))}</span>
        </div>
        <div class="ticket-header-actions">
          ${
            ticket.isTraining
              ? `
            <span class="sla-pill">Øving · tel ikkje</span>
            <button type="button" class="btn btn-secondary" data-reset-training="${esc(ticket.id)}">
              Nullstill øvingssak
            </button>
          `
              : `
            <span class="sla-pill ${slaClass}" data-detail-sla="${esc(ticket.id)}">
              ${
                progress.status === "loyst"
                  ? `Løyst på ${esc(formatDuration(progress.resolvedAtElapsedSec ?? 0))}`
                  : slaRemaining < 0
                  ? `SLA broten (${esc(formatDuration(slaRemaining))})`
                  : `SLA att: ${esc(formatDuration(slaRemaining))}`
              }
            </span>
          `
          }
          ${
            progress.status !== "loyst"
              ? `
            <select id="ticket-status-select" class="input-control compact-select" aria-label="Endre saksstatus">
              <option value="ny" ${progress.status === "ny" ? "selected" : ""}>Ny</option>
              <option value="paagar" ${progress.status === "paagar" ? "selected" : ""}>Pågår</option>
              <option value="ventar" ${progress.status === "ventar" ? "selected" : ""}>Ventar på brukar</option>
            </select>
          `
              : ""
          }
          <button type="button" class="btn btn-secondary" data-open-kb-global="true">
            Kunnskapsbase
          </button>
        </div>
      </div>

      <h1 class="ticket-title">${esc(ticket.title)}</h1>

      <div class="ticket-meta-grid">
        <div><span class="meta-label">Innmeldar:</span> ${esc(ticket.requesterName)} (${esc(ticket.requesterRole)})</div>
        <div><span class="meta-label">Eining / system:</span> ${esc(ticket.device)}</div>
        <div><span class="meta-label">Innmeldt:</span> kl. ${esc(ticket.reportedAt)}</div>
      </div>
    </div>

    ${trainingBanner}

    <div class="workspace-tabs" role="tablist" aria-label="Arbeidsområde for sak">
      <button
        type="button"
        role="tab"
        aria-selected="${state.activeTab === "samtale"}"
        class="tab-btn ${state.activeTab === "samtale" ? "is-active" : ""}"
        data-tab="samtale"
      >
        1. Samtale med brukar
        <span class="tab-count">${esc(progress.askedDialogueIds.length)}/${esc(ticket.dialogueOptions.length)}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${state.activeTab === "diagnose"}"
        class="tab-btn ${state.activeTab === "diagnose" ? "is-active" : ""}"
        data-tab="diagnose"
      >
        2. Diagnoseverktøy
        <span class="tab-count">${esc(progress.ranToolIds.length)}/${esc(ticket.diagnosticTools.length)}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${state.activeTab === "loysing"}"
        class="tab-btn ${state.activeTab === "loysing" ? "is-active" : ""}"
        data-tab="loysing"
      >
        3. Løysing &amp; dokumentasjon
        ${
          progress.status === "loyst" && progress.score
            ? `<span class="tab-count is-done">${esc(progress.score.total)}p</span>`
            : askedHelpfulCount > 0 && progress.ranToolIds.length > 0
            ? `<span class="tab-count">Klar</span>`
            : ""
        }
      </button>
    </div>

    <div class="workspace-panel">
      ${tabContent}
    </div>
  `;

  // Wire events
  container.querySelectorAll<HTMLButtonElement>("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab as WorkspaceTab | undefined;
      if (tab) callbacks.onTabChange(tab);
    });
  });

  const statusSelect = container.querySelector<HTMLSelectElement>("#ticket-status-select");
  statusSelect?.addEventListener("change", () => {
    const val = statusSelect.value as Exclude<TicketStatus, "loyst">;
    callbacks.onStatusChange(ticket.id, val);
  });

  container.querySelector("[data-open-kb-global]")?.addEventListener("click", () => {
    callbacks.onOpenKb();
  });

  container.querySelectorAll<HTMLButtonElement>("[data-ask-dialogue]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dialogueId = btn.dataset.askDialogue;
      if (dialogueId) callbacks.onAskDialogue(ticket.id, dialogueId);
    });
  });

  container.querySelectorAll<HTMLButtonElement>("[data-run-tool]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const toolId = btn.dataset.runTool;
      if (toolId) callbacks.onRunTool(ticket.id, toolId);
    });
  });

  container
    .querySelectorAll<HTMLInputElement>(`input[name="resolution-${ticket.id}"]`)
    .forEach((radio) => {
      radio.addEventListener("change", () => {
        if (radio.checked) {
          callbacks.onSelectResolution(ticket.id, radio.value);
        }
      });
    });

  const kbSelect = container.querySelector<HTMLSelectElement>("#kb-reference-select");
  const noteArea = container.querySelector<HTMLTextAreaElement>("#closure-note-input");

  kbSelect?.addEventListener("change", () => {
    callbacks.onUpdateDocumentation(
      ticket.id,
      noteArea?.value ?? progress.closureNote,
      kbSelect.value
    );
  });

  noteArea?.addEventListener("input", () => {
    callbacks.onUpdateDocumentation(
      ticket.id,
      noteArea.value,
      kbSelect?.value ?? progress.referencedKbId
    );
  });

  container.querySelector("[data-preview-kb]")?.addEventListener("click", () => {
    const selectedId = kbSelect?.value || undefined;
    callbacks.onOpenKb(selectedId);
  });

  container.querySelector("#resolve-ticket-btn")?.addEventListener("click", () => {
    callbacks.onResolveTicket(ticket.id);
  });

  container.querySelector("[data-reopen-ticket]")?.addEventListener("click", () => {
    callbacks.onReopenTicket(ticket.id);
  });

  container.querySelectorAll<HTMLButtonElement>("[data-reset-training]").forEach((btn) => {
    btn.addEventListener("click", () => {
      callbacks.onResetTrainingTicket(ticket.id);
    });
  });
}

export function updateDetailSlaTimer(
  container: HTMLElement,
  state: ShiftState,
  ticket: Ticket | undefined
): void {
  if (!ticket || ticket.isTraining) return;
  const el = container.querySelector<HTMLElement>(`[data-detail-sla="${ticket.id}"]`);
  if (!el) return;
  const progress = state.progressByTicket[ticket.id];
  if (!progress || progress.status === "loyst") return;
  const slaRemaining = getSlaRemainingSeconds(ticket, progress, state.elapsedSeconds);
  el.textContent =
    slaRemaining < 0
      ? `SLA broten (${formatDuration(slaRemaining)})`
      : `SLA att: ${formatDuration(slaRemaining)}`;
  el.classList.remove("sla-ok", "sla-warn", "sla-breach");
  el.classList.add(
    slaRemaining < 0 ? "sla-breach" : slaRemaining <= 180 ? "sla-warn" : "sla-ok"
  );
}
