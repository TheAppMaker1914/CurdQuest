"use strict";
let scanStream=null,scanToken=0,scanTimer=null,scanCode="",scanTarget="",linkCode="",linkPrevious="",linkQuery="";
function barcodeLinks(){return Barcodes.list(state())}
function stopBarcodeCamera(){
 scanToken++;clearTimeout(scanTimer);scanTimer=null;
 if(scanStream){scanStream.getTracks().forEach(t=>t.stop());scanStream=null}
 const video=document.querySelector("#barcode-video");if(video)video.srcObject=null;
}
function barcodeStatus(message){const el=document.querySelector("#barcode-camera-status");if(el)el.textContent=message}
function barcodeTeaser(){return '<section class="card scan-teaser"><div class="grow"><h2>Barcodescanner</h2><p class="muted">Vind een kaas via de verpakking.</p></div><button class="btn secondary" data-action="scan-open">Scan barcode</button></section>'}
function barcodeDetail(c){
 const links=barcodeLinks().filter(x=>x.cheeseId===c.id);
 return '<section class="card barcode-detail"><div class="row-between"><h3>Barcodes</h3><span class="chip">Lokaal</span></div>'+(links.length?links.map(x=>'<div class="barcode-row"><strong>'+esc(x.code)+'</strong><button class="btn outline small" data-barcode-move="'+esc(x.code)+'">Andere kaas</button><button class="btn outline small" data-barcode-remove="'+esc(x.code)+'" aria-label="Barcode verwijderen">×</button></div>').join(""):'<p class="muted">Nog geen lokale barcodes gekoppeld.</p>')+'<button class="btn small secondary" data-scan-target="'+esc(c.id)+'">＋ Barcode koppelen</button></section>';
}
function scannerForm(target="",prefill=""){
 scanTarget=target;scanCode=prefill;
 show(heading(target?"Barcode koppelen":"Barcodescanner",target?cheese(target)?.name||"":"Scan of typ de barcode van een verpakking.")+
 '<div class="scan-camera"><video id="barcode-video" playsinline muted autoplay hidden></video><button class="btn secondary" data-action="scan-start">📷 Camera openen</button><button class="btn outline" data-action="scan-stop">Camera stoppen</button><p id="barcode-camera-status" class="muted" role="status">Richt de camera op de volledige streepjescode, met de strepen rechtop.</p></div><form id="barcode-form"><label>Barcode<input id="barcode-value" name="barcode" inputmode="numeric" autocomplete="off" maxlength="24" placeholder="8, 12 of 13 cijfers" value="'+esc(prefill)+'" required></label><p class="muted">EAN-8, EAN-13 of UPC-A. Werkt ook zonder camera of internet.</p><button class="btn" type="submit">'+(target?"Koppel barcode":"Zoek kaas")+'</button></form><p class="muted">Barcodes worden alleen op dit apparaat gekoppeld. Er is nog geen externe productdatabase.</p>');
}
async function startBarcodeCamera(){
 stopBarcodeCamera();const token=scanToken;
 const video=document.querySelector("#barcode-video");if(!video)return;
 if(!globalThis.navigator?.mediaDevices?.getUserMedia){barcodeStatus("Camera niet beschikbaar. Gebruik HTTPS of typ de barcode.");return}
 barcodeStatus("Wachten op cameratoegang…");
 try{
  const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:1280},height:{ideal:720}},audio:false});
  if(token!==scanToken){stream.getTracks().forEach(t=>t.stop());return}
  scanStream=stream;video.srcObject=stream;video.hidden=false;await video.play();
  if(token!==scanToken)return;
  let detector=null;
  try{if(globalThis.BarcodeDetector){const supported=await BarcodeDetector.getSupportedFormats();const formats=["ean_8","ean_13","upc_a"].filter(f=>supported.includes(f));if(formats.length)detector=new BarcodeDetector({formats})}}catch{}
  if(token!==scanToken)return;
  const canvas=document.createElement("canvas"),ctx=canvas.getContext("2d",{willReadFrequently:true});
  if(!detector&&!ctx){stopBarcodeCamera();barcodeStatus("Scannen niet beschikbaar. Typ de barcode.");return}
  barcodeStatus("Houd de barcode recht en stabiel in beeld.");
  let last="",hits=0;
  async function tick(){
   if(token!==scanToken)return;
   try{
    let code="";
    if(video.readyState>=2&&video.videoWidth&&video.videoHeight){
     if(detector){try{const results=await detector.detect(video);const good=results.filter(x=>Barcodes.valid(x.rawValue));if(good.length===1)code=Barcodes.clean(good[0].rawValue)}catch{detector=null}}
     if(token!==scanToken)return;
     if(!code&&ctx){
      const scale=Math.min(1,1100/video.videoWidth);canvas.width=Math.round(video.videoWidth*scale);canvas.height=Math.round(video.videoHeight*scale);
      ctx.drawImage(video,0,0,canvas.width,canvas.height);code=Barcodes.scanImage(ctx.getImageData(0,0,canvas.width,canvas.height));
     }
    }
    if(code&&Barcodes.key(code)===Barcodes.key(last))hits++;else {last=code;hits=code?1:0}
    if(hits>=2){stopBarcodeCamera();video.hidden=true;const el=document.querySelector("#barcode-value");if(el)el.value=code;barcodeStatus("Barcode gelezen. Controleer het nummer en bevestig hieronder.");return}
   }catch{if(token!==scanToken)return;stopBarcodeCamera();barcodeStatus("Scannen is mislukt. Typ de barcode handmatig.");return}
   if(token===scanToken)scanTimer=setTimeout(tick,220);
  }
  tick();
 }catch{if(token===scanToken){stopBarcodeCamera();video.hidden=true;barcodeStatus("Geen toegang tot de camera. Geef toestemming of typ de barcode handmatig.")}}
}
function saveBarcodeLink(code,cheeseId,replace=false){
 const next=Barcodes.link(barcodeLinks(),code,cheeseId,all(),replace);
 if(!next){toast("Barcode kan niet worden gekoppeld. Controleer het nummer of de bestaande koppeling.");return false}
 if(!Storage.commit({...state(),barcodeLinks:next})){toast("Opslaan mislukt. De oude koppeling blijft behouden.");return false}
 toast("Barcode lokaal gekoppeld");render();details(cheeseId);return true;
}
function barcodeSubmit(code){
 code=Barcodes.clean(code);
 if(!Barcodes.valid(code)){toast("Ongeldige barcode. Controleer het aantal cijfers en het controlecijfer.");return false}
 const old=Barcodes.lookup(barcodeLinks(),code);
 if(scanTarget){
  if(old&&old.cheeseId!==scanTarget){toast("Deze barcode is al aan een andere kaas gekoppeld. Open die kaas om de koppeling te wijzigen.");return false}
  return saveBarcodeLink(code,scanTarget);
 }
 if(old){details(old.cheeseId);return true}
 barcodeChoose(code);return true;
}
function barcodeChoose(code,previous=""){
 linkCode=code;linkPrevious=previous;linkQuery="";
 show(heading(previous?"Barcode opnieuw koppelen":"Barcode nog niet bekend",code)+
 '<p class="muted">'+(previous?"Kies de juiste kaas. De oude koppeling wordt pas na bevestiging gewijzigd.":"Kies een bestaande kaas, of voeg een eigen kaas toe. Controleer altijd de verpakking.")+'</p><label for="barcode-query">Zoek in de catalogus</label><input id="barcode-query" type="search" placeholder="Naam, producent of land"><div id="barcode-matches"></div>'+(!previous?'<button class="btn secondary" data-action="barcode-new-cheese">＋ Eigen kaas toevoegen met barcode</button>':'')+'<button class="btn outline" data-action="scan-open">Andere barcode zoeken</button>');
 barcodeMatches();
}
function barcodeMatches(){
 const q=normalize(linkQuery.trim()),matches=all().filter(c=>normalize([c.name,c.country,c.region,c.producer].join(" ")).includes(q)).sort((a,b)=>a.name.localeCompare(b.name,"nl"));
 document.querySelector("#barcode-matches").innerHTML=matches.slice(0,20).map(c=>'<div class="custom-match"><div class="grow"><strong>'+esc(c.name)+'</strong><small>'+esc(c.country)+' · '+esc(c.producer||c.region||"")+'</small></div><button class="btn small secondary" data-barcode-choose="'+esc(c.id)+'">'+(linkPrevious===c.id?"Behouden":"Koppel")+'</button></div>').join("")+(matches.length>20?'<p class="muted">Typ een zoekterm voor meer gerichte resultaten.</p>':!matches.length?'<p class="muted">Geen passende kaas gevonden.</p>':'');
}
function barcodeHandleClick(d){
 if(d.action==="scan-open"){scannerForm();return true}
 if(d.scanTarget!==undefined){if(cheese(d.scanTarget))scannerForm(d.scanTarget);return true}
 if(d.action==="scan-start"){startBarcodeCamera();return true}
 if(d.action==="scan-stop"){stopBarcodeCamera();const video=document.querySelector("#barcode-video");if(video)video.hidden=true;barcodeStatus("Camera gestopt. Je kunt de barcode ook typen.");return true}
 if(d.barcodeChoose!==undefined){const c=cheese(d.barcodeChoose);if(c&&(!linkPrevious||linkPrevious===c.id||confirm("Barcode naar "+c.name+" verplaatsen?")))saveBarcodeLink(linkCode,c.id,!!linkPrevious);return true}
 if(d.barcodeMove!==undefined){const old=Barcodes.lookup(barcodeLinks(),d.barcodeMove);if(old)barcodeChoose(old.code,old.cheeseId);return true}
 if(d.barcodeRemove!==undefined){const old=Barcodes.lookup(barcodeLinks(),d.barcodeRemove);if(old&&confirm("Deze lokale barcodekoppeling verwijderen?")){if(Storage.commit({...state(),barcodeLinks:barcodeLinks().filter(x=>Barcodes.key(x.code)!==Barcodes.key(old.code))})){toast("Barcode verwijderd");render();details(old.cheeseId)}else toast("Opslaan mislukt.")}return true}
 if(d.action==="barcode-new-cheese"){addForm(linkCode);return true}
 return false;
}
function barcodeHandleInput(el){if(el.id==="barcode-query"){linkQuery=el.value;barcodeMatches();return true}return false}
