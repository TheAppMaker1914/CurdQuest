// CurdQuest v0.6: transparante, lokale aanbevelingen. Geen externe model- of gebruikersdata.
const TasteProfile = (() => {
  const axes = ["Pittig","Romig","Zout","Stevig","Nootachtig"];
  const fields = ["type","milk","country"];
  const weights = {type:3.2,milk:2.2,country:.65};
  const mean = values => values.reduce((a,b)=>a+b,0)/values.length;
  const valid = (v,min,max) => typeof v==="number"&&Number.isFinite(v)&&v>=min&&v<=max;
  function summarize(catalog,reviews){
    const lookup=new Map(catalog.map(c=>[c.id,c])), byId=new Map();
    for(const r of reviews){
      if(!lookup.has(r.cheeseId)||!valid(r.rating,.5,5))continue;
      if(!byId.has(r.cheeseId))byId.set(r.cheeseId,[]);
      byId.get(r.cheeseId).push(r);
    }
    const tasted=[...byId].map(([id,rs])=>{
      // Elke kaas telt één keer, zelfs bij meerdere proefmomenten.
      const flavor={};
      for(const axis of axes){
        const vals=rs.map(r=>r.flavors?.[axis]).filter(v=>valid(v,0,10));
        if(vals.length)flavor[axis]=mean(vals);
      }
      return {cheese:lookup.get(id),rating:mean(rs.map(r=>r.rating)),flavor};
    });
    const favorites=tasted.filter(t=>t.rating>=4);
    const intensity=axes.map(label=>{
      const vals=favorites.map(t=>t.flavor[label]).filter(v=>valid(v,0,10));
      return {label,value:vals.length?mean(vals):null,count:vals.length};
    });
    const groups=Object.fromEntries(fields.map(field=>[field,new Map()]));
    for(const t of tasted)for(const field of fields){
      const value=t.cheese[field];if(!value||value==="Overig"||value==="Gemengd")continue;
      if(!groups[field].has(value))groups[field].set(value,[]);
      groups[field].get(value).push(t.rating);
    }
    for(const field of fields)for(const [value,ratings] of groups[field]){
      const average=mean(ratings);
      groups[field].set(value,{value,count:ratings.length,average,liked:ratings.filter(x=>x>=4).length,
        // Een neutrale prior (3 sterren) dempt kleine steekproeven.
        affinity:ratings.reduce((sum,r)=>sum+(r-3),0)/(ratings.length+1)});
    }
    const preferences=Object.fromEntries(fields.map(field=>[field,[...groups[field].values()]
      .filter(g=>g.liked>0&&g.average>=3.75)
      .sort((a,b)=>b.affinity-a.affinity||b.count-a.count||a.value.localeCompare(b.value,"nl"))]));
    return {tasted,favorites,intensity,groups,preferences,flavoredFavorites:favorites.filter(t=>Object.keys(t.flavor).length>0).length};
  }
  function recommend(catalog,reviews,hasPhoto=()=>false,limit=24){
    const s=summarize(catalog,reviews),tasted=new Set(s.tasted.map(t=>t.cheese.id));
    if(!s.favorites.length)return [];
    const candidates=[];
    for(const c of catalog){
      if(tasted.has(c.id))continue;
      const matches=fields.map(field=>({field,group:s.groups[field].get(c[field])})).filter(m=>m.group);
      const reasons=matches.filter(m=>m.group.average>=3.75&&m.group.liked>0);
      if(!reasons.length)continue;
      const score=matches.reduce((v,m)=>v+weights[m.field]*m.group.affinity,0);
      if(score<=0)continue;
      candidates.push({cheese:c,score,reasons});
    }
    // Diversiteit: vermijd dat een hele top 24 uit nagenoeg identieke productvarianten bestaat.
    const chosen=[], families=new Map(),types=new Map(),countries=new Map();
    const family=c=>c.family||[c.type,c.milk,c.producer||""].join("|");
    const count=(m,k)=>m.get(k)||0, add=(m,k)=>m.set(k,count(m,k)+1);
    const adjusted=x=>x.score-.30*count(families,family(x.cheese))-.15*count(types,x.cheese.type)-.08*count(countries,x.cheese.country)+(hasPhoto(x.cheese) ? .05 : 0);
    while(candidates.length&&chosen.length<limit){
      candidates.sort((a,b)=>adjusted(b)-adjusted(a)||a.cheese.name.localeCompare(b.cheese.name,"nl")||a.cheese.id.localeCompare(b.cheese.id));
      const x=candidates.shift();chosen.push(x);
      add(families,family(x.cheese));add(types,x.cheese.type);add(countries,x.cheese.country);
    }
    return chosen;
  }
  return {axes,summarize,recommend};
})();
