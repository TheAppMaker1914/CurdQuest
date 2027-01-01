# CurdQuest — v0.15.0

Een zelfstandige Nederlandstalige webapp zonder externe afhankelijkheden of buildstap.

## Updaten op GitHub Pages
1. Maak voor de zekerheid via Profiel → Back-up downloaden een back-up van je proefgegevens.
2. Pak de ZIP uit.
3. Upload de **inhoud** van de uitgepakte map naar de hoofdmap van de bestaande repository. Overschrijf de bestanden met dezelfde naam. Upload ook alle nieuwe scripts en documentatie.
4. Commit de updates op de main-branch. GitHub Pages publiceert dezelfde website opnieuw.
5. Vernieuw de pagina (Ctrl+F5 op Windows).

Alle 327 kaas-ID's en de lokale opslagsleutel zijn ongewijzigd. Bestaande gebruikersgegevens blijven behouden zolang dezelfde website-oorsprong en browseropslag gebruikt worden.

## Testen
Open index.html in een browser of serveer de projectmap met bijvoorbeeld `python3 -m http.server 8000` en bezoek http://localhost:8000.

## Structuur
- index.html: navigatie en basisdocument
- assets/logo.png: gekozen logo
- assets/cheeses/: lokale WebP-beelden
- css/style.css: huisstijl en responsive layout
- js/config.js: naam, slogan, versie en stabiele lokale opslagsleutel
- data/cheeses.js: 327 catalogusrecords met 100 Nederlandse en 227 internationale kazen/varianten
- data/photos.js: fotobestanden en licenties
- js/storage.js: lokale opslag met transactionele opslag voor beoordelingen en back-ups
- js/review-photos.js en js/review-photo-ui.js: lokale fotovalidatie, verkleining, galerij en fotokeuze
- js/blind-tasting.js en js/blind-ui.js: gegevensmodel, voorbereiding, proeven, onthulling en optionele proefdagboekoverdracht
- js/app.js: schermen, beoordelingen, paspoort, verlanglijst, back-up
- js/missions.js: tien ontdekkingsmissies, voortgang op basis van unieke kazen en missie-suggesties
- js/taste-profile.js: lokaal berekend smaakprofiel en gepersonaliseerde aanbevelingen
- js/progression.js: XP, twaalf niveaus, 22 onderscheidingen en afgeleide voortgang
- js/routes.js: acht proefroutes en twaalf streekcollecties met vaste catalogus-ID’s
- js/regions.js: regionale filters en landalbums
- js/statistics.js: lokale proefstatistieken, records, maandgrafiek en tijdlijn
- data/world-map.js: vereenvoudigde offline wereldkaart
- js/world-map.js: interactie, zoom, voortgang en landselectie
- data/region-maps.js: 625 vereenvoudigde bestuurlijke kaartgebieden in 29 landen
- js/region-map.js: selectie, regionale voortgang en koppeling naar de catalogus
- tools/build-region-maps.py: optioneel reproduceerbaar kaartgenerator-script
- data/encyclopedia.js: 102 aanvullende kaasfiches en 116 bronverwijzingen
- js/encyclopedia.js en js/encyclopedia-ui.js: type-uitleg, zoekfilters, vergelijkbare kazen en encyclopedieweergave
- ENCYCLOPEDIE-BRONNEN.md: scope, bronnen en kwaliteit van de nieuwe fiches
- MAP-CREDITS.md: bron en licentie van de kaarten
- tests/smoke-test.js: geautomatiseerde gegevens- en schermlogicatest (uitvoeren met `node tests/smoke-test.js`)
- PHOTO-CREDITS.md: volledige afbeeldingsattributies
- PHOTO-STATUS.md: lijst met beschikbare en nog ontbrekende foto’s
- CATALOGUS-BRONNEN.md: herkomst en kwaliteitsstatus van de catalogus

## Versie 0.15.0 — barcodescanner en eigen kaasfoto’s
- Vanuit Proeven: camera openen, barcode (EAN-8, EAN-13, UPC-A) lezen, nummer bevestigen of handmatig invoeren. De camera vereist toestemming en een veilige HTTPS-omgeving (op localhost werkt dit eveneens); bij ontbreken van camera of onleesbare code is handmatige invoer beschikbaar. Camera stopt bij verlaten, sluiten, achtergrond of herkenning. Beelden worden niet opgeslagen of verstuurd.
- Native BarcodeDetector indien beschikbaar, anders een eenvoudige lokale streepjesdecoder voor recht gehouden barcodes met voldoende contrast. De decoder is getest op synthetische afbeeldingen; fysieke camerascans en apparaatcompatibiliteit moeten nog getest worden. UPC-E, QR en andere formaten vallen buiten deze versie. Zie https://developer.mozilla.org/en-US/docs/Web/API/BarcodeDetector.
- Geldige controlecijfers, leidende nullen en dubbele UPC-A/EAN-13-equivalenten worden gecontroleerd. Tot 2000 lokale barcodekoppelingen, meerdere per kaas, één kaas per barcode. Onbekend: bestaande kaas zoeken of privékaas met vooraf ingevulde barcode maken. Bij een kaas kunnen koppelingen worden toegevoegd, verplaatst na bevestiging of verwijderd. De gewone zoekfunctie ondersteunt eveneens gekoppelde barcodes.
- Geen vooraf ingevulde commerciële productbarcodes, geen externe API en geen automatische productidentificatie buiten eigen koppelingen. Openbare barcodevoorstellen en moderatie worden pas bij de online database gebouwd.
- Bij eigen kaas alleen naam en land verplicht, onbekende melksoort/kaastype opgeslagen als Niet bekend. Optionele barcode, producent, rijping, regio, bron en maximaal drie kaasfoto’s. Eerste foto is hoofdfoto, overige zichtbaar in de privégalerij; foto’s achteraf beheren en verwijderen.
- Foto’s worden lokaal naar JPEG verkleind zonder originele metadata. Eén gedeeld fotobudget van 1,8 miljoen tekens voor persoonlijke kaasfoto’s en proefmomentfoto’s samen. Export bevat de foto’s en barcodekoppelingen; oude back-ups blijven geldig. Opslag is transactioneel. Publieke foto-inzendingen en rechtenbevestiging volgen pas bij de online database.
- De 327 cataloguskazen, 248 openbare foto's, 102 bronfiches en opslagsleutel blijven behouden. Geen online diensten of extra opslagkosten.

## Versie 0.14.0 — Kaasplankje en privékaas
- Kaasplankje vervangt Blindproeverij in de navigatie en nieuwe proefdagboeknotities. Kies gewoon (namen en eventuele catalogusfoto zichtbaar) of blind (namen verborgen tot de onthulling). Oude sessies zonder modus blijven blind; bestaande scores en koppelingen blijven ongewijzigd.
- Kies 2–12 kazen in een vaste of willekeurige volgorde; maximaal 30 sessies. Resultaten tellen pas mee na expliciet bewaren, zonder dubbele overdracht. Een sessie is lokaal en bedoeld voor één proever.
- Verbeterd eigen-kaasformulier met producent, rijping, regio en optionele HTTPS-bron. Bekende landen krijgen automatisch een landcode. Vergelijkbare namen verschijnen tijdens typen; identieke genormaliseerde namen uit hetzelfde land kunnen niet opnieuw worden toegevoegd. Verschillende varianten blijven mogelijk.
- Privékazen worden gemarkeerd en alleen lokaal opgeslagen; het openbare catalogusbestand verandert niet. Persoonlijke foto's kunnen via een beoordeling worden toegevoegd. Geen openbare voorstellen of beheerderspaneel totdat de online database er is.
- De 327 cataloguskazen, 248 foto's, 102 bronfiches en opslagsleutel blijven behouden. Geen online accounts of betaalde diensten.

## Versie 0.13.1 — individuele kaasfiches
- Alle 327 kaasfiches tonen alleen gegevens over de betreffende kaas; uitleg per type, keurmerken en algemene korstinformatie staan in het encyclopedieoverzicht.
- 102 specifiek nagezochte bronfiches (75 nieuwe); de overige 225 zijn beknopte fiches met bestaande catalogusgegevens. Onbekende aanvullende details blijven weg.
- Bij ontbrekende rijpingsgegevens staat nu "Niet bekend". Bekende, specifiek nagezochte rijping krijgt voorrang.
- Algemene combinatiesuggesties per kaastype zijn uit de individuele detailweergave verwijderd; specifieke combinatiesuggesties blijven.
- Kaas-ID’s, opslag, foto’s en overige functies zijn ongewijzigd. Geen online diensten toegevoegd.

## Versie 0.13.0
Blindproeverijen zijn bereikbaar via Home en Proeven. Eén organisator selecteert 2–12 verschillende kazen uit de catalogus (inclusief eigen kazen) en kiest vaste of willekeurige volgorde. De app toont een geheime voorbereidingslijst met lettercodes A–L. De organisator legt de bijbehorende kazen klaar en start de proeverij. Daarna toont de app alleen de lettercode van het volgende monster en de voortgang, geen kaasnaam, foto of herkomst. De proever geeft per kaas een score tussen 0,5 en 5 sterren, optionele proefnotities en een optionele gok. Elke opgeslagen score blijft bewaard en de sessie kan worden hervat. Na de laatste score kiest de proever zelf wanneer de namen worden onthuld; de ranglijst toont de hoogste score eerst, met gedeelde favorieten bij gelijke scores.

De gebruiker kan per kaas of alle resterende scores expliciet als normale beoordeling in het proefdagboek bewaren; dan tellen ze volgens de bestaande regels mee voor het paspoort, XP, missies, statistieken en collecties. De app onthoudt per proefcode de gekoppelde beoordeling-ID en voorkomt dubbel overzetten. Een eerder toegevoegde en daarna verwijderde beoordeling wordt niet automatisch opnieuw aangemaakt. Verwijderen van de blindproeverij verwijdert geen eerder overgezette proefmomenten.

Maximaal 30 lokale sessies. Een sessie is bedoeld voor één proever met een organisator; voor meerdere proevers start je afzonderlijke sessies. Dit is een visuele onthulling, geen beveiligde geheimhoudingsfunctie: de organisator moet het toestel en de fysieke kaasmonsters zelf voorbereiden. De informatie blijft in de browser (ook verborgen namen zijn technisch in lokale opslag aanwezig). De optionele nieuwe `blindSessions`-lijst wordt mee geëxporteerd in de bestaande back-up. Oude back-ups zonder deze lijst blijven geldig. Geen online gebruikers, server, of kosten voor opslag.

Alle functies van v0.12.0 zijn inbegrepen. De oorspronkelijke catalogus, catalogusfoto’s en kaartgegevens blijven ongewijzigd.

## Versie 0.12.0
Je kunt per proefmoment maximaal drie persoonlijke foto’s toevoegen, ook bij bestaande beoordelingen. Kies foto’s uit je toestel, bekijk de verkleinde previews, verwijder ongewenste foto’s en sla de beoordeling op. Op mobiele apparaten kan de bestandskiezer afhankelijk van browser en toestel ook de camera aanbieden. De originele catalogusfoto wordt niet vervangen: persoonlijke foto’s verschijnen bij Mijn proefmomenten en onder Mijn foto’s op de kaasdetailpagina. Een foto kan vanuit de galerij worden gedownload. Verwijder een foto door de beoordeling te bewerken; verwijderen van het volledige proefmoment verwijdert ook zijn foto’s.

Foto’s worden lokaal in de browser gedecodeerd, verkleind tot maximaal 960 pixels langs de langste zijde en opnieuw als JPEG opgeslagen. De oorspronkelijke bestandsmetadata wordt niet mee overgenomen; EXIF-oriëntatie en compatibiliteit hangen af van de browserdecoder. Invoerbestanden mogen maximaal 25 MB zijn. HEIC of andere niet door de browser ondersteunde formaten kunnen worden geweigerd. De verkleinde JPEG-data wordt opgeslagen in de bestaande beoordeling als optioneel veld `photos`; oudere beoordelingen hebben dit veld niet en blijven geldig. Maximaal 120.000 tekens per verkleinde foto en 1.800.000 tekens totale data-URL-fotoruimte (ongeveer 1,35 MB JPEG-data; de werkelijke browseropslag kan verschillen). Afhankelijk van compressie passen meer of minder foto’s. Dit is een tijdelijke limiet om binnen de beperkte localStorage te blijven. Bij volle of geblokkeerde browseropslag blijven de vorige opgeslagen gegevens behouden en wordt de invoer niet gesloten; een beoordeling kan dan niet worden opgeslagen totdat opslag weer beschikbaar is.

Foto’s worden meegenomen in de bestaande JSON-back-up, die privégegevens bevat en bij voorkeur privé bewaart. De oude back-upindeling blijft geldig; bij import worden formaat, maximumaantal en opslaglimiet gecontroleerd. De app verstuurt geen foto’s naar een server. Er is geen betaalde opslagdienst. De bestaande 327 kaas-ID’s, 248 catalogusfoto’s en 625 regio’s zijn ongewijzigd.

## Versie 0.11.0
Nieuwe Kaasencyclopedie op Home en Ontdekken. Alle 327 cataloguskazen hebben een fiche; er zijn zoekfilters voor land, kaastype en diepgang, uitleg per kaastype en een woordenlijst. De detailpagina bevat een nieuw gedeelte met kaasinformatie, bronverwijzingen en vergelijkbare kazen. De knop Kaas beoordelen en de verlanglijstknop staan nu vóór de uitgebreide encyclopedische informatie, zodat ze snel bereikbaar blijven.

27 fiches bevatten nieuwe, specifieke informatie op basis van 41 bronverwijzingen (officiële productdossiers, producentenorganisaties en type-naslag). De overige 300 fiches tonen bestaande catalogusgegevens en duidelijk gemarkeerde algemene type-uitleg. Niet geverifieerde korst- of rijpingsgegevens worden niet als productfeit gepresenteerd. Bij de uitgebreide fiches worden gecorrigeerde of aangevulde herkomstbenamingen en rijpingstijden in de weergave gebruikt, zonder de oorspronkelijke catalogusgegevens te overschrijven. Vergelijkbare kazen zijn een lokale selectie op basis van kaasfamilie, type en melksoort, geen voorspelling van smaak. 27 fiches hebben specifieke redactionele combinatie-ideeën. Deze zijn suggesties, geen officiële producentenadviezen.

Alle 327 IDs, 248 foto's, regiokaarten en de lokale opslagsleutel blijven behouden. De fotozoekronde heeft geen nieuwe foto opgeleverd waarvan de soort en vrije hergebruikrechten beide konden worden bevestigd. Geen nieuwe opslagvelden, online accounts, kaartdiensten of abonnementen. Raadpleeg ENCYCLOPEDIE-BRONNEN.md.

## Versie 0.10.0
De wereldkaart in het kaaspaspoort opent nu bij landselectie een interactieve regiokaart. Alle 29 cataloguslanden hebben een lokale kaart met bestuurlijke gebieden (625 in totaal), waaronder 13 regio’s van Europees Frankrijk, 20 Italiaanse regio’s en 12 Nederlandse provincies. De kleuren vertegenwoordigen je proefvoortgang, net als op de wereldkaart. Tik op een gebied of gebruik de keuzelijst om de voortgang van het gebied en de gekoppelde kaasstreken te zien. Bekijk alle passende kazen of uitsluitend nog niet geproefde kazen in Ontdekken. Wis het kaartgebied om weer alle kazen van het geselecteerde land te zien.

Bestuurlijke regio’s en kaasstreken zijn verschillende begrippen. Historische of geografische herkomstlabels zijn gekoppeld waar een verdedigbare associatie bestaat; een kaas kan in meerdere gebieden meetellen. Landtotalen tellen iedere kaas eenmaal. Niet gekoppelde en landbrede regio’s blijven beschikbaar via Alle kaasstreken. De kaart toont niet alle overzeese gebieden; beperkingen staan bij het betreffende land. De kaart gebruikt lokale vereenvoudigde grenzen en is niet bedoeld als een exacte geografische aanduiding van productiegebieden.

De bestaande catalogus, foto’s (248 van 327), opslagvelden, proefgegevens en voortgang blijven ongewijzigd. Geen externe kaartdiensten, accounts, API-sleutels of nieuwe abonnementen.

## Versie 0.9.0
Afhankelijk regiofilter in Ontdekken en Proeven: kies een land om de bijbehorende catalogusregio’s te zien. Een landkeuze reset de regio; bestaande filters blijven actief. In het kaaspaspoort opent een landalbum met voortgang per regio en directe links naar alle of nog niet geproefde kazen uit het land en de kazen van een regio. De regio’s komen uit de catalogus; landbrede en ontbrekende herkomsten worden weergegeven als "Regio niet gespecificeerd". Expliciete meerdere regio’s (gescheiden door een schuine streep) tellen mee in iedere betrokken regio. Een landtotaal telt een kaas maar één keer. Er zijn geen nieuwe geometrische regiokaarten toegevoegd.

In Profiel staat een pagina Mijn statistieken met top 10 beoordeelde kazen (op gemiddelde score per kaas), gemiddelde beoordelingen per land, regio, melk- en kaassoort, 12 kalendermaanden met proefmomenten en eerste ontdekkingen, persoonlijke records, en een tijdlijn van eerste bekende proefdata. De gemiddelden geven elke unieke kaas hetzelfde gewicht. Proefmomenten tellen afzonderlijk mee in de maandgrafiek. Datum wordt geïnterpreteerd uit het bestaande Nederlandse of ISO-datumveld, met aanmaaktijd als terugval. De statistieken herberekenen bij verwijderen/bewerken en vereisen geen nieuwe opslagvelden. Geen online dienst of account.

Eén extra foto: Durrus. 248 van de 327 kazen hebben nu een foto; 79 ontbreken nog. Bron en licentie staan in de app en PHOTO-CREDITS.md.

## Versie 0.8.0
Acht virtuele kaasroutes en twaalf streekcollecties, bereikbaar via Home en het kaaspaspoort. Elke route heeft een vaste selectie kazen en een lijst proefstops met foto, regio en proefstatus. Je kiest zelf de volgorde; de suggestie voor de volgende proefstop verwijst naar de eerstvolgende niet beoordeelde kaas. Filter op type collectie en voortgang. Voltooi een selectie om een kaasstempel te verdienen. Een kaas kan in verschillende collecties meetellen, maar slechts eenmaal per collectie. Alle stempels zijn afgeleid van de actuele beoordelingen; bij verwijdering kan een stempel verloren gaan. Het bestaande XP-systeem en de oorspronkelijke badges zijn ongewijzigd.

De proefroutes zijn virtuele ontdekkingstochten, geen fysieke reisroutes of routeplanner. Geen accounts, externe kaartservice, nieuwe opslagvelden of betaalde dienst.

Eén extra productfoto: Bergader Edelpilz. 247 van de 327 kazen hebben nu een foto; 80 ontbreken nog. Bron en licentie zijn in de app en PHOTO-CREDITS.md opgenomen. PHOTO-STATUS.md vermeldt de resterende fotowensen.

## Versie 0.7.0
Een persoonlijk avonturenniveau op Home en in het kaaspaspoort, met twaalf niveaus van Beginnende proever tot Kaaslegende, voortgangsbalk, XP-uitleg en feedback bij opslaan van een beoordeling. 22 onderscheidingen (16 nieuw), elk met doel en voortgang; filter op alle, behaald of te behalen.
  
XP: 20 per unieke beoordeelde kaas, 30 per nieuw land, 5 per unieke beoordeelde kaas met proefnotitie of ingevulde smaakwaarde, 50 per voltooide ontdekkingsmissie. Herhaalde beoordelingen verdienen geen dubbele punten. Bestaande beoordelingen tellen automatisch mee. XP, niveaus en badges worden uit de actuele beoordelingen berekend en kunnen dalen als beoordelingen worden verwijderd of gewijzigd. Geen nieuwe opslagvelden, online accounts of database.
  
4 extra lokale foto’s: 246 van de 327 kazen hebben nu een foto; 81 ontbreken nog. Bron en licentie staan in de app en PHOTO-CREDITS.md. PHOTO-STATUS.md vermeldt de resterende fotowensen.
  
## Versie 0.6.0
Persoonlijk smaakprofiel op de profielpagina. Het toont de gemiddelde intensiteit van de optionele smaakvelden (0–10) van kazen die gemiddeld 4 sterren of meer kregen. Eerst worden meerdere proefmomenten per kaas gemiddeld en vervolgens de verschillende favoriete kazen; ontbrekende waarden worden niet ingevuld of als nul geteld. De favorieten en voorkeuren worden steeds afgeleid uit de bestaande proefgegevens, zonder nieuwe opslagvelden.

Persoonlijke aanbevelingen op Home en Profiel, met maximaal 24 suggesties in een apart zoekfilter. Vanaf een favoriete kaas (gemiddeld 4 sterren of hoger) vergelijkt een lokale regelgebaseerde berekening kaassoort, melksoort en in mindere mate herkomst met eerdere beoordelingen. Lage scores temperen de voorkeur, kleine steekproeven worden afgezwakt en variatie tussen suggesties wordt bevorderd. De tekst bij een advies benoemt de gedeelde kenmerken; de app voorspelt geen specifieke smaakintensiteit of matchpercentage van een onbekende kaas. Aanbevelingen sluiten reeds beoordeelde kazen uit. De voortgang herberekent na toevoegen, aanpassen of verwijderen van proefmomenten. Geen online accounts, database, externe AI of API-calls tijdens gebruik.

9 extra lokale foto’s: 242 van de 327 kazen hebben nu een foto; 85 ontbreken nog. De herkomst en licentie staan in de app en in PHOTO-CREDITS.md. PHOTO-STATUS.md vermeldt de resterende fotowensen.

## Versie 0.5.0
Tien ontdekkingsmissies in het kaaspaspoort, met de volgende open missie op Home. Missies tellen unieke geproefde kaas-ID’s, verschillende landen, melksoorten of kaassoorten. Een tweede beoordeling van dezelfde kaas telt niet opnieuw mee. Bestaande beoordelingen tellen automatisch mee; wijzigingen of verwijderingen herberekenen de voortgang. De knop 'Ontdek passende kazen' opent het zoekscherm met alleen kazen die de missie verder helpen. Afgeronde missies tonen de bijdragende reeds geproefde kazen. Er zijn geen nieuwe opslagvelden, accounts of online database nodig.

21 extra lokale foto’s: 233 van de 327 kazen hebben nu een foto; 94 ontbreken nog. De herkomst en licentie staan in de app en in PHOTO-CREDITS.md. PHOTO-STATUS.md vermeldt de resterende fotowensen.

## Versie 0.4.0
212 van de 327 catalogusrecords hebben een lokale foto (183 nieuw). Maker, licentie en bron staan bij elke foto. Productverpakkingen en voorbeeldproducten zijn apart gelabeld. Voor 115 records is nog geen passende foto gevonden. Er zijn geen externe afbeeldings-API’s, abonnementen, online accounts of database toegevoegd. De catalogus en lokale opslag zijn ongewijzigd.

## Versie 0.3.0
Interactieve wereldkaart in het kaaspaspoort, met landkleuren voor de voortgang, wereld- en Europazoom, in- en uitzoomen, verslepen, landkeuze via de kaart of een lijst en directe filters naar alle kazen / nog niet geproefde kazen per land. De kaartgegevens zijn lokaal beschikbaar; er is geen kaart-API of account vereist. De knop 'Proefmoment toevoegen' heet nu '★ Kaas beoordelen'.

De kaart toont de status van de huidige catalogus: grijs (geen kaas in de catalogus), geel (nog niets geproefd), lichtgroen (een of meer geproefd), donkergroen (alle kazen in de catalogus geproefd).

## Versie 0.2.0
Nieuwe kaaskaarten en detailpagina's, zoekfilters (land, melk, soort, catalogustype, proefstatus, foto's), sorteren, paginering, lokale foto's met bronvermelding, rijping/keurmerk/geschiedenis waar vastgelegd en algemene suggesties voor combinaties.

Catalogusgegevens zijn een uitgebreide conceptcatalogus, geen volledig individueel geverifieerde kaasencyclopedie. Generieke stijlen en specifieke merk- en rijpingsvarianten worden afzonderlijk weergegeven. Productnamen, melksoorten en beschikbaarheid kunnen veranderen; de productspecificatie en het etiket zijn leidend. Sommige foto's ontbreken. De gegevensbron bij internationale records is een algemene naslagverwijzing, geen bewijs dat elk afzonderlijk veld is geverifieerd.

Lokale opslag is gekoppeld aan browser en website-oorsprong; geen account, online synchronisatie of gedeelde catalogus. Back-up exporteren voordat browsergegevens worden gewist. De appnaam kan via config.js worden gewijzigd; laat storageKey en bestaande kaas-ID's intact.
