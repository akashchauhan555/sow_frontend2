import React,{useState} from 'react';
import {createDraft,toPaise,draftTotal,money,amountString,formatDate} from './projectUtils.js';
export default function ContractDraft({state,busy,save,cancel}){
 const q=state.project?.quote||state.acceptedQuote,[form,F]=useState(()=>createDraft(state)),[error,E]=useState('');
 const change=e=>F(x=>({...x,[e.target.name]:e.target.value}));
 const setRow=(i,k,v)=>F(x=>({...x,milestones:x.milestones.map((m,j)=>i===j?{...m,[k]:v}:m)}));
 const total=draftTotal(form.milestones),balanced=total===q.totalPaise;
 function allocate(i){
  const other=form.milestones.filter((_,j)=>j!==i).map(m=>toPaise(m.amount));
  if(other.some(x=>x===null))return E('Enter all other milestone amounts first.');
  const remaining=BigInt(q.totalPaise)-other.reduce((s,n)=>s+BigInt(n),0n);
  if(remaining<=0n)return E('No positive amount remains to allocate.');
  E('');setRow(i,'amount',amountString(Number(remaining)));
 }
 return <form className="adm-card sow-project-card sow-project-form" onSubmit={e=>{e.preventDefault();if(!balanced)return;save(form)}}>
 <div className="sow-project-head"><h2>{state.project?'Edit unsigned contract draft':'Prepare contract draft'}</h2><button type="button" className="crm-outline" onClick={cancel} disabled={busy}>Cancel edit</button></div>
 <p className="sow-project-notice">Accepted quotation {q.number} · {money(q.totalPaise)}. This value is locked. Set milestones according to the commercially agreed schedule, not an assumed booking percentage.</p>
 <div className="sow-project-grid"><label>Project name<input name="title" required maxLength={120} value={form.title} onChange={change} disabled={busy}/></label><label>Site address<input name="siteAddress" required maxLength={400} value={form.siteAddress} onChange={change} disabled={busy}/></label>
 <label>Planned start (IST)<input name="plannedStart" type="date" required value={form.plannedStart} onChange={change} disabled={busy}/></label><label>Planned completion (IST)<input name="plannedEnd" type="date" required min={form.plannedStart} value={form.plannedEnd} onChange={change} disabled={busy}/></label></div>
 <div className="sow-project-head"><div><h3>Payment milestones</h3><p className="sow-project-muted">First milestone is booking. Due dates must be chronological. Total must match accepted value, including tax and discount.</p></div><button type="button" className="crm-outline" disabled={busy||form.milestones.length>=state.limits.maxMilestones} onClick={()=>F(x=>({...x,milestones:[...x.milestones,{name:'',dueDate:x.milestones.at(-1)?.dueDate||x.plannedEnd,amount:''}]}))}>+ Add milestone</button></div>
 {form.milestones.map((m,i)=><div className="sow-project-milestone-input" key={i}><div className="sow-project-head"><strong>{i===0?'Booking milestone':'Milestone '+(i+1)}</strong><div className="sow-project-actions"><button type="button" className="crm-outline" disabled={busy} onClick={()=>allocate(i)}>Allocate remaining</button>{i>0&&<button type="button" className="crm-outline" disabled={busy} onClick={()=>F(x=>({...x,milestones:x.milestones.filter((_,j)=>j!==i)}))}>Remove</button>}</div></div>
 <div className="sow-project-grid"><label>Milestone name<input required value={m.name} maxLength={100} disabled={busy||i===0} onChange={e=>setRow(i,'name',e.target.value)}/></label><label>Due date (IST)<input required type="date" min={i?form.milestones[i-1].dueDate:q.acceptedDate} max={i===0?form.plannedStart:undefined} value={m.dueDate} disabled={busy} onChange={e=>setRow(i,'dueDate',e.target.value)}/></label><label>Amount (₹)<input required type="number" min="0.01" max="10000000000" step="0.01" value={m.amount} disabled={busy} onChange={e=>setRow(i,'amount',e.target.value)}/></label></div></div>)}
 <div className="sow-project-notice"><strong>Allocated: {money(total)} / {money(q.totalPaise)}</strong><p>{balanced?'Payment schedule is balanced.':total===null?'Enter valid positive amounts for every milestone.':'Difference: '+money(q.totalPaise-total)}</p></div>
 {error&&<p role="alert" className="sow-project-error">{error}</p>}
 <small>Quotation accepted on {formatDate(q.acceptedDate)}. Draft can be edited until the external agreement is recorded.</small>
 <div className="sow-project-actions"><button className="adm-primary" disabled={busy||!balanced}>{busy?'Saving…':'Save contract draft'}</button><button type="button" className="crm-outline" disabled={busy} onClick={cancel}>Cancel edit</button></div></form>
}
