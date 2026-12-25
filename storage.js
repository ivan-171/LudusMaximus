/* Transactional IndexedDB saves: each slot retains its last known-good version. */
const Store=(()=>{let db;
async function open(){if(db)return db;db=await new Promise((resolve,reject)=>{let r=indexedDB.open('ludus-imperium',1);r.onupgradeneeded=()=>r.result.createObjectStore('slots',{keyPath:'id'});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});return db;}
async function list(){let d=await open();return new Promise((res,rej)=>{let r=d.transaction('slots').objectStore('slots').getAll();r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});}
async function get(id){let d=await open();return new Promise((res,rej)=>{let r=d.transaction('slots').objectStore('slots').get(id);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});}
async function save(w,id,{recovered=false}={}){const data=LI.exportSave(w),d=await open();return new Promise((res,rej)=>{let tx=d.transaction('slots','readwrite'),s=tx.objectStore('slots'),r=s.get(id);r.onsuccess=()=>{const old=r.result;s.put({id,name:w.config.name,mode:w.config.mode,day:w.day,date:Date.now(),data,backup:(recovered?old?.backup:old?.data)||null});};tx.oncomplete=()=>res(true);tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error);});}
async function load(id){let s=await get(id);if(!s)throw new Error('No existe ese guardado.');try{return {world:LI.importSave(s.data),recovered:false};}catch(e){if(s.backup)return {world:LI.importSave(s.backup),recovered:true};throw e;}}
return {list,get,save,load};})();
