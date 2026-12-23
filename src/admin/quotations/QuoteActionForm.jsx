import React,{useState} from 'react';
import {day,SHARING,RESPONSE,pretty} from './quotationUtils.js';
export default function QuoteActionForm({action,busy,onSubmit,onCancel}){
 const review=['approve','request_changes'].includes(action),share=action==='share';
 const [form,F]=useState({channel:share?'email':'email',reference:'',person:'',decisionDate:day(),note:''});
 const set=e=>F(x=>({...x,[e.target.name]:e.target.value}));
 const actionLabel={approve:'Approve internally',request_changes:'Request changes',share:'Record quotation sharing',accepted:'Record customer acceptance',rejected:'Record customer rejection',customer_changes_requested:'Record customer change request'}[action];
 return <form className="adm-card sow-quote-card sow-quote-form" onSubmit={e=>{e.preventDefault();onSubmit(form)}}>
 <h2>{actionLabel}</h2>{!review&&<p className="sow-quote-notice">{share?'Send the approved PDF to the customer using your chosen channel first. This action records the sharing; it does not send an email or WhatsApp message.':'Record an actual response received from the customer. Keep their evidence/reference. This is a staff-entered record, not an electronic signature or a customer login.'}</p>}
 {!review&&<div className="sow-quote-grid"><label>Channel<select name="channel" value={form.channel} onChange={set} disabled={busy}>{(share?SHARING:RESPONSE).map(x=><option key={x} value={x}>{pretty(x)}</option>)}</select></label>{!share&&<><label>Customer / authorized contact<input name="person" value={form.person} onChange={set} maxLength={120} required disabled={busy}/></label><label>Response date (IST)<input name="decisionDate" type="date" value={form.decisionDate} onChange={set} max={day()} required disabled={busy}/></label></>}
 <label className="sow-quote-wide">Evidence / message reference<input name="reference" value={form.reference} onChange={set} maxLength={300} required disabled={busy} placeholder="e.g. Email subject and date, message ID or meeting record"/></label></div>}
 {!share&&<label>{review?'Internal review note':'Customer response notes'}<textarea name="note" value={form.note} onChange={set} disabled={busy} maxLength={500} required={['request_changes','rejected','customer_changes_requested'].includes(action)} rows={3}/></label>}
 <div className="sow-quote-actions"><button className="adm-primary" disabled={busy}>{busy?'Saving…':actionLabel}</button><button type="button" className="crm-outline" onClick={onCancel} disabled={busy}>Cancel</button></div></form>
}
