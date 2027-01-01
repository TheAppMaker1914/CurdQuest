const Storage = (() => {
 const initial = () => ({reviews:[], wishlist:[], custom:[], profile:{name:""},blindSessions:[], barcodeLinks:[], version:1});
 let state = initial(), available = true;
 try { const raw=localStorage.getItem(CONFIG.storageKey); if(raw){const parsed=JSON.parse(raw); if(parsed && Array.isArray(parsed.reviews)&&Array.isArray(parsed.custom)&&Array.isArray(parsed.wishlist))state={...initial(),...parsed};} } catch(e){available=false;}
 function save(){try{localStorage.setItem(CONFIG.storageKey,JSON.stringify(state));available=true;}catch(e){available=false;} return available;}
 function commit(next){try{localStorage.setItem(CONFIG.storageKey,JSON.stringify(next));state=next;available=true;return true;}catch(e){available=false;return false;}}
 return {get:()=>state, save, commit, available:()=>available, replace:(next)=>{state=next;return save();}};
})();
