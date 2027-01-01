"use strict";
// Blind tastings are single-player local sessions. A host prepares the labelled samples.
// The app hides identities in tasting mode; it is not a security or authentication barrier.
const BlindTasting=(()=>{
 const MIN=2,MAX=12,MAX_SESSIONS=30;
 const validRating=n=>Number.isFinite(n)&&n>=.5&&n<=5&&Number.isInteger(n*2);
 const mode=s=>s.mode==="open"?"open":"blind"; // Older sessions have no mode: they remain blind.
 const label=i=>String.fromCharCode(65+i);
 const limitString=(v,n)=>typeof v==="string"&&v.length<=n;
 function validate(sessions,catalog,reviews=[]){
  if(sessions===undefined)return true;
  if(!Array.isArray(sessions)||sessions.length>MAX_SESSIONS)return false;
  const ids=new Set(catalog.map(c=>c.id)),seen=new Set(),reviewIds=new Set(),byReview=new Map(reviews.filter(Boolean).map(r=>[r.id,r]));
  return sessions.every(s=>{
   if(!s||!limitString(s.id,100)||!s.id||seen.has(s.id)||!limitString(s.title,80)||!s.title.trim()||!Number.isFinite(s.created)||!["setup","tasting","ready","revealed"].includes(s.status)||!Array.isArray(s.samples)||s.samples.length<MIN||s.samples.length>MAX)return false;
   if(s.mode!==undefined&&!["blind","open"].includes(s.mode))return false;
   seen.add(s.id);
   const cheeseIds=new Set();
   if(!s.samples.every((a,i)=>{
    if(!a||a.code!==label(i)||!ids.has(a.cheeseId)||cheeseIds.has(a.cheeseId)||!limitString(a.notes,800)||!limitString(a.guess,100)||(a.rating!==null&&!validRating(a.rating))||!(a.reviewId===null||limitString(a.reviewId,100)&&a.reviewId))return false;
    cheeseIds.add(a.cheeseId);
    if(a.reviewId!==null){if(s.status!=="revealed"||reviewIds.has(a.reviewId))return false;reviewIds.add(a.reviewId);const r=byReview.get(a.reviewId);if(r&&r.cheeseId!==a.cheeseId)return false}
    return a.rating!==null||(!a.notes&&!a.guess);
   }))return false;
   const scored=s.samples.filter(a=>a.rating!==null).length;
   if(s.status==="setup"&&scored!==0)return false;
   if((s.status==="ready"||s.status==="revealed")&&scored!==s.samples.length)return false;
   if(s.status==="tasting"&&scored===s.samples.length)return false;
   // Scores are entered in sample-code order, with no gaps.
   return s.samples.every((a,i)=>i<scored?a.rating!==null:a.rating===null);
  });
 }
 function create(title,cheeseIds,makeId,random=Math.random,shuffle=true,now=Date.now(),tastingMode="blind"){
  title=String(title||"").trim().slice(0,80)||"Kaasplankje";
  if(!Array.isArray(cheeseIds)||cheeseIds.length<MIN||cheeseIds.length>MAX||new Set(cheeseIds).size!==cheeseIds.length||!cheeseIds.every(x=>typeof x==="string"&&x))return null;
  let ids=cheeseIds.slice();
  if(shuffle)for(let i=ids.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}
  if(!["blind","open"].includes(tastingMode))return null;
  return {id:makeId(),title,mode:tastingMode,created:now,status:"setup",samples:ids.map((cheeseId,i)=>({code:label(i),cheeseId,rating:null,notes:"",guess:"",reviewId:null}))};
 }
 const progress=s=>s.samples.filter(a=>a.rating!==null).length;
 const next=s=>s.samples.find(a=>a.rating===null)||null;
 function start(s){return s.status==="setup"?{...s,status:"tasting"}:null}
 function record(s,code,rating,notes,guess){
  if(s.status!=="tasting"||next(s)?.code!==code||!validRating(rating))return null;
  const samples=s.samples.map(a=>a.code===code?{...a,rating,notes:String(notes||"").trim().slice(0,800),guess:mode(s)==="blind"?String(guess||"").trim().slice(0,100):""}:a);
  return {...s,samples,status:samples.every(a=>a.rating!==null)?"ready":"tasting"};
 }
 function reveal(s){return s.status==="ready"?{...s,status:"revealed"}:null}
 function rank(s){return s.status==="revealed"?s.samples.slice().sort((a,b)=>b.rating-a.rating||a.code.localeCompare(b.code)):[]}
 function transfer(s,codes,makeId,now,date){
  if(s.status!=="revealed"||!Array.isArray(codes))return null;
  const reviews=[],chosen=new Set(codes),samples=s.samples.map(a=>{
   if(a.reviewId!==null||!chosen.has(a.code)||!validRating(a.rating))return a;
   const reviewId=makeId();reviews.push({id:reviewId,cheeseId:a.cheeseId,rating:a.rating,date,created:now,flavors:{},value:"",again:"",notes:("Kaasplankje ("+(mode(s)==="blind"?"blind":"gewoon")+"): "+s.title+" · "+a.code+"\n"+a.notes+(a.guess?"\nIk dacht: "+a.guess:"")).trim().slice(0,1500)});
   return {...a,reviewId};
  });
  return {session:{...s,samples},reviews};
 }
 return {MIN,MAX,MAX_SESSIONS,mode,validRating,validate,create,progress,next,start,record,reveal,rank,transfer};
})();
