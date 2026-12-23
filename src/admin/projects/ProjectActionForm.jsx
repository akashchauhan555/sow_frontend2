import React,{useState} from 'react';
export default function ProjectActionForm({kind,busy,payment,save,cancel}){
 const [reason,R]=useState(''),voiding=kind==='void';
 return <form className="adm-card sow-project-card sow-project-form" onSubmit={e=>{e.preventDefault();save(reason)}}>
 <h2>{voiding?'Void erroneous payment entry':'Cancel pre-activation project record'}</h2>
 <p className="sow-project-notice">{voiding?'This corrects an erroneous ledger entry and preserves its original receipt. It does not send money back, execute a refund or cancel a bank payment. A replacement payment can be recorded if appropriate.':'This permanently marks this internal pre-activation record cancelled. It will not cancel an external agreement, refund payments or automatically close the lead. Only proceed after resolving the external agreement.'}</p>
 {payment&&<p>{payment.receiptNumber}</p>}
 <label>{voiding?'Correction reason':'Cancellation reason / supporting reference'}<textarea rows={3} maxLength={500} value={reason} onChange={e=>R(e.target.value)} required disabled={busy}/></label>
 <div className="sow-project-actions"><button className="adm-primary" disabled={busy}>{busy?'Saving…':voiding?'Confirm void':'Confirm cancellation'}</button><button type="button" className="crm-outline" disabled={busy} onClick={cancel}>Back</button></div></form>
}
