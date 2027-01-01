# Wereldkaart

- Bron: Natural Earth, *Admin 0 – Countries*, schaal 1:110m (Natural Earth Vector).
- [Data en beschrijving](https://www.naturalearthdata.com/downloads/110m-cultural-vectors/110m-admin-0-countries/)
- [Originele GeoJSON](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_admin_0_countries.geojson)
- [Gebruiksvoorwaarden: publiek domein](https://www.naturalearthdata.com/about/terms-of-use/)

CurdQuest projecteert de geografische coördinaten naar een eenvoudige equirectangulaire wereldkaart, rondt deze af voor compacte opslag en laat Antarctica buiten beeld. De kleuren vertegenwoordigen alleen de aanwezigheid van catalogusitems en de lokale proefvoortgang. Grenzen zijn vereenvoudigd en volgen het de facto perspectief van Natural Earth; de kaart is bedoeld als visueel hulpmiddel voor kaasverzamelaars, niet als politieke standpuntbepaling of navigatiekaart.

Alle kaartgegevens worden lokaal ingeladen uit data/world-map.js. Geen externe kaarttegels, abonnementen, trackers of API-sleutels.

## Regiokaarten (v0.10.0)

- Bron: Natural Earth, *Admin 1 – States, Provinces*, schaal 1:10m.
- [Data en beschrijving](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/)
- [Originele GeoJSON](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_10m_admin_1_states_provinces.geojson)
- [Gebruiksvoorwaarden: publiek domein](https://www.naturalearthdata.com/about/terms-of-use/)

De lokale gegevens in `data/region-maps.js` zijn vereenvoudigd, per land geprojecteerd en waar nodig samengevoegd naar grotere bestuurlijke eenheden, bijvoorbeeld de moderne regio’s van Frankrijk en Italië. Kaasstreeknamen worden waar passend aan bestuurlijke gebieden gekoppeld; die grenzen geven niet de exacte productiegebieden of beschermde herkomsten aan. Historische gebieden kunnen over meerdere kaartgebieden lopen. Landbrede en onbekende herkomsten blijven via de kaasstrekenlijst toegankelijk. Afgelegen en overzeese gebieden worden bij sommige landen niet op de landkaart weergegeven; zie de beschrijving bij de landkaart. Grenzen volgen het de facto perspectief van Natural Earth en vormen geen politieke standpuntbepaling.

Het optionele bouwscript `tools/build-region-maps.py` vereist GDAL Python bindings en de genoemde GeoJSON. De eindgebruiker heeft geen Python, GDAL of externe kaartservice nodig.
