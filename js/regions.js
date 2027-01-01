// Regio's uit de catalogus; geen geografische gok of nieuwe opslag.
// Expliciete schuine strepen betekenen meerdere regio's. Dergelijke kazen tellen
// in elk van die regio's mee, maar in het land als geheel slechts één keer.
const Regions=(()=>{
  const unknown="Regio niet gespecificeerd";
  const clean=v=>String(v??"").trim();
  const norm=v=>clean(v).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  function names(c){
    const r=clean(c.region);
    if(!r||norm(r)===norm(c.country)||["onbekend","regio onbekend","niet gespecificeerd"].includes(norm(r)))return [unknown];
    return [...new Set(r.split("/").map(clean).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"nl"));
  }
  const matches=(c,region)=>!region||names(c).includes(region);
  function options(catalog){
    return [...new Set(catalog.flatMap(names))].sort((a,b)=>a===unknown?1:b===unknown?-1:a.localeCompare(b,"nl"));
  }
  function groups(catalog,tried){
    return options(catalog).map(name=>{
      const cheeses=catalog.filter(c=>matches(c,name));
      return {name,total:cheeses.length,tried:cheeses.filter(c=>tried.has(c.id)).length};
    });
  }
  return {unknown,names,matches,options,groups};
})();
