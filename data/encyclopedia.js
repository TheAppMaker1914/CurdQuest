// CurdQuest: brongebonden aanvullende kaasfiches.
const ENCYCLOPEDIA_SOURCES = {
  "gouda": {
    "label": "Europese Commissie – Gouda Holland BGA en Noord-Hollandse Gouda BOB",
    "url": "https://agriculture.ec.europa.eu/farming/geographical-indications-and-quality-schemes/geographical-indications-food-and-drink/gouda-holland-pgi-noord-hollandse-gouda-pdo_en"
  },
  "gouda-spec": {
    "label": "EU-productdossier Gouda Holland",
    "url": "https://eur-lex.europa.eu/eli/reg/2010/1122/oj/eng"
  },
  "edam": {
    "label": "EU-productdossier Edam Holland",
    "url": "https://eur-lex.europa.eu/eli/reg/2010/1121/oj/eng"
  },
  "edam-production": {
    "label": "EU-publicatie Edam Holland, productie",
    "url": "https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX%3A52015XC0919%2801%29"
  },
  "boeren": {
    "label": "EU-productdossier Boerenkaas, 2022",
    "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=oj%3AJOC_2022_136_R"
  },
  "brie": {
    "label": "EU-productdossier Brie de Meaux, 2020",
    "url": "https://eur-lex.europa.eu/legal-content/NL/TXT/PDF/?uri=CELEX%3A52020XC0227%2804%29#page=9"
  },
  "cam": {
    "label": "Camembert de Normandie – productfiche",
    "url": "https://www.camembert.fr/le-camembert-de-normandie-aop-wo242.html"
  },
  "comte": {
    "label": "EU-productdossier Comté, 2026",
    "url": "https://eur-lex.europa.eu/eli/C/2026/2773/oj/eng/pdf#page=12"
  },
  "comte-jura": {
    "label": "Jura Tourisme – Comté",
    "url": "https://www.jura-tourism.com/vivre-le-jura/deguster/fromages-du-jura/le-comte/"
  },
  "roq": {
    "label": "EU-productdossier Roquefort",
    "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A52022XC0617%2801%29"
  },
  "reb": {
    "label": "Reblochon AOP – productdossier",
    "url": "https://www.reblochon.fr/en/the-reblochon-pdo/specifications/"
  },
  "reb-eu": {
    "label": "EU-productdossier Reblochon",
    "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?toc=OJ%3AC%3A2021%3A089%3ATOC&uri=uriserv%3AOJ.C_.2021.089.01.0019.01.ENG"
  },
  "reb-history": {
    "label": "Reblochon AOP – geschiedenis",
    "url": "https://www.reblochon.fr/en/the-reblochon-pdo/the-history-of-reblochon/"
  },
  "parm": {
    "label": "Consorzio Parmigiano Reggiano – productie",
    "url": "https://www.parmigianoreggiano.com/product-art-of-making"
  },
  "parm-spec": {
    "label": "Parmigiano Reggiano – productdossier",
    "url": "https://backend.parmigianoreggiano.com/uploads/0325_disciplinare_docx_EN_2eda3456af.pdf#page=2"
  },
  "parm-history": {
    "label": "Consorzio Parmigiano Reggiano – geschiedenis",
    "url": "https://www.parmigianoreggiano.com/product-history"
  },
  "parm-rind": {
    "label": "Consorzio Parmigiano Reggiano – korst en gebruik",
    "url": "https://www.parmigianoreggiano.com/faq"
  },
  "gorg": {
    "label": "Consorzio Gorgonzola – eigenschappen",
    "url": "https://nl.gorgonzola.com/de-gorgonzola/"
  },
  "pec": {
    "label": "Consorzio Pecorino Romano – eigenschappen",
    "url": "https://www.pecorinoromano.com/en/pecorino-romano/characteristics"
  },
  "moz": {
    "label": "Consorzio Mozzarella di Bufala Campana – productie",
    "url": "https://www.mozzarelladop.it/bufala-campana/produzione"
  },
  "moz-type": {
    "label": "Consorzio Mozzarella di Bufala Campana – kenmerken",
    "url": "https://www.mozzarelladop.it/bufala-campana"
  },
  "bur": {
    "label": "EU-productdossier Burrata di Andria",
    "url": "https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX%3A52024XC01948"
  },
  "gru": {
    "label": "Interprofession du Gruyère – productie",
    "url": "https://www.gruyere.com/en/fabrication/the-production-of-gruyere-aop"
  },
  "gru-history": {
    "label": "Interprofession du Gruyère – geschiedenis",
    "url": "https://www.gruyere.com/en/le-gruyere-aop/the-history"
  },
  "emm": {
    "label": "Emmentaler AOP – productie",
    "url": "https://www.emmentaler.ch/en/how-milk-becomes-cheese"
  },
  "emm-history": {
    "label": "Emmentaler AOP – geschiedenis",
    "url": "https://www.emmentaler.ch/en/our-history"
  },
  "app": {
    "label": "Appenzeller – productfiche White Label",
    "url": "https://cms.appenzeller.ch/fileadmin/data/user_upload/APP_Factsheet_WhiteLabel_A4_e_2021.pdf#page=1"
  },
  "stil": {
    "label": "Stilton Cheesemakers' Association – productie",
    "url": "https://www.stiltoncheese.co.uk/making-stilton/"
  },
  "stil-history": {
    "label": "Stilton Cheesemakers' Association – geschiedenis",
    "url": "https://www.stiltoncheese.co.uk/the-stilton-story/"
  },
  "stil-pdo": {
    "label": "Stilton Cheesemakers' Association – producenten en bescherming",
    "url": "https://www.stiltoncheese.co.uk/producers/"
  },
  "man": {
    "label": "Consejo Regulador Queso Manchego – productinfo",
    "url": "https://www.quesomanchego.es/en/manchego-cheese/"
  },
  "cab": {
    "label": "EU-productdossier Cabrales",
    "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A52023XC0929%2807%29#page=3"
  },
  "feta": {
    "label": "EU-kaasbeschrijving Feta",
    "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A22002A0430%2804%29#page=25"
  },
  "feta2": {
    "label": "Finse voedselautoriteit – Feta productdossier",
    "url": "https://www.ruokavirasto.fi/globalassets/yritykset/elintarvikeala/elintarvikealan-yhteiset-vaatimukset/valvonta/elintarvikkeiden_nimisuojan_valvontahanke_2018_raportti.pdf#page=51"
  },
  "hall": {
    "label": "Europese Commissie – Halloumi BOB",
    "url": "https://ec.europa.eu/commission/presscorner/detail/en/ip_21_1623/"
  },
  "hall-spec": {
    "label": "EU-publicatie Halloumi, 2022",
    "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ%3AC%3A2022%3A407%3AFULL#page=15"
  },
  "brun": {
    "label": "TINE – Brunost varianten",
    "url": "https://www.tinebrunost.com/"
  },
  "beem": {
    "label": "Beemster – Jong Belegen 48+",
    "url": "https://beemsterkaas.nl/onze-beemster-kaas/jong-belegen-48-wiel/"
  },
  "types": {
    "label": "Cheese Science Toolkit – Cheese Types",
    "url": "https://www.cheesescience.org/cheesetypes.html"
  },
  "syneresis": {
    "label": "Cheese Science Toolkit – Syneresis",
    "url": "https://www.cheesescience.org/syneresis.html"
  },
  "gorg-rind": {
    "label": "Consorzio Gorgonzola – korst niet eetbaar",
    "url": "https://en.gorgonzola.com/columns/the-rind-is-not-part-of-the-gorgonzola-cheese/"
  },
  "specific-de-all": {
    "label": "Europese Commissie – Allgäuer Bergkäse",
    "url": "https://agriculture.ec.europa.eu/farming/geographical-indications-and-quality-schemes/geographical-indications-food-and-drink/allgauer-bergkase-pdo_en"
  },
  "specific-fr-epoisses": {
    "label": "EU-productdossier – Époisses",
    "url": "https://eur-lex.europa.eu/LexUriServ/LexUriServ.do?uri=OJ%3AC%3A2007%3A279%3A0019%3A0023%3AFR%3APDF#page=3"
  },
  "specific-fr-munster": {
    "label": "INAO productdossier – Munster",
    "url": "https://extranet.inao.gouv.fr/fichier/PNODUMunster.pdf#page=1"
  },
  "specific-fr-livarot": {
    "label": "INAO productdossier – Livarot",
    "url": "https://extranet.inao.gouv.fr/fichier/PNODULivarot.pdf#page=1"
  },
  "specific-fr-pont-leveque": {
    "label": "INAO productdossier – Pont-l’Évêque",
    "url": "https://extranet.inao.gouv.fr/fichier/PNODUPontEveque.pdf#page=1"
  },
  "specific-fr-neufchatel": {
    "label": "INAO productdossier – Neufchâtel",
    "url": "https://extranet.inao.gouv.fr/fichier/cahier-des-charges-neufchatel.pdf#page=4"
  },
  "specific-fr-saint-nectaire": {
    "label": "INAO productdossier – Saint-Nectaire",
    "url": "https://extranet.inao.gouv.fr/fichier/PNOCDCStNectaire201606.pdf#page=2"
  },
  "specific-fr-cantal": {
    "label": "INAO productdossier – Cantal",
    "url": "https://extranet.inao.gouv.fr/fichier/PNODUCantal.pdf#page=1"
  },
  "specific-fr-salers": {
    "label": "INAO productdossier – Salers",
    "url": "https://extranet.inao.gouv.fr/fichier/CDCPNOSalers210315.pdf#page=2"
  },
  "specific-fr-bleu-dauvergne": {
    "label": "INAO productdossier – Bleu d’Auvergne",
    "url": "https://extranet.inao.gouv.fr/fichier/PNOCDCBleudAuvergne.pdf#page=13"
  },
  "specific-fr-fourme-dambert": {
    "label": "INAO productdossier – Fourme d’Ambert",
    "url": "https://extranet.inao.gouv.fr/fichier/CDCFourmeDAmbert.pdf#page=4"
  },
  "specific-fr-beaufort": {
    "label": "Fromages de Savoie – Beaufort",
    "url": "https://www.fromagesdesavoie.fr/aop-beaufort/"
  },
  "specific-fr-abondance": {
    "label": "Fromages de Savoie – Abondance",
    "url": "https://www.fromagesdesavoie.fr/aop-abondance/"
  },
  "specific-fr-morbier": {
    "label": "INAO productdossier – Morbier",
    "url": "https://extranet.inao.gouv.fr/fichier/PNODUMOrbier.pdf#page=1"
  },
  "specific-fr-mont-dor": {
    "label": "INAO productdossier – Mont d’Or",
    "url": "https://extranet.inao.gouv.fr/fichier/CDCPNOMontdOr241121.pdf#page=2"
  },
  "specific-fr-ossau-iraty": {
    "label": "INAO productdossier – Ossau-Iraty",
    "url": "https://extranet.inao.gouv.fr/fichier/PNODUOssau-Iraty.pdf#page=1"
  },
  "specific-fr-banon": {
    "label": "INAO productdossier – Banon",
    "url": "https://extranet.inao.gouv.fr/fichier/PNODUBanon2015.pdf#page=1"
  },
  "specific-fr-sainte-maure-de-touraine": {
    "label": "INAO productdossier – Sainte-Maure de Touraine",
    "url": "https://extranet.inao.gouv.fr/fichier/PNODUSainteMauredeTouraine.pdf#page=1"
  },
  "specific-fr-valencay": {
    "label": "INAO productdossier – Valençay",
    "url": "https://extranet.inao.gouv.fr/fichier/DU-PNO-Valencay23062011.pdf#page=1"
  },
  "specific-fr-maroilles": {
    "label": "INAO productdossier – Maroilles",
    "url": "https://extranet.inao.gouv.fr/fichier/PNODUMaroilles.pdf#page=1"
  },
  "specific-fr-chaource": {
    "label": "INAO productdossier – Chaource",
    "url": "https://extranet.inao.gouv.fr/fichier/CDCChaource.pdf#page=5"
  },
  "specific-it-grana-padano": {
    "label": "Consorzio Grana Padano – Grana Padano",
    "url": "https://www.granapadano.it/en-en/the-art-of-production/the-pdo/ageing-and-controls/"
  },
  "specific-it-asiago": {
    "label": "Consorzio Asiago – Asiago",
    "url": "https://asiagocheese.it/en/prodotti/fresh/"
  },
  "specific-it-taleggio": {
    "label": "Consorzio Taleggio, vakpublicatie – Taleggio",
    "url": "https://www.taleggio.it/storage/rassegna-stampa/March2020/eGt7KSwy4B44h2xJJpos.pdf#page=2"
  },
  "specific-it-fontina": {
    "label": "Consorzio Fontina, productdossier – Fontina",
    "url": "https://www.fontina-dop.it/wp-content/uploads/2026/03/DOCUMENTO-UNICO-FONTINA-DOP-2025.pdf#page=1"
  },
  "specific-it-provolone-valpadana": {
    "label": "Consorzio Provolone Valpadana – Provolone Valpadana",
    "url": "https://www.provolonevalpadana.it/en/provolone-valpadana-dop/piccante/"
  },
  "specific-it-caciocavallo-silano": {
    "label": "EU-productdossier – Caciocavallo Silano",
    "url": "https://eur-lex.europa.eu/eli/C/2024/2490/oj/eng/pdf#page=3"
  },
  "specific-it-pecorino-toscano": {
    "label": "EU-productdossier – Pecorino Toscano",
    "url": "https://eur-lex.europa.eu/eli/C/2026/2420/oj/eng"
  },
  "specific-it-piacentinu-ennese": {
    "label": "EU-productdossier – Piacentinu Ennese",
    "url": "https://eur-lex.europa.eu/legal-content/NL/TXT/PDF/?uri=OJ%3AC_202503227#page=3"
  },
  "specific-it-ragusano": {
    "label": "EU-productdossier – Ragusano",
    "url": "https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=oj%3AJOC_2019_216_R_0008"
  },
  "specific-it-vastedda-della-valle-del-belice": {
    "label": "EU-productdossier – Vastedda della Valle del Belìce",
    "url": "https://eur-lex.europa.eu/LexUriServ/LexUriServ.do?uri=OJ%3AC%3A2010%3A042%3A0016%3A0019%3AEN%3APDF#page=1"
  },
  "specific-it-squacquerone-di-romagna": {
    "label": "EU-productdossier – Squacquerone di Romagna",
    "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ%3AC%3A2011%3A304%3AFULL#page=21"
  },
  "specific-it-montasio": {
    "label": "EU-productdossier – Montasio",
    "url": "https://eur-lex.europa.eu/legal-content/NL/ALL/?uri=CELEX%3A32013R1127"
  },
  "specific-es-idiazabal": {
    "label": "EU-productdossier – Idiazabal",
    "url": "https://eur-lex.europa.eu/legal-content/NL/TXT/PDF/?uri=OJ%3AC%3A2022%3A286%3AFULL#page=58"
  },
  "specific-es-tetilla": {
    "label": "EU-productdossier – Tetilla",
    "url": "https://eur-lex.europa.eu/legal-content/NL/TXT/PDF/?uri=CELEX%3A52021XC0311%2803%29#page=1"
  },
  "specific-es-torta-del-casar": {
    "label": "EU-productdossier – Torta del Casar",
    "url": "https://eur-lex.europa.eu/legal-content/NL/TXT/PDF/?uri=CELEX%3A52023XC0119%2802%29#page=2"
  },
  "specific-es-murcia-al-vino": {
    "label": "EU-productdossier – Murcia al Vino",
    "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=uriserv%3AOJ.C_.2013.326.01.0011.01.ENG"
  },
  "specific-ch-tete-de-moine": {
    "label": "Cheeses from Switzerland – Tête de Moine",
    "url": "https://www.cheesesfromswitzerland.com/en/cheeses-from-switzerland/tete-de-moine-aop"
  },
  "specific-ch-sbrinz": {
    "label": "Cheeses from Switzerland – Sbrinz",
    "url": "https://www.cheesesfromswitzerland.com/en/cheeses-from-switzerland/cheesefinder/detail/sbrinz-aop"
  },
  "specific-ch-raclette-du-valais": {
    "label": "Cheeses from Switzerland – Raclette du Valais",
    "url": "https://www.cheesesfromswitzerland.com/en/cheeses-from-switzerland/cheesefinder/detail/raclette-du-valais-aop"
  },
  "specific-ch-vacherin-mont-dor": {
    "label": "Cheeses from Switzerland – Vacherin Mont-d’Or",
    "url": "https://www.cheesesfromswitzerland.com/en/cheeses-from-switzerland/cheesefinder/detail/vacherin-mont-dor-aop"
  },
  "specific-ch-vacherin-fribourgeois": {
    "label": "Cheeses from Switzerland – Vacherin Fribourgeois",
    "url": "https://www.cheesesfromswitzerland.com/en/cheeses-from-switzerland/cheesefinder/detail/vacherin-fribourgeois-aop-mountain"
  },
  "specific-no-jarlsberg": {
    "label": "Jarlsberg producent – Jarlsberg",
    "url": "https://www.jarlsberg.com/articles/qa"
  },
  "specific-pt-queijo-serra-da-estrela": {
    "label": "EU-productdossier – Queijo Serra da Estrela",
    "url": "https://eur-lex.europa.eu/eli/reg_impl/2013/562/oj/eng"
  },
  "specific-pl-oscypek": {
    "label": "EU-productdossier – Oscypek",
    "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A52006XC0802%2806%29#page=2"
  },
  "specific-cz-olomoucke-tvaruzky": {
    "label": "EU-productdossier – Olomoucké tvarůžky",
    "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A52007XC0804%2805%29"
  },
  "specific-hr-paski-sir": {
    "label": "EU-productdossier – Paški sir",
    "url": "https://eur-lex.europa.eu/legal-content/NL/TXT/?toc=OJ%3AC%3A2019%3A225%3AFULL&uri=uriserv%3AOJ.C_.2019.225.01.0033.01.NLD"
  },
  "specific-ie-cashel-blue": {
    "label": "Cashel Blue producent – Cashel Blue",
    "url": "https://www.cashelblue.com/cashel-blue/"
  },
  "specific-nl-leerdammer": {
    "label": "Leerdammer producent – Leerdammer",
    "url": "https://www.leerdammer.nl/producten/leerdammer-original.html"
  },
  "specific-nl-old-amsterdam": {
    "label": "Old Amsterdam producent – Old Amsterdam",
    "url": "https://oldamsterdam.nl/product/old-amsterdam-world-cheese-package/"
  },
  "specific-nl-beemster-jong-48": {
    "label": "Beemster producent – Beemster Jong 48+",
    "url": "https://beemsterkaas.nl/onze-beemster-kaas/jong-48-wiel/"
  },
  "specific-nl-beemster-extra-oud-48": {
    "label": "Beemster producent – Beemster Extra Oud 48+",
    "url": "https://beemsterkaas.nl/onze-beemster-kaas/extra-oud-48-wiel/"
  },
  "specific-nl-hooidammer-gouda-jong": {
    "label": "Hooidammer producent – Hooidammer Gouda Jong",
    "url": "https://hooidammer.com/onze-kazen/gouda-jong/"
  },
  "specific-nl-hooidammer-gouda-jong-belegen": {
    "label": "Hooidammer producent – Hooidammer Gouda Jong Belegen",
    "url": "https://hooidammer.com/onze-kazen/gouda-jong-belegen/"
  },
  "specific-nl-hooidammer-gouda-belegen": {
    "label": "Hooidammer producent – Hooidammer Gouda Belegen",
    "url": "https://hooidammer.com/onze-kazen/gouda-belegen/"
  },
  "specific-nl-hooidammer-gouda-extra-belegen": {
    "label": "Hooidammer producent – Hooidammer Gouda Extra Belegen",
    "url": "https://hooidammer.com/en/onze-kazen/gouda-extra-pikant/"
  },
  "specific-nl-hooidammer-gouda-oud": {
    "label": "Hooidammer producent – Hooidammer Gouda Oud",
    "url": "https://hooidammer.com/en/onze-kazen/gouda-oud/"
  },
  "specific-nl-hooidammer-gouda-vintage": {
    "label": "Hooidammer producent – Hooidammer Gouda Vintage",
    "url": "https://hooidammer.com/de/unser-kase/gouda-vintage/"
  },
  "specific-nl-hooidammer-koekaas-groene-pesto": {
    "label": "Hooidammer producent – Hooidammer Koekaas Groene Pesto",
    "url": "https://hooidammer.com/onze-kazen/koekaas-groene-pesto/"
  },
  "specific-nl-hooidammer-koekaas-rode-pesto": {
    "label": "Hooidammer producent – Hooidammer Koekaas Rode Pesto",
    "url": "https://hooidammer.com/onze-kazen/koekaas-rode-pesto/"
  },
  "specific-nl-hooidammer-koekaas-fenegriek": {
    "label": "Hooidammer producent – Hooidammer Koekaas Fenegriek",
    "url": "https://hooidammer.com/en/onze-kazen/koekaas-fenegriek/"
  },
  "specific-nl-hooidammer-koekaas-truffel": {
    "label": "Hooidammer producent – Hooidammer Koekaas Truffel",
    "url": "https://hooidammer.com/en/onze-kazen/koekaas-truffel/"
  },
  "specific-nl-hooidammer-baby-koekaas-truffel": {
    "label": "Hooidammer producent – Hooidammer Baby Koekaas Truffel",
    "url": "https://hooidammer.com/en/onze-kazen/baby-koekaas-truffel/"
  },
  "specific-nl-hooidammer-baby-koekaas-chili": {
    "label": "Hooidammer producent – Hooidammer Baby Koekaas Chili",
    "url": "https://hooidammer.com/onze-kazen/baby-koekaas-chili/"
  },
  "specific-nl-hooidammer-supreme-koekaas": {
    "label": "Hooidammer producent – Hooidammer Supreme Koekaas",
    "url": "https://hooidammer.com/onze-kazen/supreme-koekaas/"
  },
  "specific-nl-hooidammer-koekaas-geroosterde-ui-brandnetel": {
    "label": "Hooidammer producent – Hooidammer Koekaas Geroosterde Ui-Brandnetel",
    "url": "https://hooidammer.com/onze-kazen/koekaas-geroosterde-ui-brandnetel/"
  },
  "specific-nl-hooidammer-hollandse-geitenkaas-brandnetel-knoflook": {
    "label": "Hooidammer producent – Hooidammer Hollandse Geitenkaas Brandnetel-Knoflook",
    "url": "https://hooidammer.com/onze-kazen/hollandse-geitenkaas-brandnetel-knoflook/"
  },
  "specific-nl-hooidammer-hollandse-geitenkaas-jong": {
    "label": "Hooidammer producent – Hooidammer Hollandse Geitenkaas Jong",
    "url": "https://hooidammer.com/en/onze-kazen/hollandse-geitenkaas-jong/"
  },
  "specific-nl-hooidammer-hollandse-geitenkaas-belegen": {
    "label": "Hooidammer producent – Hooidammer Hollandse Geitenkaas Belegen",
    "url": "https://hooidammer.com/en/onze-kazen/hollandse-geitenkaas-belegen/"
  },
  "specific-nl-hooidammer-hollandse-geitenkaas-oud": {
    "label": "Hooidammer producent – Hooidammer Hollandse Geitenkaas Oud",
    "url": "https://hooidammer.com/en/onze-kazen/hollandse-geitenkaas-oud/"
  },
  "specific-nl-hooidammer-hollandse-geitenkaas-mediterrano": {
    "label": "Hooidammer producent – Hooidammer Hollandse Geitenkaas Mediterrano",
    "url": "https://hooidammer.com/onze-kazen/hollandse-geitenkaas-mediterrano/"
  },
  "specific-nl-henri-willig-sheep-mild": {
    "label": "Henri Willig producent – Henri Willig Sheep Mild",
    "url": "https://henriwillig.com/zakelijk/onze-kaas/reguliere-kaas/schapenkaas/"
  },
  "specific-nl-henri-willig-black-sheep-aged": {
    "label": "Henri Willig producent – Henri Willig Black Sheep Aged",
    "url": "https://henriwillig.com/zakelijk/onze-kaas/reguliere-kaas/schapenkaas/"
  },
  "specific-nl-henri-willig-geitenkaas-lavendel": {
    "label": "Henri Willig producent – Henri Willig Geitenkaas Lavendel",
    "url": "https://henriwillig.com/goat-lavender-new/"
  },
  "specific-nl-henri-willig-jonge-geitenkaas-honing-tijm": {
    "label": "Henri Willig producent – Henri Willig Jonge Geitenkaas Honing Tijm",
    "url": "https://henriwillig.com/geitenkaas-honing-en-tijm/"
  }
};
const ENCYCLOPEDIA_DATA = {
  "nl-gouda": {
    "sources": [
      "gouda",
      "gouda-spec"
    ],
    "production": "Bij de traditionele Nederlandse Goudse stijl wordt de wrongel gevormd en geperst; de kaas rijpt vervolgens. Het precieze proces verschilt per maker.",
    "aging": "Afhankelijk van de variant; van jong tot overjarig.",
    "texture": "Jong soepel; bij langere rijping doorgaans steviger en krachtiger.",
    "rind": "Afwerking verschilt per product.",
    "history": "De Goudse kaasmarkt gaat terug tot de late middeleeuwen. De Nederlandse kaashandel groeide sterk in de zeventiende eeuw.",
    "scope": "De algemene naam Goudse kaas is niet hetzelfde als de beschermde namen Gouda Holland en Noord-Hollandse Gouda.",
    "pairings": [
      "Riesling (droog)",
      "Blond bier",
      "Appel en grove mosterd"
    ]
  },
  "nl-gouda-holland": {
    "sources": [
      "gouda",
      "gouda-spec"
    ],
    "production": "Nederlandse koemelk wordt verwerkt tot halfharde kaas, die aan de lucht rijpt en tijdens het rijpen wordt verzorgd.",
    "aging": "Minimaal 28 dagen.",
    "texture": "Soepel op jonge leeftijd; smaak wordt voller door langere rijping.",
    "rind": "Natuurlijk gevormde korst.",
    "designation": "BGA",
    "pairings": [
      "Droge witte wijn",
      "Amberbier",
      "Mosterd en zuurdesembrood"
    ]
  },
  "nl-noord-hollandse-gouda": {
    "sources": [
      "gouda"
    ],
    "production": "Gemaakt van melk uit Noord-Holland. Het product wordt volgens de beschermde regionale regels vervaardigd.",
    "aging": "Afhankelijk van rijpingsvariant.",
    "texture": "Kenmerkend relatief weinig zout; een halfharde Goudse stijl.",
    "rind": "Afwerking verschilt per product.",
    "designation": "BOB",
    "pairings": [
      "Chenin blanc",
      "Blond bier",
      "Peer en amandelen"
    ]
  },
  "nl-edam-holland": {
    "sources": [
      "edam",
      "edam-production"
    ],
    "production": "Wrongel wordt gescheiden van de wei en gewassen; de kaas rijpt aan de lucht en wordt regelmatig gekeerd.",
    "aging": "Minimaal 28 dagen; kleine Baby Edam Holland minimaal 21 dagen.",
    "texture": "Van mild en soepel tot steviger en pittiger.",
    "rind": "Droge rijpingskorst; eventuele was of coating verwijderen.",
    "designation": "BGA",
    "pairings": [
      "Pinot gris",
      "Lichte pils",
      "Roggebrood en appel"
    ]
  },
  "nl-boeren": {
    "sources": [
      "boeren"
    ],
    "production": "Rauwe melk wordt op het landbouwbedrijf verwerkt tot (half)harde kaas; kruiden en zaden kunnen worden toegevoegd.",
    "aging": "Varieert per soort.",
    "texture": "Steviger naarmate de kaas langer rijpt.",
    "rind": "Afwerking en korst verschillen per boerderij.",
    "designation": "GTS",
    "scope": "De beschermde traditionele productiemethode zegt niet dat elke boerenkaas één vaste melksoort of streek heeft.",
    "pairings": [
      "Chenin blanc",
      "Amberbier",
      "Augurk en roggebrood"
    ]
  },
  "nl-beemster-jong-belegen-48": {
    "sources": [
      "beem"
    ],
    "production": "Volgens de producent wordt voor deze specifieke variant vegetarisch stremsel gebruikt.",
    "aging": "Jong belegen",
    "texture": "Smeuïg, mild en iets steviger dan jonge kaas.",
    "pairings": [
      "Sauvignon blanc",
      "Blond bier",
      "Druiven of brood"
    ]
  },
  "fr-brie": {
    "sources": [
      "brie"
    ],
    "production": "Zachte kaas van rauwe koemelk, die in brede ronde vormen rijpt. De witte oppervlakteschimmel draagt bij aan de rijping van buiten naar binnen.",
    "aging": "Vanaf 4 weken; bij 6–8 weken verder doorgerijpt.",
    "texture": "Van nog wat brokkelig naar soepel; room-, boter- en nootachtige tonen.",
    "rind": "Dunne witte schimmelkorst.",
    "designation": "BOB",
    "pairings": [
      "Champagne of andere brut",
      "Blond bier",
      "Vijgen en stokbrood"
    ]
  },
  "fr-cam": {
    "sources": [
      "cam"
    ],
    "production": "Rauwe koemelk; de wrongel wordt in vijf opeenvolgende porties in de vorm geschept.",
    "aging": "Minimaal 21 dagen volgens de productfiche.",
    "texture": "Zacht met een witte buitenkant; consistentie verandert tijdens rijping.",
    "rind": "Witte bloeikorst met soms roodbruine plekjes.",
    "designation": "BOB",
    "pairings": [
      "Droge cider of witte wijn",
      "Saison",
      "Appel en landbrood"
    ]
  },
  "fr-comte": {
    "sources": [
      "comte",
      "comte-jura"
    ],
    "production": "Rauwe koemelk uit het Juragebied. De wrongel wordt verhit, geperst en de kaas vervolgens in rijpingskelders verzorgd.",
    "aging": "Minimaal 120 dagen.",
    "texture": "Vast, ivoor tot geel; smaak en aroma verschillen per seizoen en rijping.",
    "rind": "Rijpingskorst.",
    "designation": "BOB",
    "pairings": [
      "Witte Jura-wijn",
      "Saison",
      "Walnoten en peer"
    ]
  },
  "fr-roq": {
    "sources": [
      "roq"
    ],
    "production": "Rauwe volle schapenmelk met Penicillium roqueforti. De rijping begint in de natuurlijke grotten van Roquefort-sur-Soulzon.",
    "aging": "Minimaal 90 dagen.",
    "texture": "Blauwgeaderd; sterk karakter door de schimmelrijping.",
    "rind": "Geen afzonderlijke harde korst gespecificeerd in dit overzicht.",
    "designation": "BOB",
    "pairings": [
      "Zoete Sauternes",
      "Donker abdijbier",
      "Peer en ongezouten noten"
    ]
  },
  "fr-reb": {
    "sources": [
      "reb",
      "reb-eu",
      "reb-history"
    ],
    "production": "Rauwe volle koemelk; de wrongel wordt zonder kookstap geperst tot een platte kaas. Bij de rijping wordt de buitenkant verzorgd.",
    "aging": "Minimaal 18 dagen volgens de producentenorganisatie.",
    "texture": "Zacht, soepel en romig.",
    "rind": "Rijpingskorst.",
    "history": "Volgens de streektraditie verwijst de naam naar het opnieuw melken van een koe; in 1958 kreeg Reblochon een beschermde oorsprongsbenaming.",
    "designation": "BOB",
    "pairings": [
      "Apremont of droge witte wijn",
      "Blond bier",
      "Aardappel en ui"
    ]
  },
  "it-parm": {
    "sources": [
      "parm",
      "parm-spec",
      "parm-history",
      "parm-rind"
    ],
    "production": "De wrongel wordt fijn verdeeld, verhit en in grote wielen gevormd. Na een zoutbad volgt langdurige rijping en keuring.",
    "aging": "Minimaal 12 maanden.",
    "texture": "Heel stevig en korrelig, met een rijke smaak die zich tijdens de rijping ontwikkelt.",
    "rind": "Natuurlijke, harde geelachtige korst.",
    "history": "De producentenorganisatie beschrijft hoe middeleeuwse kloosters houdbare grote kaaswielen ontwikkelden.",
    "designation": "BOB",
    "rindUse": "De producentenorganisatie noemt de natuurlijke korst eetbaar na reiniging en het verwijderen van eventuele caseïnemarkering.",
    "pairings": [
      "Lambrusco",
      "Amberbier",
      "Peer en balsamico"
    ]
  },
  "it-gorg": {
    "sources": [
      "gorg",
      "gorg-rind"
    ],
    "production": "Gepasteuriseerde koemelk met culturen en geselecteerde schimmels die de blauwgroene aders vormen.",
    "aging": "Dolce 50–150 dagen; piccante 80–270 dagen.",
    "texture": "Dolce zacht en romig, piccante steviger en krachtiger.",
    "rind": "Niet eetbaar volgens het Gorgonzola-productdossier.",
    "designation": "BOB",
    "scope": "De BOB geldt voor echte Gorgonzola volgens het productdossier.",
    "rindUse": "Verwijder de korst voor het eten.",
    "pairings": [
      "Zoete witte wijn",
      "Donker bier",
      "Peer en walnoot"
    ]
  },
  "it-gorgonzola-dolce": {
    "sources": [
      "gorg",
      "gorg-rind"
    ],
    "production": "Gepasteuriseerde koemelk met culturen en geselecteerde schimmels die de blauwgroene aders vormen.",
    "aging": "50–150 dagen.",
    "texture": "Romig en zacht, met relatief milde blauwe smaak.",
    "rind": "Niet eetbaar volgens het Gorgonzola-productdossier.",
    "designation": "BOB",
    "scope": "De BOB geldt voor echte Gorgonzola volgens het productdossier.",
    "rindUse": "Verwijder de korst voor het eten.",
    "pairings": [
      "Moscato",
      "Blond bier",
      "Peer en brood"
    ]
  },
  "it-gorgonzola-piccante": {
    "sources": [
      "gorg",
      "gorg-rind"
    ],
    "production": "Gepasteuriseerde koemelk met culturen en geselecteerde schimmels die de blauwgroene aders vormen.",
    "aging": "80–270 dagen.",
    "texture": "Steviger en brokkeliger, met een uitgesprokener smaak.",
    "rind": "Niet eetbaar volgens het Gorgonzola-productdossier.",
    "designation": "BOB",
    "scope": "De BOB geldt voor echte Gorgonzola volgens het productdossier.",
    "rindUse": "Verwijder de korst voor het eten.",
    "pairings": [
      "Zoete dessertwijn",
      "Dubbel",
      "Vijgen en noten"
    ]
  },
  "it-pec": {
    "sources": [
      "pec"
    ],
    "production": "Volle schapenmelk en lamsstremsel; de wrongel wordt verhit.",
    "aging": "Minimaal 5 maanden als tafelkaas, 8 maanden als raspkaas.",
    "texture": "Compact; scherp en zoutig, krachtiger bij langere rijping.",
    "rind": "Dunne lichte korst, soms met een neutrale of zwarte beschermlaag.",
    "designation": "BOB",
    "pairings": [
      "Vermentino",
      "Amberbier",
      "Tuinbonen en brood"
    ]
  },
  "it-moz": {
    "sources": [
      "moz",
      "moz-type"
    ],
    "production": "Buffelmelkwrongel wordt met heet water rekbaar gemaakt, waarna de porties worden gevormd (pasta filata).",
    "aging": "Vers; geen rijpingsfase.",
    "texture": "Rekbaar en vochtig, met het aroma van buffelmelk.",
    "rind": "Geen echte rijpingskorst.",
    "designation": "BOB",
    "pairings": [
      "Falanghina",
      "Witbier",
      "Tomaat en basilicum"
    ]
  },
  "it-bur": {
    "sources": [
      "bur"
    ],
    "production": "Een omhulsel van uitgerekte wrongel krijgt een vulling van room en wrongelstrengen (stracciatella).",
    "aging": "Vers; geen rijpingsfase.",
    "texture": "Een zachte buitenlaag met romige vulling.",
    "rind": "Geen echte rijpingskorst.",
    "scope": "De officiële bron beschrijft Burrata di Andria BGA; generieke Burrata draagt die bescherming niet automatisch.",
    "pairings": [
      "Droge rosé",
      "Witbier",
      "Tomaat, basilicum en olijfolie"
    ]
  },
  "ch-gru": {
    "sources": [
      "gru",
      "gru-history"
    ],
    "production": "Koemelkwrongel wordt gevormd en geperst; de wielen worden in vochtige rijpingskelders gekeerd en met zout water verzorgd.",
    "aging": "Minimaal 5 maanden voor Le Gruyère AOP.",
    "texture": "Jong verfijnd en mild; langere rijping geeft krachtigere aroma’s.",
    "rind": "Natuurlijk gevormde rijpingskorst.",
    "history": "De producentenorganisatie voert de kaasmakerij in de streek terug tot 1115.",
    "designation": "AOP",
    "pairings": [
      "Chasselas",
      "Amberbier",
      "Aardappel en zuurdesem"
    ]
  },
  "ch-emm": {
    "sources": [
      "emm",
      "emm-history"
    ],
    "production": "Bij de Zwitserse Emmentaler AOP zorgt propionzuurfermentatie voor koolzuurgas, waardoor in de kaasmassa de bekende gaten ontstaan.",
    "aging": "Minimaal 120 dagen voor Emmentaler AOP.",
    "texture": "Variërend van mild en nootachtig tot uitgesprokener bij lange rijping.",
    "rind": "Natuurlijke rijpingskorst.",
    "history": "De makers verkochten de kaas vanaf de zestiende eeuw ook buiten de regio.",
    "scope": "Deze gegevens betreffen Zwitserse Emmentaler AOP, niet automatisch elke Emmentaler.",
    "pairings": [
      "Pinot blanc",
      "Blond bier",
      "Appel en hazelnoten"
    ]
  },
  "ch-app": {
    "sources": [
      "app"
    ],
    "production": "Volgens de White Label-productfiche wordt rauwe koemelk verwerkt en de kaas tijdens het rijpen regelmatig met een kruidenpekel behandeld.",
    "aging": "White Label: ten minste 3 maanden; andere varianten verschillen.",
    "texture": "De kruidenbehandeling geeft de romige White Label een kenmerkend aroma.",
    "rind": "Met kruidenpekel behandelde rijpingskorst.",
    "scope": "De bron beschrijft de White Label-variant; exacte rijping verschilt per Appenzeller-product.",
    "pairings": [
      "Droge Riesling",
      "Amberbier",
      "Roggebrood en augurk"
    ]
  },
  "gb-stil": {
    "sources": [
      "stil",
      "stil-history",
      "stil-pdo"
    ],
    "production": "Koemelk wordt met culturen en Penicillium roqueforti gestremd, uitgelekt en gevormd; de schimmel zorgt voor de karakteristieke blauwe aders.",
    "aging": "Ongeveer 9 weken van melk tot verkoop volgens de producentenorganisatie.",
    "texture": "Blauwgeaderde, kruimelige kaas.",
    "rind": "Natuurlijke rijpingskorst.",
    "history": "In het dorp Stilton werd aan het begin van de achttiende eeuw al kaas verkocht; de huidige kaassoort ontwikkelde zich daarna.",
    "designation": "BOB",
    "pairings": [
      "Port",
      "Donker bier",
      "Peer en walnoten"
    ]
  },
  "es-man": {
    "sources": [
      "man"
    ],
    "production": "Geperste kaas van melk van het Manchega-schapenras.",
    "aging": "Minimaal 30 dagen voor kleine gepasteuriseerde kazen tot 1,5 kg; anders minimaal 60 dagen volgens de producentenorganisatie.",
    "texture": "Geperste, stevige kaas.",
    "designation": "BOB",
    "pairings": [
      "Tempranillo",
      "Amberbier",
      "Kweepeerpasta en amandel"
    ]
  },
  "es-cab": {
    "sources": [
      "cab"
    ],
    "production": "Rauwe volle koe-, schaap- of geitenmelk, afzonderlijk of gecombineerd. De kaas rijpt in grotten.",
    "aging": "Minimaal 2 maanden gerekend vanaf bereiding van de wrongel.",
    "texture": "Blauwgeaderd, met een smeuïge tot stevigere structuur.",
    "rind": "Dunne rijpingskorst.",
    "designation": "BOB",
    "pairings": [
      "Zoete Pedro Ximénez",
      "Donker bier",
      "Vijgen en noten"
    ]
  },
  "gr-feta": {
    "sources": [
      "feta",
      "feta2"
    ],
    "production": "Schapenmelk, eventueel aangevuld met maximaal 30% geitenmelk; de kaas wordt uitgelekt, gezouten en gerijpt.",
    "aging": "Minimaal 2 maanden.",
    "texture": "Wit, compact maar breekbaar, met een zoutig-zure smaak.",
    "rind": "Geen korst.",
    "designation": "BOB",
    "pairings": [
      "Assyrtiko",
      "Pils",
      "Komkommer, olijf en tomaat"
    ]
  },
  "cy-hall": {
    "sources": [
      "hall",
      "hall-spec"
    ],
    "production": "De gestremde wrongel wordt verhit en gevormd. De Cypriotische kaas heeft vaak een gevouwen vorm en kan bij bakken of grillen zijn vorm behouden.",
    "aging": "Verkrijgbaar als verse en gerijpte Halloumi; exacte duur niet ingevuld.",
    "texture": "Elastisch, zoutig; munt is kenmerkend voor de beschreven stijl.",
    "rind": "Geen harde rijpingskorst bij de verse variant.",
    "designation": "BOB",
    "scope": "De beschermde naam geldt voor Halloumi uit Cyprus volgens het productdossier.",
    "pairings": [
      "Droge rosé",
      "Witbier",
      "Gegrilde groenten en citroen"
    ]
  },
  "no-brun": {
    "sources": [
      "brun"
    ],
    "production": "TINE beschrijft een bruine wei-specialiteit met wei, melk en room. De gebruikte melksoorten verschillen per variant.",
    "aging": "Niet bekend",
    "texture": "Zoetig, met karamelachtige smaak.",
    "rind": "Geen rijpingskorst.",
    "scope": "De bron beschrijft TINE Brunost Original en Rich & Tangy, niet alle Noorse brunostvarianten.",
    "pairings": [
      "Koffie (alcoholvrij)",
      "Moutig donker bier",
      "Wafel of knäckebröd"
    ]
  },
  "de-all": {
    "production": "Gemaakt met rauwe koemelk uit het Duitse Allgäu. De ronde wielen wegen 15 tot 50 kg.",
    "aging": "4 maanden",
    "texture": "Compacte kaas met hier en daar kleine gaatjes.",
    "rind": "Korstgerijpt.",
    "history": "Zwitserse alpenherders droegen bij aan de ontwikkeling van kaas in het Allgäu; de beschermde naam werd in 1997 geregistreerd.",
    "designation": "BOB",
    "sources": [
      "specific-de-all"
    ]
  },
  "fr-epoisses": {
    "production": "Volle koemelk; wordt in twee ronde formaten gemaakt.",
    "texture": "Zachte kaas die verder naar het midden toe smeuïg wordt naarmate hij rijpt.",
    "rind": "Glanzende gewassen korst, van lichtoranje tot baksteenrood.",
    "designation": "BOB",
    "sources": [
      "specific-fr-epoisses"
    ]
  },
  "fr-munster": {
    "production": "Koemelk; gevormd in platte of dikkere cilinders in verschillende formaten.",
    "texture": "Zacht en vol, herkenbaar aan de gewassen korst.",
    "designation": "BOB",
    "sources": [
      "specific-fr-munster"
    ]
  },
  "fr-livarot": {
    "production": "De cilindervormige koemelkkaas wordt met drie tot vijf bandjes omwikkeld.",
    "texture": "Smeuïg, met uitgesproken tonen die kunnen doen denken aan hooi, stal en rook.",
    "rind": "Roodachtige gewassen korst; verwijder de bandjes.",
    "designation": "BOB",
    "sources": [
      "specific-fr-livarot"
    ]
  },
  "fr-pont-leveque": {
    "production": "Zachte koemelkkaas die in herkenbare vierkante vormen wordt gemaakt.",
    "texture": "Zachtaardige smaak met onder meer plantaardige, melkachtige en romige aroma’s.",
    "designation": "BOB",
    "sources": [
      "specific-fr-pont-leveque"
    ]
  },
  "fr-neufchatel": {
    "production": "Uit koemelk met een voornamelijk melkzure wrongel; behalve het hart bestaan er ook andere vormen.",
    "texture": "Licht zout en soepel, zonder gaten.",
    "designation": "BOB",
    "sources": [
      "specific-fr-neufchatel"
    ]
  },
  "fr-saint-nectaire": {
    "production": "Gestremde koemelk wordt geperst zonder de wrongel te koken. De kaas wordt in een platte ronde vorm gemaakt.",
    "texture": "Halfstevig, gefermenteerd en gezouten.",
    "designation": "BOB",
    "sources": [
      "specific-fr-saint-nectaire"
    ]
  },
  "fr-cantal": {
    "production": "De koemelkwrongel wordt tweemaal geperst; tussendoor wordt de wrongel verkruimeld en in de massa gezouten.",
    "texture": "Stevige kaasmassa.",
    "rind": "Droge korst die dikker wordt tijdens de rijping.",
    "designation": "BOB",
    "sources": [
      "specific-fr-cantal"
    ]
  },
  "fr-salers": {
    "production": "Volle rauwe koemelk wordt verwerkt tot een geperste, niet-gekookte kaas.",
    "texture": "Stevige kaasmassa.",
    "rind": "Droge korst.",
    "designation": "BOB",
    "sources": [
      "specific-fr-salers"
    ]
  },
  "fr-bleu-dauvergne": {
    "production": "Wrongelkorrels worden zo geroerd dat ze niet volledig aan elkaar kleven. Na het zouten wordt de kaas doorprikt om lucht toe te laten.",
    "texture": "Blauwe aders liggen verspreid door de kaasmassa.",
    "designation": "BOB",
    "sources": [
      "specific-fr-bleu-dauvergne"
    ]
  },
  "fr-fourme-dambert": {
    "production": "Penicillium roqueforti draagt bij aan de smaak van de kaas.",
    "texture": "Witte tot crèmekleurige massa met openingen en fruitige melktonen.",
    "rind": "Dunne, droge en begroeide rijpingskorst.",
    "designation": "BOB",
    "sources": [
      "specific-fr-fourme-dambert"
    ]
  },
  "fr-beaufort": {
    "production": "Rauwe koemelk wordt in een houten ring gevormd; de wielen hebben een holle zijkant en rijpen op planken van sparrenhout.",
    "aging": "Minimaal 5 maanden",
    "texture": "Fruitige en bloemige aroma’s, soms met tonen van geroosterde vruchten.",
    "rind": "Tijdens rijping gezouten, gewreven en gekeerd.",
    "designation": "BOB",
    "sources": [
      "specific-fr-beaufort"
    ]
  },
  "fr-abondance": {
    "production": "Rauwe melk; halfverhitte, geperste wrongel en een holle zijkant. De kaas wordt zowel op boerderijen als in zuivelfabrieken gemaakt.",
    "aging": "Ten minste 100 dagen volgens de streekorganisatie",
    "texture": "Soepel en smeltend, met soms hazelnoot- of citrustonen.",
    "rind": "Amberkleurig met afdrukken van doek.",
    "history": "De naam verwijst naar de vallei en het dorp Abondance, waar geestelijken in de middeleeuwen de kaasmakerij ontwikkelden.",
    "designation": "BOB",
    "sources": [
      "specific-fr-abondance"
    ]
  },
  "fr-morbier": {
    "production": "De geperste rauwmelkse koekaas heeft een doorlopende, horizontale donkere middenlijn.",
    "texture": "Glad en soepel; soms herken je karamel-, vanille- of fruitige nuances.",
    "rind": "Natuurlijke, gewreven korst met beige tot oranje tinten.",
    "designation": "BOB",
    "sources": [
      "specific-fr-morbier"
    ]
  },
  "fr-mont-dor": {
    "production": "Volle rauwe koemelk wordt verwerkt tot een zachte, lichtgeperste platte kaas.",
    "texture": "Crèmige consistentie; boterachtige tonen, hout en soms paddenstoelaroma’s.",
    "designation": "BOB",
    "sources": [
      "specific-fr-mont-dor"
    ]
  },
  "fr-ossau-iraty": {
    "production": "Uitsluitend schapenmelk; de wrongel wordt licht geperst, gezouten en gerijpt in cilindervorm.",
    "designation": "BOB",
    "sources": [
      "specific-fr-ossau-iraty"
    ]
  },
  "fr-banon": {
    "production": "Rauwe geitenmelk wordt snel gestremd. De kaas wordt volledig in bruine kastanjebladeren gewikkeld en met raffia vastgebonden.",
    "aging": "Minimaal 15 dagen, waarvan 10 in de bladeren",
    "rind": "Verwijder bladeren en raffia.",
    "designation": "BOB",
    "sources": [
      "specific-fr-banon"
    ]
  },
  "fr-sainte-maure-de-touraine": {
    "production": "Volle rauwe geitenmelk; melkzure stremming en spontaan uitlekken. Een gegraveerd graanstrootje loopt door de kaas als identificatie.",
    "aging": "Minimaal 10 dagen vanaf het stremmen",
    "rind": "Zichtbare natuurlijke oppervlaktelaag.",
    "designation": "BOB",
    "sources": [
      "specific-fr-sainte-maure-de-touraine"
    ]
  },
  "fr-valencay": {
    "production": "Melkzure kaas in de vorm van een afgeknotte piramide, bestrooid met plantaardige kool.",
    "texture": "Aanvankelijk smeuïg, daarna steviger en toch soepel.",
    "rind": "Aslaag en rijpingsschimmel, grijs van kleur.",
    "designation": "BOB",
    "sources": [
      "specific-fr-valencay"
    ]
  },
  "fr-maroilles": {
    "production": "Een vierkante zachte koemelkkaas, ook in kleinere formaten Sorbais, Mignon en Quart.",
    "texture": "Uitgesproken geur van vochtige kelder en bosgrond; melkachtige, licht zoutige smaak.",
    "rind": "Roodoranje gewassen korst.",
    "designation": "BOB",
    "sources": [
      "specific-fr-maroilles"
    ]
  },
  "fr-chaource": {
    "production": "Volle koemelk; melkzure zachte kaas met witte bloeikorst.",
    "texture": "Milde paddenstoelgeur, soms fruitige aroma’s.",
    "designation": "BOB",
    "sources": [
      "specific-fr-chaource"
    ]
  },
  "it-grana-padano": {
    "production": "De wielen worden na de eerste rijpingsperiode gecontroleerd op afwijkingen.",
    "aging": "Minimaal 9 maanden; ook langer gerijpte varianten",
    "texture": "Korrelig en hartig.",
    "designation": "BOB",
    "sources": [
      "specific-it-grana-padano"
    ]
  },
  "it-asiago": {
    "production": "De fresco-variant rijpt in gecontroleerde temperatuur en vochtigheid.",
    "aging": "Asiago Fresco: minimaal 20 dagen",
    "texture": "Fresco is zacht en mild, met zoete en licht zure tonen.",
    "designation": "BOB",
    "scope": "De bron beschrijft de verse variant; langere rijpingen hebben een andere structuur.",
    "sources": [
      "specific-it-asiago"
    ]
  },
  "it-taleggio": {
    "aging": "Minimaal 35 dagen volgens de aangehaalde vakpublicatie",
    "texture": "Romige gewassenkorstkaas.",
    "designation": "BOB",
    "sources": [
      "specific-it-taleggio"
    ]
  },
  "it-fontina": {
    "production": "Volle rauwe of gethermiseerde koemelk van Valdostaanse koeien.",
    "aging": "Minimaal 80 dagen",
    "texture": "Elastisch en zacht; delicate zoete smaak die met rijping intenser wordt.",
    "designation": "BOB",
    "sources": [
      "specific-it-fontina"
    ]
  },
  "it-provolone-valpadana": {
    "production": "De wrongel wordt uitgerekt, gevormd, afgekoeld en gepekeld.",
    "aging": "Dolce kan 60–90 dagen rijpen; piccante ook langer dan 12 maanden",
    "texture": "Dolce mild, piccante uitgesproken krachtig.",
    "designation": "BOB",
    "sources": [
      "specific-it-provolone-valpadana"
    ]
  },
  "it-caciocavallo-silano": {
    "production": "Halfharde kaas van getrokken koemelkwrongel.",
    "aging": "Minimaal 30 dagen",
    "designation": "BOB",
    "sources": [
      "specific-it-caciocavallo-silano"
    ]
  },
  "it-pecorino-toscano": {
    "production": "Uitsluitend volle schapenmelk uit het productiegebied.",
    "aging": "Minimaal 20 dagen voor zacht, 4 maanden voor halfhard",
    "texture": "Van zacht tot halfhard.",
    "designation": "BOB",
    "sources": [
      "specific-it-pecorino-toscano"
    ]
  },
  "it-piacentinu-ennese": {
    "production": "Geperst uit rauwe volle melk van lokale Siciliaanse schapenrassen, traditioneel met saffraan en peperkorrels.",
    "texture": "Compacte kaas met saffraankleur.",
    "designation": "BOB",
    "sources": [
      "specific-it-piacentinu-ennese"
    ]
  },
  "it-ragusano": {
    "production": "De langwerpige rechthoekige kaas wordt tijdens rijping met touwen ondersteund; hierdoor kunnen afdrukken in de buitenkant ontstaan.",
    "texture": "Wielen zijn blokvormig en wegen 12–16 kg.",
    "designation": "BOB",
    "sources": [
      "specific-it-ragusano"
    ]
  },
  "it-vastedda-della-valle-del-belice": {
    "production": "Geknede schapenmelkwrongel, gevormd als een plat rond brood.",
    "aging": "Vers",
    "texture": "Mild, fris, iets zurig; gelijkmatig wit.",
    "rind": "Geen rijpingskorst.",
    "designation": "BOB",
    "sources": [
      "specific-it-vastedda-della-valle-del-belice"
    ]
  },
  "it-squacquerone-di-romagna": {
    "production": "Koemelk uit het afgebakende productiegebied; de kaas rijpt snel en neemt de vorm van de verpakking aan.",
    "texture": "Zeer romig met een zachte melkachtige en licht grasachtige smaak.",
    "designation": "BOB",
    "sources": [
      "specific-it-squacquerone-di-romagna"
    ]
  },
  "it-montasio": {
    "production": "Niet-gepasteuriseerde koemelk, natuurlijke melkzuurbacteriën of toegelaten startculturen.",
    "aging": "Minimaal 60 dagen",
    "texture": "Compact met enkele gaatjes; lange rijping geeft een pittigere smaak.",
    "rind": "Gladde, regelmatige en elastische korst bij 60 dagen.",
    "designation": "BOB",
    "sources": [
      "specific-it-montasio"
    ]
  },
  "es-idiazabal": {
    "production": "Geperste, ongekookte kaas uit rauwe melk van Latxa- en Carranzanaschapen.",
    "aging": "Minimaal 60 dagen",
    "texture": "Nootachtig; soms gerookt.",
    "designation": "BOB",
    "sources": [
      "specific-es-idiazabal"
    ]
  },
  "es-tetilla": {
    "production": "Koemelkwrongel wordt gesneden, uitgelekt, eventueel gewassen, geperst en gepekeld in een herkenbare kegelvorm.",
    "texture": "Milde, soepele kaas.",
    "rind": "Soms met een transparante beschermcoating.",
    "designation": "BOB",
    "sources": [
      "specific-es-tetilla"
    ]
  },
  "es-torta-del-casar": {
    "production": "Rauwe schapenmelk wordt gestremd met kardoen, een plantaardig stremsel.",
    "aging": "Minimaal 60 dagen",
    "texture": "Smeuïg en lepelbaar bij goede rijping.",
    "designation": "BOB",
    "sources": [
      "specific-es-torta-del-casar"
    ]
  },
  "es-murcia-al-vino": {
    "production": "Geperste, gewassen maar niet gekookte wrongel; rijping met behandeling van de korst in rode wijn.",
    "texture": "Melkachtige geitenkaastonen en wijnaroma vlak onder de korst.",
    "rind": "Gladde dunne wijnkleurige korst.",
    "designation": "BOB",
    "sources": [
      "specific-es-murcia-al-vino"
    ]
  },
  "ch-tete-de-moine": {
    "production": "Rauwmelkse, halfharde cilindervormige Jurakaas van circa 800 gram. Met een Girolle schaaf je rozetjes.",
    "texture": "Uitgesproken aromatisch.",
    "designation": "AOP",
    "sources": [
      "specific-ch-tete-de-moine"
    ]
  },
  "ch-sbrinz": {
    "production": "Ongepasteuriseerde koemelk; de wielen staan verticaal in de rijpingskelder.",
    "aging": "Minimaal 18 maanden volgens de brancheorganisatie",
    "texture": "Zeer hard en brokkelig.",
    "rind": "Natuurlijke korst blootgesteld aan lucht tijdens rijping.",
    "history": "In 1530 werden wielen al over Alpenpassen naar Italië vervoerd en geruild tegen zout en wijn.",
    "designation": "AOP",
    "sources": [
      "specific-ch-sbrinz"
    ]
  },
  "ch-raclette-du-valais": {
    "production": "Uitsluitend in het kanton Wallis geproduceerd uit ongepasteuriseerde melk.",
    "texture": "Crèmig, fris en soms pittig; geschikt om te smelten.",
    "designation": "AOP",
    "sources": [
      "specific-ch-raclette-du-valais"
    ]
  },
  "ch-vacherin-mont-dor": {
    "production": "Zachte kaas uit de Vaudse Jura, met een band van lokale sparrenschors.",
    "texture": "Mild en heel romig, met een subtiel houtachtig aroma. Lepel de zachte binnenkant uit.",
    "rind": "Verwijder de houten band.",
    "designation": "AOP",
    "sources": [
      "specific-ch-vacherin-mont-dor"
    ]
  },
  "ch-vacherin-fribourgeois": {
    "texture": "De bergvariant wordt beschreven als romig, fluweelzacht en aromatisch.",
    "designation": "AOP",
    "scope": "De bron beschrijft met name de Mountain-variant.",
    "sources": [
      "specific-ch-vacherin-fribourgeois"
    ]
  },
  "no-jarlsberg": {
    "production": "Ontwikkeld door professor Ole Martin Ystgaard en zijn team door moderne technologie te combineren met traditionele kaasmakerij.",
    "texture": "Zoetig en nootachtig, soepel met grote ronde gaten.",
    "history": "De moderne Jarlsberg werd ontwikkeld door Ystgaard en zijn team.",
    "sources": [
      "specific-no-jarlsberg"
    ]
  },
  "pt-queijo-serra-da-estrela": {
    "production": "Rauwe melk van Bordaleira Serra da Estrela- of Churra Mondegueiraschapen wordt met kardoenbloemen gestremd; de wrongel lekt langzaam uit.",
    "aging": "Minimaal 30 dagen",
    "texture": "Zachte, rijke schapenkaas.",
    "designation": "BOB",
    "sources": [
      "specific-pt-queijo-serra-da-estrela"
    ]
  },
  "pl-oscypek": {
    "production": "De decoratieve kaas wordt gevormd als een dubbele kegel of spil van circa 17–23 cm.",
    "texture": "Gerookte, decoratief gevormde kaas.",
    "designation": "BOB",
    "sources": [
      "specific-pl-oscypek"
    ]
  },
  "cz-olomoucke-tvaruzky": {
    "production": "Magere kaas, die onder een laag oppervlakteflora rijpt; vaak in kleine ringetjes, staafjes of rolletjes.",
    "texture": "Pittig en hartig; de uitgesproken geur ontstaat tijdens afbraak van eiwitten.",
    "designation": "BGA",
    "sources": [
      "specific-cz-olomoucke-tvaruzky"
    ]
  },
  "hr-paski-sir": {
    "production": "Volle melk van het inheemse schapenras op het eiland Pag.",
    "aging": "Kleinere formaten minimaal 60 dagen volgens het productdossier",
    "texture": "Compact en weinig elastisch; tijdens rijping steeds donkerder en steviger.",
    "designation": "BOB",
    "sources": [
      "specific-hr-paski-sir"
    ]
  },
  "ie-cashel-blue": {
    "production": "De maker betrekt melk van boerderijen binnen 25 km van de eigen boerderij.",
    "texture": "Milde, toegankelijke romige blauwe kaas, relatief klein van formaat.",
    "sources": [
      "specific-ie-cashel-blue"
    ]
  },
  "nl-leerdammer": {
    "production": "Original wordt gemaakt met gepasteuriseerde melk en vegetarisch stremsel.",
    "texture": "Mild nootachtig, herkenbaar aan de gaten.",
    "rind": "De wielvariant Original vermeldt conserveermiddel in de korst.",
    "history": "De Original is sinds 1978 op de markt.",
    "scope": "Gegevens voor Leerdammer Original.",
    "sources": [
      "specific-nl-leerdammer"
    ]
  },
  "nl-old-amsterdam": {
    "texture": "Classic heeft volgens de producent een volle, hartige smaak met subtiele rijpingskristallen.",
    "scope": "De gegevens betreffen Classic; Vintage is een andere variant.",
    "sources": [
      "specific-nl-old-amsterdam"
    ]
  },
  "nl-beemster-jong-48": {
    "production": "Gemaakt met vegetarisch stremsel.",
    "aging": "Jong",
    "texture": "Fris en romig.",
    "sources": [
      "specific-nl-beemster-jong-48"
    ]
  },
  "nl-beemster-extra-oud-48": {
    "aging": "Extra oud",
    "texture": "Rijke, volle smaak met witte rijpingskristallen.",
    "history": "De producent maakt deze variant al meer dan een eeuw.",
    "sources": [
      "specific-nl-beemster-extra-oud-48"
    ]
  },
  "nl-hooidammer-gouda-jong": {
    "production": "Gepasteuriseerde biologische koemelk en microbieel stremsel.",
    "aging": "Jong",
    "texture": "Fris en volromig.",
    "sources": [
      "specific-nl-hooidammer-gouda-jong"
    ]
  },
  "nl-hooidammer-gouda-jong-belegen": {
    "aging": "Jong belegen",
    "texture": "Mild, met een volle romige smaak.",
    "sources": [
      "specific-nl-hooidammer-gouda-jong-belegen"
    ]
  },
  "nl-hooidammer-gouda-belegen": {
    "production": "Gepasteuriseerde biologische koemelk met microbieel stremsel.",
    "aging": "Belegen",
    "texture": "Een lichte pittigheid met nog een romig karakter.",
    "sources": [
      "specific-nl-hooidammer-gouda-belegen"
    ]
  },
  "nl-hooidammer-gouda-extra-belegen": {
    "production": "Gepasteuriseerde biologische koeienmelk met microbieel stremsel.",
    "aging": "Extra belegen",
    "texture": "Uitgesproken pittig, met romige ondertoon.",
    "sources": [
      "specific-nl-hooidammer-gouda-extra-belegen"
    ]
  },
  "nl-hooidammer-gouda-oud": {
    "production": "Gepasteuriseerde biologische koemelk met microbieel stremsel.",
    "aging": "Oud, langdurig gerijpt",
    "texture": "Karakteristieke rijpingskristallen.",
    "sources": [
      "specific-nl-hooidammer-gouda-oud"
    ]
  },
  "nl-hooidammer-gouda-vintage": {
    "aging": "Lang gerijpt",
    "texture": "Intense smaak met veel knapperige rijpingskristallen.",
    "sources": [
      "specific-nl-hooidammer-gouda-vintage"
    ]
  },
  "nl-hooidammer-koekaas-groene-pesto": {
    "production": "Met basilicum en knoflook; de groene kleur komt onder meer van plantenconcentraten.",
    "texture": "Fris en romig, met een kruidige pestosmaak.",
    "sources": [
      "specific-nl-hooidammer-koekaas-groene-pesto"
    ]
  },
  "nl-hooidammer-koekaas-rode-pesto": {
    "production": "Met paprika en wortelconcentraat voor de rode kleur; bevat onder meer basilicum, marjolein en tomaat.",
    "texture": "Zoetig en kruidig.",
    "sources": [
      "specific-nl-hooidammer-koekaas-rode-pesto"
    ]
  },
  "nl-hooidammer-koekaas-fenegriek": {
    "production": "Biologische fenegriekzaden worden aan de kaasmelkbereiding toegevoegd.",
    "texture": "Warm, iets zoet en nootachtig.",
    "sources": [
      "specific-nl-hooidammer-koekaas-fenegriek"
    ]
  },
  "nl-hooidammer-koekaas-truffel": {
    "production": "Met Italiaanse zomertruffel, olijfolie en natuurlijk truffelaroma.",
    "texture": "Romig met intens truffelaroma.",
    "sources": [
      "specific-nl-hooidammer-koekaas-truffel"
    ]
  },
  "nl-hooidammer-baby-koekaas-truffel": {
    "production": "Klein kaasformaat met echte truffel, olijfolie en truffelaroma.",
    "texture": "Romig, met uitgesproken truffelsmaak.",
    "sources": [
      "specific-nl-hooidammer-baby-koekaas-truffel"
    ]
  },
  "nl-hooidammer-baby-koekaas-chili": {
    "production": "Kleine koemelkkaas met chilipepers.",
    "texture": "Romig maar extra pittig door de pepers.",
    "sources": [
      "specific-nl-hooidammer-baby-koekaas-chili"
    ]
  },
  "nl-hooidammer-supreme-koekaas": {
    "aging": "Gerijpt",
    "texture": "Nootachtige, licht zoete smaak met veel rijpingskristallen.",
    "history": "De producent vermeldt een Super Gold-onderscheiding bij de World Cheese Awards 2023.",
    "sources": [
      "specific-nl-hooidammer-supreme-koekaas"
    ]
  },
  "nl-hooidammer-koekaas-geroosterde-ui-brandnetel": {
    "production": "Met geroosterde ui en brandnetel.",
    "texture": "Licht gekaramelliseerd en kruidig.",
    "sources": [
      "specific-nl-hooidammer-koekaas-geroosterde-ui-brandnetel"
    ]
  },
  "nl-hooidammer-hollandse-geitenkaas-brandnetel-knoflook": {
    "production": "Geitenkaas met brandnetel en knoflook.",
    "texture": "Gemarmerd uiterlijk; een zoete én kruidige smaak.",
    "sources": [
      "specific-nl-hooidammer-hollandse-geitenkaas-brandnetel-knoflook"
    ]
  },
  "nl-hooidammer-hollandse-geitenkaas-jong": {
    "production": "Nederlandse gepasteuriseerde biologische geitenmelk, microbieel stremsel.",
    "aging": "Jong",
    "texture": "Mild, fris, romig en licht zoet.",
    "sources": [
      "specific-nl-hooidammer-hollandse-geitenkaas-jong"
    ]
  },
  "nl-hooidammer-hollandse-geitenkaas-belegen": {
    "production": "Nederlandse gepasteuriseerde biologische geitenmelk.",
    "aging": "Belegen",
    "texture": "Pittiger, met het herkenbare zoetje van deze geitenkaas.",
    "sources": [
      "specific-nl-hooidammer-hollandse-geitenkaas-belegen"
    ]
  },
  "nl-hooidammer-hollandse-geitenkaas-oud": {
    "production": "Gepasteuriseerde Nederlandse biologische geitenmelk.",
    "aging": "Oud",
    "texture": "Zoetige toon en soms rijpingskristallen.",
    "sources": [
      "specific-nl-hooidammer-hollandse-geitenkaas-oud"
    ]
  },
  "nl-hooidammer-hollandse-geitenkaas-mediterrano": {
    "production": "Met onder meer tomaat, ui, oregano en marjolein.",
    "texture": "Romige geitenkaas met mediterrane kruidentonen.",
    "sources": [
      "specific-nl-hooidammer-hollandse-geitenkaas-mediterrano"
    ]
  },
  "nl-henri-willig-sheep-mild": {
    "production": "Schapenkaas in Goudse stijl, met microbieel stremsel.",
    "aging": "Jong",
    "texture": "Milde variant uit het schapenkaasassortiment.",
    "sources": [
      "specific-nl-henri-willig-sheep-mild"
    ]
  },
  "nl-henri-willig-black-sheep-aged": {
    "production": "Schapenkaas in Goudse stijl met microbieel stremsel.",
    "aging": "Minimaal 10 maanden natuurlijk gerijpt",
    "sources": [
      "specific-nl-henri-willig-black-sheep-aged"
    ]
  },
  "nl-henri-willig-geitenkaas-lavendel": {
    "production": "Gepasteuriseerde geitenmelk met lavendel en plantenconcentraten.",
    "aging": "Jong",
    "texture": "Mild en romig, daarna bloemig en licht kruidig.",
    "sources": [
      "specific-nl-henri-willig-geitenkaas-lavendel"
    ]
  },
  "nl-henri-willig-jonge-geitenkaas-honing-tijm": {
    "production": "Geitenkaas met honing en tijm.",
    "aging": "Jong",
    "texture": "Zacht en romig, met zoete honing en kruidige tijm.",
    "sources": [
      "specific-nl-henri-willig-jonge-geitenkaas-honing-tijm"
    ]
  }
};
