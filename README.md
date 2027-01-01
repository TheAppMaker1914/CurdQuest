# CurdQuest — v0.1.0

Een zelfstandige Nederlandstalige webapp zonder externe afhankelijkheden of buildstap.

## Installatie op GitHub Pages
1. Pak de ZIP uit.
2. Upload de **inhoud** van de uitgepakte map naar de hoofdmap van je repository (index.html moet direct in de hoofdmap staan).
3. Open Settings → Pages.
4. Kies bij Build and deployment: Deploy from a branch, branch main, map / (root).
5. Klik Save. GitHub publiceert een link zodra de site gebouwd is.

## Testen
Open index.html in een browser of serveer de projectmap met bijvoorbeeld `python3 -m http.server 8000` en bezoek http://localhost:8000.

## Structuur
- index.html: navigatie en basisdocument
- assets/logo.png: gekozen logo
- css/style.css: huisstijl en responsive layout
- js/config.js: naam, slogan, versie en stabiele lokale opslagsleutel
- data/cheeses.js: 30 startkazen met stabiele IDs
- js/storage.js: lokale opslag
- js/app.js: schermen, beoordelingen, paspoort, verlanglijst, back-up

## Eerste versie
Zoeken en filteren, eigen kaas toevoegen, proefmomenten toevoegen/bewerken/verwijderen, optioneel smaakprofiel, prijs-kwaliteit, opnieuw kopen, verlanglijst, voortgang per land, badges, profiel en JSON-back-up/import.

Catalogusgegevens zijn een kleine startset, geen volledige of officieel geverifieerde kaasencyclopedie. Kaasvarianten, producenten, rijpingen en meertaligheid worden later verfijnd.

Lokale opslag is gekoppeld aan browser en website-oorsprong; geen account, online synchronisatie of gedeelde catalogus. Back-up exporteren voordat browsergegevens worden gewist. De appnaam kan via config.js worden gewijzigd; laat storageKey en bestaande kaas-IDs intact. De volgende technische fase is een online database met authenticatie en toegangsregels.
