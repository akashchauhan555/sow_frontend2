import React from 'react';
import BoqEditor from './BoqEditor.jsx';
import QuoteTotals from './QuoteTotals.jsx';
import {day,fmtDate,money,previewQuote} from './quotationUtils.js';
export default function QuoteForm({state,form,onChange,revisionReason,onReason,isRevision,busy,mode,onSubmit,onCancel}){
 const set=(key,value)=>onChange(f=>({...f,[key]:value})),totals=previewQuote(form);
 const change=e=>set(e.target.name,e.target.value);
 return <form className="adm-card sow-quote-card sow-quote-form" onSubmit={onSubmit}>
 <div className="sow-quote-head"><h2>{mode==='edit'?'Edit draft':isRevision?'Create revised quotation':'Prepare quotation'}</h2><button type="button" className="crm-outline" onClick={onCancel} disabled={busy}>Cancel</button></div>
 {isRevision&&<label>Reason for new revision<textarea required maxLength={400} rows={2} value={revisionReason} onChange={e=>onReason(e.target.value)} disabled={busy}/><small>Previous revision becomes superseded when the new draft is saved. Notify the customer if it was already shared.</small></label>}
 <div className="sow-quote-grid">
 <label className="sow-quote-grow">Quotation title<input name="title" required maxLength={120} value={form.title} onChange={change} disabled={busy}/></label>
 <label>Approved requirements<select value={form.requirementRevision} onChange={e=>set('requirementRevision',Number(e.target.value))} disabled={busy}><option value={state.approvedBrief.revision}>Revision {state.approvedBrief.revision}</option></select></label>
 <label>Finalized site visit (optional)<select name="siteReportId" value={form.siteReportId} onChange={change} disabled={busy}><option value="">No report linked</option>{state.siteReports.map(r=><option key={r._id} value={r._id}>{r.address} · {fmtDate(r.visitedAt)}</option>)}</select></label>
 <label>Valid through (IST)<input name="validUntil" required type="date" min={day()} max={day(366)} value={form.validUntil} onChange={change} disabled={busy}/></label>
 <label>Estimated timeline<input name="timeline" maxLength={200} value={form.timeline} onChange={change} disabled={busy}/></label>
 <label className="sow-quote-wide">Scope summary (customer-facing)<textarea name="scope" required rows={3} maxLength={600} value={form.scope} onChange={change} disabled={busy}/></label>
 </div>
 {state.packageSnapshot&&<p className="sow-quote-notice">Enquiry package: <strong>{state.packageSnapshot.name}</strong> · {state.packageSnapshot.pricePerSqft==null?'Rate on request':money(Math.round(state.packageSnapshot.pricePerSqft*100))+'/sq ft'}. Historical enquiry reference only; confirm current scope and rates manually.</p>}
 <BoqEditor lines={form.lines} onChange={v=>set('lines',v)} disabled={busy} maxLines={state.limits.maxLines}/>
 <div className="sow-quote-grid"><label>Fixed discount (₹)<input name="discount" required type="number" min="0" step="0.01" value={form.discount} onChange={change} disabled={busy}/></label><label>Tax rate (%)<input name="taxRate" required type="number" min="0" max="100" step="0.01" value={form.taxRate} onChange={change} disabled={busy}/><small>Enter verified applicable rate; 0 means no tax added.</small></label></div>
 <QuoteTotals totals={totals} preview/>
 <div className="sow-quote-grid">
 {[['inclusions','Inclusions',500],['exclusions','Exclusions',500],['paymentTerms','Payment terms',500],['terms','Commercial terms',800],['internalNote','Internal note (not on PDF)',500]].map(([key,label,max])=><label className={key==='terms'?'sow-quote-wide':''} key={key}>{label}<textarea name={key} maxLength={max} rows={3} value={form[key]} onChange={change} disabled={busy}/></label>)}
 </div>
 <div className="sow-quote-actions"><button className="adm-primary" disabled={busy||!totals}>{busy?'Saving…':'Save draft'}</button><button className="crm-outline" type="button" onClick={onCancel} disabled={busy}>Cancel</button></div>
 <small className="sow-quote-muted">The backend validates all inputs and recalculates every amount in paise before saving.</small></form>
}
