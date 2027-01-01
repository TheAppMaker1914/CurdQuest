// Missies gebruiken de bestaande, unieke geproefde kaas-ID's; er is geen nieuwe opslag nodig.
const Missions = (() => {
  const milkKinds = new Set(["Koe","Geit","Schaap","Buffel"]);
  const cheeseKinds = new Set(["Vers","Zacht","Halfhard","Hard","Blauw","Pekel","Wei"]);
  const world = c => /^[A-Z]{2}$/.test(c.countryCode||"") && WORLD_MAP_DATA.some(r=>r[0]===c.countryCode);
  const defs = [
    {id:"first-five",icon:"🧭",title:"De eerste zoektocht",desc:"Proef 5 verschillende kazen.",target:5},
    {id:"three-countries",icon:"🌍",title:"Over de grens",desc:"Proef kaas uit 3 verschillende landen.",target:3,key:c=>c.countryCode,match:world,unit:"landen"},
    {id:"different-milk",icon:"🐐",title:"Meer dan koemelk",desc:"Ontdek 3 verschillende melksoorten: koe, geit, schaap of buffel.",target:3,key:c=>c.milk,match:c=>milkKinds.has(c.milk),unit:"melksoorten"},
    {id:"dutch-tour",icon:"🇳🇱",title:"Rondje Nederland",desc:"Proef 10 verschillende Nederlandse kazen.",target:10,match:c=>c.countryCode==="NL"},
    {id:"french-tour",icon:"🇫🇷",title:"Bonjour fromage",desc:"Proef 5 verschillende Franse kazen.",target:5,match:c=>c.countryCode==="FR"},
    {id:"blue",icon:"💙",title:"Blauw avontuur",desc:"Proef 3 verschillende blauwaderkazen.",target:3,match:c=>c.type==="Blauw"},
    {id:"styles",icon:"🧀",title:"Van zacht tot hard",desc:"Ontdek 5 verschillende kaassoorten.",target:5,key:c=>c.type,match:c=>cheeseKinds.has(c.type),unit:"soorten"},
    {id:"collector",icon:"🏅",title:"Kaasverzamelaar",desc:"Proef 25 verschillende kazen.",target:25},
    {id:"eight-countries",icon:"🗺️",title:"Wereld op je bord",desc:"Proef kaas uit 8 verschillende landen.",target:8,key:c=>c.countryCode,match:world,unit:"landen"},
    {id:"fifty",icon:"🏆",title:"Grote kaasexpeditie",desc:"Proef 50 verschillende kazen.",target:50}
  ].map(d=>({...d,match:d.match||(()=>true),key:d.key|| (c=>c.id),unit:d.unit||"kazen"}));
  function get(id){return defs.find(d=>d.id===id);}
  function evaluate(def, catalog, tried){
    const eligible=catalog.filter(def.match), counted=eligible.filter(c=>tried.has(c.id));
    const keys=new Set(counted.map(def.key));
    const progress=Math.min(def.target,keys.size);
    const complete=keys.size>=def.target;
    return {def,progress,complete,keys,remaining:eligible.filter(c=>!tried.has(c.id)&&!keys.has(def.key(c))),counted};
  }
  function all(catalog,tried){return defs.map(d=>evaluate(d,catalog,tried));}
  function suggestions(id,catalog,tried){
    const def=get(id);if(!def)return null;
    const m=evaluate(def,catalog,tried);
    return new Set((m.complete?m.counted:m.remaining).map(c=>c.id));
  }
  return {get,evaluate,all,suggestions};
})();
