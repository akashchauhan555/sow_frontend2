import React from 'react';
import {money,formatDate,pretty} from './projectUtils.js';
export default function MilestoneLedger({state,canRecord,busy,onPay}){
 return <section className="adm-card sow-project-card"><div className="sow-project-head"><div><h2>Payment milestones</h2><p className="sow-project-muted">Partial payments and due balances are calculated from non-voided receipts.</p></div><span className="sow-project-badge">{state.ledger.nextDue?'Next due '+formatDate(state.ledger.nextDue):'No current due date'}</span></div>
 <div className="sow-project-list">{state.ledger.milestones.map(m=><article className="sow-project-row" key={m.key}><div className="sow-project-head"><div><strong>{m.name}</strong><p className="sow-project-muted">Due {formatDate(m.dueDate)} (IST)</p></div><span className={'sow-project-badge '+(m.status==='paid'?'good':m.overdue?'danger':'warn')}>{pretty(m.status)}</span></div>
 <div className="sow-project-milestone-values"><span>Scheduled <strong>{money(m.amountPaise)}</strong></span><span>Received <strong>{money(m.paidPaise)}</strong></span><span>Remaining <strong>{money(m.balancePaise)}</strong></span></div>
 <progress max={m.amountPaise} value={m.paidPaise} aria-label={m.name+' payment progress'}/>
 {canRecord&&m.balancePaise>0&&(state.project.status==='active'||state.project.status==='awaiting_booking'&&m.key==='booking')&&<div className="sow-project-actions"><button type="button" className="adm-primary" disabled={busy} onClick={()=>onPay(m.key)}>Record payment</button></div>}</article>)}</div></section>
}
