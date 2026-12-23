import type {
  Ticket,
  TicketProgress,
  TicketScore,
} from "../types/ticket.ts";

export interface ShiftSummary {
  totalTickets: number;
  resolvedCount: number;
  optimalCount: number;
  slaOnTimeCount: number;
  totalPoints: number;
  maxPoints: number;
  averageOnResolved: number;
  overallPercent: number;
  gradeLabel: string;
  summaryFeedback: string;
}

/**
 * Evaluates how thoroughly and accurately a single ticket was investigated,
 * resolved, and documented.
 */
export function evaluateTicketScore(
  ticket: Ticket,
  progress: TicketProgress,
  resolvedAtSec: number
): TicketScore {
  const feedback: string[] = [];

  // 1. Samtale med brukar (0–20 poeng)
  const helpfulAsked = ticket.dialogueOptions.filter(
    (opt) => opt.helpful && progress.askedDialogueIds.includes(opt.id)
  ).length;
  const totalHelpful = ticket.dialogueOptions.filter((opt) => opt.helpful).length;
  const unhelpfulAsked = ticket.dialogueOptions.filter(
    (opt) => !opt.helpful && progress.askedDialogueIds.includes(opt.id)
  ).length;

  let dialoguePoints =
    totalHelpful > 0 ? Math.round((helpfulAsked / totalHelpful) * 20) : 20;
  dialoguePoints = Math.max(0, dialoguePoints - unhelpfulAsked * 3);

  if (helpfulAsked === totalHelpful && unhelpfulAsked === 0) {
    feedback.push("God brukarkommunikasjon: Du stilte alle dei relevante avklaringsspørsmåla.");
  } else if (helpfulAsked === 0) {
    feedback.push("Tips: Still oppklarande spørsmål til brukaren før du konkluderer.");
  } else if (unhelpfulAsked > 0) {
    feedback.push("Hugs å halde samtalen fokusert på symptom og kontekst som faktisk hjelper feilsøkinga.");
  } else {
    feedback.push("Gode spørsmål, men det var meir å finne ut av brukaren før du gjekk vidare.");
  }

  // 2. Diagnoseverktøy (0–25 poeng)
  const keyTools = ticket.diagnosticTools.filter((tool) => tool.keyFinding);
  const ranKeyTools = keyTools.filter((tool) =>
    progress.ranToolIds.includes(tool.id)
  ).length;
  const ranAnyTool = progress.ranToolIds.length;

  let diagnosticPoints = 0;
  if (keyTools.length > 0) {
    diagnosticPoints = Math.round((ranKeyTools / keyTools.length) * 22);
  }
  if (ranAnyTool > ranKeyTools) {
    diagnosticPoints += 3;
  } else if (ranKeyTools === keyTools.length && keyTools.length > 0) {
    diagnosticPoints += 3;
  }
  diagnosticPoints = Math.min(25, diagnosticPoints);

  if (ranKeyTools === keyTools.length) {
    feedback.push("Grundig diagnose: Du køyrde dei avgjerande kontrollane før du valde tiltak.");
  } else if (ranAnyTool === 0) {
    feedback.push("Du lukka saka utan å køyre diagnoseverktøy – dokumenter alltid funn med kommandoar/loggar.");
  } else {
    feedback.push("Du fann delar av spora, men burde køyrt fleire av dei avgjerande diagnosesjekkane.");
  }

  // 3. Vald løysing (0–40 poeng)
  const selectedResolution = ticket.resolutionOptions.find(
    (opt) => opt.id === progress.selectedResolutionId
  );
  const resolutionPoints = selectedResolution?.isOptimal ? 40 : 0;
  if (selectedResolution) {
    feedback.push(selectedResolution.feedback);
  } else {
    feedback.push("Ingen løysing vart vald før lukking.");
  }

  // 4. Dokumentasjon og KB-referanse (0–15 poeng)
  const trimmedNote = progress.closureNote.trim();
  let documentationPoints = 0;
  if (trimmedNote.length >= 30) {
    documentationPoints += 8;
  } else if (trimmedNote.length >= 12) {
    documentationPoints += 4;
    feedback.push("Avslutningsnotatet kan vere litt meir utfyllande (årsak + tiltak).");
  } else {
    feedback.push("Skriv eit tydeleg avslutningsnotat som forklarar kva som var feil og kva som vart gjort.");
  }

  if (progress.referencedKbId === ticket.kbArticleId) {
    documentationPoints += 7;
  } else if (progress.referencedKbId) {
    documentationPoints += 2;
    feedback.push(
      `Du lenkja til ${progress.referencedKbId}, men rett kunnskapsartikkel for denne saka er ${ticket.kbArticleId}.`
    );
  } else {
    feedback.push(`Hugs å knyte saka til rett kunnskapsartikkel (${ticket.kbArticleId}).`);
  }

  const slaOnTime = ticket.isTraining ? true : resolvedAtSec <= ticket.slaMinutes * 60;
  if (!slaOnTime) {
    feedback.push(`SLA på ${ticket.slaMinutes} min vart overskriden for denne saka.`);
  }

  const total = Math.min(
    100,
    dialoguePoints + diagnosticPoints + resolutionPoints + documentationPoints
  );

  return {
    total,
    dialoguePoints,
    diagnosticPoints,
    resolutionPoints,
    documentationPoints,
    slaOnTime,
    feedback,
  };
}

/**
 * Aggregates scores across the entire shift and produces an overall grade/feedback.
 */
export function computeShiftSummary(
  tickets: Ticket[],
  progressByTicket: Record<string, TicketProgress>
): ShiftSummary {
  const gradedTickets = tickets.filter((t) => !t.isTraining);
  const totalTickets = gradedTickets.length;
  const maxPoints = totalTickets * 100;

  let resolvedCount = 0;
  let optimalCount = 0;
  let slaOnTimeCount = 0;
  let totalPoints = 0;

  for (const ticket of gradedTickets) {
    const progress = progressByTicket[ticket.id];
    if (!progress || progress.status !== "loyst" || !progress.score) {
      continue;
    }
    resolvedCount += 1;
    totalPoints += progress.score.total;
    if (progress.score.resolutionPoints === 40) {
      optimalCount += 1;
    }
    if (progress.score.slaOnTime) {
      slaOnTimeCount += 1;
    }
  }

  const averageOnResolved =
    resolvedCount > 0 ? Math.round(totalPoints / resolvedCount) : 0;
  const overallPercent =
    maxPoints > 0 ? Math.round((totalPoints / maxPoints) * 100) : 0;

  let gradeLabel = "Ikkje vurdert enno";
  let summaryFeedback =
    "Løys fleire saker i køen for å få ei samla vurdering av førstelinje-skiftet ditt.";

  if (resolvedCount > 0) {
    const basis = resolvedCount === totalTickets ? overallPercent : averageOnResolved;
    if (basis >= 90) {
      gradeLabel = "Framifrå førstelinje (Karakter 6-nivå)";
      summaryFeedback =
        "Imponerande metodisk feilsøking! Du stiller treffande spørsmål, dokumenterer med diagnoseverktøy og løyser rotårsaka effektivt.";
    } else if (basis >= 75) {
      gradeLabel = "Svært godt arbeid (Karakter 5-nivå)";
      summaryFeedback =
        "Solid brukarstøtte med gode tekniske val. Sjå over detaljar i KB-kobling og avklaringsspørsmål for å nå heilt til topps.";
    } else if (basis >= 55) {
      gradeLabel = "Godkjent og stødig (Karakter 4-nivå)";
      summaryFeedback =
        "Du er på god veg, men pass på at du alltid køyrer avgjerande diagnoseverktøy før du vel løysing.";
    } else if (basis >= 35) {
      gradeLabel = "Treng meir øving (Karakter 3-nivå)";
      summaryFeedback =
        "Fleire saker vart løyste med feil tiltak eller utan skikkeleg feilsøking. Bruk kunnskapsbasen aktivt!";
    } else {
      gradeLabel = "Undervegs (Karakter 2-nivå)";
      summaryFeedback =
        "Hugs hovudregelen i brukarstøtte: Avklar med brukaren → test med diagnoseverktøy → finn rotårsaka → dokumenter.";
    }
  }

  return {
    totalTickets,
    resolvedCount,
    optimalCount,
    slaOnTimeCount,
    totalPoints,
    maxPoints,
    averageOnResolved,
    overallPercent,
    gradeLabel,
    summaryFeedback,
  };
}
