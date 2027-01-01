"use strict";
// Local GTIN links, plus a small independent EAN-13/EAN-8/UPC-A scanline decoder.
// No remote lookup, network call or camera recording.
const Barcodes=(()=>{
 const MAX=2000;
 function clean(value){return String(value??"").trim().replace(/[\s-]/g,"")}
 function valid(value){
  const s=clean(value);if(!/^(?:\d{8}|\d{12}|\d{13})$/.test(s)||/^0+$/.test(s))return false;
  let sum=0;for(let i=s.length-2,w=3;i>=0;i--,w=4-w)sum+=Number(s[i])*w;
  return (10-sum%10)%10===Number(s.at(-1));
 }
 const key=v=>valid(v)?clean(v).padStart(14,"0"):"";
 const list=s=>Array.isArray(s?.barcodeLinks)?s.barcodeLinks:[];
 const lookup=(links,code)=>key(code)?links.find(x=>key(x.code)===key(code)):undefined;
 function validate(links,catalog){
  if(links===undefined)return true;
  if(!Array.isArray(links)||links.length>MAX)return false;
  const ids=new Set(catalog.map(c=>c.id)),seen=new Set();
  return links.every(x=>{if(!x||typeof x.code!=="string"||x.code!==clean(x.code)||!valid(x.code)||!ids.has(x.cheeseId)||seen.has(key(x.code)))return false;seen.add(key(x.code));return true});
 }
 function link(links,code,cheeseId,catalog,replace=false){
  code=clean(code);
  if(!valid(code)||!catalog.some(c=>c.id===cheeseId)||!validate(links,catalog))return null;
  const old=lookup(links,code);
  if(old){if(old.cheeseId===cheeseId)return links.slice();if(!replace)return null;return links.map(x=>x===old?{code:x.code,cheeseId}:x)}
  if(links.length>=MAX)return null;
  return [...links,{code,cheeseId}];
 }
 const L=[[3,2,1,1],[2,2,2,1],[2,1,2,2],[1,4,1,1],[1,1,3,2],[1,2,3,1],[1,1,1,4],[1,3,1,2],[1,2,1,3],[3,1,1,2]];
 const G=L.map(x=>x.slice().reverse());
 const parity=["LLLLLL","LLGLGG","LLGGLG","LLGGGL","LGLLGG","LGGLLG","LGGGLL","LGLGLG","LGLGGL","LGGLGL"];
 function fit(widths,expected,unit){
  return widths.reduce((n,x,i)=>n+Math.abs(x/unit-expected[i]),0)/widths.length;
 }
 function digit(widths,allowG,module){
  const unit=widths.reduce((a,b)=>a+b,0)/7;
  if(unit<.8||unit/module<.62||unit/module>1.55)return null;
  let best=null,second=Infinity;
  for(const [kind,patterns] of allowG?[["L",L],["G",G]]:[["L",L]]){
   for(let d=0;d<10;d++){
    const err=fit(widths,patterns[d],unit);
    if(!best||err<best.err){second=best?.err??Infinity;best={kind,d,err}}else second=Math.min(second,err);
   }
  }
  return best.err<=.43&&second-best.err>=.08?best:null;
 }
 function decodeRuns(runs,start,count){
  const widths=runs.slice(start,start+count);if(widths.length!==count)return "";
  const n=count===59?6:4,mid=3+4*n,end=mid+5+4*n;
  const unit=widths.reduce((a,b)=>a+b,0)/(n===6?95:67);
  if(unit<1.1)return "";
  for(const [p,size] of [[0,3],[mid,5],[end,3]])if(fit(widths.slice(p,p+size),Array(size).fill(1),unit)>.43)return "";
  // At least three modules of light margin on both sides. Avoid arbitrary sub-patterns.
  if(start<1||start+count>=runs.length||runs[start-1]<unit*3||runs[start+count]<unit*3)return "";
  let left="",right="",p="";
  for(let i=0;i<n;i++){
   const a=digit(widths.slice(3+i*4,7+i*4),n===6,unit),b=digit(widths.slice(mid+5+i*4,mid+9+i*4),false,unit);
   if(!a||!b)return "";left+=a.d;right+=b.d;p+=a.kind;
  }
  const first=n===6?parity.indexOf(p):0;
  if(first<0)return "";
  const code=(n===6?String(first):"")+left+right;
  return valid(code)?code:"";
 }
 function scanBinary(bits){
  if(!bits.length)return "";
  const runs=[];let color=bits[0],length=1;
  for(let i=1;i<bits.length;i++){if(bits[i]===color)length++;else{runs.push(length);length=1;color=bits[i]}}
  runs.push(length);
  for(let i=bits[0]?0:1;i<runs.length;i+=2){
   for(const count of [59,43]){if(i+count>=runs.length)continue;const code=decodeRuns(runs,i,count);if(code)return code}
  }
  return "";
 }
 function scanLine(gray){
  let min=255,max=0;for(const x of gray){min=Math.min(min,x);max=Math.max(max,x)}
  if(max-min<48)return "";
  for(const fraction of [.5,.4,.6]){
   const threshold=min+(max-min)*fraction,bits=Array.from(gray,x=>x<threshold?1:0);
   const code=scanBinary(bits)||scanBinary(bits.reverse());if(code)return code;
  }
  return "";
 }
 function scanImage(image){
  const {width:w,height:h,data}=image;if(w<80||h<30)return "";
  const found=new Map();
  for(const fraction of [.5,.42,.58,.34,.66,.26,.74]){
   const y=Math.min(h-1,Math.floor(h*fraction)),row=new Uint8Array(w);
   for(let x=0;x<w;x++){const i=(y*w+x)*4;row[x]=(data[i]*77+data[i+1]*150+data[i+2]*29)>>8}
   const code=scanLine(row);if(code){const n=(found.get(code)||0)+1;found.set(code,n);if(n>=2)return code}
  }
  return "";
 }
 return {MAX,clean,valid,key,list,lookup,validate,link,scanLine,scanImage};
})();
