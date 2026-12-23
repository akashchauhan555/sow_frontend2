import LeadExecution from '../execution/LeadExecution.jsx';
import LeadDiscovery from '../discovery/LeadDiscovery.jsx';
import LeadQuotations from '../quotations/LeadQuotations.jsx';
import LeadProject from '../projects/LeadProject.jsx';
import LeadSchedule from '../scheduling/LeadSchedule.jsx';
import React,{useEffect,useState} from 'react';
import {statuses,categories,priorities,pretty,leadVersion,emptyProject,displayDate} from './constants.js';
import ProjectFields from './components/ProjectFields.jsx';
import CommunicationForm from './components/CommunicationForm.jsx';
import ActivityTimeline from './components/ActivityTimeline.jsx';
import PackageSnapshot from './components/PackageSnapshot.jsx';
export {statuses,categories} from './constants.js';
function initial(lead){return {status:lead.status,category:lead.category,priority:lead.priority||'normal',followUp:lead.followUp||'',project:{...emptyProject(),...lead.project},note:'',reason:''};}
export default function LeadEditor({lead,onSave,onClose,onAssign,onLog,onReload,onOpen,busy,team,canAssign,initialTab}){
 const [tab,setTab]=useState(['schedule','discovery','quotations','projects','execution'].includes(initialTab)?initialTab:'details'),[form,setForm]=useState(()=>initial(lead)),[assignee,setAssignee]=useState(lead.assignedTo?._id||'');
 useEffect(()=>{setForm(initial(lead));setAssignee(lead.assignedTo?._id||'')},[lead._id,lead.updatedAt,lead.__v]);
 const requiresReason=form.status!==lead.status&&['lost','invalid','closed'].includes(form.status);
 const dirty=JSON.stringify(form)!==JSON.stringify(initial(lead));
 const change=e=>{const {name,value}=e.target;setForm(x=>({...x,[name]:value}))};
 return <div className="crm-detail">
 <div className="crm-actions"><button className="crm-outline" onClick={()=>{if(!dirty||window.confirm('Discard unsaved overview changes?'))onClose()}} disabled={busy}>← Back to leads</button><button className="crm-outline" disabled={busy} onClick={()=>{if(!dirty||window.confirm('Discard unsaved overview changes and reload?'))onReload()}}>Reload lead</button></div>
 <section className="adm-card crm-summary"><div className="crm-lead-head"><small className="crm-ref">{lead.leadId}</small><span className={'crm-pill crm-priority-'+lead.priority}>{pretty(lead.priority)}</span></div><h1>{lead.name}</h1><p>{lead.phone}{lead.email?' · '+lead.email:''}</p><div className="crm-lead-meta"><span className="crm-pill">{pretty(lead.status)}</span><span>{pretty(lead.category)} · {pretty(lead.source)}</span></div>{lead.customer&&<small className="crm-ref">Customer record: {lead.customer}</small>}<small>Received {displayDate(lead.createdAt)} · Owner: {lead.assignedTo?.name||'Unassigned'}{lead.assignedTo?.active===false?' (inactive)':''}</small>
 <div className="crm-grid"><div><strong>Service</strong><p>{lead.service}</p></div><div><strong>Next follow-up</strong><p>{lead.followUp||'Not scheduled'}</p></div><div><strong>Origin</strong><p>{pretty(lead.origin||lead.source)}</p></div></div>
 {lead.relatedCount>0&&<p className="crm-warning">Same contact: {lead.relatedCount} other accessible {lead.relatedCount===1?'lead':'leads'}. Verify whether these are repeat enquiries or separate projects.</p>}
 </section>
 <nav className="crm-tabs" aria-label="Lead details">{[['details','Overview'],['contact','Communication'],['schedule','Appointments'],['discovery','Project discovery'],['quotations','Quotations & BOQ'],['projects','Project & contracts'],['execution','Execution & progress'],['timeline','Activity timeline'],['related','Related leads']].map(([key,label])=><button type="button" key={key} className={tab===key?'active':''} onClick={()=>setTab(key)}>{label}</button>)}</nav>
 {tab==='details'&&<>
 <section className="adm-card crm-editor"><h2>Original enquiry</h2><p className="crm-message">{lead.message}</p><PackageSnapshot snapshot={lead.packageSnapshot}/>
 <details className="crm-attribution"><summary>Enquiry attribution & consent</summary><p>Privacy consent: {lead.consentAt?displayDate(lead.consentAt):'Not recorded (legacy/manual enquiry)'}</p>{Object.entries(lead.attribution||{}).map(([k,v])=><p key={k}>{pretty(k)}: {v}</p>)}</details></section>
 <section className="adm-card crm-editor"><h2>Manage lead</h2><form onSubmit={e=>{e.preventDefault();onSave({...form,followUp:form.followUp||null,...leadVersion(lead)})}}>
 <div className="crm-grid"><label>Status<select name="status" value={form.status} onChange={change}>{statuses.map(v=><option key={v} value={v}>{pretty(v)}</option>)}</select></label><label>Category<select name="category" value={form.category} onChange={change}>{categories.map(v=><option key={v} value={v}>{pretty(v)}</option>)}</select></label><label>Priority<select name="priority" value={form.priority} onChange={change}>{priorities.map(v=><option key={v} value={v}>{pretty(v)}</option>)}</select></label><label>Follow-up date<input name="followUp" type="date" value={form.followUp} onChange={change}/></label></div>
 {requiresReason&&<label>Closing reason<input name="reason" value={form.reason} required maxLength={500} onChange={change}/></label>}
 <h3>Project requirements</h3><ProjectFields value={form.project} onChange={project=>setForm(f=>({...f,project}))}/><label>Internal note<textarea name="note" value={form.note} maxLength={2000} rows={3} onChange={change}/></label><button className="adm-primary" disabled={busy||!dirty}>{busy?'Saving…':'Save lead'}</button></form></section>
 {canAssign&&<section className="adm-card crm-editor"><h2>Lead owner</h2><form onSubmit={e=>{e.preventDefault();onAssign({assignedTo:assignee||null,...leadVersion(lead)})}}><label>Assign to<select value={assignee} onChange={e=>setAssignee(e.target.value)}><option value="">Unassigned</option>{team.filter(x=>x.active||x._id===assignee).map(x=><option key={x._id} value={x._id} disabled={!x.active}>{x.name} · {pretty(x.role)}{!x.active?' (inactive)':''}</option>)}</select></label>{dirty&&<p className="crm-muted">Save pending lead edits before changing the owner.</p>}<button className="adm-primary" disabled={busy||dirty||assignee===(lead.assignedTo?._id||'')}>Update assignment</button></form></section>}
 </>}
 {tab==='contact'&&<>{dirty&&<p className="crm-warning">Save pending overview edits before logging communication.</p>}<CommunicationForm key={lead.updatedAt+lead.__v} lead={lead} busy={busy||dirty} onLog={body=>onLog({...body,...leadVersion(lead)})}/><section className="adm-card"><h2>Communication history</h2><ActivityTimeline lead={{activities:(lead.activities||[]).filter(a=>a.type==='communication')}}/></section></>}
 {tab==='schedule'&&<LeadSchedule lead={lead} blocked={dirty} onChanged={()=>{onReload();window.dispatchEvent(new Event('sow-crm-reminders-updated'))}}/>}
 {tab==='discovery'&&<LeadDiscovery lead={lead} blocked={dirty} onChanged={onReload}/>}
 {tab==='quotations'&&<LeadQuotations lead={lead} blocked={dirty} onChanged={onReload}/>}
 {tab==='projects'&&<LeadProject lead={lead} blocked={dirty} onChanged={onReload}/>}
 {tab==='execution'&&<LeadExecution lead={lead} blocked={dirty} onChanged={onReload}/>}
 {tab==='timeline'&&<section className="adm-card"><h2>Activity timeline</h2><ActivityTimeline lead={lead}/></section>}
 {tab==='related'&&<section className="adm-card"><h2>Related enquiries ({lead.relatedCount||0})</h2><p className="crm-muted">Linked by contact phone. These records remain separate leads; no automatic merge is performed.</p>{(lead.related||[]).map(x=><article className="adm-record" key={x._id}><strong>{x.leadId} · {x.name}</strong><p>{pretty(x.status)} · {x.service}{x.packageSnapshot?' · '+x.packageSnapshot.name:''}</p><small>{displayDate(x.createdAt)} · {x.project?.location||'Location not recorded'}</small><button className="crm-outline" disabled={busy} onClick={()=>{if(!dirty||window.confirm('Discard unsaved overview changes?'))onOpen(x._id)}}>Open lead</button></article>)}{!lead.relatedCount&&<p>No other accessible enquiries for this contact.</p>}{lead.relatedCount>10&&<p>Showing latest 10; use phone search to see accessible matches.</p>}</section>}
 </div>
}
