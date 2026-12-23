import React,{useEffect,useRef,useState} from 'react';
import {useAuth} from '../auth/AuthContext.jsx';
import RequirementsPanel from './RequirementsPanel.jsx';
import SiteVisitsPanel from './SiteVisitsPanel.jsx';
import PrivateDocuments from './PrivateDocuments.jsx';
import {discoveryPath,versionOf} from './discoveryUtils.js';
import './discovery.css';
export default function LeadDiscovery({lead,blocked,onChanged}){
 const {admin,request}=useAuth(),base=discoveryPath(lead._id),superadmin=admin.role==='superadmin';
 const [state,S]=useState(null),[error,E]=useState(''),[busy,B]=useState(false),[tab,T]=useState('requirements'),[revision,R]=useState(0);
 const lock=useRef(false);
 useEffect(()=>{let live=true;E('');request(base).then(x=>live&&S(x)).catch(e=>live&&E(e.message));return()=>{live=false}},[base,lead.updatedAt,lead.__v,revision]);
 async function save(path,method,body){
  if(lock.current||blocked||!state)return false;lock.current=true;B(true);E('');
  try{
   const version=versionOf(state);
   if(body instanceof FormData){body.set('updatedAt',version.updatedAt);if(version.version!==undefined)body.set('version',String(version.version));}
   else body={...body,...version};
   S(await request(base+path,{method,body}));onChanged?.();return true;
  }catch(e){E(e.message);return false;}finally{lock.current=false;B(false);}
 }
 async function download(doc){
  if(lock.current)return;lock.current=true;B(true);E('');
  try{
   const blob=await request(base+'/documents/'+doc._id+'/download',{responseType:'blob'});
   const url=URL.createObjectURL(blob),anchor=document.createElement('a');anchor.href=url;anchor.download=doc.name;document.body.appendChild(anchor);anchor.click();anchor.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }catch(e){E(e.message);}finally{lock.current=false;B(false);}
 }
 if(!state)return <section className="adm-card"><p role={error?'alert':'status'}>{error||'Loading project discovery…'}</p><button className="crm-outline" onClick={()=>R(v=>v+1)}>Reload</button></section>;
 return <div className="sow-discovery-stack">
 <section className="adm-card sow-discovery-card"><div className="sow-discovery-head"><div><h2>Project discovery</h2><p className="sow-discovery-muted">Requirements, survey records and confidential files for {state.leadId}</p></div><button className="crm-outline" disabled={busy} onClick={()=>R(v=>v+1)}>Refresh</button></div><nav className="crm-tabs" aria-label="Project discovery sections">{[['requirements','Requirements'],['visits','Site visits'],['documents','Documents']].map(([key,label])=><button key={key} className={tab===key?'active':''} onClick={()=>T(key)}>{label}</button>)}</nav></section>
 {error&&<p role="alert" className="sow-discovery-alert">{error}</p>}
 {blocked&&<p className="crm-warning">Save or discard the pending Overview changes before updating project discovery.</p>}
 {tab==='requirements'&&<RequirementsPanel lead={lead} state={state} busy={busy||blocked} superadmin={superadmin} save={save}/>}
 {tab==='visits'&&<SiteVisitsPanel lead={lead} state={state} busy={busy||blocked} save={save}/>}
 {tab==='documents'&&<PrivateDocuments state={state} busy={busy||blocked} superadmin={superadmin} save={save} download={download}/>}
 </div>
}
