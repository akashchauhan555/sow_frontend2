import React,{useEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {useAuth} from '../auth/AuthContext.jsx';
import {eventLabel,showDate,leadLink,schedulePath,versionOf} from './scheduleUtils.js';
import '../crm/crm.css';
import './schedule.css';
export default function ReminderPage(){
 const {admin,request}=useAuth(),allowed=['sales','superadmin'].includes(admin.role);
 const [data,D]=useState(null),[error,E]=useState(''),[busy,B]=useState(''),[revision,R]=useState(0);
 const lock=useRef(false);
 useEffect(()=>{if(!allowed)return;let live=true;const load=()=>request('crm/schedule/reminders').then(x=>live&&D(x)).catch(e=>live&&E(e.message));load();const timer=setInterval(load,60000);return()=>{live=false;clearInterval(timer)}},[revision,allowed]);
 if(!allowed)return <p>Permission denied.</p>;
 async function acknowledge(item){
  if(lock.current)return;lock.current=true;B(item.id);E('');
  try{const base=schedulePath(item.leadObjectId),state=await request(base);await request(base+'/events/'+item.event._id,{method:'PATCH',body:{action:'acknowledge',...versionOf(state)}});R(v=>v+1);window.dispatchEvent(new Event('sow-crm-reminders-updated'));}
  catch(e){E(e.message);}finally{lock.current=false;B('');}
 }
 return <div className="sow-schedule-workspace"><div className="sow-schedule-head"><div><h1>Reminder centre</h1><p>Due and overdue tasks for your accessible leads · IST</p></div><div className="sow-schedule-actions"><Link className="crm-outline" to="/admin/crm-calendar">Calendar</Link><button className="crm-outline" onClick={()=>{E('');R(v=>v+1)}}>Refresh</button></div></div>
 {error&&<p role="alert">{error}</p>}
 {!data?<p>Loading reminders…</p>:<><div className="adm-card sow-schedule-head"><div><p className="sow-schedule-muted">Needs attention</p><h2>{data.count} reminders</h2></div><p>Overdue events remain visible until their outcome is recorded.</p></div>{data.truncated&&<p className="crm-warning">Showing the earliest 200 items at most. Complete old tasks to see more.</p>}
 {!data.items.length?<section className="adm-card">You’re all caught up.</section>:<div className="sow-reminder-list">{[...data.items].sort((a,b)=>Number(b.overdue)-Number(a.overdue)).map(item=><article className="adm-card sow-reminder-item" key={item.id+(item.legacyDate||'')}><div><span className={'sow-schedule-badge '+(item.overdue?'is-danger':'is-warn')}>{item.overdue?'Overdue':'Due'}</span><h2>{item.event?eventLabel(item.event.type):'Date-only follow-up'}</h2><p>{item.name} · {item.owner}</p><small>{item.event?showDate(item.event.startAt):item.legacyDate}</small></div><div className="sow-schedule-actions"><Link className="adm-primary" to={leadLink(item.leadObjectId)}>Open lead</Link>{item.event&&!item.overdue&&<button className="crm-outline" disabled={Boolean(busy)} onClick={()=>acknowledge(item)}>{busy===item.id?'Saving…':'Acknowledge'}</button>}</div></article>)}</div>}</>}
 </div>
}
