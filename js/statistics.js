// Persoonlijke statistieken, uitsluitend berekend uit de huidige catalogus en proefmomenten.
const CheeseStatistics=(()=>{
  const mean=xs=>xs.length?xs.reduce((a,b)=>a+b,0)/xs.length:null;
  const validRating=v=>typeof v==="number"&&Number.isFinite(v)&&v>=.5&&v<=5;
  const cmp=(a,b)=>a.localeCompare(b,"nl");
  function reviewDate(r){
    // Oudere versies bewaren d-m-jjjj of d/m/jjjj. Gebruik geen ambigu Date.parse.
    const s=typeof r.date==="string"?r.date.trim():"";
    let p=s.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
    let y,m,d;
    if(p){d=+p[1];m=+p[2];y=+p[3];}
    else if(p=s.match(/^(\d{4})-(\d{2})-(\d{2})$/)){y=+p[1];m=+p[2];d=+p[3];}
    if(y>=1900&&y<=9999&&m>=1&&m<=12&&d>=1&&d<=31){
      const dt=new Date(y,m-1,d);
      if(dt.getFullYear()===y&&dt.getMonth()===m-1&&dt.getDate()===d)return dt;
    }
    if(typeof r.created==="number"&&Number.isFinite(r.created)&&r.created>0){
      const dt=new Date(r.created);if(Number.isFinite(dt.getTime()))return dt;
    }
    return null;
  }
  const monthKey=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");
  function summarize(catalog,reviews,now=new Date()){
    const lookup=new Map(catalog.map(c=>[c.id,c]));
    const valid=reviews.filter(r=>lookup.has(r.cheeseId)&&validRating(r.rating)).map(r=>({review:r,cheese:lookup.get(r.cheeseId),date:reviewDate(r)}));
    const map=new Map();
    for(const entry of valid){if(!map.has(entry.cheese.id))map.set(entry.cheese.id,[]);map.get(entry.cheese.id).push(entry);}
    const cheeses=[...map.values()].map(list=>{
      const dates=list.map(x=>x.date).filter(Boolean).sort((a,b)=>a-b);
      return {cheese:list[0].cheese,rating:mean(list.map(x=>x.review.rating)),count:list.length,first:dates[0]||null};
    });
    const rank=[...cheeses].sort((a,b)=>b.rating-a.rating||cmp(a.cheese.name,b.cheese.name)||cmp(a.cheese.id,b.cheese.id));
    const group=(get)=>{
      const map=new Map();
      for(const row of cheeses)for(const label of get(row.cheese)){
        if(!label)continue;
        if(!map.has(label))map.set(label,[]);
        map.get(label).push(row);
      }
      return [...map].map(([label,rows])=>({label,count:rows.length,average:mean(rows.map(x=>x.rating)),moments:rows.reduce((s,x)=>s+x.count,0)})).sort((a,b)=>b.count-a.count||cmp(a.label,b.label));
    };
    const countries=group(c=>[c.country]),milk=group(c=>[c.milk]),types=group(c=>[c.type]);
    const timeline=cheeses.filter(c=>c.first).sort((a,b)=>b.first-a.first||cmp(a.cheese.name,b.cheese.name));
    const months=new Map();
    function month(k){if(!months.has(k))months.set(k,{key:k,moments:0,newCheeses:0});return months.get(k);}
    for(const v of valid)if(v.date)month(monthKey(v.date)).moments++;
    for(const c of timeline)month(monthKey(c.first)).newCheeses++;
    const recentMonths=Array.from({length:12},(_,i)=>{
      const d=new Date(now.getFullYear(),now.getMonth()-11+i,1);
      const k=monthKey(d);return {...(months.get(k)||{key:k,moments:0,newCheeses:0}),label:d.toLocaleDateString("nl-NL",{month:"short",year:"2-digit"})};
    });
    const bestMonth=[...months.values()].sort((a,b)=>b.newCheeses-a.newCheeses||cmp(a.key,b.key))[0];
    const mostRated=[...cheeses].sort((a,b)=>b.count-a.count||cmp(a.cheese.name,b.cheese.name))[0];
    function regions(country){return group(c=>c.country===country?Regions.names(c):[]);}
    return {cheeses,rank:rank.slice(0,10),average:mean(cheeses.map(x=>x.rating)),moments:valid.length,countries,milk,types,regions,timeline,recentMonths,bestMonth,mostRated,undated:valid.filter(x=>!x.date).length};
  }
  return {summarize,reviewDate,monthKey};
})();
