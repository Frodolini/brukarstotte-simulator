import { computeShiftSummary } from "../engine/scoring.ts";
import { formatDuration, statusLabel } from "../engine/state.ts";
import type { ShiftState, Ticket } from "../types/ticket.ts";
import { esc } from "./escape.ts";

export interface SummaryModalCallbacks {
  onClose: () => void;
  onStudentNameChange: (name: string) => void;
  onPrintReport: () => void;
  onDownloadReport: () => void;
  onResetShift: () => void;
}

export function renderSummaryModal(
  container: HTMLElement,
  isOpen: boolean,
  state: ShiftState,
  tickets: Ticket[],
  callbacks: SummaryModalCallbacks
): void {
  if (!isOpen) {
    container.innerHTML = "";
    container.hidden = true;
    return;
  }

  container.hidden = false;
  const summary = computeShiftSummary(tickets, state.progressByTicket);
  const gradedTickets = tickets.filter((t) => !t.isTraining);

  const rowsHtml = gradedTickets
    .map((ticket) => {
      const p = state.progressByTicket[ticket.id];
      const status = p?.status ?? "ny";
      const scoreText = p?.score ? `${p.score.total} / 100` : "—";
      const optimalText =
        status === "loyst" && p?.score
          ? p.score.resolutionPoints === 40
            ? "Optimal"
            : "Feil/lappverk"
          : "Ikkje lukka";
      const slaText =
        status === "loyst" && p?.score
          ? p.score.slaOnTime
            ? "Innanfor"
            : "Overskriden"
          : "—";

      const noteText = p?.closureNote.trim() ?? "";

      return `
        <tr>
          <td><strong>${esc(ticket.id)}</strong></td>
          <td>
            <div>${esc(ticket.title)}</div>
            ${noteText ? `<div class="summary-note">Notat: ${esc(noteText)}</div>` : ""}
          </td>
          <td><span class="badge status-badge status-${esc(status)}">${esc(statusLabel(status))}</span></td>
          <td>${esc(optimalText)}</td>
          <td>${esc(slaText)}</td>
          <td><strong>${esc(scoreText)}</strong></td>
        </tr>
      `;
    })
    .join("");

  const displayName = state.studentName.trim() || "Ikkje fylt ut";
  const todayFormatted = new Date().toLocaleDateString(["nn-NO", "nb-NO"], {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  container.innerHTML = `
    <div class="modal-backdrop" data-summary-backdrop="true">
      <div class="modal-dialog modal-lg" role="dialog" aria-modal="true" aria-labelledby="summary-modal-title">
        <div class="modal-header">
          <div>
            <h2 id="summary-modal-title">Skiftrapport og skiftbevis</h2>
            <p class="modal-subtitle">Skifttid så langt: ${esc(formatDuration(state.elapsedSeconds))} · ${esc(gradedTickets.length)} vurderte saker (ØVING-01 tel ikkje)</p>
          </div>
          <button type="button" class="btn btn-secondary" id="summary-close-btn">Lukk</button>
        </div>

        <div class="summary-body">
          <div class="summary-name-row">
            <label for="summary-student-name">Fornamn (på skiftbeviset):</label>
            <input
              id="summary-student-name"
              type="text"
              class="input-control"
              maxlength="40"
              autocomplete="given-name"
              placeholder="Skriv inn fornamnet ditt (t.d. Ola)"
              value="${esc(state.studentName)}"
            />
          </div>

          <div class="cert-header">
            <div class="cert-stripe"></div>
            <div class="cert-top">
              <div>
                <div class="cert-eyebrow">Stord vidaregåande skule · IM-Stord</div>
                <h3 class="cert-title">Skiftbevis – Brukarstøtte-Simulatoren</h3>
              </div>
              <div class="cert-meta">
                <div><strong>Dato:</strong> ${esc(todayFormatted)}</div>
                <div><strong>Skifttid:</strong> ${esc(formatDuration(state.elapsedSeconds))}</div>
              </div>
            </div>
            <div class="cert-student">
              Elev: <strong id="cert-student-name">${esc(displayName)}</strong>
            </div>
          </div>
          <div class="summary-kpi-grid">
            <div class="summary-kpi">
              <span>Løyste saker</span>
              <strong>${esc(summary.resolvedCount)} / ${esc(summary.totalTickets)}</strong>
            </div>
            <div class="summary-kpi">
              <span>Optimale rotårsaksfiks</span>
              <strong>${esc(summary.optimalCount)} / ${esc(summary.resolvedCount || summary.totalTickets)}</strong>
            </div>
            <div class="summary-kpi">
              <span>Innanfor SLA</span>
              <strong>${esc(summary.slaOnTimeCount)}</strong>
            </div>
            <div class="summary-kpi">
              <span>Samla poengsum</span>
              <strong>${esc(summary.totalPoints)} / ${esc(summary.maxPoints)} (${esc(summary.overallPercent)}%)</strong>
            </div>
          </div>

          <div class="summary-grade-box">
            <div class="summary-grade-title">${esc(summary.gradeLabel)}</div>
            <p>${esc(summary.summaryFeedback)}</p>
          </div>

          <div class="summary-table-wrap" tabindex="0" role="region" aria-label="Oversikt over sakene">
            <table class="summary-table">
              <thead>
                <tr>
                  <th>Sak</th>
                  <th>Tittel</th>
                  <th>Status</th>
                  <th>Tiltak</th>
                  <th>SLA</th>
                  <th>Poeng</th>
                </tr>
              </thead>
              <tbody>
                ${rowsHtml}
              </tbody>
            </table>
          </div>

          <div class="summary-footer">
            <button type="button" class="btn btn-danger-outline" id="summary-reset-btn">
              Start nytt skift (nullstill alt)
            </button>
            <div class="summary-footer-actions">
              <button type="button" class="btn btn-secondary" id="summary-download-btn">
                Last ned JSON
              </button>
              <button type="button" class="btn btn-primary" id="summary-print-btn">
                Skriv ut / lagre PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  container.querySelector("[data-summary-backdrop]")?.addEventListener("click", (e) => {
    if (e.target === e.currentTarget) callbacks.onClose();
  });
  container.querySelector("#summary-close-btn")?.addEventListener("click", callbacks.onClose);

  const nameInput = container.querySelector<HTMLInputElement>("#summary-student-name");
  const certNameEl = container.querySelector<HTMLElement>("#cert-student-name");
  nameInput?.addEventListener("input", () => {
    callbacks.onStudentNameChange(nameInput.value);
    if (certNameEl) {
      certNameEl.textContent = nameInput.value.trim() || "Ikkje fylt ut";
    }
  });

  container
    .querySelector("#summary-print-btn")
    ?.addEventListener("click", callbacks.onPrintReport);
  container
    .querySelector("#summary-download-btn")
    ?.addEventListener("click", callbacks.onDownloadReport);
  container.querySelector("#summary-reset-btn")?.addEventListener("click", callbacks.onResetShift);
}
