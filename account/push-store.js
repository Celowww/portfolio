'use strict';
// Only routing identifiers. Dashboard data is always loaded after sign-in.
function pushRecord(key,value,consume){
  return new Promise((resolve,reject)=>{
    const req=indexedDB.open('revaro-push',1);
    req.onupgradeneeded=()=>req.result.createObjectStore('routes');
    req.onerror=()=>reject(req.error);
    req.onsuccess=()=>{
      const db=req.result;
      const tx=db.transaction('routes','readwrite');
      const store=tx.objectStore('routes');
      const read=store.get(key);
      read.onsuccess=()=>{
        if(value)store.put(value,key);
        else if(read.result&&(Date.now()-read.result.time>86400000||
          (consume&&JSON.stringify(read.result.targets)===JSON.stringify(consume))))store.delete(key);
      };
      tx.oncomplete=()=>{
        db.close();
        resolve(read.result&&Date.now()-read.result.time<=86400000?read.result:null);
      };
      tx.onabort=()=>{db.close();reject(tx.error)};
    };
  });
}
