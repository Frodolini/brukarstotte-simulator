# Brukarstøtte-Simulatoren – IM-Stord

Ein interaktiv øvingsplattform på nynorsk for Vg2 Informasjonsteknologi (Brukarstøtte). Elevane trer inn i rolla som førstelinjeteknikar på skule-IT og skal handtere åtte realistiske supportsaker frå start til slutt: stille oppklarande spørsmål til brukaren, køyre diagnoseverktøy, finne rotårsaka, velje rett løysing og dokumentere arbeidet med referanse til intern kunnskapsbase.

## Funksjonar
- **8 realistiske supportsaker (`INC-2041` – `INC-2048`)**: utskrift/WSD, BYOD Follow-Me, DNS/nettverk, Windows-brannmur/RDP, AD-kontolåsing, phishing-vurdering, full systemdisk og USB-C DisplayPort Alt Mode.
- **Tilstandsmaskin & SLA-sporing**: sakene går gjennom `Ny` → `Pågår` → `Ventar` → `Løyst`, med tidtaking per skift og SLA-varsel per sak.
- **Interaktiv feilsøking**: spørsmål til brukaren med realistiske svar, simulerte kommandoar/loggar og vurdering av om rett feilsøkingsmetodikk blir brukt.
- **Søkbar kunnskapsbase (KB)**: 8 interne artiklar (`KB-101` – `KB-108`) med symptom, feilsøkingssteg og førebygging.
- **Poenggiving og skiftrapport**: poeng for god kommunikasjon, diagnose før løysing, rett rotårsaksfiks og dokumentasjon, med eksport til JSON-rapport.
- **Lagring og tema**: automatisk lagring i `localStorage` (`brukarstotte-sim-v1`) og støtte for lyst/mørkt tema (`brukarstotte-sim-tema`).

## Teknologistabel
- **TypeScript** (strict mode)
- **Vite**
- Rein modulær DOM-rendring utan eksterne rammeverk, med streng XSS-escaping (`esc()` / `textContent`).

## Mappestruktur
```text
brukarstotte-simulator/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── main.ts
    ├── style.css
    ├── types/
    │   └── ticket.ts
    ├── data/
    │   ├── tickets.ts
    │   └── knowledgeBase.ts
    ├── engine/
    │   ├── state.ts
    │   └── scoring.ts
    └── ui/
        ├── escape.ts
        ├── queuePanel.ts
        ├── ticketDetail.ts
        ├── kbModal.ts
        └── summaryModal.ts
```

## Kom i gang
```bash
npm install
npm run dev
```

## Bygg og typesjekk
```bash
npm run typecheck
npm run build
```
