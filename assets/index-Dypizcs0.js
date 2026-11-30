(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))a(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const o of n.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function a(i){if(i.ep)return;i.ep=!0;const n=t(i);fetch(i.href,n)}})();const K=[{id:"KB-100",title:"Lyd og mikrofon i Teams etter tilkopling av ekstern skjerm",category:"Maskinvare",tags:["Teams","lyd","mikrofon","HDMI","øving"],summary:"Når ein koplar ein berbar PC til møteromsskjerm eller dokk med HDMI/DisplayPort, tek Windows ofte over som standard lydenheit og sender lyden til ein skjerm utan høgtalarar eller feil mikrofon.",symptoms:["Brukaren høyrer ingenting i Teams, eller motparten høyrer ikkje brukaren.","Lydikonet i Windows står ikkje på dempa, men namnet på avspelingseininga viser ein skjermmodell.","Lyden verka heilt fint før PC-en vart kopla til møterommet eller storskjermen."],steps:["Avklar om feilen gjeld både lyd ut og mikrofon, og om ein ekstern skjerm eller hovudsett nyleg vart kopla til.","Sjekk standard lydenheit i Windows (`Get-AudioDevice` / Lydinnstillingar) og einingsval i Teams → Innstillingar → Einingar.","Set standard høgtalar og mikrofon tilbake til hovudsettet eller dei innebygde høgtalarane på PC-en.","Køyr ein rask testanrop-sjekk i Teams for å stadfeste at både lyd og mikrofon verkar."],prevention:"Vis brukarar korleis dei raskt byter lydenheit via høgtalarikonet på oppgåvelinja (`Win + Ctrl + V`) før møte."},{id:"KB-101",title:"Nettverksskrivar står som «Fråkopla» etter straumbrot eller DHCP-fornying",category:"Utskrift",tags:["skrivar","WSD","TCP/IP","DHCP","fråkopla"],summary:"Windows legg ofte til nettverksskrivarar med WSD-port (Web Services for Devices). Når skrivaren får ny IP-adresse frå DHCP etter omstart eller helg, mistar WSD-porten kontakten og skrivaren blir ståande som «Fråkopla».",symptoms:["Skrivaren står som «Fråkopla» (Offline) i Windows, sjølv om han er påslått og tilkopla nettverket.","Utskrifter blir ståande i kø utan feilmelding på skrivarskjermen.","Skrivaren har ei ny IP-adresse på konfigurasjonsarket samanlikna med portinnstillinga på PC-en."],steps:["Sjekk faktisk IP-adresse på skrivaren (nettverksmeny / konfigurasjonsark) og ping adressa frå klienten.","Kontroller skrivarporten i Windows med `Get-Printer` eller Skrivareigenskapar → Portar.","Opprett ein DHCP-reservasjon (eller statisk IP utanfor DHCP-skopet) for MAC-adressa til skrivaren.","Bytt port på skrivaren frå WSD til ein Standard TCP/IP-port med den faste IP-adressa.","Tøm eventuelle fastlåste jobbar i `Spooler` og send ei testutskrift."],prevention:"Bruk alltid Standard TCP/IP-port mot fast IP / DHCP-reservasjon på delte skuleskrivarar i staden for WSD."},{id:"KB-102",title:"Follow-Me-utskrift frå BYOD: brukarnamn-mismatch og RFID-kort",category:"Utskrift",tags:["Follow-Me","BYOD","utskrift","UPN","RFID","PaperCut"],summary:"På skulen sitt Follow-Me-system (t.d. PaperCut / SafeQ) blir utskriftsjobbar knytte til brukaren sitt fulle skulebrukarnamn (UPN) eller identitet i køsystemet. Private PC-ar sender ofte det lokale Windows/macOS-brukarnamnet i staden.",symptoms:["Brukar får ingen feilmelding på eigen PC, men ser ingen jobbar når hen skannar nøkkelkortet på skrivaren.","Andre brukarar kan skrive ut normalt på same Follow-Me-skrivar.","Jobben ligg i utskriftskøen under eit lokalt namn som `ola` eller `Brukar` i staden for `ola.nordmann@skule.no`."],steps:["Be brukaren skanne kortet og sjekk i administrasjonspanelet for utskriftsserveren kva brukar-ID som kjem inn.","Kontroller om utskriftsklienten / web-opplastinga er pålogga med skulekonto (Microsoft 365 / Feide / AD-UPN).","Installer eller logg inn på nytt i Mobility Print / Follow-Me-klienten med full e-post/UPN (`førenamn.etternamn@skule.no`).","Om brukaren har nytt elevkort, sjekk at RFID-nummeret er kopla til rett konto i utskriftsportalen."],prevention:"Tilby Mobility Print eller web-utskrift der brukaren autentiserer seg direkte med skulekonto, og dokumenter korleis nytt adgangskort blir para."},{id:"KB-103",title:"Ingen internettilgang på éin klient: skilje mellom IP/ruting og DNS-feil",category:"Nettverk",tags:["DNS","ipconfig","ping","nslookup","Wi-Fi","nettverk"],summary:"Når «internett ikkje verkar» i nettlesaren, må førstelinje skilje mellom manglande lokal tilkopling/ruting og feil i DNS-namneoppslag. Ein PC med statisk, ugyldig DNS vil svare på ping til IP-adresse, men feile på domenenamn.",symptoms:["Nettlesaren melder `DNS_PROBE_FINISHED_NXDOMAIN` eller «Fann ikkje tenaren».","Andre einingar på same Wi-Fi fungerer som normalt.","`ping 1.1.1.1` svarar, medan `ping vg.no` eller `nslookup` feilar."],steps:["Køyr `ipconfig /all` og sjekk om IPv4 og DNS kjem frå DHCP eller om DNS er sett statisk til ei ugyldig adresse.","Test lag-3-tilkopling med `ping <standard-gateway>` og `ping 1.1.1.1`.","Test namneoppslag med `nslookup www.stord.vgs.no`.","Fjern manuell/statisk DNS på nettverkskortet slik at DNS blir henta automatisk frå DHCP, og køyr `ipconfig /flushdns`."],prevention:"Unngå manuelle DNS-innstillingar på elev- og lærar-PC-ar; bruk skulen sin DHCP-tildelte DNS for intern namneløysing og filtrering."},{id:"KB-104",title:"Eksternt skrivebord (RDP) blir blokkert på grunn av Public-nettverksprofil",category:"Nettverk",tags:["RDP","brannmur","Public","Private","Domain","Windows 11"],summary:"Windows 11 set av og til eit kablet eller trådlaust nettverk til `Public` dersom NLA (Network Location Awareness) ikkje kjenner att domenet eller gatewayen etter omstart. Då blokkerer Windows Defender Firewall innkommande RDP på port TCP 3389.",symptoms:["RDP-klienten timar ut eller seier «Remote Desktop can't connect to the remote computer».","Mål-PC-en svarar på ping eller er påslått på labben.","`Get-NetConnectionProfile` viser `NetworkCategory : Public`."],steps:["Verifiser på mål-PC-en at Eksternt skrivebord er aktivert og at tenesta `TermService` køyrer.","Sjekk nettverksprofil med `Get-NetConnectionProfile` og test port 3389 lokalt med `Test-NetConnection -Port 3389`.","Endre nettverksprofilen til `Private` (eller `DomainAuthenticated` ved å fornye domenemedlemskap/tilkopling) med `Set-NetConnectionProfile -NetworkCategory Private`.","Ikkje skru av brannmuren globalt — la brannmurreglane for Private/Domain styre tilgangen trygt."],prevention:"Sikre at DHCP-domenesuffiks og tilgang til domenekontrollar fungerer ved oppstart, slik at NLA klassifiserer skulenettet rett."},{id:"KB-105",title:"Gjenteken AD-kontolåsing om morgonen etter passordbyte",category:"Identitet",tags:["AD","kontolåsing","lockout","Credential Manager","mobil","e-post"],summary:"Når ein brukar skiftar passord, kan gamle lagra legitimasjonar i Windows Credential Manager, nettlesarar eller e-postklientar på mobil/nettbrett sende feil passord i bakgrunnen og låse AD-kontoen.",symptoms:["Kontoen blir låst kvar morgon eller kort tid etter at IT låser han opp.","Hendingsloggen på domenekontrollaren (Event ID 4740) viser kva eining eller klient som utløyste låsinga.","Brukaren har nyleg bytta passord."],steps:["Sjekk sikkerheitslogg (Event ID 4740) for `Caller Computer Name` eller klientkjelde.","Gå gjennom Windows Credential Manager (`cmdkey /list`) på PC-en og slett utdaterte oppføringar for Microsoft 365, nettverksdiskar eller Wi-Fi.","Be brukaren oppdatere passord eller fjerne/leggje inn kontoen på nytt i e-postappen på mobil og nettbrett.","Lås opp kontoen i Active Directory etter at kjelda til feila innloggingar er rydda opp."],prevention:"Minn brukarar på å oppdatere passord på både mobil, nettbrett og lagra nettverksressursar straks etter passordbyte."},{id:"KB-106",title:"Handtering av phishing- og svindel-e-post til elevar og tilsette",category:"Tryggleik",tags:["phishing","tryggleik","e-post","SPF","DKIM","MFA"],summary:"Mistenkelege e-postar som trugar med at «kontoen går ut i dag» nyttar hastverk og falske lenkjer for å stele brukarnamn, passord og MFA-kodar. Førstelinje skal aldri be brukaren klikke på lenkja for å «teste».",symptoms:["Avsendaradressa har eit eksternt eller liknande domene (t.d. `stord-it-support.com` i staden for `stord.vgs.no` / `vlfk.no`).","Teksten pressar på med kort tidsfrist («innan kl. 15»).","Lenkja peikar til eit ukjent innloggingsskjema utanfor Microsoft / Feide."],steps:["Be brukaren la vere å klikke på lenkjer eller opne vedlegg, og spør om dei allereie har skrive inn passord.","Kontroller avsendaradresse, Reply-To, meldingshovud (`Authentication-Results`: SPF/DKIM/DMARC) og lenkjemål utan å besøkje URL-en direkte.","Rapporter e-posten til IT-tryggleik / blokker avsendar og domene i e-postfilteret, og be brukaren slette/rapportere som phishing.","Dersom brukaren alt har klikka og gitt frå seg passord: tving passordbyte straks, avslutt aktive økter og sjekk MFA/innloggingsloggar."],prevention:"Bruk MFA, opplys tilsette og elevar om korleis offisielle IT-varsel ser ut, og bruk e-postmerking for eksterne avsendarar."},{id:"KB-107",title:"Full systemdisk (C:) gir ekstremt treg PC og feil i Windows Update",category:"System",tags:["disk","lagring","Windows Update","Teams","cache","treg"],summary:"Når ledig plass på `C:` fell under nokre hundre megabyte, klarer ikkje Windows å skrive sidevekslingsfil, mellomlagre oppdateringar eller køyre applikasjonar effektivt.",symptoms:["Ekstremt treg oppstart og program som heng.","Windows Update feilar med feilkode knytt til manglande diskplass (t.d. `0x80070070`).","`C:` viser raud stolpe og under 1 GB ledig plass."],steps:["Kontroller ledig diskplass med `Get-PSDrive C` og finn dei største mappene (ofte `Downloads`, `Temp`, `Windows Update`-cache eller Teams/nettlesar-cache).","Køyr Diskopprydding / Storage Sense, slett gamle mellombelse filer og rydd opp i store filer i samråd med brukaren.","Sørg for minst 15–20 GB ledig plass på `C:` før du startar Windows Update på nytt.","Ikkje slett brukarfiler utan samtykke, og unngå å reinstallere Windows før plassproblemet er løyst."],prevention:"Aktiver Storage Sense og lær brukarane å lagre store video- og prosjektfiler i OneDrive eller på tildelt nettverksområde."},{id:"KB-108",title:"USB-C-dokk ladar PC-en, men gir ikkje bilete til ekstern skjerm",category:"Maskinvare",tags:["USB-C","dokk","skjerm","DisplayPort","Alt Mode","maskinvare"],summary:"Ikkje alle USB-C-kablar og ikkje alle USB-C-portar støttar videosignal (DisplayPort Alt Mode). Ein rein ladekabel (USB 2.0 + Power Delivery) vil gi straum til PC-en, men kan ikkje overføre bilete til dokken.",symptoms:["PC-en viser at han ladar via dokken, men ekstern skjerm melder «No signal».","Windows finn berre éin skjerm i Skjerminnstillingar.","Brukaren har nyleg bytta kabel eller plugga i ein annan port på PC-en."],steps:["Spør om brukaren bruker den originale USB-C-kabelen som følgde med dokken, og kva port på PC-en som blir brukt.","Kontroller skjermdeteksjon i Enheitsbehandling / PowerShell og sjekk om porten på PC-en har DisplayPort- eller Thunderbolt-symbol.","Test med godkjend USB-C-kabel som støttar DisplayPort Alt Mode (USB 3.2 Gen 2 / Thunderbolt) i rett port på PC-en.","Sjekk også at inngangskjelda på sjølve skjermen står på rett inngang (HDMI/DP), og oppdater dokk-/grafikkdrivar ved behov."],prevention:"Merk originale dokk-kablar tydeleg på klasserom og arbeidsplassar slik at dei ikkje blir forveksla med reine mobil-ladekablar."}],A=[{id:"ØVING-01",isTraining:!0,title:"Lyd og mikrofon verkar ikkje i Teams før møtet",category:"Maskinvare",priority:"Normal",slaMinutes:30,requesterName:"Sofie Lind",requesterRole:"Rådgjevar",device:"STORD-RAD-002 (Windows 11) + HDMI-storskjerm",reportedAt:"08:00",initialMessage:"Hei! Eg skal inn i eit Teams-møte om fem minutt, og eg høyrer ingenting når folk snakkar – og dei høyrer ikkje meg heller! Eg kopla nett PC-en til storskjermen på møterommet med HDMI-kabel.",kbArticleId:"KB-100",dialogueOptions:[{id:"d1",label:"Endring – kva skjedde før lyden forsvann?",agentMessage:"Hei Sofie! Verka lyden og hovudsettet ditt før du plugga i HDMI-kabelen til storskjermen?",userReply:"Ja, eg hadde eit anna møte på kontoret for ti minutt sidan med USB-hovudsettet mitt, og då verka både lyd og mikrofon heilt fint!",helpful:!0,feedback:"Bra! Når feilen oppstod akkurat ved HDMI-tilkopling, peikar det rett mot feil vald lydenheit."},{id:"d2",label:"Demping – er lyd eller mikrofon slått av?",agentMessage:"Kan du sjå om mikrofonknappen i Teams er kryssa over, eller om høgtalarikonet nede til høgre på PC-en står på dempa (mute)?",userReply:"Nei, verken mikrofonen i Teams eller lyden i Windows står på dempa – volumet står på 70 %.",helpful:!0,feedback:"Nyttig avklaring: Då slepp du å leite etter ein fysisk mute-brytar og kan sjekke einingslista."},{id:"d3",label:"Skjerm – viser HDMI-kabelen bilete?",agentMessage:"Kjem sjølve biletet frå PC-en opp på storskjermen via HDMI?",userReply:"Ja, biletet er skarpt og fint på skjermen, det er berre lyden som er borte.",helpful:!1,feedback:"Litt på sida når brukaren berre meldte om lyd – fokuser på lydenheiter først."}],diagnosticTools:[{id:"t1",command:"Get-AudioDevice -List | Select-Object Type, Default, Name",title:"Sjekk standard lyd- og mikrofoneining i Windows",category:"Maskinvare",output:`Type       Default  Name
----       -------  ----
Playback   True     DELL P2723D (NVIDIA High Definition Audio / HDMI)
Playback   False    Jabra Evolve2 40 (USB Headset)
Recording  True     Microphone Array (Realtek, lokk lukka)
Recording  False    Jabra Evolve2 40 (USB Headset)`,keyFinding:!0,summaryHint:"Windows har skifta standard lydutgang til HDMI-skjermen (`DELL P2723D`) utan høgtalar, og mikrofon står på innebygd array i staden for Jabra-hovudsettet."},{id:"t2",command:"Get-TeamsAudioSettings -User sofie.lind",title:"Kontroller vald høgtalar og mikrofon i Teams",category:"System",output:`SpeakerDevice    : System Default (DELL P2723D HDMI)
MicrophoneDevice : System Default (Realtek Microphone Array)
TestCallStatus   : Ready`,keyFinding:!0,summaryHint:"Teams følgjer systemstandard og brukar feil høgtalar og mikrofon."},{id:"t3",command:"Test-NetConnection teams.microsoft.com -Port 443",title:"Test nettverkstilkopling mot Teams",category:"Nettverk",output:`ComputerName     : teams.microsoft.com
RemotePort       : 443
TcpTestSucceeded : True`,keyFinding:!1,summaryHint:"Nettverket mot Teams verkar normalt."}],resolutionOptions:[{id:"r1",title:"Vel `Jabra Evolve2 40` som standard lyd og mikrofon i Windows/Teams og køyr eit testanrop",description:"Byt standard avspeling og innspeling frå HDMI-skjermen tilbake til `Jabra Evolve2 40` i Windows og Teams-innstillingane, og stadfest med brukaren.",isOptimal:!0,feedback:"Flott jobba på øvingssaka! Dette er akkurat arbeidsflyten du skal bruke på dei 8 neste sakene òg."},{id:"r2",title:"Reinstaller Microsoft Teams og slett Office-profilen til brukaren",description:"Avinstaller Teams og set opp alt på nytt før møtet.",isOptimal:!1,feedback:"Altfor tregt og unødvendig når det berre er feil lydenheit som er vald."},{id:"r3",title:"Trekk ut HDMI-kabelen så brukaren ikkje får vist bilete i møterommet",description:"Fjern HDMI-tilkoplinga utan å endre lydval.",isOptimal:!1,feedback:"Ikkje ei god løysing: då mistar ho storskjermen i møtet."},{id:"r4",title:"Bestill nytt hovudsett fordi Jabra-eininga truleg er øydelagd",description:"Opprett garantiordre på nytt USB-hovudsett.",isOptimal:!1,feedback:"Feil: Hovudsettet verkar fint, det var berre ikkje vald som standardeining."}]},{id:"INC-2041",title:"Skrivar på lærarrommet står «Fråkopla» etter helga",category:"Utskrift",priority:"Høg",slaMinutes:25,requesterName:"Ingrid Solberg",requesterRole:"Lærar, realfag",device:"STORD-LAR-014 (Windows 11) → Ricoh MP C3004",reportedAt:"08:07",initialMessage:"God morgon! Eg prøver å skrive ut prøvar på lærarrommet før første time, men skrivaren «Ricoh-Laerarrom» står berre som «Fråkopla» på PC-en min. Han lyser grønt på panelet borte ved kopimaskina.",kbArticleId:"KB-101",dialogueOptions:[{id:"d1",label:"Omfang – berre deg eller fleire på rommet?",agentMessage:"Hei Ingrid! Skjer dette berre frå din PC, eller har kollegaer på lærarrommet same problemet i dag?",userReply:"Naboen min på pulten ved sidan av får heller ikkje skrive ut – same feilmeldinga hos han! Men vaktmeisteren sa det var eit kort straumbrot laurdag kveld.",helpful:!0,feedback:"Viktig avklaring: At fleire klientar er råka etter straumbrot tyder på nettverks-/IP-endring på sjølve skrivaren."},{id:"d2",label:"Rekvisita – sjekk papir og toner",agentMessage:"Kan du sjå etter om det er nok papir i skuffa og om det blinkar gult for toner på skjermen?",userReply:"Ja, begge skuffene er fulle av A4-papir og toneren er på 80 %. Skjermen på skrivaren viser «Klar til bruk».",helpful:!1,feedback:"Mindre relevant når statusen i Windows er «Fråkopla» – då handlar det om kommunikasjon, ikkje rekvisita."},{id:"d3",label:"Nettverk – les av IP-adressa på skrivarskjermen",agentMessage:"Kunne du trykt på «Systemstatus / Nettverk» på skrivarskjermen og lese opp IP-adressa han står med no?",userReply:"Her står det IPv4-adresse `10.20.30.147`. Eg synest å hugse det stod `.85` på lappen før, men eg er ikkje heilt sikker.",helpful:!0,feedback:"Kjempebra! Du fekk bekrefta den faktiske IP-adressa skrivaren har fått tildelt etter helga."}],diagnosticTools:[{id:"t1",command:"Get-Printer -Name 'Ricoh-Laerarrom' | Format-List Name, PortName, PrinterStatus",title:"Sjekk skrivarport og status i Windows",category:"Utskrift",output:`Name          : Ricoh-Laerarrom
PortName      : WSD-9a4e1c02-7b31-4f88-a112-001b63992e10
PrinterStatus : Offline
Shared        : True`,keyFinding:!0,summaryHint:"Skrivaren brukar ein WSD-port i staden for Standard TCP/IP-port."},{id:"t2",command:"ping 10.20.30.85 -n 2 ; ping 10.20.30.147 -n 2",title:"Ping gamal og ny IP-adresse",category:"Nettverk",output:`Pinging 10.20.30.85 with 32 bytes of data:
Request timed out.
Request timed out.

Pinging 10.20.30.147 with 32 bytes of data:
Reply from 10.20.30.147: bytes=32 time=2ms TTL=64
Reply from 10.20.30.147: bytes=32 time=1ms TTL=64`,keyFinding:!0,summaryHint:"Skrivaren svarar raskt på ny DHCP-IP `10.20.30.147`, medan den gamle adressa `.85` er død."},{id:"t3",command:"Get-Service -Name Spooler",title:"Kontroller Print Spooler-tenesta",category:"System",output:`Status   Name               DisplayName
------   ----               -----------
Running  Spooler            Print Spooler`,keyFinding:!1,summaryHint:"Spooler-tenesta køyrer normalt på klienten."}],resolutionOptions:[{id:"r1",title:"Restart Print Spooler og legg til WSD-skrivar på nytt",description:"Stopp og start `Spooler`, slett skrivaren og søk han opp automatisk via WSD.",isOptimal:!1,feedback:"Midlertidig lappverk: WSD kan bryte saman att neste gong skrivaren får ny IP frå DHCP."},{id:"r2",title:"Lag DHCP-reservasjon og byt til Standard TCP/IP-port med fast IP",description:"Reserver fast IP (`10.20.30.85`) på MAC-adressa i DHCP, og konfigurer skrivaren med Standard TCP/IP-port i staden for WSD.",isOptimal:!0,feedback:"Helt rett! Med DHCP-reservasjon og Standard TCP/IP-port held skrivaren stabil adresse også etter straumbrot og omstartar."},{id:"r3",title:"Deaktiver Windows Defender Firewall på lærar-PC-ane",description:"Slå av brannmuren slik at WSD-pakkar ikkje blir stoppa.",isOptimal:!1,feedback:"Farleg og feil: Brannmuren var ikkje årsaka, og å slå han av svekkjer tryggleiken."},{id:"r4",title:"Installer ny skjerm- og brikkesettdrivar på PC-en til Ingrid",description:"Køyr drivaroppdatering på klienten og be henne starte om.",isOptimal:!1,feedback:"Ikkje relevant: Problemet gjeld fleire brukarar og ligg i IP-/portoppsettet til skrivaren."}]},{id:"INC-2042",title:"Elev får ikkje utskrift på Follow-Me-skrivaren frå eigen bærbar PC",category:"Utskrift",priority:"Normal",slaMinutes:30,requesterName:"Ola Nordmann",requesterRole:"Elev, Vg2 IM",device:"Privat bærbar (BYOD, Windows 11) → Follow-Me-kø",reportedAt:"08:19",initialMessage:"Hei! Eg prøver å skrive ut ei oppgåve frå min eigen bærbare PC til Follow-Me-skrivaren i gangen. Det ser ut som det blir sendt på PC-en, men når eg legg elevkortet på lesaren står det berre «Ingen dokument i kø».",kbArticleId:"KB-102",dialogueOptions:[{id:"d1",label:"Kryssjekk – utskrift frå skule-PC eller web",agentMessage:"Hei Ola! Har du testa om utskrifta dukkar opp når du loggar på ein skule-PC eller bruker web-utskrift med skulekontoen din?",userReply:"Ja, når eg lastar opp PDF-en via nettlesaren på print.stord.vgs.no dukkar han opp med ein gong eg skannar kortet!",helpful:!0,feedback:"Svært nyttig! Det viser at elevkortet (RFID) og sjølve Follow-Me-kontoen verkar fint."},{id:"d2",label:"Identitet – lokalt brukarnamn på privat PC",agentMessage:"Kva brukarnamn er du logga inn med på Windows på din eigen PC, og brukte du skule-e-posten då du la til skrivaren?",userReply:"På PC-en heiter kontoen min berre «ola». Eg la berre til skrivaren via IP-adressa utan å logge inn med skule-e-posten nokon stad.",helpful:!0,feedback:"Blink! Der har du sporet til kvifor Follow-Me-serveren ikkje knyter jobben til skulekontoen."},{id:"d3",label:"Kortlesar – prøv å snu elevkortet",agentMessage:"Kan du snu elevkortet og halde det mot lesaren i 5 sekund?",userReply:"Kortet pip og loggar meg inn kvar gong, så lesaren tek kortet heilt fint.",helpful:!1,feedback:"Unødvendig når brukaren alt får beskjeden «Ingen dokument i kø» etter kortskanning."}],diagnosticTools:[{id:"t1",command:"PaperCut-Admin: Get-PrintQueueJobs -Printer 'FollowMe-Skule' | Select-Object -Last 3",title:"Sjekk innkomne jobbar på utskriftsserveren",category:"Utskrift",output:`Time     UserName                  Document              Status
08:14    ingrid.solberg@skule.no   Matte_kap4.pdf        Held in queue
08:16    ola                       Vg2_nettverk.docx     Unmatched user (dropped)
08:18    kari.lien@skule.no        Norsk_stil.pdf        Released`,keyFinding:!0,summaryHint:"Jobben kom inn som lokalt brukarnamn `ola`, som ikkje finst i AD/UPN (`ola.nordmann@skule.no`)."},{id:"t2",command:`Get-ADUser -Filter "SamAccountName -eq 'olanor'" | Select-Object UserPrincipalName, Enabled`,title:"Sjekk skulekonto og UPN i AD",category:"Identitet",output:`UserPrincipalName      Enabled
-----------------      -------
ola.nordmann@skule.no     True`,keyFinding:!0,summaryHint:"Skulekontoen er aktiv og brukar `ola.nordmann@skule.no` som identitet."},{id:"t3",command:"PaperCut-Admin: Get-UserCardMapping -User 'ola.nordmann@skule.no'",title:"Kontroller RFID-kortkopling",category:"Identitet",output:`UserPrincipalName      CardID         LastSeen
ola.nordmann@skule.no  RF-8841209     08:17 (FollowMe-2etg)`,keyFinding:!1,summaryHint:"Elevkortet er allereie rett kopla til kontoen."}],resolutionOptions:[{id:"r1",title:"Fjern manuell IP-skrivar og konfigurer Mobility Print med skule-UPN",description:"Avinstaller rå IP-kø på BYOD-PC-en, installer skulen sin Mobility Print-klient og logg inn med `ola.nordmann@skule.no` slik at jobbane blir merkte med rett UPN.",isOptimal:!0,feedback:"Rett løysing! Mobility Print / autentisert klient knyter utskriftsjobben til skulekontoen uansett kva lokalt brukarnamn elev-PC-en har."},{id:"r2",title:"Bestill nytt elevkort fordi RFID-brikka er defekt",description:"Send eleven til resepsjonen for nytt adgangskort.",isOptimal:!1,feedback:"Feil: Kortet loggar eleven inn på skrivaren; det er jobben frå PC-en som har feil brukarnamn."},{id:"r3",title:"Gi lokal brukarkonto «ola» domeneadministrator-rettar",description:"Opprett ein eigen AD-adminbrukar kalla `ola`.",isOptimal:!1,feedback:"Alvorleg tryggleiksbrot og heilt feil bruk av tilgangar."},{id:"r4",title:"Deaktiver Follow-Me og la elevar skrive ut direkte utan kort",description:"Skru av autentisering på alle skuleskrivarar.",isOptimal:!1,feedback:"Ikkje akseptabelt: Går ut over personvern, kostnadskontroll og skulens tryggingskrav."}]},{id:"INC-2043",title:"«Internett verkar ikkje» på éin PC etter skifte av Wi-Fi/DNS",category:"Nettverk",priority:"Høg",slaMinutes:20,requesterName:"Maren Tveit",requesterRole:"Elev, Vg1 Medieproduksjon",device:"STORD-ELV-219 (Windows 11, Wi-Fi SkuleNett)",reportedAt:"08:25",initialMessage:"Internett verkar ikkje på PC-en min! Eg får opp at eg er kopla til SkuleNett, men ingen nettsider lastar – det står berre «Fann ikkje tenaren». Mobilen min er på same Wi-Fi og verkar fint.",kbArticleId:"KB-103",dialogueOptions:[{id:"d1",label:"Endringar – nettverksinnstillingar eller VPN",agentMessage:"Hei Maren! Har du prøvd ein VPN-klient, gaming-DNS eller endra noko under nettverksinnstillingar nyleg?",userReply:"Eg følgde ein YouTube-guide i helga for å få lågare ping i spel heime og skreiv inn ei DNS-adresse manuelt under Wi-Fi-innstillingane… kan det vere det?",helpful:!0,feedback:"Kjempebra spørsmål! Brukaren avslørte manuell DNS-endring."},{id:"d2",label:"Nettlesar – test i Edge eller Firefox",agentMessage:"Skjer dette same i både Chrome og Edge?",userReply:"Ja, ingen av nettlesarane opnar nokon nettsider, heller ikkje Teams eller OneDrive.",helpful:!0,feedback:"Stadfestar at feilen gjeld heile systemet, ikkje éin nettlesar."},{id:"d3",label:"Skjerm – bakgrunnsbilete og oppløysing",agentMessage:"Kva skjermoppløysing står PC-en din på?",userReply:"1920x1080, trur eg? Kvifor spør du om det?",helpful:!1,feedback:"Urelevant for nettverksfeil og tek unødvendig tid."}],diagnosticTools:[{id:"t1",command:"ipconfig /all",title:"Vis IPv4- og DNS-konfigurasjon",category:"Nettverk",output:`Wireless LAN adapter Wi-Fi:
   Connection-specific DNS Suffix  . : stord.local
   DHCP Enabled. . . . . . . . . . . : Yes
   IPv4 Address. . . . . . . . . . . : 10.22.14.68(Preferred)
   Default Gateway . . . . . . . . . : 10.22.14.1
   DNS Servers . . . . . . . . . . . : 192.0.2.99`,keyFinding:!0,summaryHint:"IP og gateway kjem frå DHCP, men DNS er sett statisk til ei ugyldig adresse (`192.0.2.99`)."},{id:"t2",command:"ping 1.1.1.1 -n 3",title:"Test rein IP-ruting ut til internett",category:"Nettverk",output:`Pinging 1.1.1.1 with 32 bytes of data:
Reply from 1.1.1.1: bytes=32 time=9ms TTL=57
Reply from 1.1.1.1: bytes=32 time=8ms TTL=57
Reply from 1.1.1.1: bytes=32 time=9ms TTL=57`,keyFinding:!0,summaryHint:"IP-tilkoplinga til internett verkar perfekt – dette isolerer feilen til DNS."},{id:"t3",command:"nslookup www.stord.vgs.no",title:"Test DNS-namneoppslag",category:"Nettverk",output:`DNS request timed out.
    timeout was 2 seconds.
Server:  UnKnown
Address:  192.0.2.99

*** Request to UnKnown timed out`,keyFinding:!0,summaryHint:"Namneoppslag timar ut mot `192.0.2.99`."}],resolutionOptions:[{id:"r1",title:"Set DNS tilbake til automatisk (DHCP) og køyr `ipconfig /flushdns`",description:"Fjern statisk DNS på Wi-Fi-adapteret slik at skulen sin DHCP tildeler rett DNS-tenar, og tøm DNS-mellomlageret.",isOptimal:!0,feedback:"Helt rett! Du skilde mellom lag-3-ruting (`ping 1.1.1.1`) og namneoppslag (`nslookup`), fann statisk feil-DNS og retta rotårsaka."},{id:"r2",title:"Tilbakestill heile Windows og slett alle filer på PC-en",description:"Køyr full fabrikktilbakestilling av Windows 11.",isOptimal:!1,feedback:"Altfor drastisk for ei enkel DNS-innstilling som tek 30 sekund å rette."},{id:"r3",title:"Byt ut det trådlause nettverkskortet på hovudkortet",description:"Bestill nytt Wi-Fi-kort fordi DNS-oppslag feilar.",isOptimal:!1,feedback:"Feil: `ping 1.1.1.1` viste at maskinvaren og Wi-Fi-sambandet verkar heilt fint."},{id:"r4",title:"Start opp ruteren i skulebygget på nytt",description:"Kopla frå straumen på hovudswitchen for heile avdelinga.",isOptimal:!1,feedback:"Unødvendig og skapar nedetid for andre når berre éin PC har feil DNS."}]},{id:"INC-2044",title:"Eksternt skrivebord (RDP) til labb-PC blir blokkert",category:"Nettverk",priority:"Normal",slaMinutes:30,requesterName:"Henrik Bakke",requesterRole:"Faglærar, IKT-labb",device:"LAB-PC-07 (Windows 11 Pro, kabelnett)",reportedAt:"08:32",initialMessage:"Eg prøver å kople til `LAB-PC-07` med Eksternt skrivebord (RDP) frå kontoret mitt for å klargjere eit VM-oppsett, men får berre tidsavbrot. Maskina står på inne på labben.",kbArticleId:"KB-104",dialogueOptions:[{id:"d1",label:"Nettverkstest – ping og RDP mot andre labb-PC-ar",agentMessage:"Hei Henrik! Får du pinga `LAB-PC-07` frå kontor-PC-en din, og verkar RDP til `LAB-PC-06` ved sidan av?",userReply:"Ja, `LAB-PC-06` fungerer med RDP med ein gong! `LAB-PC-07` svarar også på ping, så ho er på nett, berre RDP nektar å svare.",helpful:!0,feedback:"God isolering: Nettverket og RDP frå klienten fungerer, så blokkeringa ligg lokalt på `LAB-PC-07`."},{id:"d2",label:"Historikk – omstart eller endringar på LAB-PC-07",agentMessage:"Har `LAB-PC-07` vore fråkopla nettet eller fått ny installasjon nyleg?",userReply:"Elevane hadde ei nettverksøving på ho i går og drog ut nettverkskabelen eit par gonger før ho vart kopla tilbake på skulenettet.",helpful:!0,feedback:"Nyttig kontekst: Re-tilkopling kan få Windows NLA til å setje profilen feil til `Public`."},{id:"d3",label:"Maskinvare – sjekk om skjermen på LAB-PC-07 er på",agentMessage:"Står straumknappen på skjermen til LAB-PC-07 på?",userReply:"Skjermen står i kvilemodus, men RDP treng jo ikkje fysisk skjerm.",helpful:!1,feedback:"Riktig observert av brukaren – skjermstatus påverkar ikkje RDP."}],diagnosticTools:[{id:"t1",command:"Invoke-Command LAB-PC-07 { Get-NetConnectionProfile | Select-Object InterfaceAlias, NetworkCategory }",title:"Sjekk Windows-nettverksprofil på LAB-PC-07",category:"Nettverk",output:`InterfaceAlias  NetworkCategory
--------------  ---------------
Ethernet        Public`,keyFinding:!0,summaryHint:"Nettverkskortet står i profilen `Public`, som blokkerer innkommande RDP."},{id:"t2",command:"Invoke-Command LAB-PC-07 { Get-Service TermService; Get-NetTCPConnection -LocalPort 3389 -State Listen }",title:"Kontroller RDP-tenesta og lytteport 3389",category:"System",output:`Status   Name         DisplayName
------   ----         -----------
Running  TermService  Remote Desktop Services

LocalAddress  LocalPort  State
0.0.0.0       3389       Listen`,keyFinding:!0,summaryHint:"RDP-tenesta køyrer og lyttar på port 3389 — blokkeringa kjem frå brannmurprofilen."},{id:"t3",command:"Invoke-Command LAB-PC-07 { Get-NetFirewallRule -DisplayGroup 'Remote Desktop' | Select-Object DisplayName, Enabled, Profile }",title:"Inspiser brannmurreglar for Remote Desktop",category:"Tryggleik",output:`DisplayName                              Enabled  Profile
-----------                              -------  -------
Remote Desktop - User Mode (TCP-In)      True     Domain, Private
Remote Desktop - User Mode (UDP-In)      True     Domain, Private`,keyFinding:!0,summaryHint:"RDP-reglane gjeld berre for `Domain` og `Private`, ikkje `Public`."}],resolutionOptions:[{id:"r1",title:"Endre nettverksprofilen til Private/Domain med `Set-NetConnectionProfile`",description:"Køyr `Set-NetConnectionProfile -InterfaceAlias Ethernet -NetworkCategory Private` (eller forny NLA/domeneprofilen) slik at brannmurreglane for RDP trer i kraft.",isOptimal:!0,feedback:"Spot on! Å flytte nettverksprofilen bort frå `Public` løyser RDP-blokkeringa utan å svekkje brannmuren."},{id:"r2",title:"Slå heilt av Windows Defender Firewall på alle profilar",description:"Køyr `Set-NetFirewallProfile -All -Enabled False`.",isOptimal:!1,feedback:"Utrygt: Å slå av brannmuren opnar alle portar og bryt tryggleiksprinsippa."},{id:"r3",title:"Opne port 3389 globalt for Public-profilen til alle IP-adresser",description:"Endre brannmurregelen til å tillate RDP på `Public` nettverk.",isOptimal:!1,feedback:"Ikkje god praksis: Då blir RDP også eksponert om maskina kjem på eit usikkert gjestenett."},{id:"r4",title:"Byt nettverkskabel fordi port 3389 blir filtrert fysisk i kabelen",description:"Skift til ny Cat6-kabel.",isOptimal:!1,feedback:"Fysiske kablar filtrerer ikkje TCP-portar, og maskina svara allereie på ping."}]},{id:"INC-2045",title:"Tilsett får «Kontoen er låst» kvar morgon",category:"Identitet",priority:"Kritisk",slaMinutes:15,requesterName:"Siri Haugen",requesterRole:"Avdelingsleiar",device:"STORD-ADM-003 (Windows 11) + privat mobil",reportedAt:"08:38",initialMessage:"Eg kjem ikkje inn på PC-en min i dag heller! Kvar morgon står det «Kontoen det blir referert til, er for tida låst». Eg bytta passord på måndag fordi systemet bad om det, og etterpå blir eg berre stengt ute!",kbArticleId:"KB-105",dialogueOptions:[{id:"d1",label:"Einingar – kvar er gammalt passord lagra?",agentMessage:"Hei Siri! Etter at du bytta passord på måndag – har du oppdatert det nye passordet på mobilen, iPad-en eller heime-PC-en også?",userReply:"Oj… eg gløymde heilt jobb-e-posten i Mail-appen på iPhonen min! Han står berre og hentar e-post i bakgrunnen kvar gong eg får Wi-Fi.",helpful:!0,feedback:"Avslørande! E-postklientar på mobil med gamalt passord er klassisk årsak til AD-lockout."},{id:"d2",label:"Tastatur – feiltasting av nytt passord",agentMessage:"Kan Caps Lock ha stått på då du logga inn i dag tidleg?",userReply:"Nei, eg skreiv rett på første forsøk, men fekk «Kontoen er låst» med éin gong før eg fekk prøve igjen.",helpful:!0,feedback:"Stadfestar at låsinga skjer før brukaren i det heile prøver å logge på PC-en."},{id:"d3",label:"Grensesnitt – farge på Outlook-ikonet",agentMessage:"Ser Outlook-ikonet blått ut?",userReply:"Eg får jo ikkje eingong logga inn på Windows!",helpful:!1,feedback:"Lite gjennomtenkt når brukaren sit fast på innloggingsskjermen."}],diagnosticTools:[{id:"t1",command:"Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4740} -MaxEvents 2",title:"Sjekk Event ID 4740 (Account Lockout) på domenekontrollar",category:"Identitet",output:`TimeCreated : 30.11.2026 08:31:12
EventID     : 4740
TargetUser  : siri.haugen
CallerName  : EXCH-SYNC-PROXY01 (ActiveSync / Mobile Mail)

TimeCreated : 29.11.2026 08:12:44
EventID     : 4740
TargetUser  : siri.haugen
CallerName  : STORD-ADM-003`,keyFinding:!0,summaryHint:"Låsinga kjem frå både Exchange ActiveSync (mobil) og gamle lagra data på `STORD-ADM-003`."},{id:"t2",command:"Get-ADUser siri.haugen -Properties LockedOut, BadPwdCount, PasswordLastSet",title:"Kontroller AD-kontostatus",category:"Identitet",output:`SamAccountName  : siri.haugen
LockedOut       : True
BadPwdCount     : 5
PasswordLastSet : 27.11.2026 14:22:09`,keyFinding:!0,summaryHint:"Passordet vart bytta måndag, og 5 feila forsøk frå bakgrunnsklientar har låst kontoen."},{id:"t3",command:"Invoke-Command STORD-ADM-003 { cmdkey /list }",title:"Sjekk lagra legitimasjon i Windows Credential Manager",category:"Identitet",output:`Target: MicrosoftOffice16_Data:SSPI:siri.haugen@stord.vgs.no
Type: Generic  User: siri.haugen@stord.vgs.no (Saved: 14.08.2026)

Target: Domain:target=\\filesrv01\felles
Type: Domain Password  User: STORD\\siri.haugen (Saved: 14.08.2026)`,keyFinding:!0,summaryHint:"Utgåtte passord ligg lagra i Credential Manager frå august."}],resolutionOptions:[{id:"r1",title:"Lås opp AD-kontoen, slett gamle oppføringar i Credential Manager og oppdater mobil-e-post",description:"Rydd utdaterte passord i `cmdkey` på PC-en, få brukaren til å oppdatere passordet i e-postappen på mobilen, og køyr `Unlock-ADAccount siri.haugen`.",isOptimal:!0,feedback:"Heilt optimalt! Du fjerna begge kjeldene til feila bakgrunnsinnlogging før eller samtidig med at kontoen vart opplåst."},{id:"r2",title:"Berre lås opp kontoen i AD utan å sjekke kva som triggar låsinga",description:"Køyr `Unlock-ADAccount` og lukk saka.",isOptimal:!1,feedback:"Kontoen vil låse seg på nytt innan få minutt fordi mobilen og Credential Manager framleis sender gamalt passord."},{id:"r3",title:"Slå av kontolåsing (Account Lockout Threshold = 0) i heile domenet",description:"Deaktiver lockout-policyen i Default Domain Policy.",isOptimal:!1,feedback:"Alvorleg tryggleikssvekkjing: Gjer domenet sårbart for brute-force-åtak."},{id:"r4",title:"Slett AD-kontoen til avdelingsleiaren og opprett ny brukar",description:"Fjern `siri.haugen` og lag `siri.haugen2`.",isOptimal:!1,feedback:"Katastrofal løysing: Øydelegg e-post, rettar og brukarprofil utan grunn."}]},{id:"INC-2046",title:"Mistenkeleg e-post om «IT-kontoen din går ut kl. 15»",category:"Tryggleik",priority:"Kritisk",slaMinutes:15,requesterName:"Knut Eide",requesterRole:"Lærar, språk",device:"Outlook på web / STORD-LAR-022",reportedAt:"08:44",initialMessage:"Hei IT! Eg fekk ein e-post som seier «SKULE-IT: Kontoen din blir sletta kl. 15:00 i dag med mindre du stadfestar passordet ditt her». Bør eg klikke på lenkja og logge inn før timen min?",kbArticleId:"KB-106",dialogueOptions:[{id:"d1",label:"Skadeomfang – klikka på lenkje eller skrive inn passord?",agentMessage:"Hei Knut! Ikkje klikk på lenkja! Kan du bekrefte om du har opna ho eller skrive inn brukarnamn/passord nokon stad?",userReply:"Nei, eg har ikkje klikka endå – eg synest teksten såg litt rar ut og tok kontakt med dykk først.",helpful:!0,feedback:"Førsteklasses respons! Å avklare om brukaren har klikka avgjer om kontoen er kompromittert."},{id:"d2",label:"Avsendar – eksakt e-postadresse og domene",agentMessage:"Kan du halde musepeikaren over avsendaren og lese opp heile e-postadressa bak visningsnamnet?",userReply:"Det står «IT-Support Stord» først, men sjølve adressa er `helpdesk@stord-skule-verifisering.xyz`.",helpful:!0,feedback:"Typisk spoofing-teikn: eksternt og ukjent `.xyz`-domene."},{id:"d3",label:"Test på mobil – opne lenkja på telefonen",agentMessage:"Prøv å opne lenkja i Safari på mobilen og send eit skjermbilete.",userReply:"Er det verkeleg trygt å opne ho på mobilen?",helpful:!1,feedback:"Aldri be brukarar klikke på mistenkelege phishing-lenkjer – verken på PC eller mobil!"}],diagnosticTools:[{id:"t1",command:"Get-MessageTraceDetail -Recipient knut.eide@stord.vgs.no -Subject '*går ut*'",title:"Analyser avsendar, Reply-To og SPF/DKIM i e-postlogg",category:"Tryggleik",output:`SenderAddress : helpdesk@stord-skule-verifisering.xyz
Reply-To      : collect88@proton.me
SPF           : Fail (IP 185.220.101.44 not authorized)
DKIM          : None
DMARC         : Fail
LinkTarget    : hxxps://login-stord-vgs.verify-id[.]xyz/oauth`,keyFinding:!0,summaryHint:"Klar phishing-kampanje: SPF/DMARC feilar, eksternt `.xyz`-domene og falsk innloggingsside."},{id:"t2",command:"Get-MailTrafficReport -SenderDomain 'stord-skule-verifisering.xyz'",title:"Sjekk om fleire tilsette eller elevar fekk same e-posten",category:"Tryggleik",output:`RecipientsMatched : 14 users (11 blocked by Quarantine, 3 delivered to Inbox)
ClickEvents       : 0 clicks recorded in Defender`,keyFinding:!0,summaryHint:"3 brukarar fekk e-posten i innboksen, men ingen har klikka enno."},{id:"t3",command:"Get-AzureADUserSignInLog -User knut.eide@stord.vgs.no -LastHours 24",title:"Kontroller siste innloggingar for brukaren",category:"Identitet",output:"2026-11-30 08:05  IP: 193.90.14.20 (Stord VGS)  App: Microsoft 365  Status: Success",keyFinding:!1,summaryHint:"Ingen uvanlege innloggingar frå framande IP-adresser."}],resolutionOptions:[{id:"r1",title:"Be brukaren ikkje klikke, blokker domenet/avsendaren og trekk tilbake e-posten frå dei 3 innboksane",description:"Stadfest til Knut at det er phishing, be han rapportere/slette meldinga, og blokker `stord-skule-verifisering.xyz` + fjern dei leverte kopiane i e-postvernet.",isOptimal:!0,feedback:"Eksemplarisk tryggleikshandtering! Du verna brukaren, verifiserte 0 klikk og rydda opp for resten av skulen."},{id:"r2",title:"Be brukaren logge inn via lenkja for sikkerheits skuld så kontoen ikkje blir sletta",description:"Svar at det sikkert er ei ekte melding frå fylket.",isOptimal:!1,feedback:"Kritisk feil! Dette ville ha levert passordet og MFA-tokenet rett til angriparane."},{id:"r3",title:"Be brukaren vidareformidle e-posten til alle kollegaene som åtvaring med lenkja inntakt",description:"Send phishing-lenkja rundt til alle lærarar.",isOptimal:!1,feedback:"Risikabelt: Å sende aktiv phishing-lenkje rundt kan føre til at andre klikkar ved eit uhell."},{id:"r4",title:"Reinstaller Outlook på PC-en til Knut",description:"Slett Office-pakken og legg han inn på nytt.",isOptimal:!1,feedback:"Heilt irrelevant for ei ekstern phishing-melding."}]},{id:"INC-2047",title:"Bærbar PC er ekstremt treg og Windows-oppdatering feilar",category:"System",priority:"Normal",slaMinutes:35,requesterName:"Thea Vik",requesterRole:"Elev, Vg2 Mediedesign",device:"STORD-ELV-104 (Windows 11, 256 GB SSD)",reportedAt:"08:49",initialMessage:"PC-en min er så treg at det tek tre minutt berre å opne nettlesaren, og kvar gong eg prøver å køyre Windows Update kjem det ei feilmelding. Vifta går nesten ikkje, men alt hakkar.",kbArticleId:"KB-107",dialogueOptions:[{id:"d1",label:"Lagring – varsel om lite plass på C:",agentMessage:"Hei Thea! Kjem det opp varsel om lite ledig plass, eller har du mange videofiler og nedlastingar lagra lokalt på PC-en?",userReply:"Ja, i Filutforskaren er stripa under C: knallraud! Eg har filma masse til eit medieprosjekt og lasta ned store zip-filer i Nedlastingar.",helpful:!0,feedback:"Treffande spørsmål som straks peikar mot full systemdisk."},{id:"d2",label:"Feilmelding – eksakt feilkode i Windows Update",agentMessage:"Står det eit nummer eller ein tekst under Windows Update når ho feilar?",userReply:"Det står «We couldn't install updates because there isn't enough free disk space» og koden `0x80070070`.",helpful:!0,feedback:"Feilkode `0x80070070` stadfestar `ERROR_DISK_FULL`."},{id:"d3",label:"Tilbehør – bruk av trådlause høyretelefonar",agentMessage:"Er Bluetooth på med høyretelefonar kopla til?",userReply:"Ja, men dei verkar heilt fint.",helpful:!1,feedback:"Ikkje knytt til Windows Update-feilen."}],diagnosticTools:[{id:"t1",command:"Get-PSDrive C | Select-Object Name, @{N='UsedGB';E={[math]::Round($_.Used/1GB,1)}}, @{N='FreeGB';E={[math]::Round($_.Free/1GB,2)}}",title:"Kontroller ledig plass på systemdisk C:",category:"System",output:`Name UsedGB FreeGB
---- ------ ------
C     237.4   0.38`,keyFinding:!0,summaryHint:"Berre `0.38 GB` (ca. 390 MB) ledig på `C:` – kritisk full disk!"},{id:"t2",command:"Get-FolderSizes C:\\Users\\theavik\\Downloads, C:\\Windows\\Temp, $env:LOCALAPPDATA\\Microsoft\\Teams",title:"Finn største plass-tjuvar på C:",category:"System",output:`Path                                      SizeGB
----                                      ------
C:\\Users\\theavik\\Downloads               48.2 GB (gamle .zip / råvideo)
C:\\Windows\\SoftwareDistribution\\Download  11.4 GB (gamal update-cache)
C:\\Users\\theavik\\AppData\\Local\\Temp      9.7 GB`,keyFinding:!0,summaryHint:"Nesten 70 GB kan frigjerast ved opprydding i cache/temp og flytting av store nedlastingar."},{id:"t3",command:"Get-CimInstance Win32_Processor | Select-Object LoadPercentage",title:"Sjekk CPU-last",category:"Maskinvare",output:`LoadPercentage
--------------
18`,keyFinding:!1,summaryHint:"CPU-last er normal; flaskehalsen er disklagring/sideveksling."}],resolutionOptions:[{id:"r1",title:"Rydd temp/update-cache, flytt store mediefiler til OneDrive/nettverksdisk med brukaren og køyr Windows Update på nytt",description:"Køyr Diskopprydding / Storage Sense på temp og oppdateringscache, flytt gamle prosjektfiler frå `Downloads` til OneDrive etter avtale med Thea, og køyr Windows Update når `C:` har > 20 GB ledig.",isOptimal:!0,feedback:"Helt rett! Du løyser både ytingsproblemet og Windows Update på ein trygg måte utan å slette arbeidet til eleven."},{id:"r2",title:"Slett heile `C:\\Users\\theavik` utan å spørje for å frigjere plass raskt",description:"Fjern brukarmappa med Force.",isOptimal:!1,feedback:"Uforsvarleg! Då slettar du skuleoppgåver og personlege filer utan samtykke."},{id:"r3",title:"Skru av Windows Update permanent så feilmeldinga forsvinn",description:"Deaktiver `wuauserv`-tenesta.",isOptimal:!1,feedback:"Løyser ikkje at disken er full og etterlet PC-en utan tryggleiksoppdateringar."},{id:"r4",title:"Byt batteriet i den bærbare PC-en",description:"Bestill nytt batteri for å få betre fart.",isOptimal:!1,feedback:"Feil diagnose: Årsaka er manglande plass på SSD-en, ikkje batteriet."}]},{id:"INC-2048",title:"Ekstern skjerm på USB-C-dokk gir ikkje bilete, berre lading",category:"Maskinvare",priority:"Normal",slaMinutes:25,requesterName:"Joakim Hauge",requesterRole:"Lærar, naturfag",device:"Lenovo ThinkPad L14 + Dell USB-C-dokk på rom 204",reportedAt:"08:55",initialMessage:"Eg har plugga PC-en min inn i USB-C-dokken på kateteret i rom 204. PC-en viser at han ladar, og musa som står i dokken verkar, men storskjermen/ekstern skjerm seier «No signal».",kbArticleId:"KB-108",dialogueOptions:[{id:"d1",label:"Kabel – original dokk-kabel eller eigen USB-C-kabel?",agentMessage:"Hei Joakim! Er dokken kopla til med den tjukke originale USB-C-kabelen frå dokken, eller ein annan USB-C-kabel du hadde i veska?",userReply:"Aha! Eg fann ikkje den andre enden i farten, så eg tok den kvite mobil-ladekabelen min og kopla mellom dokken og PC-en.",helpful:!0,feedback:"Klassisk! Ein rein mobil-ladekabel manglar ofte høgfartsleiarar for DisplayPort Alt Mode."},{id:"d2",label:"Portval – kva USB-C-port på ThinkPad-en blir brukt?",agentMessage:"Har ThinkPad-en din to USB-C-portar ved sidan av kvarandre, og kva symbol står ved porten du brukte?",userReply:"Ja, det er to! Eg sette han i den bakerste med eit lite batterisymbol, ikkje den ved sida av med lyn-/skjermsymbol.",helpful:!0,feedback:"Svært god sjekk! På fleire modellar er ikkje alle portar eller kablar like for video/Thunderbolt."},{id:"d3",label:"Reingjering – tørke støv av skjermflata",agentMessage:"Kan det vere støv på sjølve skjermglaset?",userReply:"Nei, skjermen er rein og viser tydeleg «No HDMI/DP Signal».",helpful:!1,feedback:"Irrelevant når skjermen melder manglande videosignal."}],diagnosticTools:[{id:"t1",command:"Get-CimInstance -Namespace root\\wmi -ClassName WmiMonitorID | Select-Object InstanceName",title:"Sjekk kva skjermar Windows detekterer",category:"Maskinvare",output:`InstanceName
------------
DISPLAY\\LEN40A9\\4&1b22c1a&0&UID8388688_0   (Intern laptop-skjerm)
(Ingen ekstern skjerm oppdaga via dokk)`,keyFinding:!0,summaryHint:"Windows ser ikkje noko videosignal over USB-C-sambandet."},{id:"t2",command:"Get-PnpDevice -Class USB | Where-Object {$_.FriendlyName -match 'Billboard|Hub|Dock'}",title:"Kontroller USB-C Alt Mode / Billboard-status",category:"Maskinvare",output:`Status  FriendlyName
------  ------------
OK      USB 2.0 Hub (Mobile Charge Cable detected - Alt Mode not negotiated)
OK      USB Input Device (Mouse)`,keyFinding:!0,summaryHint:"Kabelen forhandlar berre USB 2.0 + straum, ikkje DisplayPort Alt Mode!"},{id:"t3",command:"Get-CimInstance Win32_VideoController | Select-Object Name, DriverVersion, Status",title:"Kontroller grafikkdrivar på PC-en",category:"Maskinvare",output:`Name                     DriverVersion   Status
----                     -------------   ------
Intel Iris Xe Graphics   31.0.101.5333   OK`,keyFinding:!1,summaryHint:"Grafikkdrivaren er i orden."}],resolutionOptions:[{id:"r1",title:"Byt til godkjend USB-C-kabel med DisplayPort Alt Mode i rett port og sjekk skjerminngang",description:"Kopla frå mobil-ladekabelen, set den originale USB-C/Thunderbolt-dokk-kabelen i porten med DisplayPort/lyn-symbol på PC-en og stadfest skjermmodus (`Win + P` → Utvid).",isOptimal:!0,feedback:"Helt rett! Du fann både feil kabeltype (USB 2.0-ladekabel utan DisplayPort Alt Mode) og feil port, og sikra stabilt bilete."},{id:"r2",title:"Byt ut heile kateterskjermen fordi panelet er defekt",description:"Meld inn garanti på skjermen og ta han ned frå veggen.",isOptimal:!1,feedback:"Feil: Skjermen verkar fint, han får berre ikkje videosignal gjennom ladekabelen."},{id:"r3",title:"Nedgrader BIOS og slett Intel-grafikkdrivaren",description:"Avinstaller grafikkortet i Enheitsbehandling.",isOptimal:!1,feedback:"Unødvendig og risikabelt når maskina berre manglar DP Alt Mode-kabel."},{id:"r4",title:"Be læraren bruke PowerPoint utan projektor resten av året",description:"Lukk saka utan å skifte kabel.",isOptimal:!1,feedback:"Ikkje ei løysing!"}]}];function oe(e,r,t){const a=[],i=e.dialogueOptions.filter(c=>c.helpful&&r.askedDialogueIds.includes(c.id)).length,n=e.dialogueOptions.filter(c=>c.helpful).length,o=e.dialogueOptions.filter(c=>!c.helpful&&r.askedDialogueIds.includes(c.id)).length;let l=n>0?Math.round(i/n*20):20;l=Math.max(0,l-o*3),i===n&&o===0?a.push("God brukarkommunikasjon: Du stilte alle dei relevante avklaringsspørsmåla."):i===0?a.push("Tips: Still oppklarande spørsmål til brukaren før du konkluderer."):o>0&&a.push("Hugs å halde samtalen fokusert på symptom og kontekst som faktisk hjelper feilsøkinga.");const u=e.diagnosticTools.filter(c=>c.keyFinding),S=u.filter(c=>r.ranToolIds.includes(c.id)).length,b=r.ranToolIds.length;let m=0;u.length>0&&(m=Math.round(S/u.length*22)),(b>S||S===u.length&&u.length>0)&&(m+=3),m=Math.min(25,m),S===u.length?a.push("Grundig diagnose: Du køyrde dei avgjerande kontrollane før du valde tiltak."):b===0?a.push("Du lukka saka utan å køyre diagnoseverktøy – dokumenter alltid funn med kommandoar/loggar."):a.push("Du fann delar av spora, men burde køyrt fleire av dei avgjerande diagnosesjekkane.");const f=e.resolutionOptions.find(c=>c.id===r.selectedResolutionId),d=f!=null&&f.isOptimal?40:0;f?a.push(f.feedback):a.push("Ingen løysing vart vald før lukking.");const p=r.closureNote.trim();let g=0;p.length>=30?g+=8:p.length>=12?(g+=4,a.push("Avslutningsnotatet kan vere litt meir utfyllande (årsak + tiltak).")):a.push("Skriv eit tydeleg avslutningsnotat som forklarar kva som var feil og kva som vart gjort."),r.referencedKbId===e.kbArticleId?g+=7:r.referencedKbId?(g+=2,a.push(`Du lenkja til ${r.referencedKbId}, men rett kunnskapsartikkel for denne saka er ${e.kbArticleId}.`)):a.push(`Hugs å knyte saka til rett kunnskapsartikkel (${e.kbArticleId}).`);const P=e.isTraining?!0:t<=e.slaMinutes*60;return P||a.push(`SLA på ${e.slaMinutes} min vart overskriden for denne saka.`),{total:Math.min(100,l+m+d+g),dialoguePoints:l,diagnosticPoints:m,resolutionPoints:d,documentationPoints:g,slaOnTime:P,feedback:a}}function Q(e,r){const t=e.filter(d=>!d.isTraining),a=t.length,i=a*100;let n=0,o=0,l=0,u=0;for(const d of t){const p=r[d.id];!p||p.status!=="loyst"||!p.score||(n+=1,u+=p.score.total,p.score.resolutionPoints===40&&(o+=1),p.score.slaOnTime&&(l+=1))}const S=n>0?Math.round(u/n):0,b=i>0?Math.round(u/i*100):0;let m="Ikkje vurdert enno",f="Løys fleire saker i køen for å få ei samla vurdering av førstelinje-skiftet ditt.";if(n>0){const d=n===a?b:S;d>=90?(m="Framifrå førstelinje (Karakter 6-nivå)",f="Imponerande metodisk feilsøking! Du stiller treffande spørsmål, dokumenterer med diagnoseverktøy og løyser rotårsaka effektivt."):d>=75?(m="Svært godt arbeid (Karakter 5-nivå)",f="Solid brukarstøtte med gode tekniske val. Sjå over detaljar i KB-kobling og avklaringsspørsmål for å nå heilt til topps."):d>=55?(m="Godkjent og stødig (Karakter 4-nivå)",f="Du er på god veg, men pass på at du alltid køyrer avgjerande diagnoseverktøy før du vel løysing."):d>=35?(m="Treng meir øving (Karakter 3-nivå)",f="Fleire saker vart løyste med feil tiltak eller utan skikkeleg feilsøking. Bruk kunnskapsbasen aktivt!"):(m="Undervegs (Karakter 2-nivå)",f="Hugs hovudregelen i brukarstøtte: Avklar med brukaren → test med diagnoseverktøy → finn rotårsaka → dokumenter.")}return{totalTickets:a,resolvedCount:n,optimalCount:o,slaOnTimeCount:l,totalPoints:u,maxPoints:i,averageOnResolved:S,overallPercent:b,gradeLabel:m,summaryFeedback:f}}const z="brukarstotte-sim-v1",Y="brukarstotte-sim-tema",de="kode101-namn";function ke(){try{return(localStorage.getItem(de)??"").trim().slice(0,40)}catch{return""}}const G={Kritisk:4,Høg:3,Normal:2,Lav:1};function E(){return{status:"ny",askedDialogueIds:[],ranToolIds:[],selectedResolutionId:null,closureNote:"",referencedKbId:"",openedAtElapsedSec:null,resolvedAtElapsedSec:null,score:null}}function O(e=A){var a;const r={};for(const i of e)r[i.id]=E();const t=((a=e[0])==null?void 0:a.id)??"";return t&&r[t]&&(r[t].status="paagar",r[t].openedAtElapsedSec=0),{version:1,studentName:ke(),shiftStartedAtIso:new Date().toISOString(),elapsedSeconds:0,selectedTicketId:t,activeTab:"samtale",statusFilter:"alle",priorityFilter:"Alle",searchQuery:"",progressByTicket:r}}function ue(e=A){try{const r=localStorage.getItem(z);if(!r)return O(e);const t=JSON.parse(r);if(t.version!==1||typeof t.progressByTicket!="object"||!t.progressByTicket)return O(e);const a=O(e),i={};for(const o of e){const l=t.progressByTicket[o.id];l&&typeof l=="object"?i[o.id]={status:X(l.status)?l.status:"ny",askedDialogueIds:Array.isArray(l.askedDialogueIds)?l.askedDialogueIds:[],ranToolIds:Array.isArray(l.ranToolIds)?l.ranToolIds:[],selectedResolutionId:typeof l.selectedResolutionId=="string"?l.selectedResolutionId:null,closureNote:typeof l.closureNote=="string"?l.closureNote:"",referencedKbId:typeof l.referencedKbId=="string"?l.referencedKbId:"",openedAtElapsedSec:typeof l.openedAtElapsedSec=="number"?l.openedAtElapsedSec:null,resolvedAtElapsedSec:typeof l.resolvedAtElapsedSec=="number"?l.resolvedAtElapsedSec:null,score:l.score??null}:i[o.id]=E()}const n=e.some(o=>o.id===t.selectedTicketId);return{version:1,studentName:typeof t.studentName=="string"?t.studentName.slice(0,40):a.studentName,shiftStartedAtIso:typeof t.shiftStartedAtIso=="string"?t.shiftStartedAtIso:a.shiftStartedAtIso,elapsedSeconds:typeof t.elapsedSeconds=="number"&&t.elapsedSeconds>=0?t.elapsedSeconds:0,selectedTicketId:n&&t.selectedTicketId?t.selectedTicketId:a.selectedTicketId,activeTab:ge(t.activeTab)?t.activeTab:"samtale",statusFilter:pe(t.statusFilter)?t.statusFilter:"alle",priorityFilter:ce(t.priorityFilter)?t.priorityFilter:"Alle",searchQuery:typeof t.searchQuery=="string"?t.searchQuery:"",progressByTicket:i}}catch{return O(e)}}function h(e){try{localStorage.setItem(z,JSON.stringify(e))}catch{}}function X(e){return e==="ny"||e==="paagar"||e==="ventar"||e==="loyst"}function ge(e){return e==="samtale"||e==="diagnose"||e==="loysing"}function pe(e){return e==="alle"||X(e)}function ce(e){return e==="Alle"||e==="Lav"||e==="Normal"||e==="Høg"||e==="Kritisk"}function $(e,r){return e.progressByTicket[r]||(e.progressByTicket[r]=E()),e.progressByTicket[r]}function me(e,r){e.selectedTicketId=r;const t=$(e,r);t.status==="ny"&&(t.status="paagar"),t.openedAtElapsedSec===null&&(t.openedAtElapsedSec=e.elapsedSeconds)}function fe(e,r,t){const a=$(e,r);a.status!=="loyst"&&(a.status=t,t==="paagar"&&a.openedAtElapsedSec===null&&(a.openedAtElapsedSec=e.elapsedSeconds))}function ve(e,r,t){const a=$(e,r);a.status==="ny"&&(a.status="paagar"),a.askedDialogueIds.includes(t)||a.askedDialogueIds.push(t)}function be(e,r,t){const a=$(e,r);a.status==="ny"&&(a.status="paagar"),a.ranToolIds.includes(t)||a.ranToolIds.push(t)}function ye(e,r,t){const a=$(e,r);a.status!=="loyst"&&(a.selectedResolutionId=t)}function Z(e,r,t,a){const i=$(e,r);i.status!=="loyst"&&(i.closureNote=t,i.referencedKbId=a)}function he(e,r){const t=$(e,r.id);if(!t.selectedResolutionId)return!1;const a=e.elapsedSeconds;return t.status="loyst",t.resolvedAtElapsedSec=a,t.score=oe(r,t,a),!0}function Se(e,r){const t=$(e,r);t.status==="loyst"&&(t.status="paagar",t.resolvedAtElapsedSec=null,t.score=null)}function Pe(e,r){e.studentName=r.slice(0,40)}function De(e,r){e.progressByTicket[r]={...E(),status:"paagar",openedAtElapsedSec:e.elapsedSeconds}}function je(e,r){const t=e.searchQuery.trim().toLowerCase();return r.filter(a=>{const i=e.progressByTicket[a.id],n=(i==null?void 0:i.status)??"ny";return!(e.statusFilter!=="alle"&&n!==e.statusFilter||e.priorityFilter!=="Alle"&&a.priority!==e.priorityFilter||t&&!`${a.id} ${a.title} ${a.category} ${a.requesterName} ${a.device}`.toLowerCase().includes(t))}).sort((a,i)=>{var l,u;const n=((l=e.progressByTicket[a.id])==null?void 0:l.status)??"ny",o=((u=e.progressByTicket[i.id])==null?void 0:u.status)??"ny";return n==="loyst"&&o!=="loyst"?1:n!=="loyst"&&o==="loyst"?-1:!!a.isTraining!=!!i.isTraining?a.isTraining?-1:1:G[i.priority]-G[a.priority]})}function w(e,r,t){const a=r.status==="loyst"&&r.resolvedAtElapsedSec!==null?r.resolvedAtElapsedSec:t;return e.slaMinutes*60-a}function N(e){const r=e<0?"-":"",t=Math.abs(Math.floor(e)),a=Math.floor(t/60),i=t%60;return`${r}${String(a).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function H(e){switch(e){case"ny":return"Ny";case"paagar":return"Pågår";case"ventar":return"Ventar";case"loyst":return"Løyst"}}function Te(e,r){const t=Q(r,e.progressByTicket),a={applikasjon:"Brukarstøtte-Simulatoren – IM-Stord",elevNamn:e.studentName.trim()||null,eksportertTidspunkt:new Date().toISOString(),skiftStart:e.shiftStartedAtIso,skiftTidSekund:e.elapsedSeconds,skiftTidFormatert:N(e.elapsedSeconds),oppsummering:t,saker:r.map(i=>{const n=e.progressByTicket[i.id],o=i.resolutionOptions.find(l=>l.id===(n==null?void 0:n.selectedResolutionId));return{id:i.id,erOvingssak:!!i.isTraining,tittel:i.title,kategori:i.category,prioritet:i.priority,status:(n==null?void 0:n.status)??"ny",spørsmålStilt:(n==null?void 0:n.askedDialogueIds)??[],verktøyKøyrt:(n==null?void 0:n.ranToolIds)??[],valdLøysing:o?o.title:null,erOptimalLøysing:(o==null?void 0:o.isOptimal)??!1,kbReferanse:(n==null?void 0:n.referencedKbId)||null,forventaKb:i.kbArticleId,avslutningsnotat:(n==null?void 0:n.closureNote)??"",poeng:(n==null?void 0:n.score)??null}})};return JSON.stringify(a,null,2)}const Ie={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function s(e){return(e==null?"":String(e)).replace(/[&<>"']/g,t=>Ie[t]??t)}function I(e){return s(e).replace(/`([^`]+)`/g,"<code>$1</code>")}function Ce(e,r,t,a,i,n){var f,d,p;if(!r.isOpen){e.innerHTML="",e.hidden=!0;return}e.hidden=!1;const o=r.query.trim().toLowerCase(),l=t.filter(g=>o?`${g.id} ${g.title} ${g.category} ${g.tags.join(" ")} ${g.summary}`.toLowerCase().includes(o):!0),u=l.find(g=>g.id===r.selectedArticleId)??l[0]??null,S=l.length===0?`<div class="kb-empty">Ingen artiklar passar med søket «${s(r.query)}».</div>`:l.map(g=>`
            <button
              type="button"
              class="kb-list-item ${(u==null?void 0:u.id)===g.id?"is-selected":""}"
              data-kb-id="${s(g.id)}"
            >
              <div class="kb-list-id">${s(g.id)} · ${s(g.category)}</div>
              <div class="kb-list-title">${s(g.title)}</div>
            </button>
          `).join(""),b=u?`
      <div class="kb-article-view">
        <div class="kb-article-head">
          <span class="badge">${s(u.id)}</span>
          <span class="badge">${s(u.category)}</span>
          ${u.tags.map(g=>`<span class="kb-tag">#${s(g)}</span>`).join("")}
        </div>
        <h3>${s(u.title)}</h3>
        <p class="kb-summary">${I(u.summary)}</p>

        <h4>Typiske symptom</h4>
        <ul class="kb-list">
          ${u.symptoms.map(g=>`<li>${I(g)}</li>`).join("")}
        </ul>

        <h4>Feilsøking og løysingssteg</h4>
        <ol class="kb-list">
          ${u.steps.map(g=>`<li>${I(g)}</li>`).join("")}
        </ol>

        <div class="kb-prevention">
          <strong>Førebygging:</strong> ${I(u.prevention)}
        </div>

        ${a&&!i?`
          <div class="kb-link-action">
            <button type="button" class="btn btn-primary" id="kb-link-btn">
              Knytt ${s(u.id)} til sak ${s(a)}
            </button>
          </div>
        `:""}
      </div>
    `:'<div class="kb-empty">Vel ein artikkel frå lista for å lese innhaldet.</div>';e.innerHTML=`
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
            value="${s(r.query)}"
          />
        </div>

        <div class="kb-layout">
          <aside class="kb-sidebar">${S}</aside>
          <section class="kb-content">${b}</section>
        </div>
      </div>
    </div>
  `,(f=e.querySelector("[data-kb-backdrop]"))==null||f.addEventListener("click",g=>{g.target===g.currentTarget&&n.onClose()}),(d=e.querySelector("#kb-close-btn"))==null||d.addEventListener("click",n.onClose);const m=e.querySelector("#kb-search-input");m==null||m.addEventListener("input",()=>{n.onSearchChange(m.value)}),e.querySelectorAll("[data-kb-id]").forEach(g=>{g.addEventListener("click",()=>{const P=g.dataset.kbId;P&&n.onSelectArticle(P)})}),(p=e.querySelector("#kb-link-btn"))==null||p.addEventListener("click",()=>{u&&n.onLinkToCurrentTicket(u.id)})}function Ne(e){switch(e){case"Kritisk":return"prio-kritisk";case"Høg":return"prio-hog";case"Normal":return"prio-normal";case"Lav":return"prio-lav"}}function Ae(e,r,t,a){var f;const i={alle:t.length,ny:0,paagar:0,ventar:0,loyst:0};for(const d of t){const p=((f=r.progressByTicket[d.id])==null?void 0:f.status)??"ny";i[p]+=1}const n=je(r,t),o=[{id:"alle",label:`Alle (${i.alle})`},{id:"ny",label:`Ny (${i.ny})`},{id:"paagar",label:`Pågår (${i.paagar})`},{id:"ventar",label:`Ventar (${i.ventar})`},{id:"loyst",label:`Løyst (${i.loyst})`}],l=t.filter(d=>!d.isTraining),u=l.filter(d=>{var p;return((p=r.progressByTicket[d.id])==null?void 0:p.status)==="loyst"}).length,S=n.length===0?'<div class="empty-queue">Ingen saker matchar filteret. Prøv å nullstille søk eller statusfilter.</div>':n.map(d=>{const p=r.progressByTicket[d.id],g=(p==null?void 0:p.status)??"ny",P=d.id===r.selectedTicketId,y=w(d,p,r.elapsedSeconds),c=!d.isTraining&&g!=="loyst"&&y<=180?y<0?"sla-breach":"sla-warn":"",v=d.isTraining?g==="loyst"&&(p!=null&&p.score)?`<span class="queue-score">${s(p.score.total)} / 100 p (øving)</span>`:'<span class="queue-training-note">Øving · tel ikkje</span>':g==="loyst"&&(p!=null&&p.score)?`<span class="queue-score">${s(p.score.total)} / 100 p</span>`:`<span class="queue-sla ${c}" data-sla-ticket="${s(d.id)}">${y<0?"SLA broten ":"SLA "}${s(N(y))}</span>`,D=d.isTraining?'<span class="badge badge-training">Øvingssak</span>':`<span class="badge ${Ne(d.priority)}">${s(d.priority)}</span>`;return`
              <button
                type="button"
                class="queue-item ${P?"is-selected":""} ${d.isTraining?"is-training":""} status-${s(g)}"
                data-ticket-id="${s(d.id)}"
                aria-current="${P?"true":"false"}"
              >
                <div class="queue-item-top">
                  <span class="ticket-id">${s(d.id)}</span>
                  <div class="queue-badges">
                    ${D}
                    <span class="badge status-badge status-${s(g)}">${s(H(g))}</span>
                  </div>
                </div>
                <div class="queue-item-title">${s(d.title)}</div>
                <div class="queue-item-meta">
                  <span>${s(d.requesterName)} · ${s(d.category)}</span>
                  ${v}
                </div>
              </button>
            `}).join("");e.innerHTML=`
    <div class="queue-header">
      <div class="queue-title-row">
        <h2>Sakskø</h2>
        <span class="queue-resolved-pill">${s(u)} / ${s(l.length)} løyst</span>
      </div>
      <div class="queue-controls">
        <label class="sr-only" for="queue-search-input">Søk i sakskø</label>
        <input
          id="queue-search-input"
          type="search"
          class="input-control"
          placeholder="Søk på saksnr, namn, emne…"
          value="${s(r.searchQuery)}"
        />
        <label class="sr-only" for="priority-filter-select">Filtrer på prioritet</label>
        <select id="priority-filter-select" class="input-control">
          <option value="Alle" ${r.priorityFilter==="Alle"?"selected":""}>Alle prioritetar</option>
          <option value="Kritisk" ${r.priorityFilter==="Kritisk"?"selected":""}>Kritisk</option>
          <option value="Høg" ${r.priorityFilter==="Høg"?"selected":""}>Høg</option>
          <option value="Normal" ${r.priorityFilter==="Normal"?"selected":""}>Normal</option>
          <option value="Lav" ${r.priorityFilter==="Lav"?"selected":""}>Lav</option>
        </select>
      </div>
      <div class="status-filter-row" role="group" aria-label="Filtrer på status">
        ${o.map(d=>`
          <button
            type="button"
            class="filter-chip ${r.statusFilter===d.id?"is-active":""}"
            data-status-filter="${s(d.id)}"
          >${s(d.label)}</button>`).join("")}
      </div>
    </div>
    <div class="queue-list" role="list">
      ${S}
    </div>
  `;const b=e.querySelector("#queue-search-input");b==null||b.addEventListener("input",()=>{a.onSearchChange(b.value)});const m=e.querySelector("#priority-filter-select");m==null||m.addEventListener("change",()=>{a.onPriorityFilterChange(m.value)}),e.querySelectorAll("[data-status-filter]").forEach(d=>{d.addEventListener("click",()=>{const p=d.dataset.statusFilter;p&&a.onStatusFilterChange(p)})}),e.querySelectorAll("[data-ticket-id]").forEach(d=>{d.addEventListener("click",()=>{const p=d.dataset.ticketId;p&&a.onSelectTicket(p)})})}function $e(e,r,t){for(const a of t){if(a.isTraining)continue;const i=e.querySelector(`[data-sla-ticket="${a.id}"]`);if(!i)continue;const n=r.progressByTicket[a.id];if(!n||n.status==="loyst")continue;const o=w(a,n,r.elapsedSeconds);i.textContent=`${o<0?"SLA broten ":"SLA "}${N(o)}`,i.classList.toggle("sla-warn",o<=180&&o>=0),i.classList.toggle("sla-breach",o<0)}}function Me(e,r,t,a,i){var f,d,p,g,P;if(!r){e.innerHTML="",e.hidden=!0;return}e.hidden=!1;const n=Q(a,t.progressByTicket),o=a.filter(y=>!y.isTraining),l=o.map(y=>{const c=t.progressByTicket[y.id],v=(c==null?void 0:c.status)??"ny",D=c!=null&&c.score?`${c.score.total} / 100`:"—",se=v==="loyst"&&(c!=null&&c.score)?c.score.resolutionPoints===40?"Optimal":"Feil/lappverk":"Ikkje lukka",le=v==="loyst"&&(c!=null&&c.score)?c.score.slaOnTime?"Innanfor":"Overskriden":"—",W=(c==null?void 0:c.closureNote.trim())??"";return`
        <tr>
          <td><strong>${s(y.id)}</strong></td>
          <td>
            <div>${s(y.title)}</div>
            ${W?`<div class="summary-note">Notat: ${s(W)}</div>`:""}
          </td>
          <td><span class="badge status-badge status-${s(v)}">${s(H(v))}</span></td>
          <td>${s(se)}</td>
          <td>${s(le)}</td>
          <td><strong>${s(D)}</strong></td>
        </tr>
      `}).join(""),u=t.studentName.trim()||"Ikkje fylt ut",S=new Date().toLocaleDateString("nn-NO",{day:"2-digit",month:"2-digit",year:"numeric"});e.innerHTML=`
    <div class="modal-backdrop" data-summary-backdrop="true">
      <div class="modal-dialog modal-lg" role="dialog" aria-modal="true" aria-labelledby="summary-modal-title">
        <div class="modal-header">
          <div>
            <h2 id="summary-modal-title">Skiftrapport og skiftbevis</h2>
            <p class="modal-subtitle">Skifttid så langt: ${s(N(t.elapsedSeconds))} · ${s(o.length)} vurderte saker (ØVING-01 tel ikkje)</p>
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
              value="${s(t.studentName)}"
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
                <div><strong>Dato:</strong> ${s(S)}</div>
                <div><strong>Skifttid:</strong> ${s(N(t.elapsedSeconds))}</div>
              </div>
            </div>
            <div class="cert-student">
              Elev: <strong id="cert-student-name">${s(u)}</strong>
            </div>
          </div>
          <div class="summary-kpi-grid">
            <div class="summary-kpi">
              <span>Løyste saker</span>
              <strong>${s(n.resolvedCount)} / ${s(n.totalTickets)}</strong>
            </div>
            <div class="summary-kpi">
              <span>Optimale rotårsaksfiks</span>
              <strong>${s(n.optimalCount)} / ${s(n.resolvedCount||n.totalTickets)}</strong>
            </div>
            <div class="summary-kpi">
              <span>Innanfor SLA</span>
              <strong>${s(n.slaOnTimeCount)}</strong>
            </div>
            <div class="summary-kpi">
              <span>Samla poengsum</span>
              <strong>${s(n.totalPoints)} / ${s(n.maxPoints)} (${s(n.overallPercent)}%)</strong>
            </div>
          </div>

          <div class="summary-grade-box">
            <div class="summary-grade-title">${s(n.gradeLabel)}</div>
            <p>${s(n.summaryFeedback)}</p>
          </div>

          <div class="summary-table-wrap">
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
                ${l}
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
  `,(f=e.querySelector("[data-summary-backdrop]"))==null||f.addEventListener("click",y=>{y.target===y.currentTarget&&i.onClose()}),(d=e.querySelector("#summary-close-btn"))==null||d.addEventListener("click",i.onClose);const b=e.querySelector("#summary-student-name"),m=e.querySelector("#cert-student-name");b==null||b.addEventListener("input",()=>{i.onStudentNameChange(b.value),m&&(m.textContent=b.value.trim()||"Ikkje fylt ut")}),(p=e.querySelector("#summary-print-btn"))==null||p.addEventListener("click",i.onPrintReport),(g=e.querySelector("#summary-download-btn"))==null||g.addEventListener("click",i.onDownloadReport),(P=e.querySelector("#summary-reset-btn"))==null||P.addEventListener("click",i.onResetShift)}function Le(e,r){const t=r.status==="loyst",a=r.askedDialogueIds.map(l=>e.dialogueOptions.find(u=>u.id===l)).filter(l=>!!l),i=e.dialogueOptions.filter(l=>!r.askedDialogueIds.includes(l.id)),n=a.map(l=>`
      <div class="chat-msg chat-agent">
        <div class="chat-author">Du (IT-Brukarstøtte)</div>
        <div class="chat-bubble">${I(l.agentMessage)}</div>
      </div>
      <div class="chat-msg chat-user">
        <div class="chat-author">
          ${s(e.requesterName)}
          <span class="chat-hint-pill ${l.helpful?"is-helpful":"is-neutral"}">
            ${l.helpful?"Nyttig avklaring":"Lite relevant"}
          </span>
        </div>
        <div class="chat-bubble">${I(l.userReply)}</div>
        <div class="chat-pedagogy">${I(l.feedback)}</div>
      </div>
    `).join(""),o=i.length===0?'<p class="muted-note">Alle spørsmål i denne saka er stilte.</p>':i.map(l=>`
            <button
              type="button"
              class="dialogue-choice-btn"
              data-ask-dialogue="${s(l.id)}"
              ${t?"disabled":""}
            >
              <span class="dialogue-choice-prefix">Tema:</span>
              <span>${s(l.label)}</span>
            </button>
          `).join("");return`
    <div class="tab-section">
      <div class="chat-thread" aria-live="polite">
        <div class="chat-msg chat-user">
          <div class="chat-author">${s(e.requesterName)} · kl. ${s(e.reportedAt)}</div>
          <div class="chat-bubble">${I(e.initialMessage)}</div>
        </div>
        ${n}
      </div>

      <div class="question-picker">
        <h3>Vel kva du vil avklare med brukaren</h3>
        <p class="section-lead">Vel eit tema under – chatten viser korleis du formulerer spørsmålet høfleg og tydeleg til brukaren.</p>
        <div class="question-list">
          ${o}
        </div>
      </div>
    </div>
  `}function Re(e,r){const t=r.status==="loyst",a=r.ranToolIds.length,i=e.diagnosticTools.map(n=>{const o=r.ranToolIds.includes(n.id);return`
        <article class="tool-card ${o?"is-ran":""}">
          <div class="tool-card-head">
            <div>
              <span class="tool-cat-badge">${s(n.category)}</span>
              <h3>${s(n.title)}</h3>
              <code class="tool-command">${s(n.command)}</code>
            </div>
            <button
              type="button"
              class="btn ${o?"btn-secondary":"btn-primary"}"
              data-run-tool="${s(n.id)}"
              ${o||t?"disabled":""}
            >
              ${o?"Køyrd":"Køyr sjekk"}
            </button>
          </div>
          ${o?`
            <pre class="terminal-output"><code>${s(n.output)}</code></pre>
            <div class="tool-finding ${n.keyFinding?"is-key":""}">
              <strong>${n.keyFinding?"Viktig funn:":"Observasjon:"}</strong>
              <span>${I(n.summaryHint)}</span>
            </div>
          `:""}
        </article>
      `}).join("");return`
    <div class="tab-section">
      <div class="diagnose-intro">
        <div>
          <h3>Diagnoseverktøy og loggar</h3>
          <p class="section-lead">Køyr relevante kommandoar for å stadfeste rotårsaka før du lukkar saka (${s(a)}/${s(e.diagnosticTools.length)} køyrde).</p>
        </div>
      </div>
      <div class="tool-grid">
        ${i}
      </div>
    </div>
  `}function Oe(e,r){const t=r.score;return t?`
    <section class="score-card ${t.resolutionPoints===40?"score-good":"score-warn"}" aria-label="Resultat for saka">
      <div class="score-card-top">
        <div>
          <span class="score-eyebrow">${e.isTraining?"Øvingssaka er lukka og vurdert (tel ikkje i skiftrapport)":"Saka er lukka og vurdert"}</span>
          <h3>Resultat for ${s(e.id)}: ${s(t.total)} / 100 poeng</h3>
        </div>
        <div class="score-card-actions">
          ${e.isTraining?`<button type="button" class="btn btn-secondary" data-reset-training="${s(e.id)}">Nullstill øvingssak</button>`:""}
          <button type="button" class="btn btn-secondary" data-reopen-ticket="true">
            Opne sak på nytt
          </button>
        </div>
      </div>

      <div class="score-breakdown">
        <div class="score-metric">
          <span>Samtale</span>
          <strong>${s(t.dialoguePoints)} / 20</strong>
        </div>
        <div class="score-metric">
          <span>Diagnose</span>
          <strong>${s(t.diagnosticPoints)} / 25</strong>
        </div>
        <div class="score-metric">
          <span>Tiltak / Løysing</span>
          <strong>${s(t.resolutionPoints)} / 40</strong>
        </div>
        <div class="score-metric">
          <span>Dokumentasjon & KB</span>
          <strong>${s(t.documentationPoints)} / 15</strong>
        </div>
        <div class="score-metric">
          <span>${e.isTraining?"Øving":`SLA-mål (${s(e.slaMinutes)} min)`}</span>
          <strong>${e.isTraining?"Tel ikkje":t.slaOnTime?"Innanfor":"Overskriden"}</strong>
        </div>
      </div>

      <ul class="score-feedback-list">
        ${t.feedback.map(i=>`<li>${I(i)}</li>`).join("")}
      </ul>
    </section>
  `:""}function Be(e,r,t){const a=r.status==="loyst",i=e.resolutionOptions.map(l=>{const u=r.selectedResolutionId===l.id;return`
        <label class="resolution-card ${u?"is-chosen":""} ${a?"is-disabled":""}">
          <input
            type="radio"
            name="resolution-${s(e.id)}"
            value="${s(l.id)}"
            ${u?"checked":""}
            ${a?"disabled":""}
          />
          <div class="resolution-body">
            <div class="resolution-title">${I(l.title)}</div>
            <div class="resolution-desc">${I(l.description)}</div>
          </div>
        </label>
      `}).join(""),n=t.map(l=>`<option value="${s(l.id)}" ${r.referencedKbId===l.id?"selected":""}>${s(l.id)} – ${s(l.title)}</option>`).join(""),o=!!r.selectedResolutionId&&!a;return`
    <div class="tab-section">
      ${a?Oe(e,r):""}

      <div class="resolution-section">
        <h3>1. Vel løysingstiltak</h3>
        <p class="section-lead">Vel tiltaket som løyser sjølve rotårsaka på ein trygg og varig måte.</p>
        <div class="resolution-list">
          ${i}
        </div>
      </div>

      <div class="documentation-section">
        <h3>2. Dokumenter løysinga og lenkje til kunnskapsbasen</h3>
        <div class="doc-grid">
          <div class="form-field">
            <label for="kb-reference-select">Referanse til intern kunnskapsbase (KB)</label>
            <div class="kb-select-row">
              <select id="kb-reference-select" class="input-control" ${a?"disabled":""}>
                <option value="">— Vel passande KB-artikkel —</option>
                ${n}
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
              ${a?"disabled":""}
            >${s(r.closureNote)}</textarea>
          </div>
        </div>

        ${a?"":`
          <div class="resolve-actions">
            <button
              type="button"
              id="resolve-ticket-btn"
              class="btn btn-primary btn-lg"
              ${o?"":"disabled"}
            >
              Lukk og vurder sak
            </button>
            <span class="resolve-hint">
              ${o?"Klar til lukking! Du kan framleis opne saka på nytt etterpå om du vil øve meir.":"Vel eitt løysingstiltak ovanfor før du kan lukke saka."}
            </span>
          </div>
        `}
      </div>
    </div>
  `}function Ee(e,r,t,a,i){var p,g,P,y,c;if(!t){e.innerHTML=`
      <div class="empty-workspace">
        <h2>Ingen sak vald</h2>
        <p>Vel ei sak frå sakskøen til venstre for å starte feilsøkinga.</p>
      </div>
    `;return}const n=r.progressByTicket[t.id],o=w(t,n,r.elapsedSeconds),l=n.status==="loyst"?(p=n.score)!=null&&p.slaOnTime?"sla-ok":"sla-breach":o<0?"sla-breach":o<=180?"sla-warn":"sla-ok";let u="";r.activeTab==="samtale"?u=Le(t,n):r.activeTab==="diagnose"?u=Re(t,n):u=Be(t,n,a);const S=t.dialogueOptions.filter(v=>v.helpful&&n.askedDialogueIds.includes(v.id)).length,b=t.isTraining?`
      <div class="training-banner" role="note">
        <strong>Øvingssak – prøv deg trygt fram!</strong>
        <span>Denne saka tel ikkje på skiftpoenga. Prøv flyten: <b>1. Samtale</b> → <b>2. Diagnose</b> → <b>3. Løysing + KB + notat</b> → <b>Lukk sak</b>.</span>
      </div>
    `:"";e.innerHTML=`
    <div class="ticket-header-card">
      <div class="ticket-header-top">
        <div class="ticket-breadcrumbs">
          <span class="ticket-id-lg">${s(t.id)}</span>
          ${t.isTraining?'<span class="badge badge-training">Øvingssak</span>':""}
          <span class="badge">${s(t.category)}</span>
          ${t.isTraining?"":`<span class="badge prio-badge">${s(t.priority)} prioritet</span>`}
          <span class="badge status-badge status-${s(n.status)}">${s(H(n.status))}</span>
        </div>
        <div class="ticket-header-actions">
          ${t.isTraining?`
            <span class="sla-pill">Øving · tel ikkje</span>
            <button type="button" class="btn btn-secondary" data-reset-training="${s(t.id)}">
              Nullstill øvingssak
            </button>
          `:`
            <span class="sla-pill ${l}" data-detail-sla="${s(t.id)}">
              ${n.status==="loyst"?`Løyst på ${s(N(n.resolvedAtElapsedSec??0))}`:o<0?`SLA broten (${s(N(o))})`:`SLA att: ${s(N(o))}`}
            </span>
          `}
          ${n.status!=="loyst"?`
            <select id="ticket-status-select" class="input-control compact-select" aria-label="Endre saksstatus">
              <option value="ny" ${n.status==="ny"?"selected":""}>Ny</option>
              <option value="paagar" ${n.status==="paagar"?"selected":""}>Pågår</option>
              <option value="ventar" ${n.status==="ventar"?"selected":""}>Ventar på brukar</option>
            </select>
          `:""}
          <button type="button" class="btn btn-secondary" data-open-kb-global="true">
            Kunnskapsbase
          </button>
        </div>
      </div>

      <h1 class="ticket-title">${s(t.title)}</h1>

      <div class="ticket-meta-grid">
        <div><span class="meta-label">Innmelder:</span> ${s(t.requesterName)} (${s(t.requesterRole)})</div>
        <div><span class="meta-label">Eining / system:</span> ${s(t.device)}</div>
        <div><span class="meta-label">Innmeldt:</span> kl. ${s(t.reportedAt)}</div>
      </div>
    </div>

    ${b}

    <div class="workspace-tabs" role="tablist" aria-label="Arbeidsområde for sak">
      <button
        type="button"
        role="tab"
        aria-selected="${r.activeTab==="samtale"}"
        class="tab-btn ${r.activeTab==="samtale"?"is-active":""}"
        data-tab="samtale"
      >
        1. Samtale med brukar
        <span class="tab-count">${s(n.askedDialogueIds.length)}/${s(t.dialogueOptions.length)}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${r.activeTab==="diagnose"}"
        class="tab-btn ${r.activeTab==="diagnose"?"is-active":""}"
        data-tab="diagnose"
      >
        2. Diagnoseverktøy
        <span class="tab-count">${s(n.ranToolIds.length)}/${s(t.diagnosticTools.length)}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${r.activeTab==="loysing"}"
        class="tab-btn ${r.activeTab==="loysing"?"is-active":""}"
        data-tab="loysing"
      >
        3. Løysing & dokumentasjon
        ${n.status==="loyst"&&n.score?`<span class="tab-count is-done">${s(n.score.total)}p</span>`:S>0&&n.ranToolIds.length>0?'<span class="tab-count">Klar</span>':""}
      </button>
    </div>

    <div class="workspace-panel">
      ${u}
    </div>
  `,e.querySelectorAll("[data-tab]").forEach(v=>{v.addEventListener("click",()=>{const D=v.dataset.tab;D&&i.onTabChange(D)})});const m=e.querySelector("#ticket-status-select");m==null||m.addEventListener("change",()=>{const v=m.value;i.onStatusChange(t.id,v)}),(g=e.querySelector("[data-open-kb-global]"))==null||g.addEventListener("click",()=>{i.onOpenKb()}),e.querySelectorAll("[data-ask-dialogue]").forEach(v=>{v.addEventListener("click",()=>{const D=v.dataset.askDialogue;D&&i.onAskDialogue(t.id,D)})}),e.querySelectorAll("[data-run-tool]").forEach(v=>{v.addEventListener("click",()=>{const D=v.dataset.runTool;D&&i.onRunTool(t.id,D)})}),e.querySelectorAll(`input[name="resolution-${t.id}"]`).forEach(v=>{v.addEventListener("change",()=>{v.checked&&i.onSelectResolution(t.id,v.value)})});const f=e.querySelector("#kb-reference-select"),d=e.querySelector("#closure-note-input");f==null||f.addEventListener("change",()=>{i.onUpdateDocumentation(t.id,(d==null?void 0:d.value)??n.closureNote,f.value)}),d==null||d.addEventListener("input",()=>{i.onUpdateDocumentation(t.id,d.value,(f==null?void 0:f.value)??n.referencedKbId)}),(P=e.querySelector("[data-preview-kb]"))==null||P.addEventListener("click",()=>{const v=(f==null?void 0:f.value)||void 0;i.onOpenKb(v)}),(y=e.querySelector("#resolve-ticket-btn"))==null||y.addEventListener("click",()=>{i.onResolveTicket(t.id)}),(c=e.querySelector("[data-reopen-ticket]"))==null||c.addEventListener("click",()=>{i.onReopenTicket(t.id)}),e.querySelectorAll("[data-reset-training]").forEach(v=>{v.addEventListener("click",()=>{i.onResetTrainingTicket(t.id)})})}function we(e,r,t){if(!t||t.isTraining)return;const a=e.querySelector(`[data-detail-sla="${t.id}"]`);if(!a)return;const i=r.progressByTicket[t.id];if(!i||i.status==="loyst")return;const n=w(t,i,r.elapsedSeconds);a.textContent=n<0?`SLA broten (${N(n)})`:`SLA att: ${N(n)}`,a.classList.remove("sla-ok","sla-warn","sla-breach"),a.classList.add(n<0?"sla-breach":n<=180?"sla-warn":"sla-ok")}function Fe(){try{const e=localStorage.getItem(Y);if(e==="light"||e==="dark")return e}catch{}return"auto"}function ee(e){var r;return e==="dark"?!0:e==="light"?!1:((r=window.matchMedia)==null?void 0:r.call(window,"(prefers-color-scheme: dark)").matches)??!1}function te(e){const r=document.documentElement;e==="light"||e==="dark"?r.setAttribute("data-theme",e):r.removeAttribute("data-theme")}const re=document.querySelector("#app");if(!re)throw new Error("Fann ikkje #app-elementet i DOM-en.");let k=ue(A),L=Fe();te(L);var V;const C={isOpen:!1,query:"",selectedArticleId:((V=K[0])==null?void 0:V.id)??""};let R=!1;re.innerHTML=`
  <header class="topbar">
    <div class="topbar-brand">
      <a class="topbar-back" href="https://frodolini.github.io/">← Sandkassa</a>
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
`;const F=document.querySelector("#queue-panel"),ae=document.querySelector("#ticket-workspace"),x=document.querySelector("#kb-modal-root"),Ke=document.querySelector("#summary-modal-root"),He=document.querySelector("#shift-clock-pill"),ie=document.querySelector("#toggle-theme-btn");function ne(){const e=ee(L);ie.textContent=e?"Lyst tema":"Mørkt tema"}function U(){He.textContent=`Skifttid: ${N(k.elapsedSeconds)}`}function q(){return A.find(e=>e.id===k.selectedTicketId)??A[0]}function T(e=!1){const r=document.activeElement,t=e||(r==null?void 0:r.id)==="queue-search-input",a=t&&r instanceof HTMLInputElement?r.selectionStart:null;if(Ae(F,k,A,{onSelectTicket:i=>{me(k,i),h(k),T(),j()},onStatusFilterChange:i=>{k.statusFilter=i,h(k),T()},onPriorityFilterChange:i=>{k.priorityFilter=i,h(k),T()},onSearchChange:i=>{k.searchQuery=i,h(k),T(!0)}}),t){const i=F.querySelector("#queue-search-input");i&&(i.focus(),a!==null&&i.setSelectionRange(a,a))}}function j(){const e=q();Ee(ae,k,e,K,{onTabChange:r=>{k.activeTab=r,h(k),j()},onStatusChange:(r,t)=>{fe(k,r,t),h(k),T(),j()},onAskDialogue:(r,t)=>{ve(k,r,t),h(k),T(),j()},onRunTool:(r,t)=>{be(k,r,t),h(k),T(),j()},onSelectResolution:(r,t)=>{ye(k,r,t),h(k),j()},onUpdateDocumentation:(r,t,a)=>{Z(k,r,t,a),h(k)},onResolveTicket:r=>{const t=A.find(a=>a.id===r);t&&he(k,t)&&(h(k),T(),j())},onReopenTicket:r=>{Se(k,r),h(k),T(),j()},onResetTrainingTicket:r=>{De(k,r),k.activeTab="samtale",h(k),T(),j()},onOpenKb:r=>{r&&(C.selectedArticleId=r),C.isOpen=!0,M()}})}function M(e=!1){var o;const r=document.activeElement,t=e||(r==null?void 0:r.id)==="kb-search-input",a=t&&r instanceof HTMLInputElement?r.selectionStart:null,i=q(),n=i?((o=k.progressByTicket[i.id])==null?void 0:o.status)==="loyst":!0;if(Ce(x,C,K,i==null?void 0:i.id,n,{onClose:()=>{C.isOpen=!1,M()},onSearchChange:l=>{C.query=l,M(!0)},onSelectArticle:l=>{C.selectedArticleId=l,M()},onLinkToCurrentTicket:l=>{if(!i)return;const u=k.progressByTicket[i.id];Z(k,i.id,u.closureNote,l),k.activeTab="loysing",C.isOpen=!1,h(k),M(),j()}}),t&&C.isOpen){const l=x.querySelector("#kb-search-input");l&&(l.focus(),a!==null&&l.setSelectionRange(a,a))}}function Ue(){const e=Te(k,A),r=new Blob([e],{type:"application/json;charset=utf-8"}),t=URL.createObjectURL(r),a=document.createElement("a"),i=new Date().toISOString().slice(0,16).replace(/[:T]/g,"-");a.href=t,a.download=`brukarstotte-skiftrapport-${i}.json`,document.body.appendChild(a),a.click(),a.remove(),URL.revokeObjectURL(t)}function B(){Me(Ke,R,k,A,{onClose:()=>{R=!1,B()},onStudentNameChange:e=>{Pe(k,e),h(k)},onPrintReport:()=>{window.print()},onDownloadReport:Ue,onResetShift:()=>{window.confirm("Er du sikker på at du vil nullstille heile skiftet og starte på nytt?")&&(k=O(A),h(k),R=!1,U(),B(),T(),j())}})}var J;(J=document.querySelector("#open-kb-btn"))==null||J.addEventListener("click",()=>{C.isOpen=!0,M()});var _;(_=document.querySelector("#open-summary-btn"))==null||_.addEventListener("click",()=>{R=!0,B()});ie.addEventListener("click",()=>{L=ee(L)?"light":"dark",te(L);try{localStorage.setItem(Y,L)}catch{}ne()});document.addEventListener("keydown",e=>{e.key==="Escape"&&(C.isOpen?(C.isOpen=!1,M()):R&&(R=!1,B()))});ne();U();T();j();window.setInterval(()=>{k.elapsedSeconds+=1,k.elapsedSeconds%5===0&&h(k),U(),$e(F,k,A),we(ae,k,q())},1e3);
