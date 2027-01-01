"use strict";
let customPhotoDraft=[],customPhotoId="",customPhotoBusy=false,customPhotoMessage="",customPhotoToken=0;
function allPhotoRecords(s=state()){return [...s.reviews,...s.custom]}
function beginCustomPhotos(c){customPhotoToken++;customPhotoId=c?.id||"";customPhotoDraft=ReviewPhotos.list(c).slice();customPhotoBusy=false;customPhotoMessage=""}
function cancelCustomPhotos(){beginCustomPhotos(null)}
function customPhotoMarkup(){
 const count=customPhotoDraft.length,remaining=ReviewPhotos.remaining(allPhotoRecords(),customPhotoId,customPhotoDraft),disabled=customPhotoBusy||count>=ReviewPhotos.MAX_COUNT||remaining<4000;
 return '<div class="rp-head"><strong>'+count+'/3 foto’s</strong><span>'+Math.round(remaining/ReviewPhotos.BUDGET*100)+'% fotoruimte vrij</span></div>'+
 (count?'<div class="rp-grid">'+customPhotoDraft.map((p,i)=>'<div class="rp-preview"><img src="'+esc(p)+'" alt="Kaasfoto '+(i+1)+'"><button type="button" class="rp-remove" data-custom-photo-remove="'+i+'" aria-label="Foto '+(i+1)+' verwijderen" '+(customPhotoBusy?"disabled":"")+'>×</button></div>').join("")+'</div>':'')+
 '<label class="rp-picker'+(disabled?" rp-disabled":"")+'" for="custom-photo-files">＋ '+(customPhotoBusy?"Foto verwerken…":"Foto kiezen")+'<input id="custom-photo-files" type="file" accept="image/*" multiple '+(disabled?"disabled":"")+'></label><p class="rp-note">Maximaal 3 foto’s: bijvoorbeeld de kaas, verpakking en het etiket. De eerste is de hoofdfoto. Foto’s worden verkleind en blijven privé op dit apparaat.</p><p class="rp-message" role="status">'+esc(customPhotoMessage)+'</p>';
}
function customPhotoField(){return '<section class="rp-field"><h3>Kaasfoto’s <span class="muted">(optioneel)</span></h3><div id="custom-photo-draft">'+customPhotoMarkup()+'</div></section>'}
function refreshCustomPhotos(){
 const host=document.querySelector("#custom-photo-draft");if(host)host.innerHTML=customPhotoMarkup();
 for(const selector of ["#add-form button[type=submit]","#custom-photo-form button[type=submit]"]){const button=document.querySelector(selector);if(button)button.disabled=customPhotoBusy}
}
async function addCustomPhotos(files){
 if(customPhotoBusy||!files?.length)return;
 const token=customPhotoToken,capacity=ReviewPhotos.MAX_COUNT-customPhotoDraft.length;let msg=files.length>capacity?"Maximaal 3 foto's per kaas.":"";
 customPhotoBusy=true;customPhotoMessage="";refreshCustomPhotos();
 try{
  for(const file of Array.from(files).slice(0,capacity)){
   try{const p=await ReviewPhotos.compress(file);if(token!==customPhotoToken)return;
    if(p.length>ReviewPhotos.remaining(allPhotoRecords(),customPhotoId,customPhotoDraft)){msg="De gezamenlijke fotoruimte is vol. Verwijder eerst een foto.";break}
    customPhotoDraft.push(p);
   }catch(e){if(token!==customPhotoToken)return;msg=e.message||"Foto kon niet worden verwerkt."}
  }
 }finally{if(token===customPhotoToken){customPhotoBusy=false;customPhotoMessage=msg||"Foto’s klaar om op te slaan.";refreshCustomPhotos()}}
}
function removeCustomPhoto(index){if(customPhotoBusy||!Number.isInteger(index)||index<0||index>=customPhotoDraft.length)return;customPhotoDraft.splice(index,1);refreshCustomPhotos()}
function customPhotoGallery(c){
 if(!state().custom.some(x=>x.id===c.id))return "";
 const photos=ReviewPhotos.list(c);
 return '<section class="rp-cheese"><h3>Mijn kaasfoto’s ('+photos.length+')</h3>'+(photos.length?'<div class="rp-gallery">'+photos.map((p,i)=>'<a href="'+esc(p)+'" download="CurdQuest-kaasfoto-'+(i+1)+'.jpg"><img loading="lazy" src="'+esc(p)+'" alt="Kaasfoto '+(i+1)+'"></a>').join("")+'</div>':'')+'<button class="btn small secondary" data-custom-photo-edit="'+esc(c.id)+'">Foto’s beheren</button></section>';
}
function customPhotoEdit(id){
 const c=state().custom.find(x=>x.id===id);if(!c)return;
 beginCustomPhotos(c);show(heading("Kaasfoto’s beheren",c.name)+'<form id="custom-photo-form">'+customPhotoField()+'<button class="btn" type="submit">Foto’s opslaan</button></form>');
}
function saveCustomPhotos(){
 if(customPhotoBusy){toast("Wacht even totdat de foto’s zijn verwerkt.");return false}
 const c=state().custom.find(x=>x.id===customPhotoId);if(!c)return false;
 const nextCustom=state().custom.map(x=>x.id===c.id?{...x,photos:customPhotoDraft.slice()}:x);
 if(!ReviewPhotos.validate([...state().reviews,...nextCustom])){toast("De fotoruimte is vol.");return false}
 if(!Storage.commit({...state(),custom:nextCustom})){toast("Opslaan mislukt. De oude foto’s blijven bewaard.");return false}
 toast("Kaasfoto’s opgeslagen");render();details(c.id);return true;
}
