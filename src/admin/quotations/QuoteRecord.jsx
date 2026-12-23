import React from 'react';
import QuoteTotals from './QuoteTotals.jsx';
import {pretty,money,fmtDate,displayDate,UNIT_LABELS,PDF_STATUSES} from './quotationUtils.js';
export default function QuoteRecord({quote,current,busy,onDownload,actions}){
 const q=quote;
 return <article className="adm-card sow-quote-card">
 <div className="sow-quote-head"><div><p className="sow-quote-muted sow-quote-ref">{q.quoteNumber} · Revision {q.revision}</p><h2>{q.title}</h2><p className="sow-quote-muted">Created by {q.createdByName} · {fmtDate(q.createdAt)}</p></div><span className={'sow-quote-badge '+(['accepted','approved','shared'].includes(q.status)?'good':['rejected','changes_requested','customer_changes_requested'].includes(q.status)?'warn':'')}>{q.supersededByRevision?'Superseded by R'+q.supersededByRevision:pretty(q.status)}</span></div>
 <div className="sow-quote-metadata"><span>Customer: <strong>{q.customer.name}</strong></span><span>Requirement R{q.requirementRevision}</span><span>Valid through: <strong>{displayDate(q.validUntil)} IST</strong></span><span>{q.siteReportId?'Site report linked':'No site report linked'}</span></div>
 <p className="sow-quote-text">{q.scope}</p>
 {q.revisionReason&&<p className="sow-quote-muted">Revision reason: {q.revisionReason}</p>}
 <QuoteTotals totals={q.totals}/>
 <details className="sow-quote-details" open={current?undefined:false}><summary>View BOQ & commercial details ({q.lines.length} items)</summary>
 <div className="sow-quote-table-wrap" tabIndex={0} aria-label="Bill of quantities table"><table className="sow-quote-table"><thead><tr><th>Item</th><th>Qty / unit</th><th>Material rate</th><th>Labour rate</th><th>Other rate</th><th>Unit selling price</th><th>Cost</th><th>Amount</th></tr></thead><tbody>{q.lines.map((x,i)=><tr key={i}><td><strong>{x.description}</strong><small>{pretty(x.category)}</small></td><td>{x.quantityMilli/1000} {UNIT_LABELS[x.unit]}</td>{[x.materialRatePaise,x.labourRatePaise,x.otherRatePaise,x.sellingRatePaise,x.costPaise,x.amountPaise].map((p,j)=><td key={j}>{money(p)}</td>)}</tr>)}</tbody></table></div>
 <dl className="sow-quote-facts">{[['timeline','Timeline'],['inclusions','Inclusions'],['exclusions','Exclusions'],['paymentTerms','Payment terms'],['terms','Commercial terms'],['internalNote','Internal note']].filter(([k])=>q[k]).map(([k,label])=><div key={k}><dt>{label}</dt><dd>{q[k]}</dd></div>)}</dl></details>
 {q.reviewedAt&&<p className="sow-quote-notice">Internal review: {q.reviewedByName} · {fmtDate(q.reviewedAt)}{q.reviewNote?' — '+q.reviewNote:''}</p>}
 {q.shared&&<p className="sow-quote-notice">Sharing recorded by {q.shared.byName} via {pretty(q.shared.channel)} · {fmtDate(q.shared.at)}<br/>Reference: {q.shared.reference}</p>}
 {q.response&&<div className="sow-quote-notice"><strong>Customer response: {pretty(q.status)}</strong><p>{q.response.person} · {pretty(q.response.channel)} · {displayDate(q.response.decisionDate)} IST</p><p>Evidence/reference: {q.response.reference}</p>{q.response.note&&<p>{q.response.note}</p>}<small>Recorded by {q.response.byName} · {fmtDate(q.response.recordedAt)}</small></div>}
 <div className="sow-quote-actions">{PDF_STATUSES.includes(q.status)&&<button type="button" className="crm-outline" disabled={busy} onClick={()=>onDownload(q)}>Download quotation PDF</button>}{actions}</div>
 </article>
}
