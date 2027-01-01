"use strict";
// Enriched profiles are sourced individually; generic type cards are explicitly not product facts.
const Encyclopedia=(()=>{
 const types={
  Vers:{title:"Verse kaas",text:"Niet of nauwelijks gerijpt. Vocht, bereidingswijze en melk bepalen de uiteindelijke textuur. Denk aan verse gestremde kaas of pasta filata.",production:"Vaak wordt de melk gestremd en de wei afgevoerd; de precieze methode hangt af van de kaas."},
  Zacht:{title:"Zachte kaas",text:"Een vochtige, soepele kaasmassa. Sommige zachte kazen rijpen van buiten naar binnen met een schimmel- of gewassen korst; andere hebben een ander rijpingsproces.",production:"De wrongel houdt doorgaans relatief veel vocht vast; cultuur, vorm en rijpingswijze verschillen per soort."},
  Halfhard:{title:"Halfharde kaas",text:"Vaak snijdbaar en soepel. Tijdens het rijpen kan de structuur steviger worden en de smaak veranderen.",production:"De wrongel wordt vaak bewerkt en geperst om een deel van de wei af te voeren."},
  Hard:{title:"Harde kaas",text:"Een compacte kaas met relatief weinig vocht. Sommige harde kazen rijpen maanden of langer, maar niet allemaal volgens dezelfde methode.",production:"Bij veel harde kazen wordt de wrongel fijn gesneden, eventueel verhit en geperst."},
  Blauw:{title:"Blauwaderkaas",text:"Geselecteerde schimmels geven de karakteristieke blauwe of groene aders en dragen bij aan het smaakprofiel.",production:"Bij veel blauwaderkazen wordt de massa tijdens rijping geprikt zodat zuurstof kan binnendringen."},
  Pekel:{title:"Pekelkaas",text:"Kazen in deze groep worden met zout of pekel behandeld; hun vochtigheid en textuur hangen af van de soort.",production:"Bereiding, zouten en bewaren variëren sterk; de naam van de kaas geeft de precieze methode aan."},
  Wei:{title:"Weikaas",text:"Wei, de vloeistof die bij kaasmaken vrijkomt, vormt de basis. Ricotta-achtige producten en bruine weiproducten worden heel verschillend gemaakt.",production:"Wei wordt verder verwerkt; afhankelijk van de stijl worden eiwitten afgescheiden of wordt de wei ingedikt."},
  Overig:{title:"Overige kaas",text:"Er zijn veel bereidingsmethoden die niet netjes in één categorie passen.",production:"De productiemethode is niet vastgesteld."}
 };
 const designation={BOB:"Beschermde oorsprongsbenaming (PDO, AOP of DOP): de beschermde herkomstnaam is verbonden aan vastgelegde productievereisten en een gebied.",AOP:"Appellation d’origine protégée, beschermde oorsprongsbenaming; zie het toepasselijke productdossier.",BGA:"Beschermde geografische aanduiding (PGI of IGP): een vastgelegde relatie tussen het product en een gebied.",GTS:"Gegarandeerde traditionele specialiteit (TSG): bescherming van een traditionele samenstelling of bereidingswijze, niet noodzakelijk één streek."};
 const get=id=>Object.hasOwn(ENCYCLOPEDIA_DATA,id)?ENCYCLOPEDIA_DATA[id]:null;
 const typeInfo=c=>Object.hasOwn(types,c.type)?types[c.type]:types.Overig;
 const protection=c=>get(c.id)?.designation||c.designation||"";
 const sources=c=>(get(c.id)?.sources||[]).map(id=>ENCYCLOPEDIA_SOURCES[id]).filter(Boolean);
 const norm=s=>String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("nl");
 function find(catalog,{q="",country="",type="",depth=""}={}){
  const search=norm(q.trim());
  return catalog.filter(c=>(!country||country===c.country)&&(!type||type===c.type)&&(!depth||(depth==="extended"?!!get(c.id):depth==="basic"?!get(c.id):false))&&(!search||norm([c.name,c.country,c.region,c.type,c.milk,c.producer,c.description,c.history,c.aging,c.flavor,c.family,protection(c),get(c.id)?.production,get(c.id)?.texture,get(c.id)?.history,get(c.id)?.aging,get(c.id)?.rind].join(" ")).includes(search))).sort((a,b)=>a.name.localeCompare(b.name,"nl"));
 }
 function similar(c,catalog,limit=4){
  const family=norm(c.family||c.name);
  return catalog.filter(x=>x.id!==c.id&&(x.type===c.type||norm(x.family||x.name)===family)).map(x=>{
   const sameFamily=norm(x.family||x.name)===family,sameMilk=x.milk===c.milk,sameType=x.type===c.type;
   const why=[sameFamily?"Zelfde kaasfamilie":"",sameType?"Zelfde kaastype":"",sameMilk?"Zelfde melksoort":""].filter(Boolean).join(" · ");
   return {cheese:x,why,score:(sameFamily?6:0)+(sameType?3:0)+(sameMilk?2:0)+(x.country===c.country?1:0)};
  }).sort((a,b)=>b.score-a.score||a.cheese.name.localeCompare(b.cheese.name,"nl")).slice(0,limit);
 }
 return {get,typeInfo,types,protection,designation,sources,find,similar};
})();
