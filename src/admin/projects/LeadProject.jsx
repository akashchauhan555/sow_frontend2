import React,{useEffect,useRef,useState} from 'react';
import {useAuth} from '../auth/AuthContext.jsx';
import {basePath,money} from './projectUtils.js';
import ContractDraft from './ContractDraft.jsx';
import SignatureForm from './SignatureForm.jsx';
import PaymentForm from './PaymentForm.jsx';
import ProjectOverview from './ProjectOverview.jsx';
import MilestoneLedger from './MilestoneLedger.jsx';
import PaymentHistory from './PaymentHistory.jsx';
import ProjectActionForm from './ProjectActionForm.jsx';
import './projects.css';
export default function LeadProject({lead,blocked,onChanged}){
 const {admin,request}=useAuth(),isAdmin=admin.role==='superadmin',base=basePath(lead._id);
 const [state,S]=useState(null),[busy,B]=useState(false),[loading,L]=useState(true),[error,E]=useState(''),[refresh,R]=useState(0),[mode,M]=useState(null),[selected,P]=useState(null);
 const lock=useRef(false),seq=useRef(0);
 useEffect(()=>{let live=true;const n=++seq.current;L(true);request(base).then(x=>{if(live&&n===seq.current){S(x);E('')}}).catch(e=>{if(live&&n===seq.current)E(e.message)}).finally(()=>{if(live&&n===seq.current)L(false)});return()=>{live=false}},[base,lead.updatedAt,lead.__v,refresh]);
 const disabled=busy||loading||blocked,project=state?.project;
 async function mutate(path,method,body){
  if(lock.current||disabled||!state)return;lock.current=true;B(true);E('');++seq.current;
  try{S(await request(base+path,{method,body:{...body,updatedAt:state.updatedAt,version:state.__v}}));M(null);P(null);onChanged?.();}catch(e){E(e.message)}finally{lock.current=false;B(false)}
 }
 async function downloadPath(path,name){
  if(lock.current)return;lock.current=true;B(true);E('');
  try{const blob=await request(path,{responseType:'blob'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}catch(e){E(e.message)}finally{lock.current=false;B(false)}
 }
 const download=(path,name)=>downloadPath(base+path,name);
 const downloadEvidence=s=>downloadPath('crm/discovery/leads/'+lead._id+'/documents/'+s.documentId+'/download',s.documentName||'agreement.pdf');
 const cancel=()=>{M(null);P(null)};
 if(!state)return <section className="adm-card"><p role={error?'alert':'status'}>{error||'Loading project records…'}</p><button type="button" className="crm-outline" onClick={()=>R(v=>v+1)}>Retry</button></section>;
 const closed=['lost','invalid','closed'].includes(state.leadStatus),collecting=['awaiting_booking','active'].includes(project?.status),canRecord=isAdmin&&collecting&&project.payments.length<state.limits.maxPayments,canCancel=isAdmin&&['contract_draft','awaiting_booking'].includes(project?.status)&&state.ledger.paidPaise===0;
 function pay(key){P(key);M('payment')}
 function voidEntry(payment){P(payment);M('void')}
 return <div className="sow-project-stack">
 <section className="adm-card sow-project-card"><div className="sow-project-head"><div><h2>Project & contracts</h2><p className="sow-project-muted">Lead {state.leadId} · signed agreement, booking and payment ledger</p></div><button className="crm-outline" disabled={busy||loading} onClick={()=>R(v=>v+1)}>Refresh</button></div>
 {!project&&!state.acceptedQuote&&<p className="sow-project-notice">Get customer acceptance of the latest quotation first in Quotations & BOQ.</p>}
 {!project&&state.acceptedQuote&&<div className="sow-project-head"><p>Accepted quotation: <strong>{money(state.acceptedQuote.totalPaise)}</strong></p><button className="adm-primary" disabled={disabled||!!mode||closed} onClick={()=>M('draft')}>+ Prepare contract</button></div>}
 {closed&&!project&&<p className="sow-project-notice">Reopen the lead before preparing the contract.</p>}
 </section>
 {blocked&&<p className="crm-warning">Save or discard pending Overview changes before updating project records.</p>}{error&&<p className="sow-project-error" role="alert">{error}</p>}
 {mode==='draft'&&<ContractDraft key={project?'edit':'create'} state={state} busy={disabled} save={data=>mutate('/contract',project?'PATCH':'POST',{data})} cancel={cancel}/>}
 {project&&<>
 <ProjectOverview state={state} admin={isAdmin} busy={busy||loading} download={download} downloadEvidence={downloadEvidence} actions={!mode&&<>
 {project.status==='contract_draft'&&<><button className="crm-outline" disabled={disabled||closed} onClick={()=>M('draft')}>Edit contract draft</button>{isAdmin&&<button className="adm-primary" disabled={disabled||closed} onClick={()=>M('signature')}>Record signed agreement</button>}</>}
 {project.status==='awaiting_booking'&&isAdmin&&<button className="adm-primary" disabled={disabled||!state.ledger.bookingComplete||closed} onClick={()=>{if(window.confirm('Activate the project and mark this lead converted?'))mutate('/activate','POST',{})}}>Activate project</button>}
 {canCancel&&<button className="crm-outline" disabled={disabled} onClick={()=>M('cancel')}>Cancel pre-activation record</button>}
 </>}/>
 {project.status==='awaiting_booking'&&<p className="sow-project-notice">{state.ledger.bookingComplete?'Booking fully received. Superadmin can activate the project.':'Record complete booking payment before activation.'}</p>}
 {mode==='signature'&&<SignatureForm state={state} busy={disabled} save={data=>mutate('/signature','POST',data)} cancel={cancel}/>}
 {mode==='payment'&&<PaymentForm state={state} milestoneKey={selected} busy={disabled} save={data=>mutate('/payments','POST',data)} cancel={cancel}/>}
 {mode==='void'&&<ProjectActionForm kind="void" payment={selected} busy={disabled} save={reason=>mutate('/payments/'+selected._id+'/void','PATCH',{reason})} cancel={cancel}/>}
 {mode==='cancel'&&<ProjectActionForm kind="cancel" busy={disabled} save={reason=>mutate('/cancel','POST',{reason})} cancel={cancel}/>}
 <MilestoneLedger state={state} canRecord={canRecord} busy={disabled||!!mode} onPay={pay}/>
 <PaymentHistory state={state} canVoid={isAdmin&&collecting} busy={busy||loading||!!mode||blocked} download={download} onVoid={voidEntry}/>
 </>}
 </div>
}
