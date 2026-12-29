/* Persistencia: IndexedDB como respaldo local + archivo JSON en carpeta elegida. */
const DB_NAME = "CopiasElCocoLocal";
let dbOpenPromise;
function openLocalDB(){
  if(dbOpenPromise)return dbOpenPromise;
  dbOpenPromise=new Promise((resolve,reject)=>{
    const req=indexedDB.open(DB_NAME,1);
    req.onupgradeneeded=()=>{const db=req.result;if(!db.objectStoreNames.contains("items"))db.createObjectStore("items")};
    req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
  });
  return dbOpenPromise;
}
async function localGet(key){
  const db=await openLocalDB();
  return new Promise((resolve,reject)=>{const tx=db.transaction("items","readonly");const req=tx.objectStore("items").get(key);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)});
}
async function localSet(key,value){
  const db=await openLocalDB();
  return new Promise((resolve,reject)=>{const tx=db.transaction("items","readwrite");tx.objectStore("items").put(value,key);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)});
}
