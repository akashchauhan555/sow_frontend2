import React,{useState} from 'react';
import {EVENT_TYPES,MODES,REMINDERS,istLocal,makeForm} from './scheduleUtils.js';
export default function AppointmentForm({event,emailAvailable,busy,onSubmit,onCancel}){
 const [form,setForm]=useState(()=>makeForm(event));
 const change=e=>{const {name,value,type,checked}=e.target;setForm(old=>({...old,[name]:type==='checkbox'?checked:['durationMinutes','reminderMinutes'].includes(name)?Number(value):value,...(name==='type'&&value==='site_visit'?{mode:'in_person'}:{}),...(name==='type'&&value==='follow_up'?{notifyCustomer:false}:{})}));};
 return <form className="sow-schedule-form" onSubmit={e=>{e.preventDefault();onSubmit(form)}}>
 <div className="sow-schedule-grid">
 <label>Event type<select name="type" value={form.type} onChange={change} disabled={Boolean(event)||busy}>{EVENT_TYPES.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>
 <label>Date and time (IST)<input name="startLocal" type="datetime-local" min={istLocal()} value={form.startLocal} onChange={change} required disabled={busy}/></label>
 <label>Duration (minutes)<input type="number" name="durationMinutes" min="10" max="480" step="1" value={form.durationMinutes} onChange={change} required disabled={busy}/></label>
 <label>Meeting mode<select name="mode" value={form.mode} onChange={change} disabled={busy||form.type==='site_visit'}>{MODES.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>
 <label>Reminder<select name="reminderMinutes" value={form.reminderMinutes} onChange={change} disabled={busy}>{REMINDERS.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>
 <label>Location / meeting details<input name="location" value={form.location} onChange={change} maxLength={300} required={form.mode!=='phone'} disabled={busy} placeholder={form.mode==='online'?'Meeting link or access details':'Address or meeting point'}/></label>
 </div>
 <label>Internal note (not sent to customer)<textarea name="note" value={form.note} onChange={change} maxLength={1000} rows={3} disabled={busy}/></label>
 {form.type!=='follow_up'&&<div className="sow-schedule-check"><label><input type="checkbox" name="notifyCustomer" checked={form.notifyCustomer} onChange={change} disabled={busy||!emailAvailable||Boolean(event?.notifyCustomer)}/> Email confirmation and reminder to customer</label><small>{!emailAvailable?'No email address is available for this lead.':event?.notifyCustomer?'Keep customer informed when changing the shared appointment.':'Only enable after agreeing the appointment with the customer.'}</small></div>}
 <p className="sow-schedule-muted">Times are in India Standard Time. The assigned sales owner receives a reminder (or the CRM inbox for unassigned leads). Appointment changes do not automatically change the CRM lead stage.</p>
 <div className="sow-schedule-actions"><button type="button" className="crm-outline" disabled={busy} onClick={onCancel}>Cancel</button><button className="adm-primary" disabled={busy}>{busy?'Saving…':event?'Save new time':'Schedule event'}</button></div>
 </form>
}
