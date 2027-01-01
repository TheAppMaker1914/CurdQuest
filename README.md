# CurdQuest — v0.11.0

Een zelfstandige Nederlandstalige webapp zonder externe afhankelijkheden of buildstap.

## Updaten op GitHub Pages
1. Maak voor de zekerheid via Profiel → Back-up downloaden een back-up van je proefgegevens.
2. Pak de ZIP uit.
3. Upload de **inhoud** van de uitgepakte map naar de hoofdmap van de bestaande repository. Overschrijf de bestanden met dezelfde naam. Upload ook alle nieuwe bestanden in `assets/cheeses/`, `data/photos.js` en beide fotodocumenten.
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
- js/storage.js: lokale opslag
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
- data/encyclopedia.js: 27 aanvullende kaasfiches en 41 bronverwijzingen
- js/encyclopedia.js en js/encyclopedia-ui.js: type-uitleg, zoekfilters, vergelijkbare kazen en encyclopedieweergave
- ENCYCLOPEDIE-BRONNEN.md: scope, bronnen en kwaliteit van de nieuwe fiches
- MAP-CREDITS.md: bron en licentie van de kaarten
- tests/smoke-test.js: geautomatiseerde gegevens- en schermlogicatest (uitvoeren met `node tests/smoke-test.js`)
- PHOTO-CREDITS.md: volledige afbeeldingsattributies
- PHOTO-STATUS.md: lijst met beschikbare en nog ontbrekende foto’s
- CATALOGUS-BRONNEN.md: herkomst en kwaliteitsstatus van de catalogus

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
