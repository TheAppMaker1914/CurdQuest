// Independent synthetic test fixtures: encode standardized digit bit patterns, then make scanlines and RGBA frames.
const assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
const context=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(__dirname,"../js/barcodes.js"),"utf8"),context);
const B=vm.runInContext("Barcodes",context);
const L=["0001101","0011001","0010011","0111101","0100011","0110001","0101111","0111011","0110111","0001011"];
const G=["0100111","0110011","0011011","0100001","0011101","0111001","0000101","0010001","0001001","0010111"];
const R=L.map(x=>x.replace(/[01]/g,d=>d==="0"?"1":"0"));
const P=["LLLLLL","LLGLGG","LLGGLG","LLGGGL","LGLLGG","LGGLLG","LGGGLL","LGLGLG","LGLGGL","LGGLGL"];
function bars(code){
 if(code.length===12)code="0"+code;
 const n=code.length===13?6:4,offset=n===6?1:0,ps=n===6?P[Number(code[0])]:"LLLL";
 return "0".repeat(12)+"101"+[...code.slice(offset,offset+n)].map((d,i)=>(ps[i]==="L"?L:G)[d]).join("")+"01010"+[...code.slice(offset+n)].map(d=>R[d]).join("")+"101"+"0".repeat(12);
}
function row(bits,module=3,reverse=false){
 if(reverse)bits=[...bits].reverse().join("");
 return Uint8Array.from([...bits].flatMap((b,i)=>Array(Math.max(1,module+(i%7===0?1:0))).fill(b==="1"?28:233)));
}
function frame(line){
 const width=line.length,height=120,data=new Uint8ClampedArray(width*height*4);
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){const i=(y*width+x)*4,v=y<15||y>105?245:line[x];data[i]=data[i+1]=data[i+2]=v;data[i+3]=255}
 return {width,height,data};
}
const eans=["4006381333931","5901234123457","9780201379624","96385074","036000291452","012345678905"];
for(const code of eans){
 assert(B.valid(code),code);
 for(const reverse of [false,true])for(const module of [2,3,5]){
  const line=row(bars(code),module,reverse);
  assert.equal(B.key(B.scanLine(line)),B.key(code),code+" reverse "+reverse+" module "+module);
  assert.equal(B.key(B.scanImage(frame(line))),B.key(code));
 }
}
assert(!B.valid("4006381333932"));
assert(!B.valid("00000000"));
assert(!B.valid("123"));
assert.equal(B.key("036000291452"),B.key("0036000291452"));
assert.equal(B.scanLine(row(bars("4006381333932"),3)),"");
assert.equal(B.scanLine(new Uint8Array(300).fill(180)),"");
console.log("PASS: EAN-8, EAN-13, UPC-A, synthetic frames with varied module widths, both directions, checksum rejection and equivalent UPC/EAN keys.");
