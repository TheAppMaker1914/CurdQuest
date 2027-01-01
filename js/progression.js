// Afgeleide voortgang, bewust zonder nieuwe opslagvelden of beloning voor herhaalde beoordelingen.
const Progression = (() => {
  const XP = Object.freeze({cheese:20,country:30,documented:5,mission:50});
  const levels = [
    [0,"Beginnende proever","🌱"],[100,"Nieuwsgierige proever","🧀"],[250,"Kaasontdekker","🧭"],
    [450,"Smaakverkenner","🔎"],[700,"Kaasreiziger","🎒"],[1050,"Streekkenner","🗺️"],
    [1500,"Kaasverzamelaar","🏅"],[2200,"Kaasspecialist","🎓"],[3200,"Kaasexpert","⭐"],
    [4500,"Kaasmeester","🏆"],[6000,"CurdQuest-veteraan","👑"],[7500,"Kaaslegende","✨"]
  ].map(([min,title,icon],i)=>({number:i+1,min,title,icon}));
  const knownCountries=new Set(WORLD_MAP_DATA.map(r=>r[0]));
  const validFlavor=r=>TasteProfile.axes.some(a=>typeof r.flavors?.[a]==="number"&&Number.isFinite(r.flavors[a])&&r.flavors[a]>=0&&r.flavors[a]<=10);
  const hasNotes=r=>typeof r.notes==="string"&&r.notes.trim().length>0;
  const eligibleMilk=new Set(["Koe","Geit","Schaap","Buffel"]);
  const eligibleStyle=new Set(["Vers","Zacht","Halfhard","Hard","Blauw","Pekel","Wei"]);
  const badges=[
    ["first","🧀","Eerste hap","Verzamelen","Proef je eerste kaas.",1,m=>m.cheeses],
    ["discoverer","🧭","Kaasontdekker","Verzamelen","Proef 5 verschillende kazen.",5,m=>m.cheeses],
    ["collector","🏅","Verzamelaar","Verzamelen","Proef 10 verschillende kazen.",10,m=>m.cheeses],
    ["master","🏆","Kaasmeester","Verzamelen","Proef 25 verschillende kazen.",25,m=>m.cheeses],
    ["fifty","🎖️","Halve honderd","Verzamelen","Proef 50 verschillende kazen.",50,m=>m.cheeses],
    ["hundred","💯","De honderdclub","Verzamelen","Proef 100 verschillende kazen.",100,m=>m.cheeses],
    ["two-hundred","👑","Grote verzameling","Verzamelen","Proef 200 verschillende kazen.",200,m=>m.cheeses],
    ["world","🌍","Wereldreiziger","Herkomst","Proef kaas uit 3 verschillende landen.",3,m=>m.countries],
    ["five-countries","🗺️","Vijf landen verder","Herkomst","Proef kaas uit 5 verschillende landen.",5,m=>m.countries],
    ["ten-countries","✈️","Internationale proever","Herkomst","Proef kaas uit 10 verschillende landen.",10,m=>m.countries],
    ["nl","🇳🇱","Van eigen bodem","Herkomst","Proef 15 verschillende Nederlandse kazen.",15,m=>m.byCountry("NL")],
    ["fr","🇫🇷","Bonjour fromage","Herkomst","Proef 5 verschillende Franse kazen.",5,m=>m.byCountry("FR")],
    ["it","🇮🇹","Viva formaggio","Herkomst","Proef 5 verschillende Italiaanse kazen.",5,m=>m.byCountry("IT")],
    ["goat","🐐","Geitenkenner","Smaak","Proef 3 verschillende geitenkazen.",3,m=>m.byMilk("Geit")],
    ["sheep","🐑","Schapenkenner","Smaak","Proef 3 verschillende schapenkazen.",3,m=>m.byMilk("Schaap")],
    ["blue","💙","Blauwe ontdekker","Smaak","Proef 3 verschillende blauwaderkazen.",3,m=>m.byType("Blauw")],
    ["milk","🥛","Melkontdekker","Smaak","Ontdek 3 melksoorten: koe, geit, schaap of buffel.",3,m=>m.milks],
    ["styles","🧩","Smaakvariatie","Smaak","Ontdek 5 verschillende kaassoorten.",5,m=>m.styles],
    ["notes","📝","Proefdagboek","Dagboek","Schrijf proefnotities bij 5 verschillende kazen.",5,m=>m.noted],
    ["flavors","📊","Smaakonderzoeker","Dagboek","Vul een smaakprofiel in bij 5 verschillende kazen.",5,m=>m.flavored],
    ["missions3","🚩","Missieverkenner","Missies","Rond 3 ontdekkingsmissies af.",3,m=>m.missions],
    ["missions10","✨","Alle missies voltooid","Missies","Rond alle 10 ontdekkingsmissies af.",10,m=>m.missions]
  ].map(([id,icon,title,group,description,target,measure])=>({id,icon,title,group,description,target,measure}));
  function levelFor(xp){
    const current=levels.slice().reverse().find(l=>l.min<=xp)||levels[0];
    const next=levels[current.number]||null;
    return {current,next,remaining:next?next.min-xp:0,progress:next?(xp-current.min)/(next.min-current.min):1};
  }
  function evaluate(catalog,reviews){
    const lookup=new Map(catalog.map(c=>[c.id,c])), byId=new Map();
    for(const r of reviews){
      if(!lookup.has(r.cheeseId)||typeof r.rating!=="number"||!Number.isFinite(r.rating)||r.rating<.5||r.rating>5)continue;
      if(!byId.has(r.cheeseId))byId.set(r.cheeseId,[]);
      byId.get(r.cheeseId).push(r);
    }
    const tried=new Set(byId.keys()),cheeses=[...tried].map(id=>lookup.get(id)),rs=[...byId.values()];
    const countries=new Set(cheeses.map(c=>c.countryCode).filter(c=>knownCountries.has(c)));
    const noted=rs.filter(r=>r.some(hasNotes)).length,flavored=rs.filter(r=>r.some(validFlavor)).length;
    const documented=rs.filter(r=>r.some(x=>hasNotes(x)||validFlavor(x))).length;
    const missions=Missions.all(catalog,tried).filter(m=>m.complete).length;
    const metrics={cheeses:cheeses.length,countries:countries.size,noted,flavored,documented,missions,
      milks:new Set(cheeses.map(c=>c.milk).filter(v=>eligibleMilk.has(v))).size,
      styles:new Set(cheeses.map(c=>c.type).filter(v=>eligibleStyle.has(v))).size,
      byCountry:k=>cheeses.filter(c=>c.countryCode===k).length,
      byMilk:k=>cheeses.filter(c=>c.milk===k).length,
      byType:k=>cheeses.filter(c=>c.type===k).length};
    const breakdown=[
      {label:"Verschillende kazen",count:metrics.cheeses,rate:XP.cheese},
      {label:"Landen ontdekt",count:metrics.countries,rate:XP.country},
      {label:"Kazen met proefnotities of smaakprofiel",count:documented,rate:XP.documented},
      {label:"Afgeronde missies",count:missions,rate:XP.mission}
    ].map(b=>({...b,points:b.count*b.rate}));
    const xp=breakdown.reduce((a,b)=>a+b.points,0);
    const achievements=badges.map(b=>{const count=b.measure(metrics);return {...b,count:Math.min(count,b.target),earned:count>=b.target};});
    return {xp,metrics,breakdown,...levelFor(xp),achievements,earned:achievements.filter(a=>a.earned).length};
  }
  return {XP,levels,levelFor,evaluate};
})();
