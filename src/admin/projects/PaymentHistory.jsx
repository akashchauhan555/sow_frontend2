import React from 'react';
import {money,pretty,formatDate,dateTime} from './projectUtils.js';
export default function PaymentHistory({state,canVoid,busy,download,onVoid}){
 const payments=[...state.project.payments].reverse();
 return <section className="adm-card sow-project-card"><div className="sow-project-head"><div><h2>Payment history</h2><p className="sow-project-muted">All receipts, including voided corrections, are retained for audit.</p></div><span className="sow-project-badge">{payments.length} / {state.limits.maxPayments} entries</span></div>
 {!payments.length&&<p>No verified payments recorded yet.</p>}
 <div className="sow-project-list">{payments.map(p=><article key={p._id} className="sow-project-row"><div className="sow-project-head"><div><strong>{money(p.amountPaise)}</strong><p className="sow-project-muted sow-project-wrap">{p.receiptNumber}</p></div><span className={'sow-project-badge '+(p.status==='voided'?'danger':'good')}>{pretty(p.status)}</span></div>
 <div className="sow-project-metadata"><div><small>Milestone</small><strong>{state.project.milestones.find(m=>m.key===p.milestoneKey)?.name||p.milestoneKey}</strong><span>{formatDate(p.paymentDate)} · {pretty(p.method)}</span></div><div><small>Reference</small><strong>{p.reference}</strong><span>Received from {p.receivedFrom}</span></div><div><small>Recorded by</small><strong>{p.recordedByName}</strong><span>{dateTime(p.recordedAt)}</span></div></div>
 {p.note&&<p className="sow-project-muted">Internal note: {p.note}</p>}{p.status==='voided'&&<p className="sow-project-error">Voided by {p.voidedByName} · {dateTime(p.voidedAt)}. Reason: {p.voidReason}</p>}
 <div className="sow-project-actions"><button type="button" className="crm-outline" disabled={busy} onClick={()=>download('/payments/'+p._id+'/pdf',p.receiptNumber+(p.status==='voided'?'-VOIDED':'')+'.pdf')}>Download receipt PDF</button>{canVoid&&p.status==='recorded'&&<button type="button" className="crm-outline" disabled={busy} onClick={()=>onVoid(p)}>Void erroneous entry</button>}</div></article>)}</div></section>
}
