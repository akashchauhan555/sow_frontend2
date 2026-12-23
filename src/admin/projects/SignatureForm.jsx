import React,{useState} from 'react';
import {day} from './projectUtils.js';
export default function SignatureForm({state,busy,save,cancel}){
 const e=state.project;
 const [form,F]=useState({agreementDate:day(),customerSigner:e.quote.customer.name,companySigner:'',reference:'',documentId:''});
 const set=ev=>F(x=>({...x,[ev.target.name]:ev.target.value}));
 return <form className="adm-card sow-project-card sow-project-form" onSubmit={ev=>{ev.preventDefault();save(form)}}>
 <h2>Record externally signed agreement</h2><p className="sow-project-notice">Confirm both parties have actually signed the agreement. This action locks the contract draft and payment schedule; it does not create signatures or send an agreement.</p>
 <div className="sow-project-grid"><label>Signed agreement date (IST)<input required name="agreementDate" type="date" min={e.quote.acceptedDate} max={day()} value={form.agreementDate} onChange={set} disabled={busy}/></label>
 <label>Customer / authorized signer<input name="customerSigner" maxLength={120} required value={form.customerSigner} onChange={set} disabled={busy}/></label><label>Company authorized signer<input name="companySigner" maxLength={120} required value={form.companySigner} onChange={set} disabled={busy}/></label>
 <label>Signed PDF (optional)<select name="documentId" value={form.documentId} onChange={set} disabled={busy}><option value="">External evidence / reference only</option>{state.documents.map(d=><option key={d._id} value={d._id}>{d.name}</option>)}</select><small>Upload the actual signed PDF via Project discovery → Documents before linking it here.</small></label>
 <label className="sow-project-wide">Agreement evidence / reference<textarea required rows={3} maxLength={300} name="reference" value={form.reference} onChange={set} disabled={busy} placeholder="Agreement number, signed copy location or other verified evidence"/></label></div>
 <div className="sow-project-actions"><button className="adm-primary" disabled={busy}>{busy?'Saving…':'Confirm agreement recorded'}</button><button type="button" className="crm-outline" onClick={cancel} disabled={busy}>Cancel</button></div></form>
}
