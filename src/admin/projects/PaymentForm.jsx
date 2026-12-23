import React,{useState} from 'react';
import {PAYMENT_METHODS,pretty,money,amountString,day,toPaise} from './projectUtils.js';
export default function PaymentForm({state,milestoneKey,busy,save,cancel}){
 const eligible=state.ledger.milestones.filter(m=>m.balancePaise>0&&(state.project.status==='active'||m.key==='booking'));
 const [form,F]=useState(()=>({milestoneKey:eligible.find(x=>x.key===milestoneKey)?.key||eligible[0]?.key||'',amount:'',method:'bank_transfer',paymentDate:day(),reference:'',receivedFrom:state.project.quote.customer.name,note:''}));
 const set=e=>F(x=>({...x,[e.target.name]:e.target.value,...(e.target.name==='milestoneKey'?{amount:''}:{})}));
 const milestone=eligible.find(m=>m.key===form.milestoneKey),p=toPaise(form.amount),valid=!!milestone&&p!==null&&p<=milestone.balancePaise;
 return <form className="adm-card sow-project-card sow-project-form" onSubmit={e=>{e.preventDefault();if(valid)save(form)}}>
 <h2>Record verified payment</h2><p className="sow-project-notice">Only record money confirmed received. This is a manual ledger entry, not an online payment request or gateway verification. Keep the actual transaction/receipt reference.</p>
 <div className="sow-project-grid">
 <label>Milestone<select required name="milestoneKey" value={form.milestoneKey} onChange={set} disabled={busy}>{eligible.map(m=><option key={m.key} value={m.key}>{m.name} · {money(m.balancePaise)} remaining</option>)}</select></label>
 <label>Received amount (₹)<input required name="amount" type="number" min="0.01" step="0.01" max={milestone?amountString(milestone.balancePaise):undefined} value={form.amount} onChange={set} disabled={busy}/><button type="button" className="crm-outline" disabled={busy||!milestone} onClick={()=>F(x=>({...x,amount:amountString(milestone.balancePaise)}))}>Use remaining balance</button></label>
 <label>Payment method<select name="method" value={form.method} onChange={set} disabled={busy}>{PAYMENT_METHODS.map(x=><option key={x} value={x}>{pretty(x)}</option>)}</select></label>
 <label>Payment received date (IST)<input required name="paymentDate" type="date" min={state.project.signature.agreementDate} max={day()} value={form.paymentDate} onChange={set} disabled={busy}/></label>
 <label>Received from<input required name="receivedFrom" value={form.receivedFrom} maxLength={120} onChange={set} disabled={busy}/></label>
 <label>Transaction / receipt reference<input required name="reference" value={form.reference} maxLength={120} onChange={set} disabled={busy} placeholder="Verified UTR / manual receipt number"/></label>
 <label className="sow-project-wide">Internal note (optional)<textarea name="note" maxLength={400} rows={2} value={form.note} onChange={set} disabled={busy}/></label></div>
 <div className="sow-project-actions"><button className="adm-primary" disabled={busy||!valid}>{busy?'Saving…':'Confirm received payment'}</button><button className="crm-outline" type="button" onClick={cancel} disabled={busy}>Cancel</button></div></form>
}
