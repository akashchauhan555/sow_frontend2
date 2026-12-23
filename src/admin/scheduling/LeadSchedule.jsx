import React,{useEffect,useRef,useState} from 'react';
import {useAuth} from '../auth/AuthContext.jsx';
import AppointmentForm from './AppointmentForm.jsx';
import DeliveryHistory from './DeliveryHistory.jsx';
import {TERMINAL,pretty,eventLabel,showDate,schedulePath,versionOf} from './scheduleUtils.js';
import './schedule.css';

export default function LeadSchedule({lead,blocked=false,onChanged}){
 const {request,admin}=useAuth();
 const [state,S]=useState(null),[error,E]=useState(''),[busy,B]=useState(false),[form,F]=useState(null),[outcome,O]=useState(null),[result,R]=useState(''),[revision,V]=useState(0);
 const lock=useRef(false),base=schedulePath(lead._id);
 useEffect(()=>{let live=true;E('');request(base).then(data=>{if(live)S(data)}).catch(e=>live&&E(e.message));return()=>{live=false}},[base,lead.updatedAt,lead.__v,revision]);
 async function save(path,method,body){
  if(lock.current||blocked||!state)return;lock.current=true;B(true);E('');
  try{const data=await request(base+path,{method,body:{...body,...versionOf(state)}});S(data);F(null);O(null);R('');onChanged?.();}
  catch(e){E(e.message);}finally{lock.current=false;B(false);}
 }
 if(!state)return <section className="adm-card"><p role={error?'alert':'status'}>{error||'Loading schedule…'}</p><button className="crm-outline" onClick={()=>V(v=>v+1)}>Reload</button></section>;
 const terminal=TERMINAL.includes(state.leadStatus),events=[...state.events].sort((a,b)=>Number(b.status==='scheduled')-Number(a.status==='scheduled')||+new Date(a.startAt)-+new Date(b.startAt));
 const disabled=busy||blocked;
 return <div className="sow-schedule-workspace">
 {error&&<p role="alert" className="sow-schedule-alert">{error}</p>}
 {blocked&&<p className="crm-warning">Save or discard pending Overview changes before updating the schedule.</p>}
 <section className="adm-card sow-schedule-card"><div className="sow-schedule-head"><div><h2>Appointments & follow-ups</h2><p className="sow-schedule-muted">Schedule consultations, site visits, meetings and timed follow-ups.</p></div><div className="sow-schedule-actions"><button className="crm-outline" disabled={busy} onClick={()=>V(v=>v+1)}>Refresh</button><button className="adm-primary" disabled={disabled||terminal} onClick={()=>{F('new');O(null)}}>+ Schedule event</button></div></div>
 {terminal&&<p className="crm-warning">This lead is closed. Reopen it before creating or rescheduling an event.</p>}
 {form==='new'&&<AppointmentForm emailAvailable={state.emailAvailable} busy={disabled} onCancel={()=>F(null)} onSubmit={body=>save('/events','POST',body)}/>}
 {lead.followUp&&<p className="sow-schedule-muted">Existing date-only follow-up: {lead.followUp}. This remains editable in Overview and appears in reminders, without a timed email.</p>}
 {!events.length&&<p>No scheduled events yet.</p>}
 <div className="sow-schedule-events">{events.map(event=>{
 const active=event.status==='scheduled',overdue=active&&+new Date(event.endAt)<=Date.now(),due=active&&!event.reminderDismissedAt&&+new Date(event.reminderAt)<=Date.now();
 return <article className="sow-schedule-event" key={event._id}><div className="sow-schedule-head"><div><strong>{eventLabel(event.type)}</strong><p>{showDate(event.startAt)} — {event.durationMinutes} min</p></div><span className={'sow-schedule-badge '+(overdue||event.status==='no_show'?'is-danger':event.status==='completed'?'is-good':'is-warn')}>{overdue?'Overdue':pretty(event.status)}</span></div>
 <div className="sow-schedule-meta"><span>{pretty(event.mode)}</span>{event.location&&<span>{event.location}</span>}<span>{event.notifyCustomer?'Customer email enabled':'Internal only'}</span></div>
 {event.note&&<p className="crm-message">Note: {event.note}</p>}{event.result&&<p className="crm-message">Outcome: {event.result}</p>}{active&&<p className="sow-schedule-muted">Reminder: {showDate(event.reminderAt)}{event.reminderDismissedAt?' (acknowledged)':''}</p>}
 {active&&<div className="sow-schedule-actions"><button className="crm-outline" disabled={disabled||terminal} onClick={()=>{F(event._id);O(null)}}>Reschedule</button>{[['complete','Complete'],['cancel','Cancel event'],['no_show','No-show']].map(([action,label])=><button className="crm-outline" key={action} disabled={disabled||(action==='no_show'&&!overdue)} onClick={()=>{O({id:event._id,action});F(null);R('')}}>{label}</button>)}{due&&<button className="crm-outline" disabled={disabled} onClick={()=>save('/events/'+event._id,'PATCH',{action:'acknowledge'})}>Acknowledge reminder</button>}</div>}
 {form===event._id&&<AppointmentForm key={event._id+event.revision} event={event} emailAvailable={state.emailAvailable} busy={disabled} onCancel={()=>F(null)} onSubmit={body=>save('/events/'+event._id,'PATCH',{...body,action:'reschedule'})}/>}
 {outcome?.id===event._id&&<form className="sow-schedule-form" onSubmit={e=>{e.preventDefault();save('/events/'+event._id,'PATCH',{action:outcome.action,result})}}><label>{outcome.action==='complete'?'Meeting outcome':'Reason'}<textarea value={result} onChange={e=>R(e.target.value)} required maxLength={500} rows={2}/></label><div className="sow-schedule-actions"><button type="button" className="crm-outline" onClick={()=>O(null)}>Back</button><button className="adm-primary" disabled={disabled}>Confirm {pretty(outcome.action)}</button></div></form>}
 </article>})}</div>
 </section>
 <DeliveryHistory state={state} canRetry={admin.role==='superadmin'} busy={disabled} onRetry={id=>save('/mail/'+id+'/retry','POST',{})}/>
 </div>
}
