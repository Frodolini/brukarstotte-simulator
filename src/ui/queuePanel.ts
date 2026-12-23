import {
  formatDuration,
  getFilteredTickets,
  getSlaRemainingSeconds,
  statusLabel,
} from "../engine/state.ts";
import type {
  Priority,
  PriorityFilter,
  ShiftState,
  StatusFilter,
  Ticket,
} from "../types/ticket.ts";
import { esc } from "./escape.ts";

export interface QueuePanelCallbacks {
  onSelectTicket: (ticketId: string) => void;
  onStatusFilterChange: (filter: StatusFilter) => void;
  onPriorityFilterChange: (filter: PriorityFilter) => void;
  onSearchChange: (query: string) => void;
}

function priorityClass(priority: Priority): string {
  switch (priority) {
    case "Kritisk":
      return "prio-kritisk";
    case "Høg":
      return "prio-hog";
    case "Normal":
      return "prio-normal";
    case "Låg":
      return "prio-lav";
  }
}

export function renderQueuePanel(
  container: HTMLElement,
  state: ShiftState,
  tickets: Ticket[],
  callbacks: QueuePanelCallbacks
): void {
  const counts: Record<StatusFilter, number> = {
    alle: tickets.length,
    ny: 0,
    paagar: 0,
    ventar: 0,
    loyst: 0,
  };

  for (const ticket of tickets) {
    const st = state.progressByTicket[ticket.id]?.status ?? "ny";
    counts[st] += 1;
  }

  const filtered = getFilteredTickets(state, tickets);

  const filterButtons: { id: StatusFilter; label: string }[] = [
    { id: "alle", label: `Alle (${counts.alle})` },
    { id: "ny", label: `Ny (${counts.ny})` },
    { id: "paagar", label: `Pågår (${counts.paagar})` },
    { id: "ventar", label: `Ventar (${counts.ventar})` },
    { id: "loyst", label: `Løyst (${counts.loyst})` },
  ];

  const gradedTickets = tickets.filter((t) => !t.isTraining);
  const gradedResolvedCount = gradedTickets.filter(
    (t) => state.progressByTicket[t.id]?.status === "loyst"
  ).length;

  const listMarkup =
    filtered.length === 0
      ? `<div class="empty-queue">Ingen saker matchar filteret. Prøv å nullstille søk eller statusfilter.</div>`
      : filtered
          .map((ticket) => {
            const progress = state.progressByTicket[ticket.id];
            const status = progress?.status ?? "ny";
            const isSelected = ticket.id === state.selectedTicketId;
            const slaRemaining = getSlaRemainingSeconds(
              ticket,
              progress,
              state.elapsedSeconds
            );
            const slaWarning =
              !ticket.isTraining && status !== "loyst" && slaRemaining <= 180
                ? slaRemaining < 0
                  ? "sla-breach"
                  : "sla-warn"
                : "";

            const footerRight = ticket.isTraining
              ? status === "loyst" && progress?.score
                ? `<span class="queue-score">${esc(progress.score.total)} / 100 p (øving)</span>`
                : `<span class="queue-training-note">Øving · tel ikkje</span>`
              : status === "loyst" && progress?.score
              ? `<span class="queue-score">${esc(progress.score.total)} / 100 p</span>`
              : `<span class="queue-sla ${slaWarning}" data-sla-ticket="${esc(ticket.id)}">${
                  slaRemaining < 0 ? "SLA broten " : "SLA "
                }${esc(formatDuration(slaRemaining))}</span>`;

            const topBadge = ticket.isTraining
              ? `<span class="badge badge-training">Øvingssak</span>`
              : `<span class="badge ${priorityClass(ticket.priority)}">${esc(ticket.priority)}</span>`;

            return `
              <button
                type="button"
                class="queue-item ${isSelected ? "is-selected" : ""} ${ticket.isTraining ? "is-training" : ""} status-${esc(status)}"
                data-ticket-id="${esc(ticket.id)}"
                aria-current="${isSelected ? "true" : "false"}"
              >
                <div class="queue-item-top">
                  <span class="ticket-id">${esc(ticket.id)}</span>
                  <div class="queue-badges">
                    ${topBadge}
                    <span class="badge status-badge status-${esc(status)}">${esc(statusLabel(status))}</span>
                  </div>
                </div>
                <div class="queue-item-title">${esc(ticket.title)}</div>
                <div class="queue-item-meta">
                  <span>${esc(ticket.requesterName)} · ${esc(ticket.category)}</span>
                  ${footerRight}
                </div>
              </button>
            `;
          })
          .join("");

  container.innerHTML = `
    <div class="queue-header">
      <div class="queue-title-row">
        <h2>Sakskø</h2>
        <span class="queue-resolved-pill">${esc(gradedResolvedCount)} / ${esc(gradedTickets.length)} løyst</span>
      </div>
      <p class="queue-hint">Prioritet = kor mange som er råka, og kor mykje det hastar. Ta dei viktigaste sakene først. Øv meir i <a href="https://imstord.no/itil-labben.html">ITIL-labben</a>.</p>
      <div class="queue-controls">
        <label class="sr-only" for="queue-search-input">Søk i sakskø</label>
        <input
          id="queue-search-input"
          type="search"
          class="input-control"
          placeholder="Søk på saksnr, namn, emne…"
          value="${esc(state.searchQuery)}"
        />
        <label class="sr-only" for="priority-filter-select">Filtrer på prioritet</label>
        <select id="priority-filter-select" class="input-control">
          <option value="Alle" ${state.priorityFilter === "Alle" ? "selected" : ""}>Alle prioritetar</option>
          <option value="Kritisk" ${state.priorityFilter === "Kritisk" ? "selected" : ""}>Kritisk</option>
          <option value="Høg" ${state.priorityFilter === "Høg" ? "selected" : ""}>Høg</option>
          <option value="Normal" ${state.priorityFilter === "Normal" ? "selected" : ""}>Normal</option>
          <option value="Låg" ${state.priorityFilter === "Låg" ? "selected" : ""}>Låg</option>
        </select>
      </div>
      <div class="status-filter-row" role="group" aria-label="Filtrer på status">
        ${filterButtons
          .map(
            (btn) => `
          <button
            type="button"
            class="filter-chip ${state.statusFilter === btn.id ? "is-active" : ""}"
            data-status-filter="${esc(btn.id)}"
          >${esc(btn.label)}</button>`
          )
          .join("")}
      </div>
    </div>
    <div class="queue-list">
      ${listMarkup}
    </div>
  `;

  const searchInput = container.querySelector<HTMLInputElement>("#queue-search-input");
  searchInput?.addEventListener("input", () => {
    callbacks.onSearchChange(searchInput.value);
  });

  const prioSelect = container.querySelector<HTMLSelectElement>("#priority-filter-select");
  prioSelect?.addEventListener("change", () => {
    callbacks.onPriorityFilterChange(prioSelect.value as PriorityFilter);
  });

  container.querySelectorAll<HTMLButtonElement>("[data-status-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.statusFilter as StatusFilter | undefined;
      if (val) callbacks.onStatusFilterChange(val);
    });
  });

  container.querySelectorAll<HTMLButtonElement>("[data-ticket-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.ticketId;
      if (id) callbacks.onSelectTicket(id);
    });
  });
}

/**
 * Updates only the SLA countdown texts in the queue sidebar without re-rendering
 * input elements (preserving focus while typing in search).
 */
export function updateQueueSlaTimers(
  container: HTMLElement,
  state: ShiftState,
  tickets: Ticket[]
): void {
  for (const ticket of tickets) {
    if (ticket.isTraining) continue;
    const el = container.querySelector<HTMLElement>(`[data-sla-ticket="${ticket.id}"]`);
    if (!el) continue;
    const progress = state.progressByTicket[ticket.id];
    if (!progress || progress.status === "loyst") continue;
    const slaRemaining = getSlaRemainingSeconds(ticket, progress, state.elapsedSeconds);
    el.textContent = `${slaRemaining < 0 ? "SLA broten " : "SLA "}${formatDuration(slaRemaining)}`;
    el.classList.toggle("sla-warn", slaRemaining <= 180 && slaRemaining >= 0);
    el.classList.toggle("sla-breach", slaRemaining < 0);
  }
}
