"use strict";
// World map: no external libraries, services or network traffic.
const QuestMap=(()=>{
 const WORLD=[0,0,1008,403.2],EUROPE=[421,25,258,150];
 let viewport=[...WORLD], selected="", regionSelected="", skipClick=false;
 const shapes=new Map(WORLD_MAP_DATA.filter(r=>r[0]).map(r=>[r[0],r]));
 const smallCodes=new Set(["NL","BE","CH","AT","CZ","SK","HR","SI","DK","CY","LU","LI","MT","EE","LV","LT","GE"]);
 const codeOf=c=>/^[A-Z]{2}$/.test(c.countryCode||"")?c.countryCode:"";
 function groups(catalog,reviewed){
  const result=new Map();
  for(const c of catalog){
   const code=codeOf(c),key=code||"name:"+c.country, item=result.get(key)||{key,code,name:c.country,names:new Set(),total:0,tried:0};
   item.names.add(c.country);item.total++;if(reviewed.has(c.id))item.tried++;
   if(!result.has(key))result.set(key,item);
  }
  return result;
 }
 const status=g=>!g?"empty":g.tried===g.total?"complete":g.tried>0?"started":"available";
 const statusLabel=s=>({empty:"Geen kazen in catalogus",complete:"Alle kazen geproefd",started:"Kazen geproefd",available:"Nog te ontdekken"}[s]);
 function text(g){return g?g.name+" · "+g.tried+" van "+g.total+" geproefd":""}
 function mapMarkup(gs){
  const options=[...gs.values()].sort((a,b)=>a.name.localeCompare(b.name,"nl")).map(g=>'<option value="'+esc(g.key)+'" '+(g.key===selected?'selected':'')+'>'+esc(g.name)+' ('+g.tried+'/'+g.total+')</option>').join("");
  const paths=WORLD_MAP_DATA.map(([code,name,path])=>{
   const g=gs.get(code),active=g&&selected===code;
   return '<path class="qm-country '+status(g)+(active?' selected':'')+'" d="'+path+'" '+(g?'data-map-code="'+esc(code)+'" role="button" tabindex="0" aria-label="'+esc(text(g))+'" aria-pressed="'+Boolean(active)+'"':'aria-hidden="true"')+'><title>'+esc(g?text(g):name+' · Geen kazen in catalogus')+'</title></path>';
  }).join("");
  const dots=[...gs.values()].filter(g=>smallCodes.has(g.code)&&shapes.has(g.code)).map(g=>{
   const r=shapes.get(g.code);
   return '<circle class="qm-dot '+status(g)+(selected===g.code?' selected':'')+'" data-map-code="'+esc(g.code)+'" cx="'+r[3]+'" cy="'+r[4]+'" r="2.1" aria-hidden="true"><title>'+esc(text(g))+'</title></circle>';
  }).join("");
  return '<section class="quest-map card" id="quest-map"><div class="qm-heading"><div><h2>Wereldkaart</h2><p class="muted">Tik op een land om je verzameling en de regiokaart te bekijken.</p></div><span class="qm-total"><strong>'+[...gs.values()].filter(g=>g.tried>0).length+'</strong> / '+gs.size+' landen</span></div><div class="qm-toolbar"><div class="qm-presets" aria-label="Kaartweergave"><button type="button" data-map-view="world" class="qm-tool">Wereld</button><button type="button" data-map-view="europe" class="qm-tool">Europa</button></div><div class="qm-zoom" aria-label="Kaartzoom"><button type="button" data-map-view="out" class="qm-tool" aria-label="Uitzoomen">−</button><button type="button" data-map-view="in" class="qm-tool" aria-label="Inzoomen">+</button></div></div><div class="qm-frame"><svg id="quest-world-svg" viewBox="'+viewport.join(" ")+'" xmlns="http://www.w3.org/2000/svg" aria-label="Interactieve wereldkaart met kaasvoortgang" role="group"><g>'+paths+'</g><g>'+dots+'</g></svg></div><div class="qm-legend"><span><i class="available"></i>Nog te ontdekken</span><span><i class="started"></i>Geproefd</span><span><i class="complete"></i>Allemaal geproefd</span><span><i class="empty"></i>Geen kazen</span></div><div class="qm-select"><label for="quest-country-select">Kies een land</label><select id="quest-country-select"><option value="">Selecteer…</option>'+options+'</select></div><div id="quest-map-detail" class="qm-detail" aria-live="polite"></div><p class="qm-credit">Kaart: <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener noreferrer">Natural Earth</a> · Vereenvoudigde landsgrenzen</p></section>';
 }
 function markup(catalog,reviewed){return mapMarkup(groups(catalog,reviewed))}
 function detailMarkup(g){
  if(!g)return '<div class="qm-empty"><span aria-hidden="true">🧭</span><div><strong>Waar begint jouw volgende ontdekking?</strong><p>Kies een gekleurd land op de kaart of uit de lijst.</p></div></div>';
  const pct=Math.round(g.tried/g.total*100),left=g.total-g.tried,s=status(g);
  return '<div class="qm-detail-top"><div class="qm-name"><span class="qm-flag">'+flag(g.code)+'</span><div><h3>'+esc(g.name)+'</h3><span class="qm-status '+s+'">'+statusLabel(s)+'</span></div></div><div class="qm-fraction"><strong>'+g.tried+'/'+g.total+'</strong><span>kazen geproefd</span></div></div><div class="progress" role="progressbar" aria-label="Voortgang '+esc(g.name)+'" aria-valuenow="'+pct+'" aria-valuemin="0" aria-valuemax="100"><div style="width:'+pct+'%"></div></div><div class="qm-detail-note"><span>'+pct+'% verzameld</span><span>'+left+' nog te proeven</span></div><div class="qm-detail-actions"><button class="btn" type="button" data-map-open="all">Bekijk kazen</button>'+(left?'<button class="btn outline" type="button" data-map-open="untried">Nog te proeven</button>':'')+'<button class="btn secondary" type="button" data-map-region-jump>Regiokaart ↓</button></div>';
 }
 function clamp(view){
  const w=Math.min(WORLD[2],Math.max(58,view[2])),h=w*view[3]/view[2];
  return [Math.max(0,Math.min(WORLD[2]-w,view[0])),Math.max(0,Math.min(Math.max(0,WORLD[3]-h),view[1])),w,h];
 }
 function zoom(factor,center){
  const [x,y,w,h]=viewport,nw=Math.max(58,Math.min(WORLD[2],w*factor)),nh=h*nw/w,p=center||[x+w/2,y+h/2],rx=(p[0]-x)/w,ry=(p[1]-y)/h;
  viewport=nw>=WORLD[2]||nh>=WORLD[3]?[...WORLD]:clamp([p[0]-nw*rx,p[1]-nh*ry,nw,nh]);return viewport;
 }
 function mount(catalog,reviewed,onOpen){
  const host=document.querySelector("#quest-map");if(!host)return;
  const gs=groups(catalog,reviewed),svg=host.querySelector("svg"),drop=host.querySelector("select"),panel=host.querySelector("#quest-map-detail");
  if(!gs.has(selected))selected="";
  function updateView(){
   svg.setAttribute("viewBox",viewport.join(" "));
   host.querySelector('[data-map-view="out"]').disabled=viewport[2]>=WORLD[2];
   host.querySelector('[data-map-view="in"]').disabled=viewport[2]<=58.01;
   const near=(a,b)=>a.every((n,i)=>Math.abs(n-b[i])<0.1);
   for(const [key,v] of [["world",WORLD],["europe",EUROPE]]){
    const button=host.querySelector('[data-map-view="'+key+'"]'),active=near(viewport,v);
    button.classList.toggle("active",active);button.setAttribute("aria-pressed",String(active));
   }
   for(const dot of svg.querySelectorAll(".qm-dot"))dot.setAttribute("r",String(Math.max(0.7,viewport[2]/480)));
  }
  function updateSelection(key,focusMap=false){
   const next=gs.has(key)?key:"";if(next!==selected)regionSelected="";selected=next;drop.value=selected;
   for(const el of svg.querySelectorAll("[data-map-code]")){
    const on=el.dataset.mapCode===selected;el.classList.toggle("selected",on);
    if(el.getAttribute("role")==="button")el.setAttribute("aria-pressed",String(on));
   }
   panel.innerHTML=detailMarkup(gs.get(selected))+RegionMaps.markup(gs.get(selected),catalog,reviewed,regionSelected);
   if(focusMap&&shapes.has(selected)){
    const row=shapes.get(selected),w=Math.min(viewport[2],280),h=w*0.60;
    viewport=clamp([row[3]-w/2,row[4]-h/2,w,h]);updateView();
   }
  }
  function pickArea(id){
   const g=gs.get(selected),a=RegionMaps.area(id);
   if(!g||!a||a.code!==g.code)return;
   regionSelected=id;
   const section=host.querySelector("#quest-region-map");
   if(section)section.outerHTML=RegionMaps.markup(g,catalog,reviewed,regionSelected);
   else panel.innerHTML=detailMarkup(g)+RegionMaps.markup(g,catalog,reviewed,regionSelected);
  }
  host.addEventListener("click",e=>{
   const area=e.target.closest("[data-map-area]")?.dataset.mapArea;
   if(area){pickArea(area);host.querySelector('#quest-region-select')?.focus?.({preventScroll:true});return}
   const areaOpen=e.target.closest("[data-map-area-open]")?.dataset.mapAreaOpen;
   if(areaOpen&&gs.has(selected)&&RegionMaps.area(regionSelected)?.code===gs.get(selected).code){onOpen(gs.get(selected),areaOpen==="untried",{area:regionSelected});return}
   const catalogRegion=e.target.closest("[data-map-catalog]")?.dataset.mapCatalog;
   if(catalogRegion&&gs.has(selected)){onOpen(gs.get(selected),false,{region:catalogRegion});return}
   if(e.target.closest("[data-map-region-jump]")){host.querySelector("#quest-region-map")?.scrollIntoView?.({block:"start",behavior:"smooth"});return}
   if(e.target.closest("[data-map-close-region]")){updateSelection("");drop.focus?.();return}

   const mode=e.target.closest("[data-map-view]")?.dataset.mapView;
   if(mode){if(mode==="world")viewport=[...WORLD];else if(mode==="europe")viewport=[...EUROPE];else zoom(mode==="in"?0.70:1/0.70);updateView();return}
   const shape=e.target.closest("[data-map-code]");
   if(shape){if(!skipClick)updateSelection(shape.dataset.mapCode);skipClick=false;return}
   const open=e.target.closest("[data-map-open]")?.dataset.mapOpen;
   if(open&&gs.has(selected))onOpen(gs.get(selected),open==="untried");
  });
  svg.addEventListener("keydown",e=>{
   if((e.key==="Enter"||e.key===" ")&&e.target.dataset.mapCode){e.preventDefault();updateSelection(e.target.dataset.mapCode)}
  });
  drop.addEventListener("change",()=>updateSelection(drop.value,true));
  host.addEventListener("change",e=>{if(e.target.id!=="quest-region-select")return;if(e.target.value)pickArea(e.target.value);else{regionSelected="";updateSelection(selected)}host.querySelector("#quest-region-select")?.focus?.({preventScroll:true})});
  host.addEventListener("keydown",e=>{const area=e.target.dataset?.mapArea;if(area&&(e.key==="Enter"||e.key===" ")){e.preventDefault();pickArea(area);host.querySelector("#quest-region-select")?.focus?.({preventScroll:true})}});

  let drag=null;
  svg.addEventListener("pointerdown",e=>{
   if(e.button!==0||viewport[2]>=WORLD[2])return;
   skipClick=false;drag={id:e.pointerId,x:e.clientX,y:e.clientY,view:[...viewport],moved:false,scale:svg.getScreenCTM()?.a||1};
  });
  svg.addEventListener("pointermove",e=>{
   if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(!drag.moved&&Math.hypot(dx,dy)<5)return;
   if(!drag.moved){drag.moved=true;svg.setPointerCapture?.(e.pointerId)}
   viewport=clamp([drag.view[0]-dx/drag.scale,drag.view[1]-dy/drag.scale,drag.view[2],drag.view[3]]);updateView()
  });
  function end(e){if(!drag||drag.id!==e.pointerId)return;skipClick=drag.moved;drag=null;if(skipClick){setTimeout(()=>{skipClick=false},100)}}
  svg.addEventListener("pointerup",end);svg.addEventListener("pointercancel",end);
  updateView();updateSelection(selected);
 }
 return {markup,mount,groups,status,detailMarkup};
})();
