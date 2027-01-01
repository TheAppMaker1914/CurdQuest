"use strict";
// Local administrative maps with curated links to catalogued cheese regions.
// A geographical area may contain several named historical cheese regions.
const RegionMaps=(()=>{
  const byId=new Map(Object.entries(REGION_MAP_DATA).flatMap(([code,map])=>map.areas.map(row=>[row[0],{id:row[0],code,name:row[1],path:row[2],x:row[3],y:row[4],aliases:row[5]}])));
  const norm=s=>String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’‘]/g,"'").trim().toLowerCase();
  const area=id=>byId.get(id);
  const map=code=>REGION_MAP_DATA[code]||null;
  function matches(c,id){
    if(!id)return true;
    const a=area(id);if(!a||c.countryCode!==a.code)return false;
    const labels=new Set(a.aliases.map(norm));
    return Regions.names(c).some(n=>n!==Regions.unknown&&labels.has(norm(n)));
  }
  function evaluate(code,catalog,tried){
    const data=map(code);if(!data)return [];
    return data.areas.map(row=>{
      const a=area(row[0]),cs=catalog.filter(c=>matches(c,a.id));
      return {...a,total:cs.length,tried:cs.filter(c=>tried.has(c.id)).length,regions:Regions.groups(cs,tried).filter(g=>a.aliases.some(n=>norm(n)===norm(g.name)))};
    });
  }
  const status=a=>!a.total?"empty":a.tried===a.total?"complete":a.tried?"started":"available";
  function catalogRows(groups){
    return groups.map(g=>'<button type="button" class="rm-catalog-row" data-map-catalog="'+esc(g.name)+'"><span class="grow">'+esc(g.name)+'</span><span class="rm-count">'+g.tried+'/'+g.total+'</span><span aria-hidden="true">›</span></button>').join("");
  }
  function markup(g,catalog,tried,selection=""){
    if(!g)return "";
    const cs=catalog.filter(c=>g.code?c.countryCode===g.code:c.country===g.name);
    const data=map(g.code),as=evaluate(g.code,cs,tried),chosen=as.find(a=>a.id===selection);
    const mapped=cs.filter(c=>as.some(a=>matches(c,a.id))).length;
    const paths=as.map(a=>'<path d="'+a.path+'" class="rm-area '+status(a)+(a.id===selection?" selected":"")+'" data-map-area="'+esc(a.id)+'" role="button" tabindex="0" aria-label="'+esc(a.name+" · "+a.tried+"/"+a.total+" kazen geproefd")+'" aria-pressed="'+(a.id===selection)+'"><title>'+esc(a.name+" · "+a.tried+"/"+a.total)+'</title></path>').join("");
    // Labels on the smaller country maps are useful; dense maps use the list and titles.
    const labels=as.length<=22?as.filter(a=>a.total>0).map(a=>'<text x="'+a.x+'" y="'+a.y+'" class="rm-label" text-anchor="middle" font-size="'+(a.name.length>20?9:11)+'">'+esc(a.name)+'</text>').join(""):"";
    const choices=as.map(a=>'<option value="'+esc(a.id)+'" '+(chosen?.id===a.id?'selected':'')+'>'+esc(a.name)+' ('+a.tried+'/'+a.total+')</option>').join("");
    return '<section class="rm-section" id="quest-region-map"><div class="rm-heading"><div><h3>Regiokaart · '+esc(g.name)+'</h3><p class="muted">Kies een gebied op de kaart of uit de lijst.</p></div><button type="button" class="link rm-close" data-map-close-region>Sluiten ×</button></div>'+(data?'<div class="rm-frame"><svg viewBox="'+data.viewBox.join(" ")+'" role="group" aria-label="Regiokaart '+esc(g.name)+'" xmlns="http://www.w3.org/2000/svg"><g>'+paths+'</g><g aria-hidden="true">'+labels+'</g></svg></div><label for="quest-region-select">Kies een gebied</label><select id="quest-region-select"><option value="">Selecteer…</option>'+choices+'</select><div class="rm-selected" aria-live="polite">'+(chosen?'<div class="rm-selection-head"><strong>'+esc(chosen.name)+'</strong><span>'+chosen.tried+'/'+chosen.total+' geproefd</span></div>'+(chosen.total?'<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="'+chosen.total+'" aria-valuenow="'+chosen.tried+'" aria-label="Voortgang '+esc(chosen.name)+'"><div style="width:'+chosen.tried/chosen.total*100+'%"></div></div><div class="qm-detail-actions"><button type="button" class="btn small" data-map-area-open="all">Bekijk kazen</button>'+(chosen.tried<chosen.total?'<button type="button" class="btn small outline" data-map-area-open="untried">Nog te proeven</button>':'')+'</div><p class="muted rm-small">Kaasstreken in dit gebied:</p><div class="rm-catalog-list">'+catalogRows(chosen.regions)+'</div>':'<p class="muted rm-small">Nog geen kaas met een herkomstregio die aan dit kaartgebied is gekoppeld.</p>'):'<p class="muted rm-small">Selecteer een kaartgebied om de voortgang en kaasstreken te zien.</p>')+'</div><p class="muted rm-small">'+mapped+' van '+cs.length+' kazen zijn aan ten minste één kaartgebied gekoppeld. '+esc(data.note||"")+' Bestuurlijke grenzen en kaasstreken vallen niet altijd samen.</p>':'<p class="muted">Voor dit land is geen regiokaart beschikbaar. Kies hieronder een kaasstreek.</p>')+'<details class="rm-all-regions"><summary>Alle kaasstreken ('+Regions.options(cs).length+')</summary><div class="rm-catalog-list">'+catalogRows(Regions.groups(cs,tried))+'</div><p class="muted rm-small">Ook landbrede en nog niet geografisch gekoppelde regio’s staan in deze lijst.</p></details></section>';
  }
  return {map,area,matches,evaluate,markup};
})();
