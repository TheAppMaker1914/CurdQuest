"use strict";
// Local photo storage. Files are reduced and re-encoded in the browser, never uploaded.
const ReviewPhotos=(()=>{
 const MAX_COUNT=3, MAX_LENGTH=120000, BUDGET=1800000, MAX_FILE=25*1024*1024;
 const valid=p=>typeof p==="string"&&p.length<=MAX_LENGTH&&p.length>=32&&/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+={0,2}$/.test(p);
 const list=r=>Array.isArray(r?.photos)?r.photos.filter(valid).slice(0,MAX_COUNT):[];
 const count=reviews=>reviews.reduce((n,r)=>n+list(r).length,0);
 const used=reviews=>reviews.reduce((n,r)=>n+list(r).reduce((a,p)=>a+p.length,0),0);
 const validate=reviews=>Array.isArray(reviews)&&reviews.every(r=>r&&(!Object.hasOwn(r,"photos")||(Array.isArray(r.photos)&&r.photos.length<=MAX_COUNT&&r.photos.every(valid))))&&used(reviews)<=BUDGET;
 const remaining=(reviews,reviewId,photos)=>Math.max(0,BUDGET-used(reviews.filter(r=>r.id!==reviewId))-photos.reduce((n,p)=>n+p.length,0));
 async function compress(file){
  if(!file||!file.size||file.size>MAX_FILE||file.type&&!file.type.startsWith("image/"))throw Error("Kies een afbeelding van maximaal 25 MB.");
  let img, url;
  try{
   // Use browser decoding for EXIF orientation; export only pixels (no original metadata).
   url=URL.createObjectURL(file);
   img=await new Promise((resolve,reject)=>{const el=new Image();el.onload=()=>resolve(el);el.onerror=()=>reject(Error("Deze afbeelding kan niet worden geopend. Probeer JPG, PNG of WebP."));el.src=url;});
   const w=img.naturalWidth,h=img.naturalHeight;
   if(!w||!h||w*h>80000000)throw Error("Deze afbeelding is te groot om veilig te verwerken.");
   const canvas=document.createElement("canvas"),ctx=canvas.getContext("2d");
   if(!ctx)throw Error("Fotobewerking is niet beschikbaar in deze browser.");
   for(const max of [960,800,640,480,360]){
    const scale=Math.min(1,max/Math.max(w,h));canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale));
    ctx.fillStyle="#ffffff";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
    for(const quality of [.78,.62,.48,.36]){
     const data=canvas.toDataURL("image/jpeg",quality);
     if(valid(data))return data;
    }
   }
   throw Error("Deze foto kan niet klein genoeg worden gemaakt.");
  }finally{if(url)URL.revokeObjectURL(url);}
 }
 return {MAX_COUNT,MAX_LENGTH,BUDGET,MAX_FILE,valid,list,count,used,validate,remaining,compress};
})();
