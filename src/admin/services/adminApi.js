import {apiFetch} from '../../services/api.js';
export async function adminApi(path,{token,body,method='GET',responseType='json'}={}){
 const binary=responseType==='blob';
 const response=await apiFetch('/api/'+path,{method,headers:{...(token?{Authorization:`Bearer ${token}`}:{}),...(body&&!(body instanceof FormData)?{'Content-Type':'application/json'}:{})},...(body?{body:body instanceof FormData?body:JSON.stringify(body)}:{})},{allowBinary:binary});
 if(!response.ok){const data=await response.json().catch(()=>({}));const error=new Error(data.message||'Request failed');error.status=response.status;throw error;}
 if(binary){const mime=(response.headers.get('content-type')||'').split(';')[0].trim();if(!['application/pdf','image/jpeg','image/png','image/webp'].includes(mime))throw Error('Unexpected file response.');return response.blob();}
 return response.json();
}
