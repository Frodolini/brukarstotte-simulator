import type { KbArticle } from "../types/ticket.ts";
import { esc, formatInlineCode } from "./escape.ts";

export interface KbModalState {
  isOpen: boolean;
  query: string;
  selectedArticleId: string;
}

export interface KbModalCallbacks {
  onClose: () => void;
  onSearchChange: (query: string) => void;
  onSelectArticle: (articleId: string) => void;
  onLinkToCurrentTicket: (articleId: string) => void;
}

export function renderKbModal(
  container: HTMLElement,
  modalState: KbModalState,
  articles: KbArticle[],
  activeTicketId: string | undefined,
  isTicketLocked: boolean,
  callbacks: KbModalCallbacks
): void {
  if (!modalState.isOpen) {
    container.innerHTML = "";
    container.hidden = true;
    return;
  }

  container.hidden = false;
  const query = modalState.query.trim().toLowerCase();
  const matching = articles.filter((art) => {
    if (!query) return true;
    const text = `${art.id} ${art.title} ${art.category} ${art.tags.join(" ")} ${art.summary}`.toLowerCase();
    return text.includes(query);
  });

  const activeArticle =
    matching.find((a) => a.id === modalState.selectedArticleId) ??
    matching[0] ??
    null;

  const listHtml =
    matching.length === 0
      ? `<div class="kb-empty">Ingen artiklar passar med søket «${esc(modalState.query)}».</div>`
      : matching
          .map(
            (art) => `
            <button
              type="button"
              class="kb-list-item ${activeArticle?.id === art.id ? "is-selected" : ""}"
              data-kb-id="${esc(art.id)}"
            >
              <div class="kb-list-id">${esc(art.id)} · ${esc(art.category)}</div>
              <div class="kb-list-title">${esc(art.title)}</div>
            </button>
          `
          )
          .join("");

  const detailHtml = activeArticle
    ? `
      <div class="kb-article-view">
        <div class="kb-article-head">
          <span class="badge">${esc(activeArticle.id)}</span>
          <span class="badge">${esc(activeArticle.category)}</span>
          ${activeArticle.tags.map((tag) => `<span class="kb-tag">#${esc(tag)}</span>`).join("")}
        </div>
        <h3>${esc(activeArticle.title)}</h3>
        <p class="kb-summary">${formatInlineCode(activeArticle.summary)}</p>

        <h4>Typiske symptom</h4>
        <ul class="kb-list">
          ${activeArticle.symptoms.map((s) => `<li>${formatInlineCode(s)}</li>`).join("")}
        </ul>

        <h4>Feilsøking og løysingssteg</h4>
        <ol class="kb-list">
          ${activeArticle.steps.map((step) => `<li>${formatInlineCode(step)}</li>`).join("")}
        </ol>

        <div class="kb-prevention">
          <strong>Førebygging:</strong> ${formatInlineCode(activeArticle.prevention)}
        </div>

        ${
          activeTicketId && !isTicketLocked
            ? `
          <div class="kb-link-action">
            <button type="button" class="btn btn-primary" id="kb-link-btn">
              Knytt ${esc(activeArticle.id)} til sak ${esc(activeTicketId)}
            </button>
          </div>
        `
            : ""
        }
      </div>
    `
    : `<div class="kb-empty">Vel ein artikkel frå lista for å lese innhaldet.</div>`;

  container.innerHTML = `
    <div class="modal-backdrop" data-kb-backdrop="true">
      <div class="modal-dialog modal-lg" role="dialog" aria-modal="true" aria-labelledby="kb-modal-title">
        <div class="modal-header">
          <div>
            <h2 id="kb-modal-title">Intern kunnskapsbase (KB)</h2>
            <p class="modal-subtitle">Søk etter symptom, feilkode eller system for å finne rett prosedyre.</p>
          </div>
          <button type="button" class="btn btn-secondary" id="kb-close-btn" aria-label="Lukk kunnskapsbase">
            Lukk
          </button>
        </div>

        <div class="kb-search-bar">
          <label class="sr-only" for="kb-search-input">Søk i kunnskapsbasen</label>
          <input
            id="kb-search-input"
            type="search"
            class="input-control"
            placeholder="Søk i KB (t.d. WSD, DNS, RDP, lockout, phishing, USB-C)…"
            value="${esc(modalState.query)}"
          />
        </div>

        <div class="kb-layout">
          <aside class="kb-sidebar">${listHtml}</aside>
          <section class="kb-content">${detailHtml}</section>
        </div>
      </div>
    </div>
  `;

  container.querySelector("[data-kb-backdrop]")?.addEventListener("click", (e) => {
    if (e.target === e.currentTarget) {
      callbacks.onClose();
    }
  });
  container.querySelector("#kb-close-btn")?.addEventListener("click", callbacks.onClose);

  const searchInput = container.querySelector<HTMLInputElement>("#kb-search-input");
  searchInput?.addEventListener("input", () => {
    callbacks.onSearchChange(searchInput.value);
  });

  container.querySelectorAll<HTMLButtonElement>("[data-kb-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.kbId;
      if (id) callbacks.onSelectArticle(id);
    });
  });

  container.querySelector("#kb-link-btn")?.addEventListener("click", () => {
    if (activeArticle) {
      callbacks.onLinkToCurrentTicket(activeArticle.id);
    }
  });
}
