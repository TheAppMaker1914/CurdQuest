"use strict";
let blindDraft={title:"",chosen:[],query:"",country:"",shuffle:false,mode:"open"};
let activeBlindId="";
const blindSessions=()=>Array.isArray(state().blindSessions)?state().blindSessions:[];
const blindSession=()=>blindSessions().find(s=>s.id===activeBlindId);
function blindTeaser(){
 return '<section class="card blind-teaser"><div class="blind-teaser-icon" aria-hidden="true">🧀</div><div class="grow"><h2>Kaasplankje</h2><p class="muted">Stel je eigen kaasplankje samen, proef en ontdek je favoriet – gewoon of blind.</p></div><button class="btn secondary" data-go="blind">Open →</button></section>';
}
const blindStatus=s=>({setup:"Voorbereiden",tasting:"Bezig met proeven",ready:BlindTasting.mode(s)==="blind"?"Klaar voor onthulling":"Klaar voor uitslag",revealed:"Afgerond"}[s.status]||"Onbekend");
function blindPage(){
 const sessions=blindSessions().slice().sort((a,b)=>b.created-a.created);
 return '<section class="blind-hero"><div><p class="eyebrow">CurdQuest</p><h1>Kaasplankje</h1><p>Proef verschillende kazen en ontdek welke jouw favoriet is.</p><button class="btn" data-action="blind-new" '+(sessions.length>=BlindTasting.MAX_SESSIONS?"disabled":"")+'>Kaasplankje samenstellen</button></div><span class="blind-hero-icon" aria-hidden="true">🧀</span></section><div class="card blind-instructions"><h2>Hoe werkt het?</h2><ol><li>Kies 2 tot 12 verschillende kazen.</li><li>Kies gewoon proeven (namen zichtbaar) of blind proeven (iemand anders legt de kazen klaar met lettercodes).</li><li>Proef iedere kaas en geef een beoordeling.</li><li>Bekijk de uitslag en bewaar desgewenst je beoordelingen in je paspoort.</li></ol><p class="muted">Eén proever per sessie; herhaal de sessie voor meerdere personen. Alles blijft op dit apparaat.</p></div><div class="section-head"><h2>Mijn kaasplankjes</h2><span class="chip">'+sessions.length+'/'+BlindTasting.MAX_SESSIONS+'</span></div><div class="blind-sessions">'+(sessions.length?sessions.map(s=>'<article class="card blind-session-row"><div class="grow"><h3>'+esc(s.title)+'</h3><span class="muted">'+(BlindTasting.mode(s)==='blind'?'Blind':'Gewoon')+' · '+esc(blindStatus(s))+' · '+BlindTasting.progress(s)+'/'+s.samples.length+' beoordeeld</span></div><button class="btn small" data-blind-open="'+esc(s.id)+'">'+(s.status==="revealed"?"Uitslag":"Openen")+'</button><button class="btn small outline" data-blind-delete="'+esc(s.id)+'" aria-label="Kaasplankje verwijderen">×</button></article>').join(""):'<p class="muted">Je hebt nog geen kaasplankjes opgeslagen.</p>')+'</div>';
}
function blindBuildPage(){
 return '<button class="link blind-back" data-go="blind">← Mijn kaasplankjes</button><h1>Kaasplankje samenstellen</h1><div class="card blind-builder"><label for="blind-mode">Hoe wil je proeven?</label><select id="blind-mode"><option value="open" '+(blindDraft.mode==="open"?"selected":"")+'>Gewone proeverij</option><option value="blind" '+(blindDraft.mode==="blind"?"selected":"")+'>Blinde proeverij</option></select><p class="muted blind-note">'+(blindDraft.mode==="blind"?"Laat de organisator de kazen selecteren en klaarleggen. De namen worden verborgen tijdens het proeven.":"Kies zelf de kazen. Je ziet steeds welke kaas je beoordeelt.")+'</p><label for="blind-title">Naam van het kaasplankje (optioneel)</label><input id="blind-title" maxlength="80" placeholder="Bijv. Franse kaasavond" value="'+esc(blindDraft.title)+'"><label class="blind-check"><input type="checkbox" id="blind-shuffle" '+(blindDraft.shuffle?"checked":"")+'> Willekeurige volgorde</label><h3>Gekozen kazen <span id="blind-count" class="chip gold"></span></h3><div id="blind-chosen"></div><div class="filters blind-filters"><input id="blind-query" type="search" aria-label="Zoek een kaas" placeholder="Zoek op naam of streek…" value="'+esc(blindDraft.query)+'"><select id="blind-country" aria-label="Land">'+opts(all().map(c=>c.country),blindDraft.country,"Alle landen")+'</select></div><div id="blind-choices" class="blind-choices"></div><p class="muted blind-note">Kies tussen '+BlindTasting.MIN+' en '+BlindTasting.MAX+' verschillende kazen. </p><button type="button" class="btn" data-action="blind-prepare" id="blind-prepare">Voorbereiding tonen →</button></div>';
}
function blindBuildResults(){
 const chosen=blindDraft.chosen, q=normalize(blindDraft.query);
 const matches=all().filter(c=>!chosen.includes(c.id)&&(!blindDraft.country||c.country===blindDraft.country)&&(!q||normalize(c.name+" "+c.region+" "+c.country).includes(q))).sort((a,b)=>a.name.localeCompare(b.name,"nl"));
 document.querySelector("#blind-count").textContent=chosen.length+"/"+BlindTasting.MAX;
 document.querySelector("#blind-chosen").innerHTML=chosen.length?chosen.map(id=>'<div class="blind-choice chosen"><span class="grow">'+esc(cheese(id)?.name||"Onbekende kaas")+'</span><button class="btn small outline" data-blind-remove="'+esc(id)+'" aria-label="Kaas verwijderen">Verwijder</button></div>').join(""):'<p class="muted blind-note">Nog geen kazen geselecteerd.</p>';
 document.querySelector("#blind-choices").innerHTML=matches.slice(0,35).map(c=>'<div class="blind-choice"><div class="grow"><strong>'+esc(c.name)+'</strong><small>'+esc(c.country)+' · '+esc(c.type)+'</small></div><button class="btn small secondary" data-blind-add="'+esc(c.id)+'" '+(chosen.length>=BlindTasting.MAX?"disabled":"")+'>＋ Voeg toe</button></div>').join("")+(matches.length>35?'<p class="blind-note muted">Gebruik de zoekfunctie of landfilter voor meer resultaten.</p>':!matches.length?'<p class="muted blind-note">Geen passende kazen.</p>':'');
 document.querySelector("#blind-prepare").disabled=chosen.length<BlindTasting.MIN;
}
function blindSessionPage(){
 const s=blindSession();if(!s)return blindPage();
 const isBlind=BlindTasting.mode(s)==="blind";
 const back='<button class="link blind-back" data-go="blind">← Mijn kaasplankjes</button>';
 if(s.status==="setup")return back+'<h1>'+esc(s.title)+'</h1><div class="card blind-setup"><h2>'+(isBlind?"Geheime voorbereidingslijst":"Jouw kaasplankje")+'</h2><p>'+(isBlind?"Organisator: leg de kazen klaar met onderstaande lettercodes. Verwijder zichtbare verpakkingen en geef het apparaat daarna door.":"Leg de kazen klaar in deze volgorde. Je ziet tijdens het proeven de naam van iedere kaas.")+'</p><div class="blind-list">'+s.samples.map(a=>'<div class="blind-code-row"><span class="blind-code">'+a.code+'</span><div class="grow"><strong>'+esc(cheese(a.cheeseId)?.name||"Onbekende kaas")+'</strong><small>'+esc(cheese(a.cheeseId)?.country||"")+'</small></div></div>').join("")+'</div><p class="blind-note muted">'+(isBlind?"Na starten worden de namen verborgen totdat alle beoordelingen zijn ingevuld.":"Beoordeel de kazen één voor één.")+'</p><button class="btn" data-action="blind-start">'+(isBlind?"Verberg namen en begin":"Begin met proeven")+' →</button></div>';
 if(s.status==="tasting"){
  const n=BlindTasting.progress(s),a=BlindTasting.next(s);
  return back+'<h1>'+esc(s.title)+'</h1><div class="blind-progress"><div class="row-between"><strong>Proef '+(n+1)+' van '+s.samples.length+'</strong><span>'+n+' beoordeeld</span></div><div class="progress" role="progressbar" aria-valuenow="'+n+'" aria-valuemax="'+s.samples.length+'" aria-valuemin="0"><div style="width:'+(n/s.samples.length*100)+'%"></div></div><div class="blind-steps">'+s.samples.map((x,i)=>'<span class="'+(i<n?"done":i===n?"current":"")+'">'+x.code+'</span>').join("")+'</div></div><section class="card blind-sample"><span class="blind-sample-code">'+a.code+'</span><h2>'+(isBlind?'Proef kaas '+a.code:esc(cheese(a.cheeseId)?.name||"Onbekende kaas"))+'</h2>' +(!isBlind&&cheese(a.cheeseId)?cheeseVisual(cheese(a.cheeseId),true):'')+'<p class="muted">Welke smaken herken je?</p><form id="blind-score-form" data-code="'+a.code+'"><label for="blind-rating">Beoordeling: <output id="blind-rating-out">3.0</output>/5</label><input id="blind-rating" name="rating" type="range" min="0.5" max="5" step="0.5" value="3"><label for="blind-notes">Proefnotities (optioneel)</label><textarea name="notes" id="blind-notes" maxlength="800" placeholder="Smaak, geur, structuur…"></textarea>'+(isBlind?'<label for="blind-guess">Welke kaas denk je dat het is? (optioneel)</label><input name="guess" id="blind-guess" maxlength="100" placeholder="Jouw gok">':'')+'<button class="btn" type="submit">'+(n===s.samples.length-1?"Laatste score opslaan":"Score opslaan · volgende kaas →")+'</button></form></section>';
 }
 if(s.status==="ready")return back+'<section class="card blind-finish"><span class="blind-finish-icon" aria-hidden="true">🎉</span><h1>Alle kazen geproefd!</h1><p>Je hebt '+s.samples.length+' scores opgeslagen. '+(isBlind?"Klaar om de namen en je favoriet te ontdekken?":"Bekijk welke kaas jouw favoriet is.")+'</p><div class="blind-steps">'+s.samples.map(a=>'<span class="done">'+a.code+'</span>').join("")+'</div><button class="btn" data-action="blind-reveal">'+(isBlind?"Onthul de kazen":"Bekijk de uitslag")+'</button></section>';
 const ranked=BlindTasting.rank(s),best=ranked[0].rating,top=ranked.filter(a=>a.rating===best);
 const saved=s.samples.filter(a=>a.reviewId!==null).length;
 return back+'<h1>Uitslag · '+esc(s.title)+'</h1><section class="blind-result-hero"><div><p class="eyebrow">'+(top.length===1?"Jouw favoriet":"Gedeelde favorieten")+'</p><h2>'+top.map(a=>esc(cheese(a.cheeseId)?.name||"Onbekende kaas")).join(" &amp; ")+'</h2><strong>★ '+best.toFixed(1)+'/5</strong></div><span aria-hidden="true">🏆</span></section><div class="section-head"><h2>Ranglijst</h2><span class="chip">'+s.samples.length+' kazen</span></div><div class="blind-results">'+ranked.map(a=>{const c=cheese(a.cheeseId),photo=c&&photoOf(c),reviewExists=state().reviews.some(r=>r.id===a.reviewId);return '<article class="card blind-result-card"><div class="blind-result-top"><span class="blind-code">'+a.code+'</span>'+(photo?'<img loading="lazy" src="'+esc(photo.path)+'" alt="">':'<span class="blind-photo-placeholder" aria-hidden="true">🧀</span>')+'<div class="grow"><h3>'+esc(c?.name||"Onbekende kaas")+'</h3><small>'+esc(c?.country||"")+'</small></div><strong class="stars">★ '+a.rating.toFixed(1)+'</strong></div>'+(a.guess?'<p><strong>Jouw gok:</strong> '+esc(a.guess)+'</p>':'')+(a.notes?'<p class="blind-notes">'+esc(a.notes)+'</p>':'')+'<div class="actions"><button class="btn small outline" data-enc-cheese="'+esc(a.cheeseId)+'">Bekijk kaas</button>'+(a.reviewId!==null?'<span class="chip">'+(reviewExists?"In proefdagboek":"Eerder toegevoegd (verwijderd)")+'</span>':'<button class="btn small secondary" data-blind-transfer="'+a.code+'">Bewaar beoordeling</button>')+'</div></article>'}).join("")+'</div><div class="card blind-save-all"><h3>Bewaar je resultaten</h3><p class="muted">Beoordelingen van je kaasplankje tellen pas mee voor je kaaspaspoort, XP en missies nadat je de beoordelingen toevoegt. '+saved+' van '+s.samples.length+' eerder toegevoegd.</p><button class="btn" data-action="blind-transfer-all" '+(saved===s.samples.length?"disabled":"")+'>Bewaar alle overige beoordelingen</button></div>';
}
function blindCommit(sessions,reviews=state().reviews){
 if(!BlindTasting.validate(sessions,all(),reviews)){toast("De proeverij bevat ongeldige gegevens.");return false}
 if(!Storage.commit({...state(),blindSessions:sessions,reviews})){toast("Onvoldoende of geblokkeerde browseropslag. Je laatste wijziging is niet opgeslagen.");return false}
 return true;
}
function blindUpdate(s){return !!s&&blindCommit(blindSessions().map(x=>x.id===s.id?s:x))}
function blindHandleClick(d){
 if(d.blindOpen!==undefined){if(blindSessions().some(s=>s.id===d.blindOpen)){activeBlindId=d.blindOpen;go("blind-session")}return true}
 if(d.blindDelete!==undefined){if(blindSessions().some(s=>s.id===d.blindDelete)&&confirm("Dit kaasplankje verwijderen? Beoordelingen die al in je proefdagboek staan, blijven bestaan.")){if(blindCommit(blindSessions().filter(s=>s.id!==d.blindDelete)))go("blind")}return true}
 if(d.blindAdd!==undefined){if(page==="blind-build"&&cheese(d.blindAdd)&&!blindDraft.chosen.includes(d.blindAdd)&&blindDraft.chosen.length<BlindTasting.MAX){blindDraft.chosen.push(d.blindAdd);blindBuildResults()}return true}
 if(d.blindRemove!==undefined){blindDraft.chosen=blindDraft.chosen.filter(id=>id!==d.blindRemove);blindBuildResults();return true}
 if(d.action==="blind-new"){if(blindSessions().length>=BlindTasting.MAX_SESSIONS){toast("Verwijder eerst een oud kaasplankje.");return true}blindDraft={title:"",chosen:[],query:"",country:"",shuffle:false,mode:"open"};go("blind-build");return true}
 if(d.action==="blind-prepare"){if(blindSessions().length>=BlindTasting.MAX_SESSIONS)return true;const s=BlindTasting.create(blindDraft.title,blindDraft.chosen,id,Math.random,blindDraft.shuffle,Date.now(),blindDraft.mode);if(s&&blindCommit([...blindSessions(),s])){activeBlindId=s.id;go("blind-session")}return true}
 if(d.action==="blind-start"){const s=blindSession();if(s&&blindUpdate(BlindTasting.start(s)))go("blind-session");return true}
 if(d.action==="blind-reveal"){const s=blindSession();if(s&&blindUpdate(BlindTasting.reveal(s)))go("blind-session");return true}
 if(d.action==="blind-transfer-all"||d.blindTransfer!==undefined){
  const s=blindSession();if(!s)return true;
  const before=progression(),oldStamps=routesProgress().filter(r=>r.complete).length;
  const result=BlindTasting.transfer(s,d.blindTransfer!==undefined?[d.blindTransfer]:s.samples.map(a=>a.code),id,Date.now(),new Date(s.created).toLocaleDateString("nl-NL"));
  if(!result||!result.reviews.length)return true;
  if(blindCommit(blindSessions().map(x=>x.id===s.id?result.session:x),[...state().reviews,...result.reviews])){render();toast(progressMessage(before,progression())+(routesProgress().filter(r=>r.complete).length>oldStamps?" · Nieuwe kaasstempel!":""))}
  return true;
 }
 return false;
}
function blindHandleInput(el){
 if(el.id==="blind-title"){blindDraft.title=el.value;return true}
 if(el.id==="blind-query"){blindDraft.query=el.value;blindBuildResults();return true}
 if(el.id==="blind-rating"){document.querySelector("#blind-rating-out").value=Number(el.value).toFixed(1);return true}
 return false;
}
function blindHandleChange(el){
 if(el.id==="blind-mode"&&["blind","open"].includes(el.value)){blindDraft.mode=el.value;render();return true}
 if(el.id==="blind-country"){blindDraft.country=el.value;blindBuildResults();return true}
 if(el.id==="blind-shuffle"){blindDraft.shuffle=el.checked;return true}
 return false;
}
function blindHandleSubmit(f,fd){
 if(f.id!=="blind-score-form")return false;
 const s=blindSession(),next=s&&BlindTasting.record(s,f.dataset.code,Number(fd.get("rating")),fd.get("notes"),fd.get("guess"));
 if(next&&blindUpdate(next))go("blind-session");
 else if(!next)toast("Deze beoordeling kon niet worden opgeslagen.");
 return true;
}
