// Vaste, virtuele proefroutes en streekcollecties. Catalogus-ID's blijven stabiel.
const CheeseRoutes = (() => {
  const define=(id,kind,title,icon,desc,ids)=>({id,kind,title,icon,desc,ids:ids.split(" ")});
  const route=(...a)=>define(a[0],"route",...a.slice(1));
  const region=(...a)=>define(a[0],"region",...a.slice(1));
  const defs=[
    route("nl-classics","Nederlandse kaasroute","🇳🇱","Een rondje langs bekende Nederlandse kaassoorten, van Gouda tot Friese nagelkaas.","nl-gouda nl-edam nl-leiden nl-beemster nl-maasdam nl-fries"),
    route("fr-classics","Franse kaasreis","🇫🇷","Van romige Camembert tot krachtige Roquefort: ontdek de variatie van Frankrijk.","fr-cam fr-brie fr-comte fr-reb fr-roq fr-munster"),
    route("it-classics","Italiaanse smaakreis","🇮🇹","Van zachte mozzarella tot gerijpte bergkaas en blauwaderkaas.","it-moz it-bur it-parm it-pec it-gorg it-fontina"),
    route("be-classics","Belgische kaasontdekking","🇧🇪","Een proeftocht langs Belgische streek- en abdijkazen.","be-passendale be-herve be-chimay-kaas be-orval-kaas be-brusselse-kaas"),
    route("gb-classics","Britse kaasroute","🇬🇧","Ontdek de tradities achter Cheddar, Stilton en andere Britse favorieten.","gb-ched gb-red-leicester gb-cheshire gb-wensleydale gb-stil gb-caerphilly"),
    route("es-classics","Spaanse kaasreis","🇪🇸","Proef de afwisseling tussen schapenkaas, koemelkkaas en blauwaderkaas.","es-man es-tetilla es-mahon-menorca es-idiazabal es-cab es-majorero"),
    route("alpine","Over de Alpen","🏔️","Een grensoverschrijdende proeverij met karaktervolle bergkazen.","ch-gru ch-app ch-raclette-du-valais fr-beaufort it-asiago de-all"),
    route("blue","De blauwe ontdekking","💙","Een route voor liefhebbers van blauwaderkazen, met zes verschillende klassiekers.","fr-roq it-gorg gb-stil es-cab fr-bleu-dauvergne gb-dorset-blue-vinny"),
    region("nl-south-holland","Zuid-Holland","🇳🇱","Een selectie uit de Goudse en Leidse kaastradities.","nl-gouda nl-goudse-kaas-belegen nl-leiden nl-boeren-leidse-met-sleutels nl-boeren-goudse-oplegkaas nl-stolwijkse-boerenkaas"),
    region("nl-north-holland","Noord-Holland","🇳🇱","Van Edam naar Beemster en Noord-Hollandse Gouda.","nl-edam nl-edammer-belegen nl-beemster nl-noord-hollandse-gouda"),
    region("fr-normandy","Normandië","🇫🇷","Vier klassieke kazen uit Normandië.","fr-cam fr-livarot fr-pont-leveque fr-neufchatel"),
    region("fr-jura","Jura","🇫🇷","Vier Franse kazen uit de Jura.","fr-comte fr-morbier fr-mont-dor fr-bleu-de-gex"),
    region("fr-auvergne","Auvergne","🇫🇷","Van Saint-Nectaire tot Bleu d’Auvergne.","fr-saint-nectaire fr-cantal fr-salers fr-bleu-dauvergne fr-fourme-dambert"),
    region("fr-savoie","Savoie en Haute-Savoie","🇫🇷","Een verzameling Franse Alpenkazen.","fr-reb fr-tomme-de-savoie fr-beaufort fr-abondance fr-raclette-de-savoie"),
    region("it-piedmont","Piëmont","🇮🇹","Vijf verschillende kazen uit Piëmont.","it-robiola-di-roccaverano it-castelmagno it-bra it-toma-piemontese it-raschera"),
    region("it-sicily","Sicilië","🇮🇹","Ontdek de variatie van de Siciliaanse kaaswereld.","it-pecorino-siciliano it-piacentinu-ennese it-ragusano it-vastedda-della-valle-del-belice"),
    region("ch-fribourg","Fribourg","🇨🇭","Twee karaktervolle Zwitserse kazen uit Fribourg.","ch-gru ch-vacherin-fribourgeois"),
    region("es-galicia","Galicië","🇪🇸","Vier kazen uit het noordwesten van Spanje.","es-tetilla es-san-simon-da-costa es-arzua-ulloa es-cebreiro"),
    region("es-canaries","Canarische eilanden","🇪🇸","Proef kaas uit Fuerteventura, La Palma en Gran Canaria.","es-majorero es-palmero es-flor-de-guia"),
    region("gb-scotland","Schotland","🇬🇧","Drie Schotse kazen: steviger, vers en romig.","gb-dunlop gb-crowdie gb-caboc")
  ];
  function get(id){return defs.find(d=>d.id===id);}
  function evaluate(def,catalog,tried){
    const lookup=new Map(catalog.map(c=>[c.id,c]));
    const items=def.ids.map(id=>({id,cheese:lookup.get(id),done:lookup.has(id)&&tried.has(id)}));
    const total=items.length, count=items.filter(i=>i.done).length;
    return {def,items,total,count,complete:total>0&&count===total,next:items.find(i=>i.cheese&&!i.done)||null};
  }
  function all(catalog,tried){return defs.map(d=>evaluate(d,catalog,tried));}
  function featured(catalog,tried){
    const routes=all(catalog,tried).filter(r=>r.def.kind==="route");
    return routes.find(r=>r.count>0&&!r.complete)||routes.find(r=>!r.complete)||routes[0];
  }
  return {get,evaluate,all,featured};
})();
