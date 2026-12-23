import React,{useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {useAuth} from '../auth/AuthContext.jsx';
import {addDays,istDate,weekStart,dayLabel,itemsForDay,eventLabel,showTime,pretty,leadLink} from './scheduleUtils.js';
import '../crm/crm.css';
import './schedule.css';
export default function CalendarPage(){
 const {admin,request}=useAuth(),allowed=['sales','superadmin'].includes(admin.role);
 const [start,S]=useState(()=>weekStart(istDate())),[state,D]=useState(null),[error,E]=useState(''),[revision,R]=useState(0);
 const [filter,F]=useState('all'),end=addDays(start,6);
 useEffect(()=>{if(!allowed)return;let live=true;D(null);E('');request('crm/schedule/calendar?'+new URLSearchParams({from:start,to:end})).then(x=>live&&D(x)).catch(e=>live&&E(e.message));return()=>{live=false}},[start,end,revision,allowed]);
 if(!allowed)return <p>Permission denied.</p>;
 const days=Array.from({length:7},(_,i)=>addDays(start,i));
 return <div className="sow-schedule-workspace"><div className="sow-schedule-head"><div><h1>CRM calendar</h1><p>Weekly appointment and follow-up schedule · India Standard Time</p></div><Link to="/admin/enquiries" className="adm-primary">Open CRM</Link></div>
 <section className="adm-card sow-calendar-toolbar"><div className="sow-schedule-actions"><button className="crm-outline" onClick={()=>S(addDays(start,-7))} aria-label="Previous week">←</button><button className="crm-outline" onClick={()=>S(weekStart(istDate()))}>Today</button><button className="crm-outline" onClick={()=>S(addDays(start,7))} aria-label="Next week">→</button><strong>{dayLabel(start)} – {dayLabel(end)}</strong></div><label>Go to week<input type="date" value={start} onChange={e=>{if(e.target.value)S(weekStart(e.target.value))}}/></label><label>Show<select value={filter} onChange={e=>F(e.target.value)}><option value="all">All events</option><option value="scheduled">Scheduled</option><option value="completed">Completed</option><option value="cancelled">Cancelled</option><option value="no_show">No-show</option><option value="legacy">Date-only follow-ups</option></select></label><button className="crm-outline" onClick={()=>R(v=>v+1)}>Refresh</button></section>
 {error?<p role="alert">{error}</p>:!state?<p>Loading calendar…</p>:<>
 {state.truncated&&<p className="crm-warning">This week contains more events than can be shown. Review individual leads for full records.</p>}
 <div className="sow-calendar-grid">{days.map(day=>{
 const items=itemsForDay(state.items,day).filter(x=>filter==='all'||(x.event?x.event.status===filter:filter==='legacy'));
 return <section key={day} className={'sow-calendar-day '+(day===istDate()?'today':'')}><header><strong>{dayLabel(day)}</strong><span>{items.length}</span></header>{!items.length&&<p className="sow-schedule-muted">No events</p>}{items.map(x=><Link key={x.id+(x.legacyDate||'')} className={'sow-calendar-item '+(x.event?.status==='cancelled'?'cancelled':'')} to={leadLink(x.leadObjectId)}><small>{x.event?showTime(x.event.startAt):'All day'}</small><strong>{x.event?eventLabel(x.event.type):'Follow-up date'}</strong><span>{x.name}</span><span className="sow-schedule-muted">{x.owner}</span><small>{x.event?pretty(x.event.status):'Date only'}</small></Link>)}</section>})}</div></>}
 </div>
}
