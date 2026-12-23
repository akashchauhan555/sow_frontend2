import React,{useEffect,useRef,useState} from 'react';
import {useAuth} from '../auth/AuthContext.jsx';
import QuoteForm from './QuoteForm.jsx';
import QuoteRecord from './QuoteRecord.jsx';
import QuoteActionForm from './QuoteActionForm.jsx';
import {basePath,makeDraft,REVISABLE,day} from './quotationUtils.js';
import './quotations.css';
export default function LeadQuotations({lead,blocked,onChanged}){
 const {admin,request}=useAuth(),base=basePath(lead._id),superadmin=admin.role==='superadmin';
 const [state,S]=useState(null),[error,E]=useState(''),[busy,B]=useState(false),[loading,L]=useState(true),[refresh,R]=useState(0),[mode,M]=useState(null),[form,F]=useState(null),[reason,N]=useState(''),[action,A]=useState(null),[history,H]=useState(false);
 const locked=useRef(false),seq=useRef(0);
 useEffect(()=>{let live=true;const id=++seq.current;L(true);request(base).then(x=>{if(live&&id===seq.current){S(x);E('')}}).catch(e=>{if(live&&id===seq.current)E(e.message)}).finally(()=>{if(live&&id===seq.current)L(false)});return()=>{live=false}},[base,lead.updatedAt,lead.__v,refresh]);
 const disabled=busy||loading||blocked,latest=state?.quotes[0];
 function start(edit=false){
  if(!state.approvedBrief)return;
  if(!edit&&latest&&['shared','approved'].includes(latest.status)&&!window.confirm('Creating a new revision supersedes the prior offer in CRM. If already sent, notify the customer manually. Continue?'))return;
  F(makeDraft(state,latest,lead));N('');A(null);M(edit?'edit':'create');
 }
 async function change(path,method,body){
  if(locked.current||disabled||!state)return false;locked.current=true;B(true);E('');++seq.current;
  try{
   const payload={...body,updatedAt:state.updatedAt,version:state.__v};
   if(new TextEncoder().encode(JSON.stringify(payload)).length>state.limits.maxPayloadBytes)throw Error('Quote data is too large. Shorten descriptions or terms.');
   S(await request(base+path,{method,body:payload}));onChanged?.();return true;
  }catch(e){E(e.message);return false;}finally{locked.current=false;B(false);}
 }
 async function saveDraft(e){e.preventDefault();if(!form)return;
  const editing=mode==='edit';const ok=await change(editing?'/revisions/'+latest.revision:'/revisions',editing?'PATCH':'POST',editing?{action:'save',data:form}:{data:form,revisionReason:reason});if(ok){M(null);F(null)}
 }
 async function applyAction(name,details={}){
  if(await change('/revisions/'+latest.revision,'PATCH',{action:name,...details}))A(null);
 }
 async function download(q){
  if(locked.current)return;locked.current=true;B(true);E('');
  try{const blob=await request(base+'/revisions/'+q.revision+'/pdf',{responseType:'blob'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=q.quoteNumber+'.pdf';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}catch(e){E(e.message)}finally{locked.current=false;B(false)}
 }
 if(!state)return <section className="adm-card"><p role={error?'alert':'status'}>{error||'Loading quotations…'}</p><button className="crm-outline" onClick={()=>R(v=>v+1)}>Retry</button></section>;
 const validBrief=!!state.approvedBrief,canCreate=validBrief&&(!latest||REVISABLE.includes(latest.status))&&state.quotes.length<state.limits.maxRevisions;
 const outdated=latest&&latest.requirementRevision!==state.approvedBrief?.revision;
 return <div className="sow-quote-stack">
 <section className="adm-card sow-quote-card"><div className="sow-quote-head"><div><h2>Estimation & quotations</h2><p className="sow-quote-muted">Lead {state.leadId} · Costing, BOQ and customer offers</p></div><div className="sow-quote-actions"><button className="crm-outline" disabled={busy||loading} onClick={()=>R(v=>v+1)}>Refresh</button>{canCreate&&<button className="adm-primary" disabled={disabled||!!mode||!!action} onClick={()=>start(false)}>{latest?'New revision':'+ Create quotation'}</button>}</div></div>
 {validBrief?<p className="sow-quote-notice">Latest approved requirements: revision {state.approvedBrief.revision} · {state.approvedBrief.location}{state.latestBriefRevision!==state.approvedBrief.revision?' (a newer requirement draft/review exists)':''}</p>:<p className="sow-quote-notice">First get an internal requirement approval in Project discovery. A finalized site visit report is optional for the quote.</p>}
 {latest?.status==='accepted'&&<p className="sow-quote-notice">Accepted quote locked. Future changes require contract/change-order workflow. No automatic lead conversion or payment is triggered.</p>}
 {latest&&latest.validUntil<day()&&['draft','submitted','approved','shared'].includes(latest.status)&&<p className="sow-quote-notice">Quotation validity has expired. Issue a fresh revision if a new offer is needed; an actual acceptance received within the old validity may still be recorded.</p>}
 {outdated&&<p className="sow-quote-notice">This revision references an older requirement. Update the draft or create a new revision before issuing a new offer.</p>}
 </section>
 {error&&<p role="alert" className="sow-quote-error">{error}</p>}{blocked&&<p className="crm-warning">Save or discard pending Overview changes before updating quotations.</p>}
 {mode&&validBrief&&<QuoteForm state={state} form={form} mode={mode} onChange={F} revisionReason={reason} onReason={N} isRevision={mode==='create'&&!!latest} busy={disabled} onSubmit={saveDraft} onCancel={()=>{M(null);F(null)}}/>}
 {latest?<QuoteRecord quote={latest} current busy={busy||loading} onDownload={download} actions={!mode&&!action&&<>
 {latest.status==='draft'&&<><button className="crm-outline" disabled={disabled||!validBrief} onClick={()=>start(true)}>Edit draft</button><button className="adm-primary" disabled={disabled||outdated||latest.validUntil<day()} onClick={()=>applyAction('submit')}>Submit for review</button></>}
 {latest.status==='submitted'&&superadmin&&<><button className="adm-primary" disabled={disabled||outdated||latest.validUntil<day()} onClick={()=>A('approve')}>Approve</button><button className="crm-outline" disabled={disabled} onClick={()=>A('request_changes')}>Request changes</button></>}
 {latest.status==='submitted'&&!superadmin&&<span className="sow-quote-muted">Awaiting superadmin review.</span>}
 {latest.status==='approved'&&<button className="adm-primary" disabled={disabled||outdated||latest.validUntil<day()} onClick={()=>A('share')}>Record sharing</button>}
 {latest.status==='shared'&&[['accepted','Record acceptance'],['rejected','Record rejection'],['customer_changes_requested','Customer requested changes']].map(([key,label])=><button key={key} className={key==='accepted'?'adm-primary':'crm-outline'} disabled={disabled} onClick={()=>A(key)}>{label}</button>)}
 </>}/>:<section className="adm-card"><p>No quotation prepared yet.</p></section>}
 {action&&<QuoteActionForm key={action} action={action} busy={disabled} onSubmit={details=>applyAction(action,details)} onCancel={()=>A(null)}/>}
 {state.quotes.length>1&&<section className="sow-quote-stack"><div className="sow-quote-head"><h2>Revision history ({state.quotes.length-1})</h2><button className="crm-outline" onClick={()=>H(v=>!v)}>{history?'Hide history':'Show history'}</button></div>{history&&state.quotes.slice(1).map(q=><QuoteRecord key={q.revision} quote={q} busy={busy||loading} onDownload={download}/>)}</section>}
 </div>
}
