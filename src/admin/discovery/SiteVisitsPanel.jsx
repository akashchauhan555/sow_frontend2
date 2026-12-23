import React,{useState} from 'react';
import {DiscoveryFields,FieldSummary} from './DiscoveryFields.jsx';
import {visitFields,initialVisit,valuesFor,displayDate,istLocal,pretty} from './discoveryUtils.js';
export default function SiteVisitsPanel({lead,state,busy,save}){
 const [edit,E]=useState(null),[form,F]=useState(()=>initialVisit(lead)),[eventId,I]=useState('');
 const editing=edit&&edit!=='new'?state.reports.find(x=>x._id===edit):null;
 function start(report){E(report?report._id:'new');F(initialVisit(lead,report));I('');}
 function selectEvent(e){const id=e.target.value;I(id);const event=state.completedVisits.find(x=>x._id===id);if(event)F(f=>({...f,visitedLocal:istLocal(event.startAt),address:event.location||f.address}));}
 async function submit(e){e.preventDefault();const data=valuesFor(visitFields,form);if(await save(editing?'/visits/'+editing._id:'/visits',editing?'PATCH':'POST',editing?{action:'save',data}:{eventId:eventId||null,data}))E(null);}
 async function finalize(report){if(window.confirm('Finalize this internal report? Its recorded fields will become read-only.'))await save('/visits/'+report._id,'PATCH',{action:'finalize'});}
 return <div className="sow-discovery-stack"><section className="adm-card sow-discovery-card"><div className="sow-discovery-head"><div><h2>Site visit reports</h2><p className="sow-discovery-muted">Record actual site conditions, measurements, observations and next actions.</p></div><button className="adm-primary" disabled={busy} onClick={()=>start(null)}>+ Add report</button></div>
 <div className="sow-discovery-notice">An assessment here is preliminary, not a structural or engineering approval. Verify measurements and feasibility with qualified site professionals.</div>
 {edit&&<form className="sow-discovery-form" onSubmit={submit}><h3>{editing?'Edit draft report':'New site visit report'}</h3>
 {!editing&&<label>Completed site visit appointment (optional)<select value={eventId} onChange={selectEvent} disabled={busy}><option value="">Unscheduled / historical site visit</option>{state.completedVisits.filter(x=>!x.hasReport).map(x=><option value={x._id} key={x._id}>{displayDate(x.startAt)} IST · {x.location||'Site visit'}</option>)}</select><small className="sow-discovery-muted">Appointments must first be marked completed in the Appointments tab.</small></label>}
 <DiscoveryFields fields={visitFields} form={form} disabled={busy} onChange={e=>F(x=>({...x,[e.target.name]:e.target.value}))}/>
 <div className="sow-discovery-actions"><button type="button" className="crm-outline" disabled={busy} onClick={()=>E(null)}>Cancel</button><button className="adm-primary" disabled={busy}>Save report draft</button></div></form>}
 {!state.reports.length&&<p>No site visit report recorded.</p>}
 {state.reports.map(report=><article className="sow-discovery-record" key={report._id}><div className="sow-discovery-head"><div><strong>{report.address}</strong><p>{displayDate(report.visitedAt)} IST</p><p className="sow-discovery-muted">{report.eventId?'Linked appointment':'Standalone visit'} · {report.createdByName}</p></div><span className={'sow-discovery-badge '+(report.status==='finalized'?'good':'')}>{pretty(report.status)}</span></div>
 <details><summary>View report details</summary><FieldSummary fields={visitFields.filter(x=>x[0]!=='visitedLocal')} data={report}/></details>
 {report.finalizedAt&&<p className="sow-discovery-muted">Finalized by {report.finalizedByName} · {displayDate(report.finalizedAt)} IST</p>}
 {report.status==='draft'&&<div className="sow-discovery-actions"><button className="crm-outline" disabled={busy} onClick={()=>start(report)}>Edit draft</button><button className="adm-primary" disabled={busy||Boolean(edit)} onClick={()=>finalize(report)}>Finalize report</button></div>}
 </article>)}
 </section></div>
}
