// CurdQuest v0.11: redactionele, brongebonden aanvullingen; geen wijziging van catalogus-ID's.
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
    "rind": "Natuurlijk gevormde korst; controleer de afwerking op het etiket.",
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
    "aging": "Langer dan de jongste Beemster-variant; exacte duur niet bevestigd in deze bron.",
    "texture": "Smeuïg, mild en iets steviger dan jonge kaas.",
    "rind": "Controleer de productspecifieke korst of verpakking.",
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
    "rind": "Controleer de eventuele beschermlaag.",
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
    "aging": "Geen rijpingsduur bevestigd; dit is een andere productcategorie dan gewone gerijpte kaas.",
    "texture": "Zoetig, met karamelachtige smaak.",
    "rind": "Geen rijpingskorst.",
    "scope": "De bron beschrijft TINE Brunost Original en Rich & Tangy, niet alle Noorse brunostvarianten.",
    "pairings": [
      "Koffie (alcoholvrij)",
      "Moutig donker bier",
      "Wafel of knäckebröd"
    ]
  }
};
