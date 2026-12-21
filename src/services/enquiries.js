import {apiFetch} from './api.js';
export function attribution(){
 const search=new URLSearchParams(window.location.search);
 return Object.fromEntries(['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].filter(k=>search.has(k)).map(k=>[k,search.get(k).slice(0,200)]));
}
function requestId(){
 if(globalThis.crypto?.randomUUID)return globalThis.crypto.randomUUID();
 const bytes=globalThis.crypto.getRandomValues(new Uint8Array(16));
 bytes[6]=(bytes[6]&15)|64;bytes[8]=(bytes[8]&63)|128;
 const h=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
 return [h.slice(0,8),h.slice(8,12),h.slice(12,16),h.slice(16,20),h.slice(20)].join('-');
}
// Reuse key on retry after a network failure; new payload means a separate enquiry.
export async function submitEnquiry(payload,retryRef){
 const serialized=JSON.stringify(payload);
 if(retryRef.current?.serialized!==serialized)retryRef.current={serialized,id:requestId()};
 const response=await apiFetch('/api/enquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...payload,requestId:retryRef.current.id})});
 const result=await response.json();
 if(!response.ok){if(response.status===409)retryRef.current=null;throw Error(result.message||'Unable to submit');}
 retryRef.current=null;
 return result;
}
