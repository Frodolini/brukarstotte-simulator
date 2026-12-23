import type { KbArticle } from "../types/ticket.ts";

export const KNOWLEDGE_BASE: KbArticle[] = [
  {
    id: "KB-100",
    title: "Lyd og mikrofon i Teams etter tilkopling av ekstern skjerm",
    category: "Maskinvare",
    tags: ["Teams", "lyd", "mikrofon", "HDMI", "øving"],
    summary:
      "Når ein koplar ein berbar PC til møteromsskjerm eller dokk med HDMI/DisplayPort, vel Windows ofte skjermen som standard lydeining. Då går lyden til ein skjerm som kanskje ikkje har høgtalarar.",
    symptoms: [
      "Brukaren høyrer ingenting i Teams, eller motparten høyrer ikkje brukaren.",
      "Lydikonet i Windows står ikkje på dempa, men namnet på avspelingseininga viser ein skjermmodell.",
      "Lyden verka heilt fint før PC-en vart kopla til møterommet eller storskjermen.",
    ],
    steps: [
      "Avklar om feilen gjeld både lyd ut og mikrofon, og om ein ekstern skjerm eller hovudsett nyleg vart kopla til.",
      "Sjekk kva lydeining som er vald i Windows (Innstillingar → System → Lyd) og i Teams (Innstillingar → Einingar).",
      "Set standard høgtalar og mikrofon tilbake til hovudsettet eller dei innebygde høgtalarane på PC-en.",
      "Køyr ein rask testanrop-sjekk i Teams for å stadfeste at både lyd og mikrofon verkar.",
    ],
    prevention:
      "Vis brukarar korleis dei raskt byter lydeining via høgtalarikonet på oppgåvelinja (`Win + Ctrl + V`) før møte.",
  },
  {
    id: "KB-101",
    title: "Nettverksskrivar står som «Fråkopla» etter straumbrot eller DHCP-fornying",
    category: "Utskrift",
    tags: ["skrivar", "WSD", "TCP/IP", "DHCP", "fråkopla"],
    summary:
      "Windows legg ofte til nettverksskrivarar med WSD-port (Web Services for Devices). Når skrivaren får ny IP-adresse frå DHCP etter omstart eller helg, mistar WSD-porten kontakten og skrivaren blir ståande som «Fråkopla».",
    symptoms: [
      "Skrivaren står som «Fråkopla» (Offline) i Windows, sjølv om han er påslått og tilkopla nettverket.",
      "Utskrifter blir ståande i kø utan feilmelding på skrivarskjermen.",
      "Skrivaren har ei ny IP-adresse på konfigurasjonsarket samanlikna med portinnstillinga på PC-en.",
    ],
    steps: [
      "Sjekk faktisk IP-adresse på skrivaren (nettverksmeny / konfigurasjonsark) og ping adressa frå klienten.",
      "Kontroller skrivarporten i Windows med `Get-Printer` eller Skrivareigenskapar → Portar.",
      "Opprett ein DHCP-reservasjon (eller statisk IP utanfor DHCP-skopet) for MAC-adressa til skrivaren.",
      "Bytt port på skrivaren frå WSD til ein Standard TCP/IP-port med den faste IP-adressa.",
      "Tøm eventuelle fastlåste jobbar i `Spooler` og send ei testutskrift.",
    ],
    prevention:
      "Bruk alltid Standard TCP/IP-port mot fast IP / DHCP-reservasjon på delte skuleskrivarar i staden for WSD.",
  },
  {
    id: "KB-102",
    title: "Follow-Me-utskrift frå BYOD: brukarnamn-mismatch og RFID-kort",
    category: "Utskrift",
    tags: ["Follow-Me", "BYOD", "utskrift", "UPN", "RFID", "PaperCut"],
    summary:
      "På skulen sitt Follow-Me-system (t.d. PaperCut / SafeQ) blir utskriftsjobbar knytte til brukaren sitt fulle skulebrukarnamn (UPN) eller identitet i køsystemet. Private PC-ar sender ofte det lokale Windows/macOS-brukarnamnet i staden.",
    symptoms: [
      "Brukar får ingen feilmelding på eigen PC, men ser ingen jobbar når kortet blir skanna på skrivaren.",
      "Andre brukarar kan skrive ut normalt på same Follow-Me-skrivar.",
      "Jobben ligg i utskriftskøen under eit lokalt namn som `ola` eller `Brukar` i staden for `ola.nordmann@skule.no`.",
    ],
    steps: [
      "Sjekk i administrasjonspanelet for utskriftsserveren kva brukarnamn jobben kom inn med.",
      "Kontroller om utskriftsklienten / web-opplastinga er pålogga med skulekonto (Microsoft 365 / Feide / AD-UPN).",
      "Installer eller logg inn på nytt i Mobility Print / Follow-Me-klienten med full e-post/UPN (`fornamn.etternamn@skule.no`).",
      "Om brukaren har nytt elevkort, sjekk at RFID-nummeret er kopla til rett konto i utskriftsportalen.",
    ],
    prevention:
      "Tilby Mobility Print eller web-utskrift der brukaren autentiserer seg direkte med skulekonto, og dokumenter korleis nytt adgangskort blir para.",
  },
  {
    id: "KB-103",
    title: "Ingen internettilgang på éin klient: skilje mellom IP/ruting og DNS-feil",
    category: "Nettverk",
    tags: ["DNS", "ipconfig", "ping", "nslookup", "Wi-Fi", "nettverk"],
    summary:
      "Når «internett ikkje verkar» i nettlesaren, må førstelinje skilje mellom manglande lokal tilkopling/ruting og feil i DNS-namneoppslag. Ein PC med statisk, ugyldig DNS vil svare på ping til IP-adresse, men feile på domenenamn.",
    symptoms: [
      "Nettlesaren melder `DNS_PROBE_FINISHED_NXDOMAIN` eller «Fann ikkje tenaren».",
      "Andre einingar på same Wi-Fi verkar som normalt.",
      "`ping 1.1.1.1` svarar, medan `ping vg.no` eller `nslookup` feilar.",
    ],
    steps: [
      "Køyr `ipconfig /all` og sjekk om IPv4 og DNS kjem frå DHCP eller om DNS er sett statisk til ei ugyldig adresse.",
      "Test lag-3-tilkopling med `ping <standard-gateway>` og `ping 1.1.1.1`.",
      "Test namneoppslag med `nslookup www.stord.vgs.no`.",
      "Fjern manuell/statisk DNS på nettverkskortet slik at DNS blir henta automatisk frå DHCP, og køyr `ipconfig /flushdns`.",
    ],
    prevention:
      "Unngå manuelle DNS-innstillingar på elev- og lærar-PC-ar; bruk skulen sin DHCP-tildelte DNS for intern namneløysing og filtrering.",
  },
  {
    id: "KB-104",
    title: "Eksternt skrivebord (RDP) blir blokkert på grunn av Public-nettverksprofil",
    category: "Nettverk",
    tags: ["RDP", "brannmur", "Public", "Private", "Domain", "Windows 11"],
    summary:
      "Windows 11 set av og til eit kablet eller trådlaust nettverk til `Public` dersom NLA (Network Location Awareness) ikkje kjenner att domenet eller gatewayen etter omstart. Då blokkerer Windows Defender Firewall innkommande RDP på port TCP 3389.",
    symptoms: [
      "RDP-klienten timar ut eller seier «Remote Desktop can't connect to the remote computer».",
      "Mål-PC-en svarar på ping eller er påslått på labben.",
      "`Get-NetConnectionProfile` viser `NetworkCategory : Public`.",
    ],
    steps: [
      "Verifiser på mål-PC-en at Eksternt skrivebord er aktivert og at tenesta `TermService` køyrer.",
      "Sjekk nettverksprofil med `Get-NetConnectionProfile` og test port 3389 lokalt med `Test-NetConnection -Port 3389`.",
      "Endre nettverksprofilen til `Private` med `Set-NetConnectionProfile -NetworkCategory Private`. (`DomainAuthenticated` kan du ikkje setje sjølv. Den profilen kjem når PC-en når ein domenekontrollar.)",
      "Ikkje skru av brannmuren globalt — la brannmurreglane for Private/Domain styre tilgangen trygt.",
    ],
    prevention:
      "Sikre at DHCP-domenesuffiks og tilgang til domenekontrollar verkar ved oppstart, slik at NLA klassifiserer skulenettet rett.",
  },
  {
    id: "KB-105",
    title: "Gjenteken AD-kontolåsing om morgonen etter passordbyte",
    category: "Identitet",
    tags: ["AD", "kontolåsing", "lockout", "Credential Manager", "mobil", "e-post"],
    summary:
      "Når ein brukar skiftar passord, kan gamle lagra legitimasjonar i Windows Credential Manager, nettlesarar eller e-postklientar på mobil/nettbrett sende feil passord i bakgrunnen og låse AD-kontoen.",
    symptoms: [
      "Kontoen blir låst kvar morgon eller kort tid etter at IT låser han opp.",
      "Hendingsloggen på domenekontrollaren (Event ID 4740) viser kva eining eller klient som utløyste låsinga.",
      "Brukaren har nyleg bytta passord.",
    ],
    steps: [
      "Sjekk sikkerheitslogg (Event ID 4740) for `Caller Computer Name` eller klientkjelde.",
      "Gå gjennom Windows Credential Manager (`cmdkey /list`) på PC-en og slett utdaterte oppføringar for Microsoft 365, nettverksdiskar eller Wi-Fi.",
      "Be brukaren oppdatere passord eller fjerne/leggje inn kontoen på nytt i e-postappen på mobil og nettbrett.",
      "Lås opp kontoen i Active Directory etter at kjelda til feila innloggingar er rydda opp.",
    ],
    prevention:
      "Minn brukarar på å oppdatere passord på både mobil, nettbrett og lagra nettverksressursar straks etter passordbyte.",
  },
  {
    id: "KB-106",
    title: "Handtering av phishing- og svindel-e-post til elevar og tilsette",
    category: "Tryggleik",
    tags: ["phishing", "tryggleik", "e-post", "SPF", "DKIM", "MFA"],
    summary:
      "Mistenkelege e-postar som trugar med at «kontoen går ut i dag» nyttar hastverk og falske lenkjer for å stele brukarnamn, passord og MFA-kodar. Førstelinje skal aldri be brukaren klikke på lenkja for å «teste».",
    symptoms: [
      "Avsendaradressa har eit eksternt eller liknande domene (t.d. `stord-it-support.com` i staden for `stord.vgs.no` / `vlfk.no`).",
      "Teksten pressar på med kort tidsfrist («innan kl. 15»).",
      "Lenkja peikar til eit ukjent innloggingsskjema utanfor Microsoft / Feide.",
    ],
    steps: [
      "Be brukaren la vere å klikke på lenkjer eller opne vedlegg, og spør om dei allereie har skrive inn passord.",
      "Kontroller avsendaradresse, Reply-To, meldingshovud (`Authentication-Results`: SPF/DKIM/DMARC) og kvar lenkja går, utan å opne ho. Hugs at godkjend SPF berre viser at domenet er ekte, ikkje at avsendaren er til å stole på.",
      "Rapporter e-posten til IT-tryggleik / blokker avsendar og domene i e-postfilteret, og be brukaren slette/rapportere som phishing.",
      "Dersom brukaren alt har klikka og gitt frå seg passord: tving passordbyte straks, avslutt aktive økter og sjekk MFA/innloggingsloggar.",
    ],
    prevention:
      "Bruk MFA, opplys tilsette og elevar om korleis offisielle IT-varsel ser ut, og bruk e-postmerking for eksterne avsendarar.",
  },
  {
    id: "KB-107",
    title: "Full systemdisk (C:) gir ekstremt treg PC og feil i Windows Update",
    category: "System",
    tags: ["disk", "lagring", "Windows Update", "Teams", "cache", "treg"],
    summary:
      "Når ledig plass på `C:` fell under nokre hundre megabyte, klarer ikkje Windows å skrive sidevekslingsfil, mellomlagre oppdateringar eller køyre applikasjonar effektivt.",
    symptoms: [
      "Ekstremt treg oppstart og program som heng.",
      "Windows Update feilar med feilkode knytt til manglande diskplass (t.d. `0x80070070`).",
      "`C:` viser raud stolpe og under 1 GB ledig plass.",
    ],
    steps: [
      "Kontroller ledig diskplass med `Get-PSDrive C` og finn dei største mappene (ofte `Downloads`, `Temp`, `Windows Update`-cache eller Teams/nettlesar-cache).",
      "Køyr Diskopprydding / Storage Sense, slett gamle mellombelse filer og rydd opp i store filer i samråd med brukaren.",
      "Sørg for minst 15–20 GB ledig plass på `C:` før du startar Windows Update på nytt.",
      "Ikkje slett brukarfiler utan samtykke, og unngå å reinstallere Windows før plassproblemet er løyst.",
    ],
    prevention:
      "Aktiver Storage Sense og lær brukarane å lagre store video- og prosjektfiler i OneDrive eller på tildelt nettverksområde.",
  },
  {
    id: "KB-108",
    title: "USB-C-dokk ladar PC-en, men gir ikkje bilete til ekstern skjerm",
    category: "Maskinvare",
    tags: ["USB-C", "dokk", "skjerm", "DisplayPort", "Alt Mode", "maskinvare"],
    summary:
      "Ikkje alle USB-C-kablar og ikkje alle USB-C-portar støttar videosignal (DisplayPort Alt Mode). Ein rein ladekabel (USB 2.0 + Power Delivery) vil gi straum til PC-en, men kan ikkje overføre bilete til dokken.",
    symptoms: [
      "PC-en viser at han ladar via dokken, men ekstern skjerm melder «No signal».",
      "Windows finn berre éin skjerm i Skjerminnstillingar.",
      "Brukaren har nyleg bytta kabel eller plugga i ein annan port på PC-en.",
    ],
    steps: [
      "Spør om brukaren bruker den originale USB-C-kabelen som følgde med dokken, og kva port på PC-en som blir brukt.",
      "Kontroller skjermdeteksjon i Einingsbehandling (Device Manager) / PowerShell og sjekk om porten på PC-en har DisplayPort- eller Thunderbolt-symbol.",
      "Test med godkjend USB-C-kabel som støttar DisplayPort Alt Mode (ein fullverdig USB-C- eller Thunderbolt-kabel) i rett port på PC-en.",
      "Sjekk også at inngangskjelda på sjølve skjermen står på rett inngang (HDMI/DP), og oppdater dokk-/grafikkdrivar ved behov.",
    ],
    prevention:
      "Merk originale dokk-kablar tydeleg på klasserom og arbeidsplassar slik at dei ikkje blir forveksla med reine mobil-ladekablar.",
  },
];
