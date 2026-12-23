import React,{useState} from 'react';
import {DiscoveryFields,FieldSummary} from './DiscoveryFields.jsx';
import {briefFields,initialBrief,valuesFor,pretty,displayDate} from './discoveryUtils.js';
export default function RequirementsPanel({lead,state,busy,superadmin,save}){
 const latest=state.versions[0],approved=state.versions.find(x=>x.status==='approved');
 const [editing,E]=useState(false),[form,F]=useState(()=>initialBrief(lead,latest?.data)),[review,V]=useState(null),[note,N]=useState('');
 const start=()=>{F(initialBrief(lead,latest?.data));E(true);V(null)};
 const change=e=>F(x=>({...x,[e.target.name]:e.target.value}));
 async function draft(e){e.preventDefault();if(await save('/requirements','POST',{data:valuesFor(briefFields,form)}))E(false);}
 async function action(action,note=''){if(await save('/requirements/'+latest.revision,'PATCH',{action,note})){V(null);N('');}}
 return <div className="sow-discovery-stack">
 <section className="adm-card sow-discovery-card"><div className="sow-discovery-head"><div><h2>Detailed project requirements</h2><p className="sow-discovery-muted">Capture the project scope, budget, property details and preferences before estimation.</p></div><button type="button" className="adm-primary" disabled={busy||latest?.status==='submitted'} onClick={start}>{latest?'New draft revision':'+ Create brief'}</button></div>
 {approved&&<div className="sow-discovery-notice">Latest internally approved revision: {approved.revision}. This is not customer approval or a quotation.</div>}
 {editing&&<form className="sow-discovery-form" onSubmit={draft}><h3>{latest?'Revision '+(latest.revision+1):'Revision 1'}</h3><DiscoveryFields fields={briefFields} form={form} disabled={busy} onChange={change}/><div className="sow-discovery-actions"><button type="button" className="crm-outline" onClick={()=>E(false)} disabled={busy}>Cancel</button><button className="adm-primary" disabled={busy}>Save draft</button></div></form>}
 {!latest&&!editing&&<p>No detailed requirement brief yet. General project details in Overview remain unchanged.</p>}
 {latest&&<article className="sow-discovery-record"><div className="sow-discovery-head"><div><strong>Revision {latest.revision}</strong><p className="sow-discovery-muted">Created by {latest.createdByName} · {displayDate(latest.createdAt)} IST</p></div><span className={'sow-discovery-badge '+(latest.status==='approved'?'good':latest.status==='changes_requested'?'warn':'')}>{pretty(latest.status)}</span></div>
 <FieldSummary fields={briefFields} data={latest.data}/>
 {latest.reviewNote&&<p className="crm-message">Review note: {latest.reviewNote}</p>}{latest.reviewedAt&&<p className="sow-discovery-muted">Reviewed by {latest.reviewedByName} · {displayDate(latest.reviewedAt)} IST</p>}
 <div className="sow-discovery-actions">{latest.status==='draft'&&<button className="adm-primary" disabled={busy||editing} onClick={()=>action('submit')}>Submit for internal review</button>}{latest.status==='submitted'&&superadmin&&<><button className="adm-primary" disabled={busy} onClick={()=>{V('approve');N('')}}>Approve</button><button className="crm-outline" disabled={busy} onClick={()=>{V('request_changes');N('')}}>Request changes</button></>}{latest.status==='submitted'&&!superadmin&&<p className="sow-discovery-muted">Waiting for superadmin review.</p>}</div>
 {review&&<form className="sow-discovery-form" onSubmit={e=>{e.preventDefault();action(review,note)}}><label>Review note{review==='request_changes'?' (required)':' (optional)'}<textarea rows={3} value={note} required={review==='request_changes'} maxLength={500} onChange={e=>N(e.target.value)}/></label><div className="sow-discovery-actions"><button type="button" className="crm-outline" disabled={busy} onClick={()=>V(null)}>Cancel</button><button className="adm-primary" disabled={busy}>Confirm {review==='approve'?'approval':'request'}</button></div></form>}
 </article>}
 </section>
 {state.versions.length>1&&<section className="adm-card sow-discovery-card"><h2>Revision history</h2>{state.versions.slice(1).map(r=><details className="sow-discovery-record" key={r.revision}><summary>Revision {r.revision} · {pretty(r.status)} · {displayDate(r.createdAt)}</summary><FieldSummary fields={briefFields} data={r.data}/>{r.reviewNote&&<p className="crm-message">{r.reviewNote}</p>}</details>)}</section>}
 </div>
}
