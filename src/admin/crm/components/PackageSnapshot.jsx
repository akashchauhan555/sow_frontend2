import React from 'react';
import {displayDate} from '../constants.js';
export default function PackageSnapshot({snapshot}){
 if(!snapshot)return <p className="crm-muted">No verified package snapshot. Older or general enquiries may only have package details in the original message.</p>;
 return <section className="crm-snapshot"><h3>{snapshot.name} · {snapshot.location}</h3><p><strong>{snapshot.pricePerSqft==null?'Price on request':'₹'+Number(snapshot.pricePerSqft).toLocaleString('en-IN')+' / sq ft'}</strong>{snapshot.taxNote?' · '+snapshot.taxNote:''}</p><small>Captured {displayDate(snapshot.capturedAt)} · Not a final quotation</small>{snapshot.specifications?.length>0&&<details><summary>View selected package specifications</summary>{snapshot.specifications.map((x,i)=><div key={i} className="crm-spec"><strong>{x.title}</strong><p className="crm-message">{x.description}</p></div>)}</details>}</section>
}
