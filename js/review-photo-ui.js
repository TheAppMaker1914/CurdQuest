"use strict";
let reviewPhotoDraft=[],reviewPhotoId="",reviewPhotoBusy=false,reviewPhotoMessage="",reviewPhotoToken=0;
function beginReviewPhotos(r){reviewPhotoToken++;reviewPhotoId=r?.id||"";reviewPhotoDraft=ReviewPhotos.list(r).slice();reviewPhotoBusy=false;reviewPhotoMessage=""}
function cancelReviewPhotos(){reviewPhotoToken++;reviewPhotoDraft=[];reviewPhotoId="";reviewPhotoBusy=false;reviewPhotoMessage=""}
function photoDraftMarkup(){
 const count=reviewPhotoDraft.length,remaining=ReviewPhotos.remaining(allPhotoRecords(),reviewPhotoId,reviewPhotoDraft);
 return '<div class="rp-head"><strong>'+count+'/'+ReviewPhotos.MAX_COUNT+' foto’s</strong><span>'+Math.round(remaining/ReviewPhotos.BUDGET*100)+'% fotoruimte vrij</span></div>'+
 (count?'<div class="rp-grid">'+reviewPhotoDraft.map((p,i)=>'<div class="rp-preview"><img src="'+esc(p)+'" alt="Persoonlijke foto '+(i+1)+'"><button type="button" class="rp-remove" data-review-photo-remove="'+i+'" aria-label="Foto '+(i+1)+' verwijderen" '+(reviewPhotoBusy?"disabled":"")+'>×</button></div>').join("")+'</div>':'')+
 '<label class="rp-picker'+(reviewPhotoBusy||count>=ReviewPhotos.MAX_COUNT||remaining<4000?" rp-disabled":"")+'" for="review-photo-files"><span aria-hidden="true">＋</span> '+(reviewPhotoBusy?"Foto verwerken…":"Foto kiezen")+'<input id="review-photo-files" type="file" accept="image/*" multiple '+(reviewPhotoBusy||count>=ReviewPhotos.MAX_COUNT||remaining<4000?"disabled":"")+'></label>'+
 '<p class="rp-note">Maximaal 3 foto’s per proefmoment. De app verkleint de foto’s en bewaart ze alleen in deze browser.</p><p id="rp-message" class="rp-message" role="status">'+esc(reviewPhotoMessage)+'</p>';
}
function reviewPhotoField(){return '<section class="rp-field"><h3>Mijn foto’s <span class="muted">(optioneel)</span></h3><div id="review-photo-draft">'+photoDraftMarkup()+'</div></section>'}
function refreshReviewPhotos(){
 const host=document.querySelector("#review-photo-draft");if(host)host.innerHTML=photoDraftMarkup();
 const submit=document.querySelector("#review-form button[type=submit]");if(submit)submit.disabled=reviewPhotoBusy;
}
async function addReviewPhotos(files){
 if(reviewPhotoBusy||!files?.length)return;
 const token=reviewPhotoToken,capacity=ReviewPhotos.MAX_COUNT-reviewPhotoDraft.length;
 reviewPhotoBusy=true;reviewPhotoMessage="";refreshReviewPhotos();
 let message=files.length>capacity?"Er is plaats voor maximaal "+ReviewPhotos.MAX_COUNT+" foto’s per proefmoment.":"";
 try{
  for(const file of Array.from(files).slice(0,capacity)){
   try{
    const p=await ReviewPhotos.compress(file);
    if(token!==reviewPhotoToken)return;
    if(p.length>ReviewPhotos.remaining(allPhotoRecords(),reviewPhotoId,reviewPhotoDraft)){message="De lokale fotoruimte is bijna vol. Verwijder eerst een oude foto.";break}
    reviewPhotoDraft.push(p);
   }catch(error){if(token!==reviewPhotoToken)return;message=error.message||"Foto kon niet worden verwerkt."}
  }
 }finally{if(token===reviewPhotoToken){reviewPhotoBusy=false;reviewPhotoMessage=message||"Foto’s klaar om op te slaan.";refreshReviewPhotos()}}
}
function removeReviewPhoto(index){
 if(reviewPhotoBusy||!Number.isInteger(index)||index<0||index>=reviewPhotoDraft.length)return;
 reviewPhotoDraft.splice(index,1);reviewPhotoMessage="Foto verwijderd uit deze beoordeling.";refreshReviewPhotos()
}
function personalReviewPhotos(r){
 const photos=ReviewPhotos.list(r);return photos.length?'<div class="rp-gallery" aria-label="Persoonlijke proefmomentfoto’s">'+photos.map((p,i)=>'<a href="'+esc(p)+'" download="CurdQuest-foto-'+(i+1)+'.jpg" aria-label="Persoonlijke foto '+(i+1)+' downloaden"><img loading="lazy" src="'+esc(p)+'" alt="Mijn foto '+(i+1)+'"></a>').join("")+'</div>':'';
}
function cheesePersonalPhotos(c){
 const reviews=recent().filter(r=>r.cheeseId===c.id&&ReviewPhotos.list(r).length);
 return reviews.length?'<details class="rp-cheese"><summary>Mijn foto’s ('+ReviewPhotos.count(reviews)+')</summary>'+reviews.map(r=>'<div class="rp-cheese-review"><span class="muted">'+esc(r.date)+'</span>'+personalReviewPhotos(r)+'</div>').join("")+'</details>':'';
}
function photoStorageInfo(){
 const count=ReviewPhotos.count(allPhotoRecords()),usage=ReviewPhotos.used(allPhotoRecords()),percentage=Math.round(100*usage/ReviewPhotos.BUDGET);
 return '<div class="rp-storage"><div class="row-between"><strong>Persoonlijke foto-opslag</strong><span>'+count+' foto’s · '+percentage+'%</span></div><div class="progress" role="progressbar" aria-label="Gebruikte fotoruimte" aria-valuenow="'+percentage+'" aria-valuemin="0" aria-valuemax="100"><div style="width:'+percentage+'%"></div></div><p class="muted">Lokale limiet: 1,8 miljoen tekens voor verkleinde kaas- en proefmomentfoto’s samen. Een back-up bevat ook je foto’s. Verwijder foto’s via Bewerken of Foto’s beheren als je ruimte nodig hebt.</p></div>';
}
