import {apiFetch} from '../../services/api.js';
export async function clientApi(token,path='',binary=false){
 const response=await apiFetch('/api/client-project'+path,{headers:{Authorization:'Bearer '+token},cache:'no-store',referrerPolicy:'no-referrer'},{allowBinary:binary});
 if(!response.ok){const data=await response.json().catch(()=>({}));const e=Error(data.message||'Unable to open project.');e.status=response.status;throw e;}
 if(binary){const type=(response.headers.get('content-type')||'').split(';')[0].trim();if(!['image/jpeg','image/png','image/webp'].includes(type))throw Error('Unexpected photo response.');return response.blob();}
 return response.json();
}
