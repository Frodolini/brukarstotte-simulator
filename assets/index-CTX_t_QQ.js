(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const l of i.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&n(l)}).observe(document,{childList:!0,subtree:!0});function t(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(a){if(a.ep)return;a.ep=!0;const i=t(a);fetch(a.href,i)}})();const q=[{id:"KB-100",title:"Lyd og mikrofon i Teams etter tilkopling av ekstern skjerm",category:"Maskinvare",tags:["Teams","lyd","mikrofon","HDMI","øving"],summary:"Når ein koplar ein berbar PC til møteromsskjerm eller dokk med HDMI/DisplayPort, vel Windows ofte skjermen som standard lydeining. Då går lyden til ein skjerm som kanskje ikkje har høgtalarar.",symptoms:["Brukaren høyrer ingenting i Teams, eller motparten høyrer ikkje brukaren.","Lydikonet i Windows står ikkje på dempa, men namnet på avspelingseininga viser ein skjermmodell.","Lyden verka heilt fint før PC-en vart kopla til møterommet eller storskjermen."],steps:["Avklar om feilen gjeld både lyd ut og mikrofon, og om ein ekstern skjerm eller hovudsett nyleg vart kopla til.","Sjekk kva lydeining som er vald i Windows (Innstillingar → System → Lyd) og i Teams (Innstillingar → Einingar).","Set standard høgtalar og mikrofon tilbake til hovudsettet eller dei innebygde høgtalarane på PC-en.","Køyr ein rask testanrop-sjekk i Teams for å stadfeste at både lyd og mikrofon verkar."],prevention:"Vis brukarar korleis dei raskt byter lydeining via høgtalarikonet på oppgåvelinja (`Win + Ctrl + V`) før møte."},{id:"KB-101",title:"Nettverksskrivar står som «Fråkopla» etter straumbrot eller DHCP-fornying",category:"Utskrift",tags:["skrivar","WSD","TCP/IP","DHCP","fråkopla"],summary:"Windows legg ofte til nettverksskrivarar med WSD-port (Web Services for Devices). Når skrivaren får ny IP-adresse frå DHCP etter omstart eller helg, mistar WSD-porten kontakten og skrivaren blir ståande som «Fråkopla».",symptoms:["Skrivaren står som «Fråkopla» (Offline) i Windows, sjølv om han er påslått og tilkopla nettverket.","Utskrifter blir ståande i kø utan feilmelding på skrivarskjermen.","Skrivaren har ei ny IP-adresse på konfigurasjonsarket samanlikna med portinnstillinga på PC-en."],steps:["Sjekk faktisk IP-adresse på skrivaren (nettverksmeny / konfigurasjonsark) og ping adressa frå klienten.","Kontroller skrivarporten i Windows med `Get-Printer` eller Skrivareigenskapar → Portar.","Opprett ein DHCP-reservasjon (eller statisk IP utanfor DHCP-skopet) for MAC-adressa til skrivaren.","Bytt port på skrivaren frå WSD til ein Standard TCP/IP-port med den faste IP-adressa.","Tøm eventuelle fastlåste jobbar i `Spooler` og send ei testutskrift."],prevention:"Bruk alltid Standard TCP/IP-port mot fast IP / DHCP-reservasjon på delte skuleskrivarar i staden for WSD."},{id:"KB-102",title:"Follow-Me-utskrift frå BYOD: brukarnamn-mismatch og RFID-kort",category:"Utskrift",tags:["Follow-Me","BYOD","utskrift","UPN","RFID","PaperCut"],summary:"På skulen sitt Follow-Me-system (t.d. PaperCut / SafeQ) blir utskriftsjobbar knytte til brukaren sitt fulle skulebrukarnamn (UPN) eller identitet i køsystemet. Private PC-ar sender ofte det lokale Windows/macOS-brukarnamnet i staden.",symptoms:["Brukar får ingen feilmelding på eigen PC, men ser ingen jobbar når kortet blir skanna på skrivaren.","Andre brukarar kan skrive ut normalt på same Follow-Me-skrivar.","Jobben ligg i utskriftskøen under eit lokalt namn som `ola` eller `Brukar` i staden for `ola.nordmann@skule.no`."],steps:["Sjekk i administrasjonspanelet for utskriftsserveren kva brukarnamn jobben kom inn med.","Kontroller om utskriftsklienten / web-opplastinga er pålogga med skulekonto (Microsoft 365 / Feide / AD-UPN).","Installer eller logg inn på nytt i Mobility Print / Follow-Me-klienten med full e-post/UPN (`fornamn.etternamn@skule.no`).","Om brukaren har nytt elevkort, sjekk at RFID-nummeret er kopla til rett konto i utskriftsportalen."],prevention:"Tilby Mobility Print eller web-utskrift der brukaren autentiserer seg direkte med skulekonto, og dokumenter korleis nytt adgangskort blir para."},{id:"KB-103",title:"Ingen internettilgang på éin klient: skilje mellom IP/ruting og DNS-feil",category:"Nettverk",tags:["DNS","ipconfig","ping","nslookup","Wi-Fi","nettverk"],summary:"Når «internett ikkje verkar» i nettlesaren, må førstelinje skilje mellom manglande lokal tilkopling/ruting og feil i DNS-namneoppslag. Ein PC med statisk, ugyldig DNS vil svare på ping til IP-adresse, men feile på domenenamn.",symptoms:["Nettlesaren melder `DNS_PROBE_FINISHED_NXDOMAIN` eller «Fann ikkje tenaren».","Andre einingar på same Wi-Fi verkar som normalt.","`ping 1.1.1.1` svarar, medan `ping vg.no` eller `nslookup` feilar."],steps:["Køyr `ipconfig /all` og sjekk om IPv4 og DNS kjem frå DHCP eller om DNS er sett statisk til ei ugyldig adresse.","Test lag-3-tilkopling med `ping <standard-gateway>` og `ping 1.1.1.1`.","Test namneoppslag med `nslookup www.stord.vgs.no`.","Fjern manuell/statisk DNS på nettverkskortet slik at DNS blir henta automatisk frå DHCP, og køyr `ipconfig /flushdns`."],prevention:"Unngå manuelle DNS-innstillingar på elev- og lærar-PC-ar; bruk skulen sin DHCP-tildelte DNS for intern namneløysing og filtrering."},{id:"KB-104",title:"Eksternt skrivebord (RDP) blir blokkert på grunn av Public-nettverksprofil",category:"Nettverk",tags:["RDP","brannmur","Public","Private","Domain","Windows 11"],summary:"Windows 11 set av og til eit kablet eller trådlaust nettverk til `Public` dersom NLA (Network Location Awareness) ikkje kjenner att domenet eller gatewayen etter omstart. Då blokkerer Windows Defender Firewall innkommande RDP på port TCP 3389.",symptoms:["RDP-klienten timar ut eller seier «Remote Desktop can't connect to the remote computer».","Mål-PC-en svarar på ping eller er påslått på labben.","`Get-NetConnectionProfile` viser `NetworkCategory : Public`."],steps:["Verifiser på mål-PC-en at Eksternt skrivebord er aktivert og at tenesta `TermService` køyrer.","Sjekk nettverksprofil med `Get-NetConnectionProfile` og test port 3389 lokalt med `Test-NetConnection -Port 3389`.","Endre nettverksprofilen til `Private` med `Set-NetConnectionProfile -NetworkCategory Private`. (`DomainAuthenticated` kan du ikkje setje sjølv. Den profilen kjem når PC-en når ein domenekontrollar.)","Ikkje skru av brannmuren globalt — la brannmurreglane for Private/Domain styre tilgangen trygt."],prevention:"Sikre at DHCP-domenesuffiks og tilgang til domenekontrollar verkar ved oppstart, slik at NLA klassifiserer skulenettet rett."},{id:"KB-105",title:"Gjenteken AD-kontolåsing om morgonen etter passordbyte",category:"Identitet",tags:["AD","kontolåsing","lockout","Credential Manager","mobil","e-post"],summary:"Når ein brukar skiftar passord, kan gamle lagra legitimasjonar i Windows Credential Manager, nettlesarar eller e-postklientar på mobil/nettbrett sende feil passord i bakgrunnen og låse AD-kontoen.",symptoms:["Kontoen blir låst kvar morgon eller kort tid etter at IT låser han opp.","Hendingsloggen på domenekontrollaren (Event ID 4740) viser kva eining eller klient som utløyste låsinga.","Brukaren har nyleg bytta passord."],steps:["Sjekk sikkerheitslogg (Event ID 4740) for `Caller Computer Name` eller klientkjelde.","Gå gjennom Windows Credential Manager (`cmdkey /list`) på PC-en og slett utdaterte oppføringar for Microsoft 365, nettverksdiskar eller Wi-Fi.","Be brukaren oppdatere passord eller fjerne/leggje inn kontoen på nytt i e-postappen på mobil og nettbrett.","Lås opp kontoen i Active Directory etter at kjelda til feila innloggingar er rydda opp."],prevention:"Minn brukarar på å oppdatere passord på både mobil, nettbrett og lagra nettverksressursar straks etter passordbyte."},{id:"KB-106",title:"Handtering av phishing- og svindel-e-post til elevar og tilsette",category:"Tryggleik",tags:["phishing","tryggleik","e-post","SPF","DKIM","MFA"],summary:"Mistenkelege e-postar som trugar med at «kontoen går ut i dag» nyttar hastverk og falske lenkjer for å stele brukarnamn, passord og MFA-kodar. Førstelinje skal aldri be brukaren klikke på lenkja for å «teste».",symptoms:["Avsendaradressa har eit eksternt eller liknande domene (t.d. `stord-it-support.com` i staden for `stord.vgs.no` / `vlfk.no`).","Teksten pressar på med kort tidsfrist («innan kl. 15»).","Lenkja peikar til eit ukjent innloggingsskjema utanfor Microsoft / Feide."],steps:["Be brukaren la vere å klikke på lenkjer eller opne vedlegg, og spør om dei allereie har skrive inn passord.","Kontroller avsendaradresse, Reply-To, meldingshovud (`Authentication-Results`: SPF/DKIM/DMARC) og kvar lenkja går, utan å opne ho. Hugs at godkjend SPF berre viser at domenet er ekte, ikkje at avsendaren er til å stole på.","Rapporter e-posten til IT-tryggleik / blokker avsendar og domene i e-postfilteret, og be brukaren slette/rapportere som phishing.","Dersom brukaren alt har klikka og gitt frå seg passord: tving passordbyte straks, avslutt aktive økter og sjekk MFA/innloggingsloggar."],prevention:"Bruk MFA, opplys tilsette og elevar om korleis offisielle IT-varsel ser ut, og bruk e-postmerking for eksterne avsendarar."},{id:"KB-107",title:"Full systemdisk (C:) gir ekstremt treg PC og feil i Windows Update",category:"System",tags:["disk","lagring","Windows Update","Teams","cache","treg"],summary:"Når ledig plass på `C:` fell under nokre hundre megabyte, klarer ikkje Windows å skrive sidevekslingsfil, mellomlagre oppdateringar eller køyre applikasjonar effektivt.",symptoms:["Ekstremt treg oppstart og program som heng.","Windows Update feilar med feilkode knytt til manglande diskplass (t.d. `0x80070070`).","`C:` viser raud stolpe og under 1 GB ledig plass."],steps:["Kontroller ledig diskplass med `Get-PSDrive C` og finn dei største mappene (ofte `Downloads`, `Temp`, `Windows Update`-cache eller Teams/nettlesar-cache).","Køyr Diskopprydding / Storage Sense, slett gamle mellombelse filer og rydd opp i store filer i samråd med brukaren.","Sørg for minst 15–20 GB ledig plass på `C:` før du startar Windows Update på nytt.","Ikkje slett brukarfiler utan samtykke, og unngå å reinstallere Windows før plassproblemet er løyst."],prevention:"Aktiver Storage Sense og lær brukarane å lagre store video- og prosjektfiler i OneDrive eller på tildelt nettverksområde."},{id:"KB-108",title:"USB-C-dokk ladar PC-en, men gir ikkje bilete til ekstern skjerm",category:"Maskinvare",tags:["USB-C","dokk","skjerm","DisplayPort","Alt Mode","maskinvare"],summary:"Ikkje alle USB-C-kablar og ikkje alle USB-C-portar støttar videosignal (DisplayPort Alt Mode). Ein rein ladekabel (USB 2.0 + Power Delivery) vil gi straum til PC-en, men kan ikkje overføre bilete til dokken.",symptoms:["PC-en viser at han ladar via dokken, men ekstern skjerm melder «No signal».","Windows finn berre éin skjerm i Skjerminnstillingar.","Brukaren har nyleg bytta kabel eller plugga i ein annan port på PC-en."],steps:["Spør om brukaren bruker den originale USB-C-kabelen som følgde med dokken, og kva port på PC-en som blir brukt.","Kontroller skjermdeteksjon i Einingsbehandling (Device Manager) / PowerShell og sjekk om porten på PC-en har DisplayPort- eller Thunderbolt-symbol.","Test med godkjend USB-C-kabel som støttar DisplayPort Alt Mode (ein fullverdig USB-C- eller Thunderbolt-kabel) i rett port på PC-en.","Sjekk også at inngangskjelda på sjølve skjermen står på rett inngang (HDMI/DP), og oppdater dokk-/grafikkdrivar ved behov."],prevention:"Merk originale dokk-kablar tydeleg på klasserom og arbeidsplassar slik at dei ikkje blir forveksla med reine mobil-ladekablar."}],I=[{id:"ØVING-01",isTraining:!0,title:"Lyd og mikrofon verkar ikkje i Teams før møtet",category:"Maskinvare",priority:"Normal",slaMinutes:30,requesterName:"Sofie Lind",requesterRole:"Rådgjevar",device:"STORD-RAD-002 (Windows 11) + HDMI-storskjerm",reportedAt:"08:00",initialMessage:"Hei! Eg skal inn i eit Teams-møte om fem minutt, og eg høyrer ingenting når folk snakkar – og dei høyrer ikkje meg heller! Eg kopla nett PC-en til storskjermen på møterommet med HDMI-kabel.",kbArticleId:"KB-100",dialogueOptions:[{id:"d1",label:"Endring – kva skjedde før lyden forsvann?",agentMessage:"Hei Sofie! Verka lyden og hovudsettet ditt før du plugga i HDMI-kabelen til storskjermen?",userReply:"Ja, eg hadde eit anna møte på kontoret for ti minutt sidan med USB-hovudsettet mitt, og då verka både lyd og mikrofon heilt fint!",helpful:!0,feedback:"Bra! Når feilen oppstod akkurat ved HDMI-tilkopling, peikar det rett mot feil vald lydenheit."},{id:"d2",label:"Demping – er lyd eller mikrofon slått av?",agentMessage:"Kan du sjå om mikrofonknappen i Teams er kryssa over, eller om høgtalarikonet nede til høgre på PC-en står på dempa (mute)?",userReply:"Nei, verken mikrofonen i Teams eller lyden i Windows står på dempa – volumet står på 70 %.",helpful:!0,feedback:"Nyttig avklaring: Då slepp du å leite etter ein fysisk mute-brytar og kan sjekke einingslista."},{id:"d3",label:"Skjerm – viser HDMI-kabelen bilete?",agentMessage:"Kjem sjølve biletet frå PC-en opp på storskjermen via HDMI?",userReply:"Ja, biletet er skarpt og fint på skjermen, det er berre lyden som er borte.",helpful:!1,feedback:"Litt på sida når brukaren berre meldte om lyd – fokuser på lydenheiter først."}],diagnosticTools:[{id:"t1",command:"Innstillingar → System → Lyd",title:"Sjekk standard lyd- og mikrofoneining i Windows",category:"Maskinvare",output:`Vel kvar lyden skal spelast av:
  (x) DELL P2723D (NVIDIA High Definition Audio, HDMI)
  ( ) Jabra Evolve2 40

Vel eining for innspeling:
  (x) Mikrofonrekkje (Realtek, innebygd i PC-en)
  ( ) Jabra Evolve2 40`,keyFinding:!0,summaryHint:"Windows har skifta standard lydutgang til HDMI-skjermen (`DELL P2723D`) utan høgtalar, og mikrofonen står på den innebygde i staden for Jabra-hovudsettet."},{id:"t2",command:"Teams → Innstillingar → Einingar",title:"Kontroller vald høgtalar og mikrofon i Teams",category:"System",output:`Høgtalar  : Standard for systemet (DELL P2723D)
Mikrofon  : Standard for systemet (Realtek)
Testanrop : Klar til å køyre`,keyFinding:!0,summaryHint:"Teams følgjer systemstandard og brukar feil høgtalar og mikrofon."},{id:"t3",command:"Test-NetConnection teams.microsoft.com -Port 443",title:"Test nettverkstilkopling mot Teams",category:"Nettverk",output:`ComputerName     : teams.microsoft.com
RemotePort       : 443
TcpTestSucceeded : True`,keyFinding:!1,summaryHint:"Nettverket mot Teams verkar normalt."}],resolutionOptions:[{id:"r1",title:"Vel `Jabra Evolve2 40` som høgtalar og mikrofon, og køyr eit testanrop",description:"Byt lydeining frå HDMI-skjermen til hovudsettet, og spør Sofie om lyden verkar.",isOptimal:!0,feedback:"Flott jobba på øvingssaka! Dette er akkurat arbeidsflyten du skal bruke på dei 8 neste sakene òg."},{id:"r2",title:"Installer Microsoft Teams på nytt, så lydinnstillingane blir nullstilte",description:"Avinstaller Teams, last ned siste versjon og logg Sofie inn att før møtet startar om nokre minutt.",isOptimal:!1,feedback:"For tregt, og det løyser ikkje feilen: Teams følgjer valet i Windows, og der er det skjermen som er vald."},{id:"r3",title:"Trekk ut HDMI-kabelen, så Windows går tilbake til den gamle lydeininga",description:"Kopla frå storskjermen og la Sofie køyre møtet berre på skjermen til den berbare PC-en.",isOptimal:!1,feedback:"Lyden kjem nok tilbake, men Sofie mistar storskjermen. Byt heller lydeining, så får ho begge delar."},{id:"r4",title:"Byt ut Jabra-hovudsettet med eit nytt frå lageret og test på nytt",description:"Hent eit anna USB-hovudsett, plugg det i og be Sofie bruke det i staden gjennom heile møtet.",isOptimal:!1,feedback:"Hovudsettet er ikkje øydelagt. Det verka for ti minutt sidan og er berre ikkje vald som lydeining."}]},{id:"INC-2041",title:"Skrivar på lærarrommet står «Fråkopla» etter helga",category:"Utskrift",priority:"Høg",slaMinutes:25,requesterName:"Ingrid Solberg",requesterRole:"Lærar, realfag",device:"STORD-LAR-014 (Windows 11) → Ricoh MP C3004",reportedAt:"08:07",initialMessage:"God morgon! Eg prøver å skrive ut prøvar på lærarrommet før første time, men skrivaren «Ricoh-Laerarrom» står berre som «Fråkopla» på PC-en min. Han lyser grønt på panelet borte ved kopimaskina.",kbArticleId:"KB-101",dialogueOptions:[{id:"d1",label:"Omfang – berre deg eller fleire på rommet?",agentMessage:"Hei Ingrid! Skjer dette berre frå din PC, eller har kollegaer på lærarrommet same problemet i dag?",userReply:"Naboen min på pulten ved sidan av får heller ikkje skrive ut – same feilmeldinga hos han! Men vaktmeisteren sa det var eit kort straumbrot laurdag kveld.",helpful:!0,feedback:"Viktig avklaring: At fleire klientar er råka etter straumbrot tyder på nettverks-/IP-endring på sjølve skrivaren."},{id:"d2",label:"Rekvisita – sjekk papir og toner",agentMessage:"Kan du sjå etter om det er nok papir i skuffa og om det blinkar gult for toner på skjermen?",userReply:"Ja, begge skuffene er fulle av A4-papir og toneren er på 80 %. Skjermen på skrivaren viser «Klar til bruk».",helpful:!1,feedback:"Mindre relevant når statusen i Windows er «Fråkopla» – då handlar det om kommunikasjon, ikkje rekvisita."},{id:"d3",label:"Nettverk – les av IP-adressa på skrivarskjermen",agentMessage:"Kunne du trykt på «Systemstatus / Nettverk» på skrivarskjermen og lese opp IP-adressa han står med no?",userReply:"Her står det IPv4-adresse `10.20.30.147`. Eg synest å hugse det stod `.85` på lappen før, men eg er ikkje heilt sikker.",helpful:!0,feedback:"Kjempebra! Du fekk bekrefta den faktiske IP-adressa skrivaren har fått tildelt etter helga."}],diagnosticTools:[{id:"t1",command:"Get-Printer -Name 'Ricoh-Laerarrom' | Format-List Name, PortName, PrinterStatus",title:"Sjekk skrivarport og status i Windows",category:"Utskrift",output:`Name          : Ricoh-Laerarrom
PortName      : WSD-9a4e1c02-7b31-4f88-a112-001b63992e10
PrinterStatus : Offline
Shared        : True`,keyFinding:!0,summaryHint:"Skrivaren brukar ein WSD-port i staden for Standard TCP/IP-port."},{id:"t2",command:"ping 10.20.30.85 -n 2 ; ping 10.20.30.147 -n 2",title:"Ping gamal og ny IP-adresse",category:"Nettverk",output:`Pinging 10.20.30.85 with 32 bytes of data:
Request timed out.
Request timed out.

Pinging 10.20.30.147 with 32 bytes of data:
Reply from 10.20.30.147: bytes=32 time=2ms TTL=64
Reply from 10.20.30.147: bytes=32 time=1ms TTL=64`,keyFinding:!0,summaryHint:"Skrivaren svarar raskt på ny DHCP-IP `10.20.30.147`, medan den gamle adressa `.85` er død."},{id:"t3",command:"Get-Service -Name Spooler",title:"Kontroller Print Spooler-tenesta",category:"System",output:`Status   Name               DisplayName
------   ----               -----------
Running  Spooler            Print Spooler`,keyFinding:!1,summaryHint:"Spooler-tenesta køyrer normalt på klienten."}],resolutionOptions:[{id:"r1",title:"Start Print Spooler på nytt og legg til skrivaren att med automatisk søk",description:"Slett skrivaren på PC-en til Ingrid og la Windows finne han på nytt via WSD, så ho får skrive ut før timen.",isOptimal:!1,feedback:"Verkar kanskje i dag, men skrivaren får ein ny WSD-port. Neste gong han får ny IP, er feilen tilbake."},{id:"r2",title:"Lag DHCP-reservasjon og byt til Standard TCP/IP-port med fast IP",description:"Reserver `10.20.30.85` på MAC-adressa til skrivaren, start han på nytt og byt port på PC-ane.",isOptimal:!0,feedback:"Heilt rett! Med DHCP-reservasjon og Standard TCP/IP-port har skrivaren same adresse også etter straumbrot og omstart."},{id:"r3",title:"Opne for WSD i brannmuren på lærar-PC-ane, så skrivaren blir funnen att",description:"Legg til ein regel for innkomande WSD-trafikk på alle PC-ane på lærarrommet og test utskrift på nytt.",isOptimal:!1,feedback:"Brannmuren er ikkje endra. Det som er nytt, er at skrivaren har fått ei anna IP-adresse etter straumbrotet."},{id:"r4",title:"Installer siste skrivardrivar frå Ricoh på PC-en til Ingrid og start om att",description:"Last ned drivaren frå Ricoh, avinstaller den gamle og køyr ei testutskrift etter omstart av PC-en.",isOptimal:!1,feedback:"Kollegaen har same feil, så det ligg ikkje i drivaren på éin PC. Porten peikar til feil adresse."}]},{id:"INC-2042",title:"Elev får ikkje utskrift på Follow-Me-skrivaren frå eigen berbar PC",category:"Utskrift",priority:"Låg",slaMinutes:45,requesterName:"Ola Nordmann",requesterRole:"Elev, Vg2 IM",device:"Privat berbar (BYOD, Windows 11) → Follow-Me-kø",reportedAt:"08:19",initialMessage:"Hei! Eg prøver å skrive ut ei oppgåve frå min eigen berbare PC til Follow-Me-skrivaren i gangen. Det ser ut som det blir sendt på PC-en, men når eg legg elevkortet på lesaren står det berre «Ingen dokument i kø».",kbArticleId:"KB-102",dialogueOptions:[{id:"d1",label:"Kryssjekk – utskrift frå skule-PC eller web",agentMessage:"Hei Ola! Har du testa om utskrifta dukkar opp når du loggar på ein skule-PC eller bruker web-utskrift med skulekontoen din?",userReply:"Ja, når eg lastar opp PDF-en via nettlesaren på print.stord.vgs.no dukkar han opp med ein gong eg skannar kortet!",helpful:!0,feedback:"Svært nyttig! Det viser at elevkortet (RFID) og sjølve Follow-Me-kontoen verkar fint."},{id:"d2",label:"Identitet – lokalt brukarnamn på privat PC",agentMessage:"Kva brukarnamn er du logga inn med på Windows på din eigen PC, og brukte du skule-e-posten då du la til skrivaren?",userReply:"På PC-en heiter kontoen min berre «ola». Eg la berre til skrivaren via IP-adressa utan å logge inn med skule-e-posten nokon stad.",helpful:!0,feedback:"Blink! Der har du sporet til kvifor Follow-Me-serveren ikkje knyter jobben til skulekontoen."},{id:"d3",label:"Kortlesar – prøv å snu elevkortet",agentMessage:"Kan du snu elevkortet og halde det mot lesaren i 5 sekund?",userReply:"Kortet pip og loggar meg inn kvar gong, så lesaren tek kortet heilt fint.",helpful:!1,feedback:"Unødvendig når brukaren alt får beskjeden «Ingen dokument i kø» etter kortskanning."}],diagnosticTools:[{id:"t1",command:"PaperCut (administrasjon) → Printers → FollowMe-Skule → Job Log",title:"Sjekk innkomne jobbar på utskriftsserveren",category:"Utskrift",output:`Time     UserName                  Document              Status
08:14    ingrid.solberg@skule.no   Matte_kap4.pdf        Held in queue
08:16    ola                       Vg2_nettverk.docx     Unmatched user (dropped)
08:18    kari.lien@skule.no        Norsk_stil.pdf        Released`,keyFinding:!0,summaryHint:"Jobben kom inn som lokalt brukarnamn `ola`, som ikkje finst i AD/UPN (`ola.nordmann@skule.no`)."},{id:"t2",command:`Get-ADUser -Filter "SamAccountName -eq 'olanor'" | Select-Object UserPrincipalName, Enabled`,title:"Sjekk skulekonto og UPN i AD",category:"Identitet",output:`UserPrincipalName      Enabled
-----------------      -------
ola.nordmann@skule.no     True`,keyFinding:!0,summaryHint:"Skulekontoen er aktiv og brukar `ola.nordmann@skule.no` som identitet."},{id:"t3",command:"PaperCut (administrasjon) → Users → ola.nordmann@skule.no → kortnummer",title:"Kontroller RFID-kortkopling",category:"Identitet",output:`UserPrincipalName      CardID         LastSeen
ola.nordmann@skule.no  RF-8841209     08:17 (FollowMe-2etg)`,keyFinding:!1,summaryHint:"Elevkortet er allereie rett kopla til kontoen."}],resolutionOptions:[{id:"r1",title:"Fjern IP-skrivaren og set opp Mobility Print med skulekontoen",description:"Slett køen Ola la til sjølv, installer Mobility Print og logg inn med `ola.nordmann@skule.no`.",isOptimal:!0,feedback:"Rett løysing! Då blir jobben knytt til skulekontoen, uansett kva Ola heiter på sin eigen PC."},{id:"r2",title:"Par elevkortet på nytt, så lesaren koplar det til rett konto",description:"Slett kortnummeret i PaperCut og be Ola registrere kortet ein gong til på skrivaren i gangen.",isOptimal:!1,feedback:"Kortet er alt kopla til rett konto. Det er jobben frå PC-en som kjem inn med feil brukarnamn."},{id:"r3",title:"Opprett brukaren `ola` i PaperCut, så serveren kjenner att jobben",description:"Lag ein ekstra konto med det lokale brukarnamnet og kopla elevkortet til den kontoen i staden.",isOptimal:!1,feedback:"Då får Ola to kontoar, og alle andre som heiter «ola» på sin PC kan sende jobbar til den same."},{id:"r4",title:"La Ola halde fram med nettopplasting, sidan den løysinga verkar",description:"Forklar at utskrift frå eigen PC ikkje er støtta, og lukk saka med nettsida som fast løysing.",isOptimal:!1,feedback:"Grei omveg i dag, men rotårsaka står att. Skulen har Mobility Print for akkurat dette."}]},{id:"INC-2043",title:"«Internett verkar ikkje» på éin elev-PC",category:"Nettverk",priority:"Normal",slaMinutes:35,requesterName:"Maren Tveit",requesterRole:"Elev, Vg1 Medieproduksjon",device:"STORD-ELV-219 (Windows 11, Wi-Fi SkuleNett)",reportedAt:"08:25",initialMessage:"Internett verkar ikkje på PC-en min! Eg får opp at eg er kopla til SkuleNett, men ingen nettsider lastar – det står berre «Fann ikkje tenaren». Mobilen min er på same Wi-Fi og verkar fint.",kbArticleId:"KB-103",dialogueOptions:[{id:"d1",label:"Endringar – nettverksinnstillingar eller VPN",agentMessage:"Hei Maren! Har du prøvd ein VPN-klient, gaming-DNS eller endra noko under nettverksinnstillingar nyleg?",userReply:"Eg følgde ein YouTube-guide i helga for å få lågare ping i spel heime og skreiv inn ei DNS-adresse manuelt under Wi-Fi-innstillingane… kan det vere det?",helpful:!0,feedback:"Kjempebra spørsmål! Brukaren avslørte manuell DNS-endring."},{id:"d2",label:"Nettlesar – test i Edge eller Firefox",agentMessage:"Skjer dette same i både Chrome og Edge?",userReply:"Ja, ingen av nettlesarane opnar nokon nettsider, heller ikkje Teams eller OneDrive.",helpful:!0,feedback:"Stadfestar at feilen gjeld heile systemet, ikkje éin nettlesar."},{id:"d3",label:"Maskin – alder og garanti",agentMessage:"Kor gammal er PC-en din, og har du framleis garanti på han?",userReply:"Eg fekk han i august, trur eg. Kvifor spør du om det?",helpful:!1,feedback:"Lite å hente no: PC-en er kopla til nettet, så sjekk innstillingane før du tenkjer på maskinvare."}],diagnosticTools:[{id:"t1",command:"ipconfig /all",title:"Vis IPv4- og DNS-konfigurasjon",category:"Nettverk",output:`Wireless LAN adapter Wi-Fi:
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

*** Request to UnKnown timed out`,keyFinding:!0,summaryHint:"Namneoppslag timar ut mot `192.0.2.99`."}],resolutionOptions:[{id:"r1",title:"Set DNS tilbake til automatisk (DHCP) og køyr `ipconfig /flushdns`",description:"Fjern DNS-adressa Maren skreiv inn på Wi-Fi-kortet, så PC-en får DNS-tenaren til skulen att.",isOptimal:!0,feedback:"Heilt rett! Du skilde mellom ruting (`ping 1.1.1.1`) og namneoppslag (`nslookup`), og fann DNS-adressa som var feil."},{id:"r2",title:"Gløym nettverket SkuleNett og kopla til på nytt med skulekontoen",description:"Slett Wi-Fi-profilen på PC-en, kopla til att og sjekk om nettsidene opnar seg etterpå.",isOptimal:!1,feedback:"PC-en er alt på nett, `ping 1.1.1.1` svarar. Det er namneoppslaget som feilar."},{id:"r3",title:"Køyr «Tilbakestill nettverk» i Windows og installer Wi-Fi-drivaren på nytt",description:"Nullstill alle nettverkskort, start PC-en på nytt og installer siste Wi-Fi-drivar.",isOptimal:!1,feedback:"Dette kan fjerne feilen, men slettar òg VPN og andre nettoppsett. Rett heller den eine innstillinga som er feil."},{id:"r4",title:"Meld frå til drift om at DNS-tenaren til skulen er nede for elevane",description:"Eskaler saka til 2. linje og be Maren bruke mobilen til drift har retta DNS-tenaren.",isOptimal:!1,feedback:"PC-en spør ikkje DNS-tenaren til skulen i det heile, men `192.0.2.99`. Mobilen på same nett verkar fint."}]},{id:"INC-2044",title:"Eksternt skrivebord (RDP) til labb-PC blir blokkert",category:"Nettverk",priority:"Normal",slaMinutes:35,requesterName:"Henrik Bakke",requesterRole:"Faglærar, IKT-labb",device:"LAB-PC-07 (Windows 11 Pro, kabelnett)",reportedAt:"08:32",initialMessage:"Eg prøver å kople til `LAB-PC-07` med Eksternt skrivebord (RDP) frå kontoret mitt for å klargjere eit VM-oppsett, men får berre tidsavbrot. Maskina står på inne på labben.",kbArticleId:"KB-104",dialogueOptions:[{id:"d1",label:"Nettverkstest – ping og RDP mot andre labb-PC-ar",agentMessage:"Hei Henrik! Får du pinga `LAB-PC-07` frå kontor-PC-en din, og verkar RDP til `LAB-PC-06` ved sidan av?",userReply:"Ja, `LAB-PC-06` verkar med RDP med ein gong! `LAB-PC-07` svarar også på ping, så ho er på nett, berre RDP nektar å svare.",helpful:!0,feedback:"God isolering: Nettverket og RDP frå klienten verkar, så blokkeringa ligg lokalt på `LAB-PC-07`."},{id:"d2",label:"Historikk – omstart eller endringar på LAB-PC-07",agentMessage:"Har `LAB-PC-07` vore fråkopla nettet eller fått ny installasjon nyleg?",userReply:"Elevane hadde ei nettverksøving på ho i går og drog ut nettverkskabelen eit par gonger før ho vart kopla tilbake på skulenettet.",helpful:!0,feedback:"Nyttig kontekst: Re-tilkopling kan få Windows NLA til å setje profilen feil til `Public`."},{id:"d3",label:"Maskinvare – sjekk om skjermen på LAB-PC-07 er på",agentMessage:"Står straumknappen på skjermen til LAB-PC-07 på?",userReply:"Skjermen står i kvilemodus, men RDP treng jo ikkje fysisk skjerm.",helpful:!1,feedback:"Brukaren har rett: om skjermen er på, har ikkje noko å seie for RDP."}],diagnosticTools:[{id:"t1",command:"Invoke-Command LAB-PC-07 { Get-NetConnectionProfile | Select-Object InterfaceAlias, NetworkCategory }",title:"Sjekk Windows-nettverksprofil på LAB-PC-07",category:"Nettverk",output:`InterfaceAlias  NetworkCategory
--------------  ---------------
Ethernet        Public`,keyFinding:!0,summaryHint:"Nettverkskortet står i profilen `Public`, som blokkerer innkommande RDP."},{id:"t2",command:"Invoke-Command LAB-PC-07 { Get-Service TermService; Get-NetTCPConnection -LocalPort 3389 -State Listen }",title:"Kontroller RDP-tenesta og lytteport 3389",category:"System",output:`Status   Name         DisplayName
------   ----         -----------
Running  TermService  Remote Desktop Services

LocalAddress  LocalPort  State
0.0.0.0       3389       Listen`,keyFinding:!0,summaryHint:"RDP-tenesta køyrer og lyttar på port 3389 — blokkeringa kjem frå brannmurprofilen."},{id:"t3",command:"Invoke-Command LAB-PC-07 { Get-NetFirewallRule -DisplayGroup 'Remote Desktop' | Select-Object DisplayName, Enabled, Profile }",title:"Inspiser brannmurreglar for Remote Desktop",category:"Tryggleik",output:`DisplayName                              Enabled  Profile
-----------                              -------  -------
Remote Desktop - User Mode (TCP-In)      True     Domain, Private
Remote Desktop - User Mode (UDP-In)      True     Domain, Private`,keyFinding:!0,summaryHint:"RDP-reglane gjeld berre for `Domain` og `Private`, ikkje `Public`."}],resolutionOptions:[{id:"r1",title:"Endre nettverksprofilen til Private med `Set-NetConnectionProfile`",description:"Køyr `Set-NetConnectionProfile -InterfaceAlias Ethernet -NetworkCategory Private` på `LAB-PC-07`.",isOptimal:!0,feedback:"Heilt rett! Då gjeld brannmurreglane for RDP att, utan at du har opna noko nytt i brannmuren."},{id:"r2",title:"Slå av Windows-brannmuren på `LAB-PC-07` medan Henrik arbeider",description:"Køyr `Set-NetFirewallProfile -All -Enabled False` og slå brannmuren på att når oppsettet er ferdig.",isOptimal:!1,feedback:"RDP ville verka, men maskina står heilt open, og slikt blir ofte gløymt. Feilen er profilen, ikkje brannmuren."},{id:"r3",title:"Utvid RDP-regelen i brannmuren så han òg gjeld for profilen Public",description:"Endre «Remote Desktop - User Mode» til å gjelde alle profilar, så spelar det inga rolle kva nettet heiter.",isOptimal:!1,feedback:"Då er RDP open også når maskina er på eit usikkert nett. Rett heller profilen, som er sett feil."},{id:"r4",title:"Start RDP-tenesta på nytt og slå Eksternt skrivebord av og på",description:"Køyr `Restart-Service TermService` på `LAB-PC-07` og sjekk innstillinga for Eksternt skrivebord.",isOptimal:!1,feedback:"Tenesta køyrer og lyttar alt på port 3389. Trafikken blir stoppa før han når fram til tenesta."}]},{id:"INC-2045",title:"Tilsett får «Kontoen er låst» kvar morgon",category:"Identitet",priority:"Normal",slaMinutes:35,requesterName:"Siri Haugen",requesterRole:"Avdelingsleiar",device:"STORD-ADM-003 (Windows 11) + privat mobil",reportedAt:"08:38",initialMessage:"Eg kjem ikkje inn på PC-en min i dag heller! Kvar morgon står det «Kontoen det blir referert til, er for tida låst». Eg bytta passord på måndag fordi systemet bad om det, og etterpå blir eg berre stengt ute!",kbArticleId:"KB-105",dialogueOptions:[{id:"d1",label:"Einingar – kvar er gammalt passord lagra?",agentMessage:"Hei Siri! Etter at du bytta passord på måndag – har du oppdatert det nye passordet på mobilen, iPad-en eller heime-PC-en også?",userReply:"Oj… eg gløymde heilt jobb-e-posten i Mail-appen på iPhonen min! Han står berre og hentar e-post i bakgrunnen kvar gong eg får Wi-Fi.",helpful:!0,feedback:"Avslørande! E-postklientar på mobil med gamalt passord er ei klassisk årsak til at kontoen blir låst."},{id:"d2",label:"Tastatur – feiltasting av nytt passord",agentMessage:"Kan Caps Lock ha stått på då du logga inn i dag tidleg?",userReply:"Nei, eg skreiv rett på første forsøk, men fekk «Kontoen er låst» med éin gong før eg fekk prøve igjen.",helpful:!0,feedback:"Stadfestar at låsinga skjer før brukaren i det heile prøver å logge på PC-en."},{id:"d3",label:"Programvare – versjon av Outlook",agentMessage:"Kva versjon av Outlook har du på PC-en din?",userReply:"Det veit eg ikkje. Eg får jo ikkje eingong logga inn på Windows!",helpful:!1,feedback:"Lite gjennomtenkt når brukaren sit fast på innloggingsskjermen."}],diagnosticTools:[{id:"t1",command:"Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4740} -MaxEvents 2 | Format-List",title:"Sjekk Event ID 4740 (Account Lockout) på domenekontrollar",category:"Identitet",output:`TimeCreated : 03.12.2026 08:31:12
Id          : 4740
Message     : A user account was locked out.
              Account Name:          siri.haugen
              Caller Computer Name:  EXCH01   (e-post frå mobil)

TimeCreated : 02.12.2026 08:12:44
Id          : 4740
Message     : A user account was locked out.
              Account Name:          siri.haugen
              Caller Computer Name:  STORD-ADM-003`,keyFinding:!0,summaryHint:"Låsinga kjem både frå e-posttenaren `EXCH01` (mobilen) og frå `STORD-ADM-003` (PC-en)."},{id:"t2",command:"Get-ADUser siri.haugen -Properties LockedOut, BadPwdCount, PasswordLastSet",title:"Kontroller AD-kontostatus",category:"Identitet",output:`SamAccountName  : siri.haugen
LockedOut       : True
BadPwdCount     : 5
PasswordLastSet : 30.11.2026 14:22:09`,keyFinding:!0,summaryHint:"Passordet vart bytta måndag, og 5 feila forsøk frå bakgrunnsklientar har låst kontoen."},{id:"t3",command:"cmdkey /list   (køyrt på PC-en til Siri, i hennar økt)",title:"Sjekk lagra legitimasjon i Windows Credential Manager",category:"Identitet",output:`Target: MicrosoftOffice16_Data:SSPI:siri.haugen@stord.vgs.no
Type: Generic  User: siri.haugen@stord.vgs.no (Saved: 14.08.2026)

Target: Domain:target=filesrv01
Type: Domain Password  User: STORD\\siri.haugen (Saved: 14.08.2026)`,keyFinding:!0,summaryHint:"PC-en har gamle passord lagra frå august, i det Windows kallar Credential Manager."}],resolutionOptions:[{id:"r1",title:"Fjern gamle passord på PC og mobil, og lås så opp kontoen i AD",description:"Oppdater Mail-appen, slett gamle oppføringar på PC-en og køyr `Unlock-ADAccount`.",isOptimal:!0,feedback:"Heilt rett! Du fjerna begge kjeldene til dei feila innloggingane, så kontoen ikkje låser seg att i morgon."},{id:"r2",title:"Lås opp kontoen i AD og be Siri ringje att om det skjer på nytt",description:"Køyr `Unlock-ADAccount siri.haugen`, stadfest at ho kjem inn på PC-en, og lukk saka som løyst.",isOptimal:!1,feedback:"Kontoen låser seg fort att, for mobilen og PC-en sender framleis det gamle passordet."},{id:"r3",title:"Gi Siri eit nytt mellombels passord og krev at ho byter ved innlogging",description:"Nullstill passordet i AD, lås opp kontoen og be Siri velje eit nytt passord når ho loggar på.",isOptimal:!1,feedback:"Endå eit nytt passord gjer det berre verre. Mobilen har framleis eit gammalt og låser kontoen på nytt."},{id:"r4",title:"Hev grensa for kontolåsing i domenet frå 5 til 50 feila forsøk",description:"Endre lockout-policyen i Default Domain Policy, så bakgrunnsforsøka ikkje rekk å låse kontoen.",isOptimal:!1,feedback:"Då er det lettare å gjette passord for alle kontoane i domenet, og dei gamle passorda ligg framleis att."}]},{id:"INC-2046",title:"Mistenkeleg e-post om «IT-kontoen din går ut kl. 15»",category:"Tryggleik",priority:"Kritisk",slaMinutes:15,requesterName:"Knut Eide",requesterRole:"Lærar, språk",device:"Outlook på web / STORD-LAR-022",reportedAt:"08:44",initialMessage:"Hei IT! Eg fekk ein e-post som seier «SKULE-IT: Kontoen din blir sletta kl. 15:00 i dag med mindre du stadfestar passordet ditt her». Bør eg klikke på lenkja og logge inn før timen min?",kbArticleId:"KB-106",dialogueOptions:[{id:"d1",label:"Skadeomfang – klikka på lenkje eller skrive inn passord?",agentMessage:"Hei Knut! Ikkje klikk på lenkja! Kan du bekrefte om du har opna ho eller skrive inn brukarnamn/passord nokon stad?",userReply:"Nei, eg har ikkje klikka endå – eg synest teksten såg litt rar ut og tok kontakt med dykk først.",helpful:!0,feedback:"Godt spurt! Å avklare om brukaren har klikka avgjer om kontoen er kompromittert."},{id:"d2",label:"Avsendar – eksakt e-postadresse og domene",agentMessage:"Kan du halde musepeikaren over avsendaren og lese opp heile e-postadressa bak visningsnamnet?",userReply:"Det står «IT-Support Stord» først, men sjølve adressa er `helpdesk@stord-skule-verifisering.xyz`.",helpful:!0,feedback:"Typisk spoofing-teikn: eksternt og ukjent `.xyz`-domene."},{id:"d3",label:"Test på mobil – opne lenkja på telefonen",agentMessage:"Prøv å opne lenkja i Safari på mobilen og send eit skjermbilete.",userReply:"Er det verkeleg trygt å opne ho på mobilen?",helpful:!1,feedback:"Aldri be brukarar klikke på mistenkelege phishing-lenkjer – verken på PC eller mobil!"}],diagnosticTools:[{id:"t1",command:"Outlook på nettet → meldinga → Vis meldingskjelde (meldingshovud)",title:"Les avsendar, Reply-To og SPF/DKIM i meldingshovudet",category:"Tryggleik",output:`From: "IT-Support Stord" <helpdesk@stord-skule-verifisering.xyz>
Reply-To: svar@innsamling.example
Authentication-Results: spf=fail (sender IP is 203.0.113.44);
  dkim=none; dmarc=fail

Lenkje i teksten: hxxps://login-stord-vgs.verify-id[.]xyz/oauth`,keyFinding:!0,summaryHint:"Klar phishing-kampanje: SPF/DMARC feilar, eksternt `.xyz`-domene og falsk innloggingsside."},{id:"t2",command:"Microsoft Defender → E-post og samarbeid → Explorer → avsendardomene",title:"Sjekk om fleire tilsette eller elevar fekk same e-posten",category:"Tryggleik",output:`Mottakarar      : 14
I karantene     : 11
Levert i innboks: 3
Klikk på lenkja : 0`,keyFinding:!0,summaryHint:"3 brukarar fekk e-posten i innboksen, men ingen har klikka enno."},{id:"t3",command:"Microsoft Entra → Brukarar → Knut Eide → Påloggingsloggar (siste 24 timar)",title:"Kontroller siste innloggingar for brukaren",category:"Identitet",output:"03.12.2026 08:05  IP: 198.51.100.20 (skulenettet)  App: Microsoft 365  Status: Vellykka",keyFinding:!1,summaryHint:"Ingen uvanlege innloggingar frå framande IP-adresser."}],resolutionOptions:[{id:"r1",title:"Stadfest at det er phishing, blokker avsendaren og fjern e-posten hos alle",description:"Be Knut rapportere meldinga, blokker domenet og fjern dei tre kopiane som er leverte.",isOptimal:!0,feedback:"Svært god tryggleikshandtering! Du verna Knut, sjekka at ingen hadde klikka, og rydda opp for resten av skulen."},{id:"r2",title:"Be Knut slette e-posten, og lukk saka sidan han ikkje har klikka",description:"Ros Knut for at han spurde først, be han slette meldinga og noter at kontoen hans ikkje er råka.",isOptimal:!1,feedback:"Knut er trygg, men to andre har same e-post i innboksen. Avsendaren må blokkerast og meldingane fjernast."},{id:"r3",title:"Byt passord og logg ut alle økter for Knut, og lukk så saka",description:"Nullstill passordet hans, avslutt aktive økter i Microsoft 365 og be han logge inn på nytt.",isOptimal:!1,feedback:"Rett om han hadde gitt frå seg passordet. Det har han ikkje, og dei andre mottakarane er framleis utsette."},{id:"r4",title:"Send e-posten vidare til alle tilsette, så dei veit korleis han ser ut",description:"Vidaresend meldinga til heile skulen med ei åtvaring øvst om at ingen må klikke på lenkja.",isOptimal:!1,feedback:"Då spreier du sjølv ei lenkje som er farleg. Bruk skjermbilete i åtvaringa, og fjern originalen frå innboksane."}]},{id:"INC-2047",title:"Berbar PC er ekstremt treg og Windows-oppdatering feilar",category:"System",priority:"Normal",slaMinutes:35,requesterName:"Thea Vik",requesterRole:"Elev, Vg2 Mediedesign",device:"STORD-ELV-104 (Windows 11, 256 GB SSD)",reportedAt:"08:49",initialMessage:"PC-en min er så treg at det tek tre minutt berre å opne nettlesaren, og kvar gong eg prøver å køyre Windows Update kjem det ei feilmelding. Vifta går nesten ikkje, men alt hakkar.",kbArticleId:"KB-107",dialogueOptions:[{id:"d1",label:"Lagring – varsel om lite plass på C:",agentMessage:"Hei Thea! Kjem det opp varsel om lite ledig plass, eller har du mange videofiler og nedlastingar lagra lokalt på PC-en?",userReply:"Ja, i Filutforskaren er stripa under C: knallraud! Eg har filma masse til eit medieprosjekt og lasta ned store zip-filer i Nedlastingar.",helpful:!0,feedback:"Treffande spørsmål som straks peikar mot full systemdisk."},{id:"d2",label:"Feilmelding – eksakt feilkode i Windows Update",agentMessage:"Står det eit nummer eller ein tekst under Windows Update når ho feilar?",userReply:"Det står «We couldn't install updates because there isn't enough free disk space» og koden `0x80070070`.",helpful:!0,feedback:"Feilkode `0x80070070` stadfestar `ERROR_DISK_FULL`."},{id:"d3",label:"Tilbehør – bruk av trådlause høyretelefonar",agentMessage:"Er Bluetooth på med høyretelefonar kopla til?",userReply:"Ja, men dei verkar heilt fint.",helpful:!1,feedback:"Ikkje knytt til Windows Update-feilen."}],diagnosticTools:[{id:"t1",command:"Get-PSDrive C | Select-Object Name, @{N='UsedGB';E={[math]::Round($_.Used/1GB,1)}}, @{N='FreeGB';E={[math]::Round($_.Free/1GB,2)}}",title:"Kontroller ledig plass på systemdisk C:",category:"System",output:`Name UsedGB FreeGB
---- ------ ------
C     237.4   0.38`,keyFinding:!0,summaryHint:"Berre `0.38 GB` (ca. 390 MB) ledig på `C:` – kritisk full disk!"},{id:"t2",command:"Innstillingar → System → Lagring → Vis fleire kategoriar",title:"Finn kva som tek mest plass på C:",category:"System",output:`Path                                      SizeGB
----                                      ------
C:\\Users\\theavik\\Downloads               48.2 GB (gamle .zip / råvideo)
C:\\Windows\\SoftwareDistribution\\Download  11.4 GB (gamal update-cache)
C:\\Users\\theavik\\AppData\\Local\\Temp      9.7 GB`,keyFinding:!0,summaryHint:"Nesten 70 GB kan frigjerast ved opprydding i cache/temp og flytting av store nedlastingar."},{id:"t3",command:"Get-CimInstance Win32_Processor | Select-Object LoadPercentage",title:"Sjekk CPU-last",category:"Maskinvare",output:`LoadPercentage
--------------
18`,keyFinding:!1,summaryHint:"CPU-last er normal; flaskehalsen er disklagring/sideveksling."}],resolutionOptions:[{id:"r1",title:"Rydd i store filer saman med Thea, og køyr så Windows Update på nytt",description:"Køyr Lagringssensor og flytt videofilene ho vil ta vare på til OneDrive før du oppdaterer.",isOptimal:!0,feedback:"Heilt rett! Du løyser både den trege PC-en og Windows Update, utan å slette noko arbeid."},{id:"r2",title:"Tøm `Downloads`-mappa på PC-en, sidan det er ho som tek mest plass",description:"Slett dei 48 GB-ane i Nedlastingar med ein gong, og køyr Windows Update når det er plass på disken.",isOptimal:!1,feedback:"Der ligg råvideoen til medieprosjektet til Thea. Slett aldri brukarfiler utan å avtale det først."},{id:"r3",title:"Nullstill Windows Update og last ned oppdateringane på nytt",description:"Stopp `wuauserv`, slett innhaldet i `SoftwareDistribution`, start tenesta att og søk etter oppdateringar.",isOptimal:!1,feedback:"Det frigjer litt over 11 GB, men disken er snart full att. Rydd i dei store filene saman med Thea."},{id:"r4",title:"Tilbakestill Windows på PC-en og vel «Behald filene mine»",description:"Start tilbakestilling frå Innstillingar, så forsvinn gamle program og Windows blir raskare att.",isOptimal:!1,feedback:"For drastisk. Alle program må installerast på nytt, og dei store videofilene ligg framleis på disken."}]},{id:"INC-2048",title:"Ekstern skjerm på USB-C-dokk gir ikkje bilete, berre lading",category:"Maskinvare",priority:"Normal",slaMinutes:35,requesterName:"Joakim Hauge",requesterRole:"Lærar, naturfag",device:"Lenovo ThinkPad L14 + Dell USB-C-dokk på rom 204",reportedAt:"08:55",initialMessage:"Eg har plugga PC-en min inn i USB-C-dokken på kateteret i rom 204. PC-en viser at han ladar, og musa som står i dokken verkar, men storskjermen/ekstern skjerm seier «No signal».",kbArticleId:"KB-108",dialogueOptions:[{id:"d1",label:"Kabel – original dokk-kabel eller eigen USB-C-kabel?",agentMessage:"Hei Joakim! Er dokken kopla til med den tjukke originale USB-C-kabelen frå dokken, eller ein annan USB-C-kabel du hadde i veska?",userReply:"Aha! Eg fann ikkje den andre enden i farten, så eg tok den kvite mobil-ladekabelen min og kopla mellom dokken og PC-en.",helpful:!0,feedback:"Klassisk! Ein rein mobil-ladekabel manglar ofte leiarane som biletet går gjennom (DisplayPort Alt Mode)."},{id:"d2",label:"Portval – kva USB-C-port på ThinkPad-en blir brukt?",agentMessage:"Har ThinkPad-en din to USB-C-portar ved sidan av kvarandre, og kva symbol står ved porten du brukte?",userReply:"Ja, det er to! Eg sette han i den bakerste med eit lite batterisymbol, ikkje den ved sida av med lyn-/skjermsymbol.",helpful:!0,feedback:"Svært god sjekk! På fleire modellar er ikkje alle portar eller kablar like for video/Thunderbolt."},{id:"d3",label:"Skjerm – kor gammal er han?",agentMessage:"Veit du kor gammal skjermen på rom 204 er?",userReply:"Nei, men han verka fint i går. No står det berre «No HDMI/DP Signal».",helpful:!1,feedback:"Lite å hente: Skjermen lever og seier sjølv at signalet manglar. Spør heller om kabel og port."}],diagnosticTools:[{id:"t1",command:"Get-CimInstance -Namespace root\\wmi -ClassName WmiMonitorID | Select-Object InstanceName",title:"Sjekk kva skjermar Windows detekterer",category:"Maskinvare",output:`InstanceName
------------
DISPLAY\\LEN40A9\\4&1b22c1a&0&UID8388688_0   (Intern laptop-skjerm)
(Ingen ekstern skjerm oppdaga via dokk)`,keyFinding:!0,summaryHint:"Windows ser ikkje noko videosignal over USB-C-sambandet."},{id:"t2",command:"Get-PnpDevice -Class USB | Where-Object {$_.FriendlyName -match 'Billboard|Hub|Dock'}",title:"Kontroller USB-C Alt Mode / Billboard-status",category:"Maskinvare",output:`Status  FriendlyName
------  ------------
OK      Billboard Device
OK      Generic USB Hub
OK      USB Input Device (Mouse)`,keyFinding:!0,summaryHint:"«Billboard Device» er måten USB-C seier frå på når PC og dokk ikkje blir samde om å sende bilete (DisplayPort Alt Mode). Berre straum og USB 2.0 verkar."},{id:"t3",command:"Get-CimInstance Win32_VideoController | Select-Object Name, DriverVersion, Status",title:"Kontroller grafikkdrivar på PC-en",category:"Maskinvare",output:`Name                     DriverVersion   Status
----                     -------------   ------
Intel Iris Xe Graphics   31.0.101.5333   OK`,keyFinding:!1,summaryHint:"Grafikkdrivaren er i orden."}],resolutionOptions:[{id:"r1",title:"Byt til dokk-kabelen og bruk USB-C-porten med lyn- eller skjermsymbol",description:"Set den originale kabelen i rett port på PC-en, og vel «Utvid» med `Win + P` når skjermen dukkar opp.",isOptimal:!0,feedback:"Heilt rett! Både kabelen og porten var feil. Ladekabelen har straum og USB 2.0, men ikkje leiarar for bilete."},{id:"r2",title:"Installer siste Intel-grafikkdrivar og fastvare til dokken, og start om att",description:"Hent drivarar frå Lenovo og Dell, installer begge og prøv same tilkopling ein gong til etter omstart.",isOptimal:!1,feedback:"Drivaren er i orden. Ladekabelen kan ikkje overføre bilete, uansett kva drivar du installerer."},{id:"r3",title:"Behald ladekabelen, men flytt han til den andre USB-C-porten på PC-en",description:"Be Joakim bruke porten med lyn-symbolet i staden, sidan den porten støttar ekstern skjerm.",isOptimal:!1,feedback:"Halvvegs: porten blir rett, men mobil-ladekabelen manglar framleis leiarane som biletet går gjennom."},{id:"r4",title:"Byt ut dokken på rom 204, sidan han ikkje sender bilete vidare",description:"Hent ein ny dokk frå lageret, kopla om skjerm og mus, og send den gamle inn på garanti.",isOptimal:!1,feedback:"Dokken er truleg heilt fin. Test alltid med rett kabel og rett port før du byter utstyr."}]}];function ue(e,r,t){const n=[],a=e.dialogueOptions.filter(m=>m.helpful&&r.askedDialogueIds.includes(m.id)).length,i=e.dialogueOptions.filter(m=>m.helpful).length,l=e.dialogueOptions.filter(m=>!m.helpful&&r.askedDialogueIds.includes(m.id)).length;let o=i>0?Math.round(a/i*20):20;o=Math.max(0,o-l*3),a===i&&l===0?n.push("God brukarkommunikasjon: Du stilte alle dei relevante avklaringsspørsmåla."):a===0?n.push("Tips: Still oppklarande spørsmål til brukaren før du konkluderer."):l>0?n.push("Hugs å halde samtalen fokusert på symptom og kontekst som faktisk hjelper feilsøkinga."):n.push("Gode spørsmål, men det var meir å finne ut av brukaren før du gjekk vidare.");const u=e.diagnosticTools.filter(m=>m.keyFinding),S=u.filter(m=>r.ranToolIds.includes(m.id)).length,b=r.ranToolIds.length;let c=0;u.length>0&&(c=Math.round(S/u.length*22)),(b>S||S===u.length&&u.length>0)&&(c+=3),c=Math.min(25,c),S===u.length?n.push("Grundig diagnose: Du køyrde dei avgjerande kontrollane før du valde tiltak."):b===0?n.push("Du lukka saka utan å køyre diagnoseverktøy – dokumenter alltid funn med kommandoar/loggar."):n.push("Du fann delar av spora, men burde køyrt fleire av dei avgjerande diagnosesjekkane.");const f=e.resolutionOptions.find(m=>m.id===r.selectedResolutionId),d=f!=null&&f.isOptimal?40:0;f?n.push(f.feedback):n.push("Ingen løysing vart vald før lukking.");const p=r.closureNote.trim();let g=0;p.length>=30?g+=8:p.length>=12?(g+=4,n.push("Avslutningsnotatet kan vere litt meir utfyllande (årsak + tiltak).")):n.push("Skriv eit tydeleg avslutningsnotat som forklarar kva som var feil og kva som vart gjort."),r.referencedKbId===e.kbArticleId?g+=7:r.referencedKbId?(g+=2,n.push(`Du lenkja til ${r.referencedKbId}, men rett kunnskapsartikkel for denne saka er ${e.kbArticleId}.`)):n.push(`Hugs å knyte saka til rett kunnskapsartikkel (${e.kbArticleId}).`);const P=e.isTraining?!0:t<=e.slaMinutes*60;return P||n.push(`SLA på ${e.slaMinutes} min vart overskriden for denne saka.`),{total:Math.min(100,o+c+d+g),dialoguePoints:o,diagnosticPoints:c,resolutionPoints:d,documentationPoints:g,slaOnTime:P,feedback:n}}function X(e,r){const t=e.filter(d=>!d.isTraining),n=t.length,a=n*100;let i=0,l=0,o=0,u=0;for(const d of t){const p=r[d.id];!p||p.status!=="loyst"||!p.score||(i+=1,u+=p.score.total,p.score.resolutionPoints===40&&(l+=1),p.score.slaOnTime&&(o+=1))}const S=i>0?Math.round(u/i):0,b=a>0?Math.round(u/a*100):0;let c="Ikkje vurdert enno",f="Løys fleire saker i køen for å få ei samla vurdering av førstelinje-skiftet ditt.";if(i>0){const d=i===n?b:S;d>=90?(c="Framifrå førstelinje (Karakter 6-nivå)",f="Imponerande metodisk feilsøking! Du stiller treffande spørsmål, dokumenterer med diagnoseverktøy og løyser rotårsaka effektivt."):d>=75?(c="Svært godt arbeid (Karakter 5-nivå)",f="Solid brukarstøtte med gode tekniske val. Sjå over detaljar i KB-kobling og avklaringsspørsmål for å nå heilt til topps."):d>=55?(c="Godkjent og stødig (Karakter 4-nivå)",f="Du er på god veg, men pass på at du alltid køyrer avgjerande diagnoseverktøy før du vel løysing."):d>=35?(c="Treng meir øving (Karakter 3-nivå)",f="Fleire saker vart løyste med feil tiltak eller utan skikkeleg feilsøking. Bruk kunnskapsbasen aktivt!"):(c="Undervegs (Karakter 2-nivå)",f="Hugs hovudregelen i brukarstøtte: Avklar med brukaren → test med diagnoseverktøy → finn rotårsaka → dokumenter.")}return{totalTickets:n,resolvedCount:i,optimalCount:l,slaOnTimeCount:o,totalPoints:u,maxPoints:a,averageOnResolved:S,overallPercent:b,gradeLabel:c,summaryFeedback:f}}const Z="brukarstotte-sim-v1",ee="brukarstotte-sim-tema",ge="kode101-namn";function pe(){try{return(localStorage.getItem(ge)??"").trim().slice(0,40)}catch{return""}}const x={Kritisk:4,Høg:3,Normal:2,Låg:1};function O(){return{status:"ny",askedDialogueIds:[],ranToolIds:[],selectedResolutionId:null,closureNote:"",referencedKbId:"",openedAtElapsedSec:null,resolvedAtElapsedSec:null,score:null}}function w(e=I){var n;const r={};for(const a of e)r[a.id]=O();const t=((n=e[0])==null?void 0:n.id)??"";return t&&r[t]&&(r[t].status="paagar",r[t].openedAtElapsedSec=0),{version:1,studentName:pe(),shiftStartedAtIso:new Date().toISOString(),elapsedSeconds:0,selectedTicketId:t,activeTab:"samtale",statusFilter:"alle",priorityFilter:"Alle",searchQuery:"",progressByTicket:r}}function me(e=I){try{const r=localStorage.getItem(Z);if(!r)return w(e);const t=JSON.parse(r);if(t.version!==1||typeof t.progressByTicket!="object"||!t.progressByTicket)return w(e);const n=w(e),a={};for(const l of e){const o=t.progressByTicket[l.id];o&&typeof o=="object"?a[l.id]={status:te(o.status)?o.status:"ny",askedDialogueIds:Array.isArray(o.askedDialogueIds)?o.askedDialogueIds:[],ranToolIds:Array.isArray(o.ranToolIds)?o.ranToolIds:[],selectedResolutionId:typeof o.selectedResolutionId=="string"?o.selectedResolutionId:null,closureNote:typeof o.closureNote=="string"?o.closureNote:"",referencedKbId:typeof o.referencedKbId=="string"?o.referencedKbId:"",openedAtElapsedSec:typeof o.openedAtElapsedSec=="number"?o.openedAtElapsedSec:null,resolvedAtElapsedSec:typeof o.resolvedAtElapsedSec=="number"?o.resolvedAtElapsedSec:null,score:o.score??null}:a[l.id]=O()}const i=e.some(l=>l.id===t.selectedTicketId);return{version:1,studentName:typeof t.studentName=="string"?t.studentName.slice(0,40):n.studentName,shiftStartedAtIso:typeof t.shiftStartedAtIso=="string"?t.shiftStartedAtIso:n.shiftStartedAtIso,elapsedSeconds:typeof t.elapsedSeconds=="number"&&t.elapsedSeconds>=0?t.elapsedSeconds:0,selectedTicketId:i&&t.selectedTicketId?t.selectedTicketId:n.selectedTicketId,activeTab:ce(t.activeTab)?t.activeTab:"samtale",statusFilter:fe(t.statusFilter)?t.statusFilter:"alle",priorityFilter:ve(t.priorityFilter)?t.priorityFilter:"Alle",searchQuery:typeof t.searchQuery=="string"?t.searchQuery:"",progressByTicket:a}}catch{return w(e)}}function h(e){try{localStorage.setItem(Z,JSON.stringify(e))}catch{}}function te(e){return e==="ny"||e==="paagar"||e==="ventar"||e==="loyst"}function ce(e){return e==="samtale"||e==="diagnose"||e==="loysing"}function fe(e){return e==="alle"||te(e)}function ve(e){return e==="Alle"||e==="Låg"||e==="Normal"||e==="Høg"||e==="Kritisk"}function A(e,r){return e.progressByTicket[r]||(e.progressByTicket[r]=O()),e.progressByTicket[r]}function be(e,r){e.selectedTicketId=r;const t=A(e,r);t.status==="ny"&&(t.status="paagar"),t.openedAtElapsedSec===null&&(t.openedAtElapsedSec=e.elapsedSeconds)}function ye(e,r,t){const n=A(e,r);n.status!=="loyst"&&(n.status=t,t==="paagar"&&n.openedAtElapsedSec===null&&(n.openedAtElapsedSec=e.elapsedSeconds))}function he(e,r,t){const n=A(e,r);n.status==="ny"&&(n.status="paagar"),n.askedDialogueIds.includes(t)||n.askedDialogueIds.push(t)}function Se(e,r,t){const n=A(e,r);n.status==="ny"&&(n.status="paagar"),n.ranToolIds.includes(t)||n.ranToolIds.push(t)}function Pe(e,r,t){const n=A(e,r);n.status!=="loyst"&&(n.selectedResolutionId=t)}function re(e,r,t,n){const a=A(e,r);a.status!=="loyst"&&(a.closureNote=t,a.referencedKbId=n)}function je(e,r){const t=A(e,r.id);if(!t.selectedResolutionId)return!1;const n=e.elapsedSeconds;return t.status="loyst",t.resolvedAtElapsedSec=n,t.score=ue(r,t,n),!0}function Te(e,r){const t=A(e,r);t.status==="loyst"&&(t.status="paagar",t.resolvedAtElapsedSec=null,t.score=null)}function ne(e,r=I){return e.elapsedSeconds>0||r.some(t=>{var n;return!t.isTraining&&((n=e.progressByTicket[t.id])==null?void 0:n.openedAtElapsedSec)!==null})}function De(e,r){e.studentName=r.slice(0,40)}function Ce(e,r){e.progressByTicket[r]={...O(),status:"paagar",openedAtElapsedSec:e.elapsedSeconds}}function Ie(e,r){const t=e.searchQuery.trim().toLowerCase();return r.filter(n=>{const a=e.progressByTicket[n.id],i=(a==null?void 0:a.status)??"ny";return!(e.statusFilter!=="alle"&&i!==e.statusFilter||e.priorityFilter!=="Alle"&&n.priority!==e.priorityFilter||t&&!`${n.id} ${n.title} ${n.category} ${n.requesterName} ${n.device}`.toLowerCase().includes(t))}).sort((n,a)=>{var o,u;const i=((o=e.progressByTicket[n.id])==null?void 0:o.status)??"ny",l=((u=e.progressByTicket[a.id])==null?void 0:u.status)??"ny";return i==="loyst"&&l!=="loyst"?1:i!=="loyst"&&l==="loyst"?-1:!!n.isTraining!=!!a.isTraining?n.isTraining?-1:1:x[a.priority]-x[n.priority]})}function F(e,r,t){const n=r.status==="loyst"&&r.resolvedAtElapsedSec!==null?r.resolvedAtElapsedSec:t;return e.slaMinutes*60-n}function $(e){const r=e<0?"-":"",t=Math.abs(Math.floor(e)),n=Math.floor(t/60),a=t%60;return`${r}${String(n).padStart(2,"0")}:${String(a).padStart(2,"0")}`}function U(e){switch(e){case"ny":return"Ny";case"paagar":return"Pågår";case"ventar":return"Ventar";case"loyst":return"Løyst"}}function Ne(e,r){const t=X(r,e.progressByTicket),n={applikasjon:"Brukarstøtte-Simulatoren – IM-Stord",elevNamn:e.studentName.trim()||null,eksportertTidspunkt:new Date().toISOString(),skiftStart:e.shiftStartedAtIso,skiftTidSekund:e.elapsedSeconds,skiftTidFormatert:$(e.elapsedSeconds),oppsummering:t,saker:r.map(a=>{const i=e.progressByTicket[a.id],l=a.resolutionOptions.find(o=>o.id===(i==null?void 0:i.selectedResolutionId));return{id:a.id,erOvingssak:!!a.isTraining,tittel:a.title,kategori:a.category,prioritet:a.priority,status:(i==null?void 0:i.status)??"ny",spørsmålStilt:(i==null?void 0:i.askedDialogueIds)??[],verktøyKøyrt:(i==null?void 0:i.ranToolIds)??[],valdLøysing:l?l.title:null,erOptimalLøysing:(l==null?void 0:l.isOptimal)??!1,kbReferanse:(i==null?void 0:i.referencedKbId)||null,forventaKb:a.kbArticleId,avslutningsnotat:(i==null?void 0:i.closureNote)??"",poeng:(i==null?void 0:i.score)??null}})};return JSON.stringify(n,null,2)}const $e={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function s(e){return(e==null?"":String(e)).replace(/[&<>"']/g,t=>$e[t]??t)}function C(e){return s(e).replace(/`([^`]+)`/g,"<code>$1</code>")}function Ae(e,r,t,n,a,i){var f,d,p;if(!r.isOpen){e.innerHTML="",e.hidden=!0;return}e.hidden=!1;const l=r.query.trim().toLowerCase(),o=t.filter(g=>l?`${g.id} ${g.title} ${g.category} ${g.tags.join(" ")} ${g.summary}`.toLowerCase().includes(l):!0),u=o.find(g=>g.id===r.selectedArticleId)??o[0]??null,S=o.length===0?`<div class="kb-empty">Ingen artiklar passar med søket «${s(r.query)}».</div>`:o.map(g=>`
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
        <p class="kb-summary">${C(u.summary)}</p>

        <h4>Typiske symptom</h4>
        <ul class="kb-list">
          ${u.symptoms.map(g=>`<li>${C(g)}</li>`).join("")}
        </ul>

        <h4>Feilsøking og løysingssteg</h4>
        <ol class="kb-list">
          ${u.steps.map(g=>`<li>${C(g)}</li>`).join("")}
        </ol>

        <div class="kb-prevention">
          <strong>Førebygging:</strong> ${C(u.prevention)}
        </div>

        ${n&&!a?`
          <div class="kb-link-action">
            <button type="button" class="btn btn-primary" id="kb-link-btn">
              Knytt ${s(u.id)} til sak ${s(n)}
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
  `,(f=e.querySelector("[data-kb-backdrop]"))==null||f.addEventListener("click",g=>{g.target===g.currentTarget&&i.onClose()}),(d=e.querySelector("#kb-close-btn"))==null||d.addEventListener("click",i.onClose);const c=e.querySelector("#kb-search-input");c==null||c.addEventListener("input",()=>{i.onSearchChange(c.value)}),e.querySelectorAll("[data-kb-id]").forEach(g=>{g.addEventListener("click",()=>{const P=g.dataset.kbId;P&&i.onSelectArticle(P)})}),(p=e.querySelector("#kb-link-btn"))==null||p.addEventListener("click",()=>{u&&i.onLinkToCurrentTicket(u.id)})}function Le(e){switch(e){case"Kritisk":return"prio-kritisk";case"Høg":return"prio-hog";case"Normal":return"prio-normal";case"Låg":return"prio-lav"}}function Me(e,r,t,n){var f;const a={alle:t.length,ny:0,paagar:0,ventar:0,loyst:0};for(const d of t){const p=((f=r.progressByTicket[d.id])==null?void 0:f.status)??"ny";a[p]+=1}const i=Ie(r,t),l=[{id:"alle",label:`Alle (${a.alle})`},{id:"ny",label:`Ny (${a.ny})`},{id:"paagar",label:`Pågår (${a.paagar})`},{id:"ventar",label:`Ventar (${a.ventar})`},{id:"loyst",label:`Løyst (${a.loyst})`}],o=t.filter(d=>!d.isTraining),u=o.filter(d=>{var p;return((p=r.progressByTicket[d.id])==null?void 0:p.status)==="loyst"}).length,S=i.length===0?'<div class="empty-queue">Ingen saker matchar filteret. Prøv å nullstille søk eller statusfilter.</div>':i.map(d=>{const p=r.progressByTicket[d.id],g=(p==null?void 0:p.status)??"ny",P=d.id===r.selectedTicketId,y=F(d,p,r.elapsedSeconds),m=!d.isTraining&&g!=="loyst"&&y<=180?y<0?"sla-breach":"sla-warn":"",v=d.isTraining?g==="loyst"&&(p!=null&&p.score)?`<span class="queue-score">${s(p.score.total)} / 100 p (øving)</span>`:'<span class="queue-training-note">Øving · tel ikkje</span>':g==="loyst"&&(p!=null&&p.score)?`<span class="queue-score">${s(p.score.total)} / 100 p</span>`:`<span class="queue-sla ${m}" data-sla-ticket="${s(d.id)}">${y<0?"SLA broten ":"SLA "}${s($(y))}</span>`,j=d.isTraining?'<span class="badge badge-training">Øvingssak</span>':`<span class="badge ${Le(d.priority)}">${s(d.priority)}</span>`;return`
              <button
                type="button"
                class="queue-item ${P?"is-selected":""} ${d.isTraining?"is-training":""} status-${s(g)}"
                data-ticket-id="${s(d.id)}"
                aria-current="${P?"true":"false"}"
              >
                <div class="queue-item-top">
                  <span class="ticket-id">${s(d.id)}</span>
                  <div class="queue-badges">
                    ${j}
                    <span class="badge status-badge status-${s(g)}">${s(U(g))}</span>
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
        <span class="queue-resolved-pill">${s(u)} / ${s(o.length)} løyst</span>
      </div>
      <p class="queue-hint">Prioritet = kor mange som er råka, og kor mykje det hastar. Ta dei viktigaste sakene først. Øv meir i <a href="https://imstord.no/itil-labben.html">ITIL-labben</a>.</p>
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
          <option value="Låg" ${r.priorityFilter==="Låg"?"selected":""}>Låg</option>
        </select>
      </div>
      <div class="status-filter-row" role="group" aria-label="Filtrer på status">
        ${l.map(d=>`
          <button
            type="button"
            class="filter-chip ${r.statusFilter===d.id?"is-active":""}"
            data-status-filter="${s(d.id)}"
          >${s(d.label)}</button>`).join("")}
      </div>
    </div>
    <div class="queue-list">
      ${S}
    </div>
  `;const b=e.querySelector("#queue-search-input");b==null||b.addEventListener("input",()=>{n.onSearchChange(b.value)});const c=e.querySelector("#priority-filter-select");c==null||c.addEventListener("change",()=>{n.onPriorityFilterChange(c.value)}),e.querySelectorAll("[data-status-filter]").forEach(d=>{d.addEventListener("click",()=>{const p=d.dataset.statusFilter;p&&n.onStatusFilterChange(p)})}),e.querySelectorAll("[data-ticket-id]").forEach(d=>{d.addEventListener("click",()=>{const p=d.dataset.ticketId;p&&n.onSelectTicket(p)})})}function Re(e,r,t){for(const n of t){if(n.isTraining)continue;const a=e.querySelector(`[data-sla-ticket="${n.id}"]`);if(!a)continue;const i=r.progressByTicket[n.id];if(!i||i.status==="loyst")continue;const l=F(n,i,r.elapsedSeconds);a.textContent=`${l<0?"SLA broten ":"SLA "}${$(l)}`,a.classList.toggle("sla-warn",l<=180&&l>=0),a.classList.toggle("sla-breach",l<0)}}function Ee(e,r,t,n,a){var f,d,p,g,P;if(!r){e.innerHTML="",e.hidden=!0;return}e.hidden=!1;const i=X(n,t.progressByTicket),l=n.filter(y=>!y.isTraining),o=l.map(y=>{const m=t.progressByTicket[y.id],v=(m==null?void 0:m.status)??"ny",j=m!=null&&m.score?`${m.score.total} / 100`:"—",de=v==="loyst"&&(m!=null&&m.score)?m.score.resolutionPoints===40?"Optimal":"Feil/lappverk":"Ikkje lukka",ke=v==="loyst"&&(m!=null&&m.score)?m.score.slaOnTime?"Innanfor":"Overskriden":"—",V=(m==null?void 0:m.closureNote.trim())??"";return`
        <tr>
          <td><strong>${s(y.id)}</strong></td>
          <td>
            <div>${s(y.title)}</div>
            ${V?`<div class="summary-note">Notat: ${s(V)}</div>`:""}
          </td>
          <td><span class="badge status-badge status-${s(v)}">${s(U(v))}</span></td>
          <td>${s(de)}</td>
          <td>${s(ke)}</td>
          <td><strong>${s(j)}</strong></td>
        </tr>
      `}).join(""),u=t.studentName.trim()||"Ikkje fylt ut",S=new Date().toLocaleDateString(["nn-NO","nb-NO"],{day:"2-digit",month:"2-digit",year:"numeric"});e.innerHTML=`
    <div class="modal-backdrop" data-summary-backdrop="true">
      <div class="modal-dialog modal-lg" role="dialog" aria-modal="true" aria-labelledby="summary-modal-title">
        <div class="modal-header">
          <div>
            <h2 id="summary-modal-title">Skiftrapport og skiftbevis</h2>
            <p class="modal-subtitle">Skifttid så langt: ${s($(t.elapsedSeconds))} · ${s(l.length)} vurderte saker (ØVING-01 tel ikkje)</p>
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
                <div><strong>Skifttid:</strong> ${s($(t.elapsedSeconds))}</div>
              </div>
            </div>
            <div class="cert-student">
              Elev: <strong id="cert-student-name">${s(u)}</strong>
            </div>
          </div>
          <div class="summary-kpi-grid">
            <div class="summary-kpi">
              <span>Løyste saker</span>
              <strong>${s(i.resolvedCount)} / ${s(i.totalTickets)}</strong>
            </div>
            <div class="summary-kpi">
              <span>Optimale rotårsaksfiks</span>
              <strong>${s(i.optimalCount)} / ${s(i.resolvedCount||i.totalTickets)}</strong>
            </div>
            <div class="summary-kpi">
              <span>Innanfor SLA</span>
              <strong>${s(i.slaOnTimeCount)}</strong>
            </div>
            <div class="summary-kpi">
              <span>Samla poengsum</span>
              <strong>${s(i.totalPoints)} / ${s(i.maxPoints)} (${s(i.overallPercent)}%)</strong>
            </div>
          </div>

          <div class="summary-grade-box">
            <div class="summary-grade-title">${s(i.gradeLabel)}</div>
            <p>${s(i.summaryFeedback)}</p>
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
                ${o}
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
  `,(f=e.querySelector("[data-summary-backdrop]"))==null||f.addEventListener("click",y=>{y.target===y.currentTarget&&a.onClose()}),(d=e.querySelector("#summary-close-btn"))==null||d.addEventListener("click",a.onClose);const b=e.querySelector("#summary-student-name"),c=e.querySelector("#cert-student-name");b==null||b.addEventListener("input",()=>{a.onStudentNameChange(b.value),c&&(c.textContent=b.value.trim()||"Ikkje fylt ut")}),(p=e.querySelector("#summary-print-btn"))==null||p.addEventListener("click",a.onPrintReport),(g=e.querySelector("#summary-download-btn"))==null||g.addEventListener("click",a.onDownloadReport),(P=e.querySelector("#summary-reset-btn"))==null||P.addEventListener("click",a.onResetShift)}const J=new Map;function W(e,r){let t=J.get(e);if(!t){t=r.map(a=>a.id);for(let a=t.length-1;a>0;a-=1){const i=Math.floor(Math.random()*(a+1));[t[a],t[i]]=[t[i],t[a]]}J.set(e,t)}const n=t;return[...r].sort((a,i)=>n.indexOf(a.id)-n.indexOf(i.id))}function we(e,r){const t=r.status==="loyst",n=r.askedDialogueIds.map(o=>e.dialogueOptions.find(u=>u.id===o)).filter(o=>!!o),a=W(`${e.id}-d`,e.dialogueOptions).filter(o=>!r.askedDialogueIds.includes(o.id)),i=n.map(o=>`
      <div class="chat-msg chat-agent">
        <div class="chat-author">Du (IT-Brukarstøtte)</div>
        <div class="chat-bubble">${C(o.agentMessage)}</div>
      </div>
      <div class="chat-msg chat-user">
        <div class="chat-author">
          ${s(e.requesterName)}
          <span class="chat-hint-pill ${o.helpful?"is-helpful":"is-neutral"}">
            ${o.helpful?"Nyttig avklaring":"Lite relevant"}
          </span>
        </div>
        <div class="chat-bubble">${C(o.userReply)}</div>
        <div class="chat-pedagogy">${C(o.feedback)}</div>
      </div>
    `).join(""),l=a.length===0?'<p class="muted-note">Alle spørsmål i denne saka er stilte.</p>':a.map(o=>`
            <button
              type="button"
              class="dialogue-choice-btn"
              data-ask-dialogue="${s(o.id)}"
              ${t?"disabled":""}
            >
              <span class="dialogue-choice-prefix">Tema:</span>
              <span>${s(o.label)}</span>
            </button>
          `).join("");return`
    <div class="tab-section">
      <div class="chat-thread" aria-live="polite">
        <div class="chat-msg chat-user">
          <div class="chat-author">${s(e.requesterName)} · kl. ${s(e.reportedAt)}</div>
          <div class="chat-bubble">${C(e.initialMessage)}</div>
        </div>
        ${i}
      </div>

      <div class="question-picker">
        <h3>Vel kva du vil avklare med brukaren</h3>
        <p class="section-lead">Vel eit tema under – chatten viser korleis du formulerer spørsmålet høfleg og tydeleg til brukaren.</p>
        <div class="question-list">
          ${l}
        </div>
      </div>
    </div>
  `}function Be(e,r){const t=r.status==="loyst",n=r.ranToolIds.length,a=W(`${e.id}-t`,e.diagnosticTools).map(i=>{const l=r.ranToolIds.includes(i.id);return`
        <article class="tool-card ${l?"is-ran":""}">
          <div class="tool-card-head">
            <div>
              <span class="tool-cat-badge">${s(i.category)}</span>
              <h3>${s(i.title)}</h3>
              <code class="tool-command">${s(i.command)}</code>
            </div>
            <button
              type="button"
              class="btn ${l?"btn-secondary":"btn-primary"}"
              data-run-tool="${s(i.id)}"
              ${l||t?"disabled":""}
            >
              ${l?"Køyrd":"Køyr sjekk"}
            </button>
          </div>
          ${l?`
            <pre class="terminal-output" tabindex="0"><code>${s(i.output)}</code></pre>
            <div class="tool-finding ${i.keyFinding?"is-key":""}">
              <strong>${i.keyFinding?"Viktig funn:":"Observasjon:"}</strong>
              <span>${C(i.summaryHint)}</span>
            </div>
          `:""}
        </article>
      `}).join("");return`
    <div class="tab-section">
      <div class="diagnose-intro">
        <div>
          <h3>Diagnoseverktøy og loggar</h3>
          <p class="section-lead">Køyr relevante kommandoar for å stadfeste rotårsaka før du lukkar saka (${s(n)}/${s(e.diagnosticTools.length)} køyrde).</p>
        </div>
      </div>
      <div class="tool-grid">
        ${a}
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
          <span>Dokumentasjon &amp; KB</span>
          <strong>${s(t.documentationPoints)} / 15</strong>
        </div>
        <div class="score-metric">
          <span>${e.isTraining?"Øving":`SLA-mål (${s(e.slaMinutes)} min)`}</span>
          <strong>${e.isTraining?"Tel ikkje":t.slaOnTime?"Innanfor":"Overskriden"}</strong>
        </div>
      </div>

      <ul class="score-feedback-list">
        ${t.feedback.map(a=>`<li>${C(a)}</li>`).join("")}
      </ul>
    </section>
  `:""}function Fe(e,r,t){const n=r.status==="loyst",a=W(`${e.id}-r`,e.resolutionOptions).map(o=>{const u=r.selectedResolutionId===o.id;return`
        <label class="resolution-card ${u?"is-chosen":""} ${n?"is-disabled":""}">
          <input
            type="radio"
            name="resolution-${s(e.id)}"
            value="${s(o.id)}"
            ${u?"checked":""}
            ${n?"disabled":""}
          />
          <div class="resolution-body">
            <div class="resolution-title">${C(o.title)}</div>
            <div class="resolution-desc">${C(o.description)}</div>
          </div>
        </label>
      `}).join(""),i=t.map(o=>`<option value="${s(o.id)}" ${r.referencedKbId===o.id?"selected":""}>${s(o.id)} – ${s(o.title)}</option>`).join(""),l=!!r.selectedResolutionId&&!n;return`
    <div class="tab-section">
      ${n?Oe(e,r):""}

      <div class="resolution-section">
        <h3>1. Vel løysingstiltak</h3>
        <p class="section-lead">Vel tiltaket som løyser sjølve rotårsaka på ein trygg og varig måte.</p>
        <div class="resolution-list">
          ${a}
        </div>
      </div>

      <div class="documentation-section">
        <h3>2. Dokumenter løysinga og lenkje til kunnskapsbasen</h3>
        <div class="doc-grid">
          <div class="form-field">
            <label for="kb-reference-select">Referanse til intern kunnskapsbase (KB)</label>
            <div class="kb-select-row">
              <select id="kb-reference-select" class="input-control" ${n?"disabled":""}>
                <option value="">— Vel passande KB-artikkel —</option>
                ${i}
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
              ${n?"disabled":""}
            >${s(r.closureNote)}</textarea>
          </div>
        </div>

        ${n?"":`
          <div class="resolve-actions">
            <button
              type="button"
              id="resolve-ticket-btn"
              class="btn btn-primary btn-lg"
              ${l?"":"disabled"}
            >
              Lukk og vurder sak
            </button>
            <span class="resolve-hint">
              ${l?"Klar til lukking! Du kan framleis opne saka på nytt etterpå om du vil øve meir.":"Vel eitt løysingstiltak ovanfor før du kan lukke saka."}
            </span>
          </div>
        `}
      </div>
    </div>
  `}function Ke(e,r,t,n,a){var p,g,P,y,m;if(!t){e.innerHTML=`
      <div class="empty-workspace">
        <h2>Ingen sak vald</h2>
        <p>Vel ei sak frå sakskøen til venstre for å starte feilsøkinga.</p>
      </div>
    `;return}const i=r.progressByTicket[t.id],l=F(t,i,r.elapsedSeconds),o=i.status==="loyst"?(p=i.score)!=null&&p.slaOnTime?"sla-ok":"sla-breach":l<0?"sla-breach":l<=180?"sla-warn":"sla-ok";let u="";r.activeTab==="samtale"?u=we(t,i):r.activeTab==="diagnose"?u=Be(t,i):u=Fe(t,i,n);const S=t.dialogueOptions.filter(v=>v.helpful&&i.askedDialogueIds.includes(v.id)).length,b=t.isTraining?`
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
          <span class="badge status-badge status-${s(i.status)}">${s(U(i.status))}</span>
        </div>
        <div class="ticket-header-actions">
          ${t.isTraining?`
            <span class="sla-pill">Øving · tel ikkje</span>
            <button type="button" class="btn btn-secondary" data-reset-training="${s(t.id)}">
              Nullstill øvingssak
            </button>
          `:`
            <span class="sla-pill ${o}" data-detail-sla="${s(t.id)}">
              ${i.status==="loyst"?`Løyst på ${s($(i.resolvedAtElapsedSec??0))}`:l<0?`SLA broten (${s($(l))})`:`SLA att: ${s($(l))}`}
            </span>
          `}
          ${i.status!=="loyst"?`
            <select id="ticket-status-select" class="input-control compact-select" aria-label="Endre saksstatus">
              <option value="ny" ${i.status==="ny"?"selected":""}>Ny</option>
              <option value="paagar" ${i.status==="paagar"?"selected":""}>Pågår</option>
              <option value="ventar" ${i.status==="ventar"?"selected":""}>Ventar på brukar</option>
            </select>
          `:""}
          <button type="button" class="btn btn-secondary" data-open-kb-global="true">
            Kunnskapsbase
          </button>
        </div>
      </div>

      <h1 class="ticket-title">${s(t.title)}</h1>

      <div class="ticket-meta-grid">
        <div><span class="meta-label">Innmeldar:</span> ${s(t.requesterName)} (${s(t.requesterRole)})</div>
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
        <span class="tab-count">${s(i.askedDialogueIds.length)}/${s(t.dialogueOptions.length)}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${r.activeTab==="diagnose"}"
        class="tab-btn ${r.activeTab==="diagnose"?"is-active":""}"
        data-tab="diagnose"
      >
        2. Diagnoseverktøy
        <span class="tab-count">${s(i.ranToolIds.length)}/${s(t.diagnosticTools.length)}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${r.activeTab==="loysing"}"
        class="tab-btn ${r.activeTab==="loysing"?"is-active":""}"
        data-tab="loysing"
      >
        3. Løysing &amp; dokumentasjon
        ${i.status==="loyst"&&i.score?`<span class="tab-count is-done">${s(i.score.total)}p</span>`:S>0&&i.ranToolIds.length>0?'<span class="tab-count">Klar</span>':""}
      </button>
    </div>

    <div class="workspace-panel">
      ${u}
    </div>
  `,e.querySelectorAll("[data-tab]").forEach(v=>{v.addEventListener("click",()=>{const j=v.dataset.tab;j&&a.onTabChange(j)})});const c=e.querySelector("#ticket-status-select");c==null||c.addEventListener("change",()=>{const v=c.value;a.onStatusChange(t.id,v)}),(g=e.querySelector("[data-open-kb-global]"))==null||g.addEventListener("click",()=>{a.onOpenKb()}),e.querySelectorAll("[data-ask-dialogue]").forEach(v=>{v.addEventListener("click",()=>{const j=v.dataset.askDialogue;j&&a.onAskDialogue(t.id,j)})}),e.querySelectorAll("[data-run-tool]").forEach(v=>{v.addEventListener("click",()=>{const j=v.dataset.runTool;j&&a.onRunTool(t.id,j)})}),e.querySelectorAll(`input[name="resolution-${t.id}"]`).forEach(v=>{v.addEventListener("change",()=>{v.checked&&a.onSelectResolution(t.id,v.value)})});const f=e.querySelector("#kb-reference-select"),d=e.querySelector("#closure-note-input");f==null||f.addEventListener("change",()=>{a.onUpdateDocumentation(t.id,(d==null?void 0:d.value)??i.closureNote,f.value)}),d==null||d.addEventListener("input",()=>{a.onUpdateDocumentation(t.id,d.value,(f==null?void 0:f.value)??i.referencedKbId)}),(P=e.querySelector("[data-preview-kb]"))==null||P.addEventListener("click",()=>{const v=(f==null?void 0:f.value)||void 0;a.onOpenKb(v)}),(y=e.querySelector("#resolve-ticket-btn"))==null||y.addEventListener("click",()=>{a.onResolveTicket(t.id)}),(m=e.querySelector("[data-reopen-ticket]"))==null||m.addEventListener("click",()=>{a.onReopenTicket(t.id)}),e.querySelectorAll("[data-reset-training]").forEach(v=>{v.addEventListener("click",()=>{a.onResetTrainingTicket(t.id)})})}function He(e,r,t){if(!t||t.isTraining)return;const n=e.querySelector(`[data-detail-sla="${t.id}"]`);if(!n)return;const a=r.progressByTicket[t.id];if(!a||a.status==="loyst")return;const i=F(t,a,r.elapsedSeconds);n.textContent=i<0?`SLA broten (${$(i)})`:`SLA att: ${$(i)}`,n.classList.remove("sla-ok","sla-warn","sla-breach"),n.classList.add(i<0?"sla-breach":i<=180?"sla-warn":"sla-ok")}function qe(){try{const e=localStorage.getItem(ee);if(e==="light"||e==="dark")return e}catch{}return"auto"}function ae(e){var r;return e==="dark"?!0:e==="light"?!1:((r=window.matchMedia)==null?void 0:r.call(window,"(prefers-color-scheme: dark)").matches)??!1}function ie(e){const r=document.documentElement;e==="light"||e==="dark"?r.setAttribute("data-theme",e):r.removeAttribute("data-theme")}const se=document.querySelector("#app");if(!se)throw new Error("Fann ikkje #app-elementet i DOM-en.");let k=me(I),M=qe();ie(M);var Q;const N={isOpen:!1,query:"",selectedArticleId:((Q=q[0])==null?void 0:Q.id)??""};let R=!1;se.innerHTML=`
  <header class="topbar">
    <div class="topbar-brand">
      <a class="topbar-back" href="https://imstord.no/">← Sandkassa</a>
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
`;const H=document.querySelector("#queue-panel"),E=document.querySelector("#ticket-workspace"),_=document.querySelector("#kb-modal-root"),Ue=document.querySelector("#summary-modal-root"),We=document.querySelector("#shift-clock-pill"),oe=document.querySelector("#toggle-theme-btn");function le(){const e=ae(M);oe.textContent=e?"Lyst tema":"Mørkt tema"}function K(){We.textContent=ne(k)?`Skifttid: ${$(k.elapsedSeconds)}`:"Klokka startar med første sak"}function G(){return I.find(e=>e.id===k.selectedTicketId)??I[0]}function D(e=!1){const r=document.activeElement,t=e||(r==null?void 0:r.id)==="queue-search-input",n=t&&r instanceof HTMLInputElement?r.selectionStart:null;if(Me(H,k,I,{onSelectTicket:a=>{be(k,a),h(k),K(),D(),T(),window.matchMedia("(max-width: 960px)").matches&&E.scrollIntoView({block:"start"})},onStatusFilterChange:a=>{k.statusFilter=a,h(k),D()},onPriorityFilterChange:a=>{k.priorityFilter=a,h(k),D()},onSearchChange:a=>{k.searchQuery=a,h(k),D(!0)}}),t){const a=H.querySelector("#queue-search-input");a&&(a.focus(),n!==null&&a.setSelectionRange(n,n))}}const Ge=["data-tab","data-ask-dialogue","data-run-tool","value","id"];function Ve(){const e=document.activeElement;if(!e||!E.contains(e))return null;const r=Ge.find(t=>e.getAttribute(t));return r?`[${r}="${CSS.escape(e.getAttribute(r)??"")}"]`:".workspace-panel"}function T(){var n;const e=Ve();if(xe(),!e)return;const r=E.querySelector(`${e}:not(:disabled)`),t=E.querySelector(".workspace-panel");!r&&t&&(t.tabIndex=-1),(n=r??t)==null||n.focus({preventScroll:!0})}function xe(){const e=G();Ke(E,k,e,q,{onTabChange:r=>{k.activeTab=r,h(k),T()},onStatusChange:(r,t)=>{ye(k,r,t),h(k),D(),T()},onAskDialogue:(r,t)=>{he(k,r,t),h(k),D(),T()},onRunTool:(r,t)=>{Se(k,r,t),h(k),D(),T()},onSelectResolution:(r,t)=>{Pe(k,r,t),h(k),T()},onUpdateDocumentation:(r,t,n)=>{re(k,r,t,n),h(k)},onResolveTicket:r=>{const t=I.find(n=>n.id===r);t&&je(k,t)&&(h(k),D(),T())},onReopenTicket:r=>{Te(k,r),h(k),D(),T()},onResetTrainingTicket:r=>{Ce(k,r),k.activeTab="samtale",h(k),D(),T()},onOpenKb:r=>{r&&(N.selectedArticleId=r),N.isOpen=!0,L()}})}function L(e=!1){var l;const r=document.activeElement,t=e||(r==null?void 0:r.id)==="kb-search-input",n=t&&r instanceof HTMLInputElement?r.selectionStart:null,a=G(),i=a?((l=k.progressByTicket[a.id])==null?void 0:l.status)==="loyst":!0;if(Ae(_,N,q,a==null?void 0:a.id,i,{onClose:()=>{N.isOpen=!1,L()},onSearchChange:o=>{N.query=o,L(!0)},onSelectArticle:o=>{N.selectedArticleId=o,L()},onLinkToCurrentTicket:o=>{if(!a)return;const u=k.progressByTicket[a.id];re(k,a.id,u.closureNote,o),k.activeTab="loysing",N.isOpen=!1,h(k),L(),T()}}),t&&N.isOpen){const o=_.querySelector("#kb-search-input");o&&(o.focus(),n!==null&&o.setSelectionRange(n,n))}}function Je(){const e=Ne(k,I),r=new Blob([e],{type:"application/json;charset=utf-8"}),t=URL.createObjectURL(r),n=document.createElement("a"),a=new Date().toISOString().slice(0,16).replace(/[:T]/g,"-");n.href=t,n.download=`brukarstotte-skiftrapport-${a}.json`,document.body.appendChild(n),n.click(),n.remove(),URL.revokeObjectURL(t)}function B(){Ee(Ue,R,k,I,{onClose:()=>{R=!1,B()},onStudentNameChange:e=>{De(k,e),h(k)},onPrintReport:()=>{window.print()},onDownloadReport:Je,onResetShift:()=>{window.confirm("Er du sikker på at du vil nullstille heile skiftet og starte på nytt?")&&(k=w(I),h(k),R=!1,K(),B(),D(),T())}})}var Y;(Y=document.querySelector("#open-kb-btn"))==null||Y.addEventListener("click",()=>{N.isOpen=!0,L()});var z;(z=document.querySelector("#open-summary-btn"))==null||z.addEventListener("click",()=>{R=!0,B()});oe.addEventListener("click",()=>{M=ae(M)?"light":"dark",ie(M);try{localStorage.setItem(ee,M)}catch{}le()});document.addEventListener("keydown",e=>{e.key==="Escape"&&(N.isOpen?(N.isOpen=!1,L()):R&&(R=!1,B()))});le();K();D();T();window.setInterval(()=>{ne(k)&&(k.elapsedSeconds+=1,k.elapsedSeconds%5===0&&h(k),K(),Re(H,k,I),He(E,k,G()))},1e3);
