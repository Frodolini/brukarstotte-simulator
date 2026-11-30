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
        command: "Get-AudioDevice -List | Select-Object Type, Default, Name",
        title: "Sjekk standard lyd- og mikrofoneining i Windows",
        category: "Maskinvare",
        output: `Type       Default  Name
----       -------  ----
Playback   True     DELL P2723D (NVIDIA High Definition Audio / HDMI)
Playback   False    Jabra Evolve2 40 (USB Headset)
Recording  True     Microphone Array (Realtek, lokk lukka)
Recording  False    Jabra Evolve2 40 (USB Headset)`,
        keyFinding: true,
        summaryHint:
          "Windows har skifta standard lydutgang til HDMI-skjermen (`DELL P2723D`) utan høgtalar, og mikrofon står på innebygd array i staden for Jabra-hovudsettet.",
      },
      {
        id: "t2",
        command: "Get-TeamsAudioSettings -User sofie.lind",
        title: "Kontroller vald høgtalar og mikrofon i Teams",
        category: "System",
        output: `SpeakerDevice    : System Default (DELL P2723D HDMI)
MicrophoneDevice : System Default (Realtek Microphone Array)
TestCallStatus   : Ready`,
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
        title: "Vel `Jabra Evolve2 40` som standard lyd og mikrofon i Windows/Teams og køyr eit testanrop",
        description:
          "Byt standard avspeling og innspeling frå HDMI-skjermen tilbake til `Jabra Evolve2 40` i Windows og Teams-innstillingane, og stadfest med brukaren.",
        isOptimal: true,
        feedback:
          "Flott jobba på øvingssaka! Dette er akkurat arbeidsflyten du skal bruke på dei 8 neste sakene òg.",
      },
      {
        id: "r2",
        title: "Reinstaller Microsoft Teams og slett Office-profilen til brukaren",
        description: "Avinstaller Teams og set opp alt på nytt før møtet.",
        isOptimal: false,
        feedback: "Altfor tregt og unødvendig når det berre er feil lydenheit som er vald.",
      },
      {
        id: "r3",
        title: "Trekk ut HDMI-kabelen så brukaren ikkje får vist bilete i møterommet",
        description: "Fjern HDMI-tilkoplinga utan å endre lydval.",
        isOptimal: false,
        feedback: "Ikkje ei god løysing: då mistar ho storskjermen i møtet.",
      },
      {
        id: "r4",
        title: "Bestill nytt hovudsett fordi Jabra-eininga truleg er øydelagd",
        description: "Opprett garantiordre på nytt USB-hovudsett.",
        isOptimal: false,
        feedback: "Feil: Hovudsettet verkar fint, det var berre ikkje vald som standardeining.",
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
        title: "Restart Print Spooler og legg til WSD-skrivar på nytt",
        description: "Stopp og start `Spooler`, slett skrivaren og søk han opp automatisk via WSD.",
        isOptimal: false,
        feedback: "Midlertidig lappverk: WSD kan bryte saman att neste gong skrivaren får ny IP frå DHCP.",
      },
      {
        id: "r2",
        title: "Lag DHCP-reservasjon og byt til Standard TCP/IP-port med fast IP",
        description:
          "Reserver fast IP (`10.20.30.85`) på MAC-adressa i DHCP, og konfigurer skrivaren med Standard TCP/IP-port i staden for WSD.",
        isOptimal: true,
        feedback:
          "Helt rett! Med DHCP-reservasjon og Standard TCP/IP-port held skrivaren stabil adresse også etter straumbrot og omstartar.",
      },
      {
        id: "r3",
        title: "Deaktiver Windows Defender Firewall på lærar-PC-ane",
        description: "Slå av brannmuren slik at WSD-pakkar ikkje blir stoppa.",
        isOptimal: false,
        feedback: "Farleg og feil: Brannmuren var ikkje årsaka, og å slå han av svekkjer tryggleiken.",
      },
      {
        id: "r4",
        title: "Installer ny skjerm- og brikkesettdrivar på PC-en til Ingrid",
        description: "Køyr drivaroppdatering på klienten og be henne starte om.",
        isOptimal: false,
        feedback: "Ikkje relevant: Problemet gjeld fleire brukarar og ligg i IP-/portoppsettet til skrivaren.",
      },
    ],
  },
  {
    id: "INC-2042",
    title: "Elev får ikkje utskrift på Follow-Me-skrivaren frå eigen bærbar PC",
    category: "Utskrift",
    priority: "Normal",
    slaMinutes: 30,
    requesterName: "Ola Nordmann",
    requesterRole: "Elev, Vg2 IM",
    device: "Privat bærbar (BYOD, Windows 11) → Follow-Me-kø",
    reportedAt: "08:19",
    initialMessage:
      "Hei! Eg prøver å skrive ut ei oppgåve frå min eigen bærbare PC til Follow-Me-skrivaren i gangen. Det ser ut som det blir sendt på PC-en, men når eg legg elevkortet på lesaren står det berre «Ingen dokument i kø».",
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
        command: "PaperCut-Admin: Get-PrintQueueJobs -Printer 'FollowMe-Skule' | Select-Object -Last 3",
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
        command: "PaperCut-Admin: Get-UserCardMapping -User 'ola.nordmann@skule.no'",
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
        title: "Fjern manuell IP-skrivar og konfigurer Mobility Print med skule-UPN",
        description:
          "Avinstaller rå IP-kø på BYOD-PC-en, installer skulen sin Mobility Print-klient og logg inn med `ola.nordmann@skule.no` slik at jobbane blir merkte med rett UPN.",
        isOptimal: true,
        feedback:
          "Rett løysing! Mobility Print / autentisert klient knyter utskriftsjobben til skulekontoen uansett kva lokalt brukarnamn elev-PC-en har.",
      },
      {
        id: "r2",
        title: "Bestill nytt elevkort fordi RFID-brikka er defekt",
        description: "Send eleven til resepsjonen for nytt adgangskort.",
        isOptimal: false,
        feedback: "Feil: Kortet loggar eleven inn på skrivaren; det er jobben frå PC-en som har feil brukarnamn.",
      },
      {
        id: "r3",
        title: "Gi lokal brukarkonto «ola» domeneadministrator-rettar",
        description: "Opprett ein eigen AD-adminbrukar kalla `ola`.",
        isOptimal: false,
        feedback: "Alvorleg tryggleiksbrot og heilt feil bruk av tilgangar.",
      },
      {
        id: "r4",
        title: "Deaktiver Follow-Me og la elevar skrive ut direkte utan kort",
        description: "Skru av autentisering på alle skuleskrivarar.",
        isOptimal: false,
        feedback: "Ikkje akseptabelt: Går ut over personvern, kostnadskontroll og skulens tryggingskrav.",
      },
    ],
  },
  {
    id: "INC-2043",
    title: "«Internett verkar ikkje» på éin PC etter skifte av Wi-Fi/DNS",
    category: "Nettverk",
    priority: "Høg",
    slaMinutes: 20,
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
        label: "Skjerm – bakgrunnsbilete og oppløysing",
        agentMessage: "Kva skjermoppløysing står PC-en din på?",
        userReply: "1920x1080, trur eg? Kvifor spør du om det?",
        helpful: false,
        feedback: "Urelevant for nettverksfeil og tek unødvendig tid.",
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
          "Fjern statisk DNS på Wi-Fi-adapteret slik at skulen sin DHCP tildeler rett DNS-tenar, og tøm DNS-mellomlageret.",
        isOptimal: true,
        feedback:
          "Helt rett! Du skilde mellom lag-3-ruting (`ping 1.1.1.1`) og namneoppslag (`nslookup`), fann statisk feil-DNS og retta rotårsaka.",
      },
      {
        id: "r2",
        title: "Tilbakestill heile Windows og slett alle filer på PC-en",
        description: "Køyr full fabrikktilbakestilling av Windows 11.",
        isOptimal: false,
        feedback: "Altfor drastisk for ei enkel DNS-innstilling som tek 30 sekund å rette.",
      },
      {
        id: "r3",
        title: "Byt ut det trådlause nettverkskortet på hovudkortet",
        description: "Bestill nytt Wi-Fi-kort fordi DNS-oppslag feilar.",
        isOptimal: false,
        feedback: "Feil: `ping 1.1.1.1` viste at maskinvaren og Wi-Fi-sambandet verkar heilt fint.",
      },
      {
        id: "r4",
        title: "Start opp ruteren i skulebygget på nytt",
        description: "Kopla frå straumen på hovudswitchen for heile avdelinga.",
        isOptimal: false,
        feedback: "Unødvendig og skapar nedetid for andre når berre éin PC har feil DNS.",
      },
    ],
  },
  {
    id: "INC-2044",
    title: "Eksternt skrivebord (RDP) til labb-PC blir blokkert",
    category: "Nettverk",
    priority: "Normal",
    slaMinutes: 30,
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
          "Ja, `LAB-PC-06` fungerer med RDP med ein gong! `LAB-PC-07` svarar også på ping, så ho er på nett, berre RDP nektar å svare.",
        helpful: true,
        feedback: "God isolering: Nettverket og RDP frå klienten fungerer, så blokkeringa ligg lokalt på `LAB-PC-07`.",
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
        feedback: "Riktig observert av brukaren – skjermstatus påverkar ikkje RDP.",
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
        title: "Endre nettverksprofilen til Private/Domain med `Set-NetConnectionProfile`",
        description:
          "Køyr `Set-NetConnectionProfile -InterfaceAlias Ethernet -NetworkCategory Private` (eller forny NLA/domeneprofilen) slik at brannmurreglane for RDP trer i kraft.",
        isOptimal: true,
        feedback:
          "Spot on! Å flytte nettverksprofilen bort frå `Public` løyser RDP-blokkeringa utan å svekkje brannmuren.",
      },
      {
        id: "r2",
        title: "Slå heilt av Windows Defender Firewall på alle profilar",
        description: "Køyr `Set-NetFirewallProfile -All -Enabled False`.",
        isOptimal: false,
        feedback: "Utrygt: Å slå av brannmuren opnar alle portar og bryt tryggleiksprinsippa.",
      },
      {
        id: "r3",
        title: "Opne port 3389 globalt for Public-profilen til alle IP-adresser",
        description: "Endre brannmurregelen til å tillate RDP på `Public` nettverk.",
        isOptimal: false,
        feedback: "Ikkje god praksis: Då blir RDP også eksponert om maskina kjem på eit usikkert gjestenett.",
      },
      {
        id: "r4",
        title: "Byt nettverkskabel fordi port 3389 blir filtrert fysisk i kabelen",
        description: "Skift til ny Cat6-kabel.",
        isOptimal: false,
        feedback: "Fysiske kablar filtrerer ikkje TCP-portar, og maskina svara allereie på ping.",
      },
    ],
  },
  {
    id: "INC-2045",
    title: "Tilsett får «Kontoen er låst» kvar morgon",
    category: "Identitet",
    priority: "Kritisk",
    slaMinutes: 15,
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
        feedback: "Avslørande! E-postklientar på mobil med gamalt passord er klassisk årsak til AD-lockout.",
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
        label: "Grensesnitt – farge på Outlook-ikonet",
        agentMessage: "Ser Outlook-ikonet blått ut?",
        userReply: "Eg får jo ikkje eingong logga inn på Windows!",
        helpful: false,
        feedback: "Lite gjennomtenkt når brukaren sit fast på innloggingsskjermen.",
      },
    ],
    diagnosticTools: [
      {
        id: "t1",
        command: "Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4740} -MaxEvents 2",
        title: "Sjekk Event ID 4740 (Account Lockout) på domenekontrollar",
        category: "Identitet",
        output: `TimeCreated : 30.11.2026 08:31:12
EventID     : 4740
TargetUser  : siri.haugen
CallerName  : EXCH-SYNC-PROXY01 (ActiveSync / Mobile Mail)

TimeCreated : 29.11.2026 08:12:44
EventID     : 4740
TargetUser  : siri.haugen
CallerName  : STORD-ADM-003`,
        keyFinding: true,
        summaryHint: "Låsinga kjem frå både Exchange ActiveSync (mobil) og gamle lagra data på `STORD-ADM-003`.",
      },
      {
        id: "t2",
        command: "Get-ADUser siri.haugen -Properties LockedOut, BadPwdCount, PasswordLastSet",
        title: "Kontroller AD-kontostatus",
        category: "Identitet",
        output: `SamAccountName  : siri.haugen
LockedOut       : True
BadPwdCount     : 5
PasswordLastSet : 27.11.2026 14:22:09`,
        keyFinding: true,
        summaryHint: "Passordet vart bytta måndag, og 5 feila forsøk frå bakgrunnsklientar har låst kontoen.",
      },
      {
        id: "t3",
        command: "Invoke-Command STORD-ADM-003 { cmdkey /list }",
        title: "Sjekk lagra legitimasjon i Windows Credential Manager",
        category: "Identitet",
        output: `Target: MicrosoftOffice16_Data:SSPI:siri.haugen@stord.vgs.no
Type: Generic  User: siri.haugen@stord.vgs.no (Saved: 14.08.2026)

Target: Domain:target=\\filesrv01\felles
Type: Domain Password  User: STORD\\siri.haugen (Saved: 14.08.2026)`,
        keyFinding: true,
        summaryHint: "Utgåtte passord ligg lagra i Credential Manager frå august.",
      },
    ],
    resolutionOptions: [
      {
        id: "r1",
        title: "Lås opp AD-kontoen, slett gamle oppføringar i Credential Manager og oppdater mobil-e-post",
        description:
          "Rydd utdaterte passord i `cmdkey` på PC-en, få brukaren til å oppdatere passordet i e-postappen på mobilen, og køyr `Unlock-ADAccount siri.haugen`.",
        isOptimal: true,
        feedback:
          "Heilt optimalt! Du fjerna begge kjeldene til feila bakgrunnsinnlogging før eller samtidig med at kontoen vart opplåst.",
      },
      {
        id: "r2",
        title: "Berre lås opp kontoen i AD utan å sjekke kva som triggar låsinga",
        description: "Køyr `Unlock-ADAccount` og lukk saka.",
        isOptimal: false,
        feedback: "Kontoen vil låse seg på nytt innan få minutt fordi mobilen og Credential Manager framleis sender gamalt passord.",
      },
      {
        id: "r3",
        title: "Slå av kontolåsing (Account Lockout Threshold = 0) i heile domenet",
        description: "Deaktiver lockout-policyen i Default Domain Policy.",
        isOptimal: false,
        feedback: "Alvorleg tryggleikssvekkjing: Gjer domenet sårbart for brute-force-åtak.",
      },
      {
        id: "r4",
        title: "Slett AD-kontoen til avdelingsleiaren og opprett ny brukar",
        description: "Fjern `siri.haugen` og lag `siri.haugen2`.",
        isOptimal: false,
        feedback: "Katastrofal løysing: Øydelegg e-post, rettar og brukarprofil utan grunn.",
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
        feedback: "Førsteklasses respons! Å avklare om brukaren har klikka avgjer om kontoen er kompromittert.",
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
        command: "Get-MessageTraceDetail -Recipient knut.eide@stord.vgs.no -Subject '*går ut*'",
        title: "Analyser avsendar, Reply-To og SPF/DKIM i e-postlogg",
        category: "Tryggleik",
        output: `SenderAddress : helpdesk@stord-skule-verifisering.xyz
Reply-To      : collect88@proton.me
SPF           : Fail (IP 185.220.101.44 not authorized)
DKIM          : None
DMARC         : Fail
LinkTarget    : hxxps://login-stord-vgs.verify-id[.]xyz/oauth`,
        keyFinding: true,
        summaryHint: "Klar phishing-kampanje: SPF/DMARC feilar, eksternt `.xyz`-domene og falsk innloggingsside.",
      },
      {
        id: "t2",
        command: "Get-MailTrafficReport -SenderDomain 'stord-skule-verifisering.xyz'",
        title: "Sjekk om fleire tilsette eller elevar fekk same e-posten",
        category: "Tryggleik",
        output: `RecipientsMatched : 14 users (11 blocked by Quarantine, 3 delivered to Inbox)
ClickEvents       : 0 clicks recorded in Defender`,
        keyFinding: true,
        summaryHint: "3 brukarar fekk e-posten i innboksen, men ingen har klikka enno.",
      },
      {
        id: "t3",
        command: "Get-AzureADUserSignInLog -User knut.eide@stord.vgs.no -LastHours 24",
        title: "Kontroller siste innloggingar for brukaren",
        category: "Identitet",
        output: `2026-11-30 08:05  IP: 193.90.14.20 (Stord VGS)  App: Microsoft 365  Status: Success`,
        keyFinding: false,
        summaryHint: "Ingen uvanlege innloggingar frå framande IP-adresser.",
      },
    ],
    resolutionOptions: [
      {
        id: "r1",
        title: "Be brukaren ikkje klikke, blokker domenet/avsendaren og trekk tilbake e-posten frå dei 3 innboksane",
        description:
          "Stadfest til Knut at det er phishing, be han rapportere/slette meldinga, og blokker `stord-skule-verifisering.xyz` + fjern dei leverte kopiane i e-postvernet.",
        isOptimal: true,
        feedback:
          "Eksemplarisk tryggleikshandtering! Du verna brukaren, verifiserte 0 klikk og rydda opp for resten av skulen.",
      },
      {
        id: "r2",
        title: "Be brukaren logge inn via lenkja for sikkerheits skuld så kontoen ikkje blir sletta",
        description: "Svar at det sikkert er ei ekte melding frå fylket.",
        isOptimal: false,
        feedback: "Kritisk feil! Dette ville ha levert passordet og MFA-tokenet rett til angriparane.",
      },
      {
        id: "r3",
        title: "Be brukaren vidareformidle e-posten til alle kollegaene som åtvaring med lenkja inntakt",
        description: "Send phishing-lenkja rundt til alle lærarar.",
        isOptimal: false,
        feedback: "Risikabelt: Å sende aktiv phishing-lenkje rundt kan føre til at andre klikkar ved eit uhell.",
      },
      {
        id: "r4",
        title: "Reinstaller Outlook på PC-en til Knut",
        description: "Slett Office-pakken og legg han inn på nytt.",
        isOptimal: false,
        feedback: "Heilt irrelevant for ei ekstern phishing-melding.",
      },
    ],
  },
  {
    id: "INC-2047",
    title: "Bærbar PC er ekstremt treg og Windows-oppdatering feilar",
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
        command: "Get-FolderSizes C:\\Users\\theavik\\Downloads, C:\\Windows\\Temp, $env:LOCALAPPDATA\\Microsoft\\Teams",
        title: "Finn største plass-tjuvar på C:",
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
        title: "Rydd temp/update-cache, flytt store mediefiler til OneDrive/nettverksdisk med brukaren og køyr Windows Update på nytt",
        description:
          "Køyr Diskopprydding / Storage Sense på temp og oppdateringscache, flytt gamle prosjektfiler frå `Downloads` til OneDrive etter avtale med Thea, og køyr Windows Update når `C:` har > 20 GB ledig.",
        isOptimal: true,
        feedback:
          "Helt rett! Du løyser både ytingsproblemet og Windows Update på ein trygg måte utan å slette arbeidet til eleven.",
      },
      {
        id: "r2",
        title: "Slett heile `C:\\Users\\theavik` utan å spørje for å frigjere plass raskt",
        description: "Fjern brukarmappa med Force.",
        isOptimal: false,
        feedback: "Uforsvarleg! Då slettar du skuleoppgåver og personlege filer utan samtykke.",
      },
      {
        id: "r3",
        title: "Skru av Windows Update permanent så feilmeldinga forsvinn",
        description: "Deaktiver `wuauserv`-tenesta.",
        isOptimal: false,
        feedback: "Løyser ikkje at disken er full og etterlet PC-en utan tryggleiksoppdateringar.",
      },
      {
        id: "r4",
        title: "Byt batteriet i den bærbare PC-en",
        description: "Bestill nytt batteri for å få betre fart.",
        isOptimal: false,
        feedback: "Feil diagnose: Årsaka er manglande plass på SSD-en, ikkje batteriet.",
      },
    ],
  },
  {
    id: "INC-2048",
    title: "Ekstern skjerm på USB-C-dokk gir ikkje bilete, berre lading",
    category: "Maskinvare",
    priority: "Normal",
    slaMinutes: 25,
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
        feedback: "Klassisk! Ein rein mobil-ladekabel manglar ofte høgfartsleiarar for DisplayPort Alt Mode.",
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
        label: "Reingjering – tørke støv av skjermflata",
        agentMessage: "Kan det vere støv på sjølve skjermglaset?",
        userReply: "Nei, skjermen er rein og viser tydeleg «No HDMI/DP Signal».",
        helpful: false,
        feedback: "Irrelevant når skjermen melder manglande videosignal.",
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
OK      USB 2.0 Hub (Mobile Charge Cable detected - Alt Mode not negotiated)
OK      USB Input Device (Mouse)`,
        keyFinding: true,
        summaryHint: "Kabelen forhandlar berre USB 2.0 + straum, ikkje DisplayPort Alt Mode!",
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
        title: "Byt til godkjend USB-C-kabel med DisplayPort Alt Mode i rett port og sjekk skjerminngang",
        description:
          "Kopla frå mobil-ladekabelen, set den originale USB-C/Thunderbolt-dokk-kabelen i porten med DisplayPort/lyn-symbol på PC-en og stadfest skjermmodus (`Win + P` → Utvid).",
        isOptimal: true,
        feedback:
          "Helt rett! Du fann både feil kabeltype (USB 2.0-ladekabel utan DisplayPort Alt Mode) og feil port, og sikra stabilt bilete.",
      },
      {
        id: "r2",
        title: "Byt ut heile kateterskjermen fordi panelet er defekt",
        description: "Meld inn garanti på skjermen og ta han ned frå veggen.",
        isOptimal: false,
        feedback: "Feil: Skjermen verkar fint, han får berre ikkje videosignal gjennom ladekabelen.",
      },
      {
        id: "r3",
        title: "Nedgrader BIOS og slett Intel-grafikkdrivaren",
        description: "Avinstaller grafikkortet i Enheitsbehandling.",
        isOptimal: false,
        feedback: "Unødvendig og risikabelt når maskina berre manglar DP Alt Mode-kabel.",
      },
      {
        id: "r4",
        title: "Be læraren bruke PowerPoint utan projektor resten av året",
        description: "Lukk saka utan å skifte kabel.",
        isOptimal: false,
        feedback: "Ikkje ei løysing!",
      },
    ],
  },
];
