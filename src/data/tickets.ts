import type { Ticket } from "../types/ticket.ts";

export const TICKETS: Ticket[] = [
  {
    id: "ØVING-01",
    isTraining: true,
    title: "Lyd og mikrofon verkar ikkje i Teams før møtet",
    category: "Maskinvare",
    priority: "Normal",
    slaMinutes: 30,
    requesterName: "Sofie Lind",
    requesterRole: "Rådgjevar",
    device: "STORD-RAD-002 (Windows 11) + HDMI-storskjerm",
    reportedAt: "08:00",
    initialMessage:
      "Hei! Eg skal inn i eit Teams-møte om fem minutt, og eg høyrer ingenting når folk snakkar – og dei høyrer ikkje meg heller! Eg kopla nett PC-en til storskjermen på møterommet med HDMI-kabel.",
    kbArticleId: "KB-100",
    dialogueOptions: [
      {
        id: "d1",
        label: "Endring – kva skjedde før lyden forsvann?",
        agentMessage:
          "Hei Sofie! Verka lyden og hovudsettet ditt før du plugga i HDMI-kabelen til storskjermen?",
        userReply:
          "Ja, eg hadde eit anna møte på kontoret for ti minutt sidan med USB-hovudsettet mitt, og då verka både lyd og mikrofon heilt fint!",
        helpful: true,
        feedback: "Bra! Når feilen oppstod akkurat ved HDMI-tilkopling, peikar det rett mot feil vald lydenheit.",
      },
      {
        id: "d2",
        label: "Demping – er lyd eller mikrofon slått av?",
        agentMessage:
          "Kan du sjå om mikrofonknappen i Teams er kryssa over, eller om høgtalarikonet nede til høgre på PC-en står på dempa (mute)?",
        userReply:
          "Nei, verken mikrofonen i Teams eller lyden i Windows står på dempa – volumet står på 70 %.",
        helpful: true,
        feedback: "Nyttig avklaring: Då slepp du å leite etter ein fysisk mute-brytar og kan sjekke einingslista.",
      },
      {
        id: "d3",
        label: "Skjerm – viser HDMI-kabelen bilete?",
        agentMessage: "Kjem sjølve biletet frå PC-en opp på storskjermen via HDMI?",
        userReply: "Ja, biletet er skarpt og fint på skjermen, det er berre lyden som er borte.",
        helpful: false,
        feedback: "Litt på sida når brukaren berre meldte om lyd – fokuser på lydenheiter først.",
      },
    ],
    diagnosticTools: [
      {
        id: "t1",
        command: "Innstillingar → System → Lyd",
        title: "Sjekk standard lyd- og mikrofoneining i Windows",
        category: "Maskinvare",
        output: `Vel kvar lyden skal spelast av:
  (x) DELL P2723D (NVIDIA High Definition Audio, HDMI)
  ( ) Jabra Evolve2 40

Vel eining for innspeling:
  (x) Mikrofonrekkje (Realtek, innebygd i PC-en)
  ( ) Jabra Evolve2 40`,
        keyFinding: true,
        summaryHint:
          "Windows har skifta standard lydutgang til HDMI-skjermen (`DELL P2723D`) utan høgtalar, og mikrofonen står på den innebygde i staden for Jabra-hovudsettet.",
      },
      {
        id: "t2",
        command: "Teams → Innstillingar → Einingar",
        title: "Kontroller vald høgtalar og mikrofon i Teams",
        category: "System",
        output: `Høgtalar  : Standard for systemet (DELL P2723D)
Mikrofon  : Standard for systemet (Realtek)
Testanrop : Klar til å køyre`,
        keyFinding: true,
        summaryHint: "Teams følgjer systemstandard og brukar feil høgtalar og mikrofon.",
      },
      {
        id: "t3",
        command: "Test-NetConnection teams.microsoft.com -Port 443",
        title: "Test nettverkstilkopling mot Teams",
        category: "Nettverk",
        output: `ComputerName     : teams.microsoft.com
RemotePort       : 443
TcpTestSucceeded : True`,
        keyFinding: false,
        summaryHint: "Nettverket mot Teams verkar normalt.",
      },
    ],
    resolutionOptions: [
      {
        id: "r1",
        title: "Vel `Jabra Evolve2 40` som høgtalar og mikrofon, og køyr eit testanrop",
        description:
          "Byt lydeining frå HDMI-skjermen til hovudsettet, og spør Sofie om lyden verkar.",
        isOptimal: true,
        feedback:
          "Flott jobba på øvingssaka! Dette er akkurat arbeidsflyten du skal bruke på dei 8 neste sakene òg.",
      },
      {
        id: "r2",
        title: "Installer Microsoft Teams på nytt, så lydinnstillingane blir nullstilte",
        description:
          "Avinstaller Teams, last ned siste versjon og logg Sofie inn att før møtet startar om nokre minutt.",
        isOptimal: false,
        feedback:
          "For tregt, og det løyser ikkje feilen: Teams følgjer valet i Windows, og der er det skjermen som er vald.",
      },
      {
        id: "r3",
        title: "Trekk ut HDMI-kabelen, så Windows går tilbake til den gamle lydeininga",
        description:
          "Kopla frå storskjermen og la Sofie køyre møtet berre på skjermen til den berbare PC-en.",
        isOptimal: false,
        feedback:
          "Lyden kjem nok tilbake, men Sofie mistar storskjermen. Byt heller lydeining, så får ho begge delar.",
      },
      {
        id: "r4",
        title: "Byt ut Jabra-hovudsettet med eit nytt frå lageret og test på nytt",
        description:
          "Hent eit anna USB-hovudsett, plugg det i og be Sofie bruke det i staden gjennom heile møtet.",
        isOptimal: false,
        feedback:
          "Hovudsettet er ikkje øydelagt. Det verka for ti minutt sidan og er berre ikkje vald som lydeining.",
      },
    ],
  },
  {
    id: "INC-2041",
    title: "Skrivar på lærarrommet står «Fråkopla» etter helga",
    category: "Utskrift",
    priority: "Høg",
    slaMinutes: 25,
    requesterName: "Ingrid Solberg",
    requesterRole: "Lærar, realfag",
    device: "STORD-LAR-014 (Windows 11) → Ricoh MP C3004",
    reportedAt: "08:07",
    initialMessage:
      "God morgon! Eg prøver å skrive ut prøvar på lærarrommet før første time, men skrivaren «Ricoh-Laerarrom» står berre som «Fråkopla» på PC-en min. Han lyser grønt på panelet borte ved kopimaskina.",
    kbArticleId: "KB-101",
    dialogueOptions: [
      {
        id: "d1",
        label: "Omfang – berre deg eller fleire på rommet?",
        agentMessage:
          "Hei Ingrid! Skjer dette berre frå din PC, eller har kollegaer på lærarrommet same problemet i dag?",
        userReply:
          "Naboen min på pulten ved sidan av får heller ikkje skrive ut – same feilmeldinga hos han! Men vaktmeisteren sa det var eit kort straumbrot laurdag kveld.",
        helpful: true,
        feedback: "Viktig avklaring: At fleire klientar er råka etter straumbrot tyder på nettverks-/IP-endring på sjølve skrivaren.",
      },
      {
        id: "d2",
        label: "Rekvisita – sjekk papir og toner",
        agentMessage:
          "Kan du sjå etter om det er nok papir i skuffa og om det blinkar gult for toner på skjermen?",
        userReply:
          "Ja, begge skuffene er fulle av A4-papir og toneren er på 80 %. Skjermen på skrivaren viser «Klar til bruk».",
        helpful: false,
        feedback: "Mindre relevant når statusen i Windows er «Fråkopla» – då handlar det om kommunikasjon, ikkje rekvisita.",
      },
      {
        id: "d3",
        label: "Nettverk – les av IP-adressa på skrivarskjermen",
        agentMessage:
          "Kunne du trykt på «Systemstatus / Nettverk» på skrivarskjermen og lese opp IP-adressa han står med no?",
        userReply:
          "Her står det IPv4-adresse `10.20.30.147`. Eg synest å hugse det stod `.85` på lappen før, men eg er ikkje heilt sikker.",
        helpful: true,
        feedback: "Kjempebra! Du fekk bekrefta den faktiske IP-adressa skrivaren har fått tildelt etter helga.",
      },
    ],
    diagnosticTools: [
      {
        id: "t1",
        command: "Get-Printer -Name 'Ricoh-Laerarrom' | Format-List Name, PortName, PrinterStatus",
        title: "Sjekk skrivarport og status i Windows",
        category: "Utskrift",
        output: `Name          : Ricoh-Laerarrom
PortName      : WSD-9a4e1c02-7b31-4f88-a112-001b63992e10
PrinterStatus : Offline
Shared        : True`,
        keyFinding: true,
        summaryHint: "Skrivaren brukar ein WSD-port i staden for Standard TCP/IP-port.",
      },
      {
        id: "t2",
        command: "ping 10.20.30.85 -n 2 ; ping 10.20.30.147 -n 2",
        title: "Ping gamal og ny IP-adresse",
        category: "Nettverk",
        output: `Pinging 10.20.30.85 with 32 bytes of data:
Request timed out.
Request timed out.

Pinging 10.20.30.147 with 32 bytes of data:
Reply from 10.20.30.147: bytes=32 time=2ms TTL=64
Reply from 10.20.30.147: bytes=32 time=1ms TTL=64`,
        keyFinding: true,
        summaryHint: "Skrivaren svarar raskt på ny DHCP-IP `10.20.30.147`, medan den gamle adressa `.85` er død.",
      },
      {
        id: "t3",
        command: "Get-Service -Name Spooler",
        title: "Kontroller Print Spooler-tenesta",
        category: "System",
        output: `Status   Name               DisplayName
------   ----               -----------
Running  Spooler            Print Spooler`,
        keyFinding: false,
        summaryHint: "Spooler-tenesta køyrer normalt på klienten.",
      },
    ],
    resolutionOptions: [
      {
        id: "r1",
        title: "Start Print Spooler på nytt og legg til skrivaren att med automatisk søk",
        description:
          "Slett skrivaren på PC-en til Ingrid og la Windows finne han på nytt via WSD, så ho får skrive ut før timen.",
        isOptimal: false,
        feedback:
          "Verkar kanskje i dag, men skrivaren får ein ny WSD-port. Neste gong han får ny IP, er feilen tilbake.",
      },
      {
        id: "r2",
        title: "Lag DHCP-reservasjon og byt til Standard TCP/IP-port med fast IP",
        description:
          "Reserver `10.20.30.85` på MAC-adressa til skrivaren, start han på nytt og byt port på PC-ane.",
        isOptimal: true,
        feedback:
          "Heilt rett! Med DHCP-reservasjon og Standard TCP/IP-port har skrivaren same adresse også etter straumbrot og omstart.",
      },
      {
        id: "r3",
        title: "Opne for WSD i brannmuren på lærar-PC-ane, så skrivaren blir funnen att",
        description:
          "Legg til ein regel for innkomande WSD-trafikk på alle PC-ane på lærarrommet og test utskrift på nytt.",
        isOptimal: false,
        feedback:
          "Brannmuren er ikkje endra. Det som er nytt, er at skrivaren har fått ei anna IP-adresse etter straumbrotet.",
      },
      {
        id: "r4",
        title: "Installer siste skrivardrivar frå Ricoh på PC-en til Ingrid og start om att",
        description:
          "Last ned drivaren frå Ricoh, avinstaller den gamle og køyr ei testutskrift etter omstart av PC-en.",
        isOptimal: false,
        feedback:
          "Kollegaen har same feil, så det ligg ikkje i drivaren på éin PC. Porten peikar til feil adresse.",
      },
    ],
  },
  {
    id: "INC-2042",
    title: "Elev får ikkje utskrift på Follow-Me-skrivaren frå eigen berbar PC",
    category: "Utskrift",
    priority: "Låg",
    slaMinutes: 45,
    requesterName: "Ola Nordmann",
    requesterRole: "Elev, Vg2 IM",
    device: "Privat berbar (BYOD, Windows 11) → Follow-Me-kø",
    reportedAt: "08:19",
    initialMessage:
      "Hei! Eg prøver å skrive ut ei oppgåve frå min eigen berbare PC til Follow-Me-skrivaren i gangen. Det ser ut som det blir sendt på PC-en, men når eg legg elevkortet på lesaren står det berre «Ingen dokument i kø».",
    kbArticleId: "KB-102",
    dialogueOptions: [
      {
        id: "d1",
        label: "Kryssjekk – utskrift frå skule-PC eller web",
        agentMessage:
          "Hei Ola! Har du testa om utskrifta dukkar opp når du loggar på ein skule-PC eller bruker web-utskrift med skulekontoen din?",
        userReply:
          "Ja, når eg lastar opp PDF-en via nettlesaren på print.stord.vgs.no dukkar han opp med ein gong eg skannar kortet!",
        helpful: true,
        feedback: "Svært nyttig! Det viser at elevkortet (RFID) og sjølve Follow-Me-kontoen verkar fint.",
      },
      {
        id: "d2",
        label: "Identitet – lokalt brukarnamn på privat PC",
        agentMessage:
          "Kva brukarnamn er du logga inn med på Windows på din eigen PC, og brukte du skule-e-posten då du la til skrivaren?",
        userReply:
          "På PC-en heiter kontoen min berre «ola». Eg la berre til skrivaren via IP-adressa utan å logge inn med skule-e-posten nokon stad.",
        helpful: true,
        feedback: "Blink! Der har du sporet til kvifor Follow-Me-serveren ikkje knyter jobben til skulekontoen.",
      },
      {
        id: "d3",
        label: "Kortlesar – prøv å snu elevkortet",
        agentMessage: "Kan du snu elevkortet og halde det mot lesaren i 5 sekund?",
        userReply: "Kortet pip og loggar meg inn kvar gong, så lesaren tek kortet heilt fint.",
        helpful: false,
        feedback: "Unødvendig når brukaren alt får beskjeden «Ingen dokument i kø» etter kortskanning.",
      },
    ],
    diagnosticTools: [
      {
        id: "t1",
        command: "PaperCut (administrasjon) → Printers → FollowMe-Skule → Job Log",
        title: "Sjekk innkomne jobbar på utskriftsserveren",
        category: "Utskrift",
        output: `Time     UserName                  Document              Status
08:14    ingrid.solberg@skule.no   Matte_kap4.pdf        Held in queue
08:16    ola                       Vg2_nettverk.docx     Unmatched user (dropped)
08:18    kari.lien@skule.no        Norsk_stil.pdf        Released`,
        keyFinding: true,
        summaryHint: "Jobben kom inn som lokalt brukarnamn `ola`, som ikkje finst i AD/UPN (`ola.nordmann@skule.no`).",
      },
      {
        id: "t2",
        command: "Get-ADUser -Filter \"SamAccountName -eq 'olanor'\" | Select-Object UserPrincipalName, Enabled",
        title: "Sjekk skulekonto og UPN i AD",
        category: "Identitet",
        output: `UserPrincipalName      Enabled
-----------------      -------
ola.nordmann@skule.no     True`,
        keyFinding: true,
        summaryHint: "Skulekontoen er aktiv og brukar `ola.nordmann@skule.no` som identitet.",
      },
      {
        id: "t3",
        command: "PaperCut (administrasjon) → Users → ola.nordmann@skule.no → kortnummer",
        title: "Kontroller RFID-kortkopling",
        category: "Identitet",
        output: `UserPrincipalName      CardID         LastSeen
ola.nordmann@skule.no  RF-8841209     08:17 (FollowMe-2etg)`,
        keyFinding: false,
        summaryHint: "Elevkortet er allereie rett kopla til kontoen.",
      },
    ],
    resolutionOptions: [
      {
        id: "r1",
        title: "Fjern IP-skrivaren og set opp Mobility Print med skulekontoen",
        description:
          "Slett køen Ola la til sjølv, installer Mobility Print og logg inn med `ola.nordmann@skule.no`.",
        isOptimal: true,
        feedback:
          "Rett løysing! Då blir jobben knytt til skulekontoen, uansett kva Ola heiter på sin eigen PC.",
      },
      {
        id: "r2",
        title: "Par elevkortet på nytt, så lesaren koplar det til rett konto",
        description:
          "Slett kortnummeret i PaperCut og be Ola registrere kortet ein gong til på skrivaren i gangen.",
        isOptimal: false,
        feedback:
          "Kortet er alt kopla til rett konto. Det er jobben frå PC-en som kjem inn med feil brukarnamn.",
      },
      {
        id: "r3",
        title: "Opprett brukaren `ola` i PaperCut, så serveren kjenner att jobben",
        description:
          "Lag ein ekstra konto med det lokale brukarnamnet og kopla elevkortet til den kontoen i staden.",
        isOptimal: false,
        feedback:
          "Då får Ola to kontoar, og alle andre som heiter «ola» på sin PC kan sende jobbar til den same.",
      },
      {
        id: "r4",
        title: "La Ola halde fram med nettopplasting, sidan den løysinga verkar",
        description:
          "Forklar at utskrift frå eigen PC ikkje er støtta, og lukk saka med nettsida som fast løysing.",
        isOptimal: false,
        feedback:
          "Grei omveg i dag, men rotårsaka står att. Skulen har Mobility Print for akkurat dette.",
      },
    ],
  },
  {
    id: "INC-2043",
    title: "«Internett verkar ikkje» på éin elev-PC",
    category: "Nettverk",
    priority: "Normal",
    slaMinutes: 35,
    requesterName: "Maren Tveit",
    requesterRole: "Elev, Vg1 Medieproduksjon",
    device: "STORD-ELV-219 (Windows 11, Wi-Fi SkuleNett)",
    reportedAt: "08:25",
    initialMessage:
      "Internett verkar ikkje på PC-en min! Eg får opp at eg er kopla til SkuleNett, men ingen nettsider lastar – det står berre «Fann ikkje tenaren». Mobilen min er på same Wi-Fi og verkar fint.",
    kbArticleId: "KB-103",
    dialogueOptions: [
      {
        id: "d1",
        label: "Endringar – nettverksinnstillingar eller VPN",
        agentMessage:
          "Hei Maren! Har du prøvd ein VPN-klient, gaming-DNS eller endra noko under nettverksinnstillingar nyleg?",
        userReply:
          "Eg følgde ein YouTube-guide i helga for å få lågare ping i spel heime og skreiv inn ei DNS-adresse manuelt under Wi-Fi-innstillingane… kan det vere det?",
        helpful: true,
        feedback: "Kjempebra spørsmål! Brukaren avslørte manuell DNS-endring.",
      },
      {
        id: "d2",
        label: "Nettlesar – test i Edge eller Firefox",
        agentMessage: "Skjer dette same i både Chrome og Edge?",
        userReply: "Ja, ingen av nettlesarane opnar nokon nettsider, heller ikkje Teams eller OneDrive.",
        helpful: true,
        feedback: "Stadfestar at feilen gjeld heile systemet, ikkje éin nettlesar.",
      },
      {
        id: "d3",
        label: "Maskin – alder og garanti",
        agentMessage: "Kor gammal er PC-en din, og har du framleis garanti på han?",
        userReply: "Eg fekk han i august, trur eg. Kvifor spør du om det?",
        helpful: false,
        feedback: "Lite å hente no: PC-en er kopla til nettet, så sjekk innstillingane før du tenkjer på maskinvare.",
      },
    ],
    diagnosticTools: [
      {
        id: "t1",
        command: "ipconfig /all",
        title: "Vis IPv4- og DNS-konfigurasjon",
        category: "Nettverk",
        output: `Wireless LAN adapter Wi-Fi:
   Connection-specific DNS Suffix  . : stord.local
   DHCP Enabled. . . . . . . . . . . : Yes
   IPv4 Address. . . . . . . . . . . : 10.22.14.68(Preferred)
   Default Gateway . . . . . . . . . : 10.22.14.1
   DNS Servers . . . . . . . . . . . : 192.0.2.99`,
        keyFinding: true,
        summaryHint: "IP og gateway kjem frå DHCP, men DNS er sett statisk til ei ugyldig adresse (`192.0.2.99`).",
      },
      {
        id: "t2",
        command: "ping 1.1.1.1 -n 3",
        title: "Test rein IP-ruting ut til internett",
        category: "Nettverk",
        output: `Pinging 1.1.1.1 with 32 bytes of data:
Reply from 1.1.1.1: bytes=32 time=9ms TTL=57
Reply from 1.1.1.1: bytes=32 time=8ms TTL=57
Reply from 1.1.1.1: bytes=32 time=9ms TTL=57`,
        keyFinding: true,
        summaryHint: "IP-tilkoplinga til internett verkar perfekt – dette isolerer feilen til DNS.",
      },
      {
        id: "t3",
        command: "nslookup www.stord.vgs.no",
        title: "Test DNS-namneoppslag",
        category: "Nettverk",
        output: `DNS request timed out.
    timeout was 2 seconds.
Server:  UnKnown
Address:  192.0.2.99

*** Request to UnKnown timed out`,
        keyFinding: true,
        summaryHint: "Namneoppslag timar ut mot `192.0.2.99`.",
      },
    ],
    resolutionOptions: [
      {
        id: "r1",
        title: "Set DNS tilbake til automatisk (DHCP) og køyr `ipconfig /flushdns`",
        description:
          "Fjern DNS-adressa Maren skreiv inn på Wi-Fi-kortet, så PC-en får DNS-tenaren til skulen att.",
        isOptimal: true,
        feedback:
          "Heilt rett! Du skilde mellom ruting (`ping 1.1.1.1`) og namneoppslag (`nslookup`), og fann DNS-adressa som var feil.",
      },
      {
        id: "r2",
        title: "Gløym nettverket SkuleNett og kopla til på nytt med skulekontoen",
        description:
          "Slett Wi-Fi-profilen på PC-en, kopla til att og sjekk om nettsidene opnar seg etterpå.",
        isOptimal: false,
        feedback:
          "PC-en er alt på nett, `ping 1.1.1.1` svarar. Det er namneoppslaget som feilar.",
      },
      {
        id: "r3",
        title: "Køyr «Tilbakestill nettverk» i Windows og installer Wi-Fi-drivaren på nytt",
        description:
          "Nullstill alle nettverkskort, start PC-en på nytt og installer siste Wi-Fi-drivar.",
        isOptimal: false,
        feedback:
          "Dette kan fjerne feilen, men slettar òg VPN og andre nettoppsett. Rett heller den eine innstillinga som er feil.",
      },
      {
        id: "r4",
        title: "Meld frå til drift om at DNS-tenaren til skulen er nede for elevane",
        description:
          "Eskaler saka til 2. linje og be Maren bruke mobilen til drift har retta DNS-tenaren.",
        isOptimal: false,
        feedback:
          "PC-en spør ikkje DNS-tenaren til skulen i det heile, men `192.0.2.99`. Mobilen på same nett verkar fint.",
      },
    ],
  },
  {
    id: "INC-2044",
    title: "Eksternt skrivebord (RDP) til labb-PC blir blokkert",
    category: "Nettverk",
    priority: "Normal",
    slaMinutes: 35,
    requesterName: "Henrik Bakke",
    requesterRole: "Faglærar, IKT-labb",
    device: "LAB-PC-07 (Windows 11 Pro, kabelnett)",
    reportedAt: "08:32",
    initialMessage:
      "Eg prøver å kople til `LAB-PC-07` med Eksternt skrivebord (RDP) frå kontoret mitt for å klargjere eit VM-oppsett, men får berre tidsavbrot. Maskina står på inne på labben.",
    kbArticleId: "KB-104",
    dialogueOptions: [
      {
        id: "d1",
        label: "Nettverkstest – ping og RDP mot andre labb-PC-ar",
        agentMessage:
          "Hei Henrik! Får du pinga `LAB-PC-07` frå kontor-PC-en din, og verkar RDP til `LAB-PC-06` ved sidan av?",
        userReply:
          "Ja, `LAB-PC-06` verkar med RDP med ein gong! `LAB-PC-07` svarar også på ping, så ho er på nett, berre RDP nektar å svare.",
        helpful: true,
        feedback: "God isolering: Nettverket og RDP frå klienten verkar, så blokkeringa ligg lokalt på `LAB-PC-07`.",
      },
      {
        id: "d2",
        label: "Historikk – omstart eller endringar på LAB-PC-07",
        agentMessage:
          "Har `LAB-PC-07` vore fråkopla nettet eller fått ny installasjon nyleg?",
        userReply:
          "Elevane hadde ei nettverksøving på ho i går og drog ut nettverkskabelen eit par gonger før ho vart kopla tilbake på skulenettet.",
        helpful: true,
        feedback: "Nyttig kontekst: Re-tilkopling kan få Windows NLA til å setje profilen feil til `Public`.",
      },
      {
        id: "d3",
        label: "Maskinvare – sjekk om skjermen på LAB-PC-07 er på",
        agentMessage: "Står straumknappen på skjermen til LAB-PC-07 på?",
        userReply: "Skjermen står i kvilemodus, men RDP treng jo ikkje fysisk skjerm.",
        helpful: false,
        feedback: "Brukaren har rett: om skjermen er på, har ikkje noko å seie for RDP.",
      },
    ],
    diagnosticTools: [
      {
        id: "t1",
        command: "Invoke-Command LAB-PC-07 { Get-NetConnectionProfile | Select-Object InterfaceAlias, NetworkCategory }",
        title: "Sjekk Windows-nettverksprofil på LAB-PC-07",
        category: "Nettverk",
        output: `InterfaceAlias  NetworkCategory
--------------  ---------------
Ethernet        Public`,
        keyFinding: true,
        summaryHint: "Nettverkskortet står i profilen `Public`, som blokkerer innkommande RDP.",
      },
      {
        id: "t2",
        command: "Invoke-Command LAB-PC-07 { Get-Service TermService; Get-NetTCPConnection -LocalPort 3389 -State Listen }",
        title: "Kontroller RDP-tenesta og lytteport 3389",
        category: "System",
        output: `Status   Name         DisplayName
------   ----         -----------
Running  TermService  Remote Desktop Services

LocalAddress  LocalPort  State
0.0.0.0       3389       Listen`,
        keyFinding: true,
        summaryHint: "RDP-tenesta køyrer og lyttar på port 3389 — blokkeringa kjem frå brannmurprofilen.",
      },
      {
        id: "t3",
        command: "Invoke-Command LAB-PC-07 { Get-NetFirewallRule -DisplayGroup 'Remote Desktop' | Select-Object DisplayName, Enabled, Profile }",
        title: "Inspiser brannmurreglar for Remote Desktop",
        category: "Tryggleik",
        output: `DisplayName                              Enabled  Profile
-----------                              -------  -------
Remote Desktop - User Mode (TCP-In)      True     Domain, Private
Remote Desktop - User Mode (UDP-In)      True     Domain, Private`,
        keyFinding: true,
        summaryHint: "RDP-reglane gjeld berre for `Domain` og `Private`, ikkje `Public`.",
      },
    ],
    resolutionOptions: [
      {
        id: "r1",
        title: "Endre nettverksprofilen til Private med `Set-NetConnectionProfile`",
        description:
          "Køyr `Set-NetConnectionProfile -InterfaceAlias Ethernet -NetworkCategory Private` på `LAB-PC-07`.",
        isOptimal: true,
        feedback:
          "Heilt rett! Då gjeld brannmurreglane for RDP att, utan at du har opna noko nytt i brannmuren.",
      },
      {
        id: "r2",
        title: "Slå av Windows-brannmuren på `LAB-PC-07` medan Henrik arbeider",
        description:
          "Køyr `Set-NetFirewallProfile -All -Enabled False` og slå brannmuren på att når oppsettet er ferdig.",
        isOptimal: false,
        feedback:
          "RDP ville verka, men maskina står heilt open, og slikt blir ofte gløymt. Feilen er profilen, ikkje brannmuren.",
      },
      {
        id: "r3",
        title: "Utvid RDP-regelen i brannmuren så han òg gjeld for profilen Public",
        description:
          "Endre «Remote Desktop - User Mode» til å gjelde alle profilar, så spelar det inga rolle kva nettet heiter.",
        isOptimal: false,
        feedback:
          "Då er RDP open også når maskina er på eit usikkert nett. Rett heller profilen, som er sett feil.",
      },
      {
        id: "r4",
        title: "Start RDP-tenesta på nytt og slå Eksternt skrivebord av og på",
        description:
          "Køyr `Restart-Service TermService` på `LAB-PC-07` og sjekk innstillinga for Eksternt skrivebord.",
        isOptimal: false,
        feedback:
          "Tenesta køyrer og lyttar alt på port 3389. Trafikken blir stoppa før han når fram til tenesta.",
      },
    ],
  },
  {
    id: "INC-2045",
    title: "Tilsett får «Kontoen er låst» kvar morgon",
    category: "Identitet",
    priority: "Normal",
    slaMinutes: 35,
    requesterName: "Siri Haugen",
    requesterRole: "Avdelingsleiar",
    device: "STORD-ADM-003 (Windows 11) + privat mobil",
    reportedAt: "08:38",
    initialMessage:
      "Eg kjem ikkje inn på PC-en min i dag heller! Kvar morgon står det «Kontoen det blir referert til, er for tida låst». Eg bytta passord på måndag fordi systemet bad om det, og etterpå blir eg berre stengt ute!",
    kbArticleId: "KB-105",
    dialogueOptions: [
      {
        id: "d1",
        label: "Einingar – kvar er gammalt passord lagra?",
        agentMessage:
          "Hei Siri! Etter at du bytta passord på måndag – har du oppdatert det nye passordet på mobilen, iPad-en eller heime-PC-en også?",
        userReply:
          "Oj… eg gløymde heilt jobb-e-posten i Mail-appen på iPhonen min! Han står berre og hentar e-post i bakgrunnen kvar gong eg får Wi-Fi.",
        helpful: true,
        feedback: "Avslørande! E-postklientar på mobil med gamalt passord er ei klassisk årsak til at kontoen blir låst.",
      },
      {
        id: "d2",
        label: "Tastatur – feiltasting av nytt passord",
        agentMessage: "Kan Caps Lock ha stått på då du logga inn i dag tidleg?",
        userReply:
          "Nei, eg skreiv rett på første forsøk, men fekk «Kontoen er låst» med éin gong før eg fekk prøve igjen.",
        helpful: true,
        feedback: "Stadfestar at låsinga skjer før brukaren i det heile prøver å logge på PC-en.",
      },
      {
        id: "d3",
        label: "Programvare – versjon av Outlook",
        agentMessage: "Kva versjon av Outlook har du på PC-en din?",
        userReply: "Det veit eg ikkje. Eg får jo ikkje eingong logga inn på Windows!",
        helpful: false,
        feedback: "Lite gjennomtenkt når brukaren sit fast på innloggingsskjermen.",
      },
    ],
    diagnosticTools: [
      {
        id: "t1",
        command: "Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4740} -MaxEvents 2 | Format-List",
        title: "Sjekk Event ID 4740 (Account Lockout) på domenekontrollar",
        category: "Identitet",
        output: `TimeCreated : 03.12.2026 08:31:12
Id          : 4740
Message     : A user account was locked out.
              Account Name:          siri.haugen
              Caller Computer Name:  EXCH01   (e-post frå mobil)

TimeCreated : 02.12.2026 08:12:44
Id          : 4740
Message     : A user account was locked out.
              Account Name:          siri.haugen
              Caller Computer Name:  STORD-ADM-003`,
        keyFinding: true,
        summaryHint: "Låsinga kjem både frå e-posttenaren `EXCH01` (mobilen) og frå `STORD-ADM-003` (PC-en).",
      },
      {
        id: "t2",
        command: "Get-ADUser siri.haugen -Properties LockedOut, BadPwdCount, PasswordLastSet",
        title: "Kontroller AD-kontostatus",
        category: "Identitet",
        output: `SamAccountName  : siri.haugen
LockedOut       : True
BadPwdCount     : 5
PasswordLastSet : 30.11.2026 14:22:09`,
        keyFinding: true,
        summaryHint: "Passordet vart bytta måndag, og 5 feila forsøk frå bakgrunnsklientar har låst kontoen.",
      },
      {
        id: "t3",
        command: "cmdkey /list   (køyrt på PC-en til Siri, i hennar økt)",
        title: "Sjekk lagra legitimasjon i Windows Credential Manager",
        category: "Identitet",
        output: `Target: MicrosoftOffice16_Data:SSPI:siri.haugen@stord.vgs.no
Type: Generic  User: siri.haugen@stord.vgs.no (Saved: 14.08.2026)

Target: Domain:target=filesrv01
Type: Domain Password  User: STORD\\siri.haugen (Saved: 14.08.2026)`,
        keyFinding: true,
        summaryHint: "PC-en har gamle passord lagra frå august, i det Windows kallar Credential Manager.",
      },
    ],
    resolutionOptions: [
      {
        id: "r1",
        title: "Fjern gamle passord på PC og mobil, og lås så opp kontoen i AD",
        description:
          "Oppdater Mail-appen, slett gamle oppføringar på PC-en og køyr `Unlock-ADAccount`.",
        isOptimal: true,
        feedback:
          "Heilt rett! Du fjerna begge kjeldene til dei feila innloggingane, så kontoen ikkje låser seg att i morgon.",
      },
      {
        id: "r2",
        title: "Lås opp kontoen i AD og be Siri ringje att om det skjer på nytt",
        description:
          "Køyr `Unlock-ADAccount siri.haugen`, stadfest at ho kjem inn på PC-en, og lukk saka som løyst.",
        isOptimal: false,
        feedback:
          "Kontoen låser seg fort att, for mobilen og PC-en sender framleis det gamle passordet.",
      },
      {
        id: "r3",
        title: "Gi Siri eit nytt mellombels passord og krev at ho byter ved innlogging",
        description:
          "Nullstill passordet i AD, lås opp kontoen og be Siri velje eit nytt passord når ho loggar på.",
        isOptimal: false,
        feedback:
          "Endå eit nytt passord gjer det berre verre. Mobilen har framleis eit gammalt og låser kontoen på nytt.",
      },
      {
        id: "r4",
        title: "Hev grensa for kontolåsing i domenet frå 5 til 50 feila forsøk",
        description:
          "Endre lockout-policyen i Default Domain Policy, så bakgrunnsforsøka ikkje rekk å låse kontoen.",
        isOptimal: false,
        feedback:
          "Då er det lettare å gjette passord for alle kontoane i domenet, og dei gamle passorda ligg framleis att.",
      },
    ],
  },
  {
    id: "INC-2046",
    title: "Mistenkeleg e-post om «IT-kontoen din går ut kl. 15»",
    category: "Tryggleik",
    priority: "Kritisk",
    slaMinutes: 15,
    requesterName: "Knut Eide",
    requesterRole: "Lærar, språk",
    device: "Outlook på web / STORD-LAR-022",
    reportedAt: "08:44",
    initialMessage:
      "Hei IT! Eg fekk ein e-post som seier «SKULE-IT: Kontoen din blir sletta kl. 15:00 i dag med mindre du stadfestar passordet ditt her». Bør eg klikke på lenkja og logge inn før timen min?",
    kbArticleId: "KB-106",
    dialogueOptions: [
      {
        id: "d1",
        label: "Skadeomfang – klikka på lenkje eller skrive inn passord?",
        agentMessage:
          "Hei Knut! Ikkje klikk på lenkja! Kan du bekrefte om du har opna ho eller skrive inn brukarnamn/passord nokon stad?",
        userReply:
          "Nei, eg har ikkje klikka endå – eg synest teksten såg litt rar ut og tok kontakt med dykk først.",
        helpful: true,
        feedback: "Godt spurt! Å avklare om brukaren har klikka avgjer om kontoen er kompromittert.",
      },
      {
        id: "d2",
        label: "Avsendar – eksakt e-postadresse og domene",
        agentMessage:
          "Kan du halde musepeikaren over avsendaren og lese opp heile e-postadressa bak visningsnamnet?",
        userReply:
          "Det står «IT-Support Stord» først, men sjølve adressa er `helpdesk@stord-skule-verifisering.xyz`.",
        helpful: true,
        feedback: "Typisk spoofing-teikn: eksternt og ukjent `.xyz`-domene.",
      },
      {
        id: "d3",
        label: "Test på mobil – opne lenkja på telefonen",
        agentMessage: "Prøv å opne lenkja i Safari på mobilen og send eit skjermbilete.",
        userReply: "Er det verkeleg trygt å opne ho på mobilen?",
        helpful: false,
        feedback: "Aldri be brukarar klikke på mistenkelege phishing-lenkjer – verken på PC eller mobil!",
      },
    ],
    diagnosticTools: [
      {
        id: "t1",
        command: "Outlook på nettet → meldinga → Vis meldingskjelde (meldingshovud)",
        title: "Les avsendar, Reply-To og SPF/DKIM i meldingshovudet",
        category: "Tryggleik",
        output: `From: "IT-Support Stord" <helpdesk@stord-skule-verifisering.xyz>
Reply-To: svar@innsamling.example
Authentication-Results: spf=fail (sender IP is 203.0.113.44);
  dkim=none; dmarc=fail

Lenkje i teksten: hxxps://login-stord-vgs.verify-id[.]xyz/oauth`,
        keyFinding: true,
        summaryHint: "Klar phishing-kampanje: SPF/DMARC feilar, eksternt `.xyz`-domene og falsk innloggingsside.",
      },
      {
        id: "t2",
        command: "Microsoft Defender → E-post og samarbeid → Explorer → avsendardomene",
        title: "Sjekk om fleire tilsette eller elevar fekk same e-posten",
        category: "Tryggleik",
        output: `Mottakarar      : 14
I karantene     : 11
Levert i innboks: 3
Klikk på lenkja : 0`,
        keyFinding: true,
        summaryHint: "3 brukarar fekk e-posten i innboksen, men ingen har klikka enno.",
      },
      {
        id: "t3",
        command: "Microsoft Entra → Brukarar → Knut Eide → Påloggingsloggar (siste 24 timar)",
        title: "Kontroller siste innloggingar for brukaren",
        category: "Identitet",
        output: `03.12.2026 08:05  IP: 198.51.100.20 (skulenettet)  App: Microsoft 365  Status: Vellykka`,
        keyFinding: false,
        summaryHint: "Ingen uvanlege innloggingar frå framande IP-adresser.",
      },
    ],
    resolutionOptions: [
      {
        id: "r1",
        title: "Stadfest at det er phishing, blokker avsendaren og fjern e-posten hos alle",
        description:
          "Be Knut rapportere meldinga, blokker domenet og fjern dei tre kopiane som er leverte.",
        isOptimal: true,
        feedback:
          "Svært god tryggleikshandtering! Du verna Knut, sjekka at ingen hadde klikka, og rydda opp for resten av skulen.",
      },
      {
        id: "r2",
        title: "Be Knut slette e-posten, og lukk saka sidan han ikkje har klikka",
        description:
          "Ros Knut for at han spurde først, be han slette meldinga og noter at kontoen hans ikkje er råka.",
        isOptimal: false,
        feedback:
          "Knut er trygg, men to andre har same e-post i innboksen. Avsendaren må blokkerast og meldingane fjernast.",
      },
      {
        id: "r3",
        title: "Byt passord og logg ut alle økter for Knut, og lukk så saka",
        description:
          "Nullstill passordet hans, avslutt aktive økter i Microsoft 365 og be han logge inn på nytt.",
        isOptimal: false,
        feedback:
          "Rett om han hadde gitt frå seg passordet. Det har han ikkje, og dei andre mottakarane er framleis utsette.",
      },
      {
        id: "r4",
        title: "Send e-posten vidare til alle tilsette, så dei veit korleis han ser ut",
        description:
          "Vidaresend meldinga til heile skulen med ei åtvaring øvst om at ingen må klikke på lenkja.",
        isOptimal: false,
        feedback:
          "Då spreier du sjølv ei lenkje som er farleg. Bruk skjermbilete i åtvaringa, og fjern originalen frå innboksane.",
      },
    ],
  },
  {
    id: "INC-2047",
    title: "Berbar PC er ekstremt treg og Windows-oppdatering feilar",
    category: "System",
    priority: "Normal",
    slaMinutes: 35,
    requesterName: "Thea Vik",
    requesterRole: "Elev, Vg2 Mediedesign",
    device: "STORD-ELV-104 (Windows 11, 256 GB SSD)",
    reportedAt: "08:49",
    initialMessage:
      "PC-en min er så treg at det tek tre minutt berre å opne nettlesaren, og kvar gong eg prøver å køyre Windows Update kjem det ei feilmelding. Vifta går nesten ikkje, men alt hakkar.",
    kbArticleId: "KB-107",
    dialogueOptions: [
      {
        id: "d1",
        label: "Lagring – varsel om lite plass på C:",
        agentMessage:
          "Hei Thea! Kjem det opp varsel om lite ledig plass, eller har du mange videofiler og nedlastingar lagra lokalt på PC-en?",
        userReply:
          "Ja, i Filutforskaren er stripa under C: knallraud! Eg har filma masse til eit medieprosjekt og lasta ned store zip-filer i Nedlastingar.",
        helpful: true,
        feedback: "Treffande spørsmål som straks peikar mot full systemdisk.",
      },
      {
        id: "d2",
        label: "Feilmelding – eksakt feilkode i Windows Update",
        agentMessage: "Står det eit nummer eller ein tekst under Windows Update når ho feilar?",
        userReply:
          "Det står «We couldn't install updates because there isn't enough free disk space» og koden `0x80070070`.",
        helpful: true,
        feedback: "Feilkode `0x80070070` stadfestar `ERROR_DISK_FULL`.",
      },
      {
        id: "d3",
        label: "Tilbehør – bruk av trådlause høyretelefonar",
        agentMessage: "Er Bluetooth på med høyretelefonar kopla til?",
        userReply: "Ja, men dei verkar heilt fint.",
        helpful: false,
        feedback: "Ikkje knytt til Windows Update-feilen.",
      },
    ],
    diagnosticTools: [
      {
        id: "t1",
        command: "Get-PSDrive C | Select-Object Name, @{N='UsedGB';E={[math]::Round($_.Used/1GB,1)}}, @{N='FreeGB';E={[math]::Round($_.Free/1GB,2)}}",
        title: "Kontroller ledig plass på systemdisk C:",
        category: "System",
        output: `Name UsedGB FreeGB
---- ------ ------
C     237.4   0.38`,
        keyFinding: true,
        summaryHint: "Berre `0.38 GB` (ca. 390 MB) ledig på `C:` – kritisk full disk!",
      },
      {
        id: "t2",
        command: "Innstillingar → System → Lagring → Vis fleire kategoriar",
        title: "Finn kva som tek mest plass på C:",
        category: "System",
        output: `Path                                      SizeGB
----                                      ------
C:\\Users\\theavik\\Downloads               48.2 GB (gamle .zip / råvideo)
C:\\Windows\\SoftwareDistribution\\Download  11.4 GB (gamal update-cache)
C:\\Users\\theavik\\AppData\\Local\\Temp      9.7 GB`,
        keyFinding: true,
        summaryHint: "Nesten 70 GB kan frigjerast ved opprydding i cache/temp og flytting av store nedlastingar.",
      },
      {
        id: "t3",
        command: "Get-CimInstance Win32_Processor | Select-Object LoadPercentage",
        title: "Sjekk CPU-last",
        category: "Maskinvare",
        output: `LoadPercentage
--------------
18`,
        keyFinding: false,
        summaryHint: "CPU-last er normal; flaskehalsen er disklagring/sideveksling.",
      },
    ],
    resolutionOptions: [
      {
        id: "r1",
        title: "Rydd i store filer saman med Thea, og køyr så Windows Update på nytt",
        description:
          "Køyr Lagringssensor og flytt videofilene ho vil ta vare på til OneDrive før du oppdaterer.",
        isOptimal: true,
        feedback:
          "Heilt rett! Du løyser både den trege PC-en og Windows Update, utan å slette noko arbeid.",
      },
      {
        id: "r2",
        title: "Tøm `Downloads`-mappa på PC-en, sidan det er ho som tek mest plass",
        description:
          "Slett dei 48 GB-ane i Nedlastingar med ein gong, og køyr Windows Update når det er plass på disken.",
        isOptimal: false,
        feedback:
          "Der ligg råvideoen til medieprosjektet til Thea. Slett aldri brukarfiler utan å avtale det først.",
      },
      {
        id: "r3",
        title: "Nullstill Windows Update og last ned oppdateringane på nytt",
        description:
          "Stopp `wuauserv`, slett innhaldet i `SoftwareDistribution`, start tenesta att og søk etter oppdateringar.",
        isOptimal: false,
        feedback:
          "Det frigjer litt over 11 GB, men disken er snart full att. Rydd i dei store filene saman med Thea.",
      },
      {
        id: "r4",
        title: "Tilbakestill Windows på PC-en og vel «Behald filene mine»",
        description:
          "Start tilbakestilling frå Innstillingar, så forsvinn gamle program og Windows blir raskare att.",
        isOptimal: false,
        feedback:
          "For drastisk. Alle program må installerast på nytt, og dei store videofilene ligg framleis på disken.",
      },
    ],
  },
  {
    id: "INC-2048",
    title: "Ekstern skjerm på USB-C-dokk gir ikkje bilete, berre lading",
    category: "Maskinvare",
    priority: "Normal",
    slaMinutes: 35,
    requesterName: "Joakim Hauge",
    requesterRole: "Lærar, naturfag",
    device: "Lenovo ThinkPad L14 + Dell USB-C-dokk på rom 204",
    reportedAt: "08:55",
    initialMessage:
      "Eg har plugga PC-en min inn i USB-C-dokken på kateteret i rom 204. PC-en viser at han ladar, og musa som står i dokken verkar, men storskjermen/ekstern skjerm seier «No signal».",
    kbArticleId: "KB-108",
    dialogueOptions: [
      {
        id: "d1",
        label: "Kabel – original dokk-kabel eller eigen USB-C-kabel?",
        agentMessage:
          "Hei Joakim! Er dokken kopla til med den tjukke originale USB-C-kabelen frå dokken, eller ein annan USB-C-kabel du hadde i veska?",
        userReply:
          "Aha! Eg fann ikkje den andre enden i farten, så eg tok den kvite mobil-ladekabelen min og kopla mellom dokken og PC-en.",
        helpful: true,
        feedback: "Klassisk! Ein rein mobil-ladekabel manglar ofte leiarane som biletet går gjennom (DisplayPort Alt Mode).",
      },
      {
        id: "d2",
        label: "Portval – kva USB-C-port på ThinkPad-en blir brukt?",
        agentMessage:
          "Har ThinkPad-en din to USB-C-portar ved sidan av kvarandre, og kva symbol står ved porten du brukte?",
        userReply:
          "Ja, det er to! Eg sette han i den bakerste med eit lite batterisymbol, ikkje den ved sida av med lyn-/skjermsymbol.",
        helpful: true,
        feedback: "Svært god sjekk! På fleire modellar er ikkje alle portar eller kablar like for video/Thunderbolt.",
      },
      {
        id: "d3",
        label: "Skjerm – kor gammal er han?",
        agentMessage: "Veit du kor gammal skjermen på rom 204 er?",
        userReply: "Nei, men han verka fint i går. No står det berre «No HDMI/DP Signal».",
        helpful: false,
        feedback: "Lite å hente: Skjermen lever og seier sjølv at signalet manglar. Spør heller om kabel og port.",
      },
    ],
    diagnosticTools: [
      {
        id: "t1",
        command: "Get-CimInstance -Namespace root\\wmi -ClassName WmiMonitorID | Select-Object InstanceName",
        title: "Sjekk kva skjermar Windows detekterer",
        category: "Maskinvare",
        output: `InstanceName
------------
DISPLAY\\LEN40A9\\4&1b22c1a&0&UID8388688_0   (Intern laptop-skjerm)
(Ingen ekstern skjerm oppdaga via dokk)`,
        keyFinding: true,
        summaryHint: "Windows ser ikkje noko videosignal over USB-C-sambandet.",
      },
      {
        id: "t2",
        command: "Get-PnpDevice -Class USB | Where-Object {$_.FriendlyName -match 'Billboard|Hub|Dock'}",
        title: "Kontroller USB-C Alt Mode / Billboard-status",
        category: "Maskinvare",
        output: `Status  FriendlyName
------  ------------
OK      Billboard Device
OK      Generic USB Hub
OK      USB Input Device (Mouse)`,
        keyFinding: true,
        summaryHint: "«Billboard Device» er måten USB-C seier frå på når PC og dokk ikkje blir samde om å sende bilete (DisplayPort Alt Mode). Berre straum og USB 2.0 verkar.",
      },
      {
        id: "t3",
        command: "Get-CimInstance Win32_VideoController | Select-Object Name, DriverVersion, Status",
        title: "Kontroller grafikkdrivar på PC-en",
        category: "Maskinvare",
        output: `Name                     DriverVersion   Status
----                     -------------   ------
Intel Iris Xe Graphics   31.0.101.5333   OK`,
        keyFinding: false,
        summaryHint: "Grafikkdrivaren er i orden.",
      },
    ],
    resolutionOptions: [
      {
        id: "r1",
        title: "Byt til dokk-kabelen og bruk USB-C-porten med lyn- eller skjermsymbol",
        description:
          "Set den originale kabelen i rett port på PC-en, og vel «Utvid» med `Win + P` når skjermen dukkar opp.",
        isOptimal: true,
        feedback:
          "Heilt rett! Både kabelen og porten var feil. Ladekabelen har straum og USB 2.0, men ikkje leiarar for bilete.",
      },
      {
        id: "r2",
        title: "Installer siste Intel-grafikkdrivar og fastvare til dokken, og start om att",
        description:
          "Hent drivarar frå Lenovo og Dell, installer begge og prøv same tilkopling ein gong til etter omstart.",
        isOptimal: false,
        feedback:
          "Drivaren er i orden. Ladekabelen kan ikkje overføre bilete, uansett kva drivar du installerer.",
      },
      {
        id: "r3",
        title: "Behald ladekabelen, men flytt han til den andre USB-C-porten på PC-en",
        description:
          "Be Joakim bruke porten med lyn-symbolet i staden, sidan den porten støttar ekstern skjerm.",
        isOptimal: false,
        feedback:
          "Halvvegs: porten blir rett, men mobil-ladekabelen manglar framleis leiarane som biletet går gjennom.",
      },
      {
        id: "r4",
        title: "Byt ut dokken på rom 204, sidan han ikkje sender bilete vidare",
        description:
          "Hent ein ny dokk frå lageret, kopla om skjerm og mus, og send den gamle inn på garanti.",
        isOptimal: false,
        feedback:
          "Dokken er truleg heilt fin. Test alltid med rett kabel og rett port før du byter utstyr.",
      },
    ],
  },
];
