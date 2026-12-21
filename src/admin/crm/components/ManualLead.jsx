import React,{useState} from 'react';
import {emptyProject,manualSources,priorities,pretty} from '../constants.js';
import ProjectFields from './ProjectFields.jsx';
export default function ManualLead({onSave,onCancel,busy}){
 const [form,setForm]=useState({name:'',email:'',phone:'',service:'construction',message:'',source:'manual',priority:'normal'}),[project,setProject]=useState(emptyProject);
 const change=e=>setForm(v=>({...v,[e.target.name]:e.target.value}));
 return <section className="adm-card crm-editor"><div className="crm-actions"><h2>New manual lead</h2><button type="button" disabled={busy} onClick={onCancel}>Cancel</button></div><form onSubmit={e=>{e.preventDefault();onSave({...form,project})}}>
 <div className="crm-grid"><label>Client name<input name="name" required maxLength={120} value={form.name} onChange={change}/></label><label>Phone<input name="phone" type="tel" required maxLength={25} value={form.phone} onChange={change}/></label><label>Email (optional)<input name="email" type="email" maxLength={120} value={form.email} onChange={change}/></label><label>Service<select name="service" value={form.service} onChange={change}><option value="construction">Construction</option><option value="interior">Interior</option><option value="other">Other</option></select></label><label>Source<select name="source" value={form.source} onChange={change}>{manualSources.map(v=><option key={v} value={v}>{pretty(v)}</option>)}</select></label><label>Priority<select name="priority" value={form.priority} onChange={change}>{priorities.map(v=><option key={v} value={v}>{pretty(v)}</option>)}</select></label></div>
 <label>Initial enquiry / message<textarea name="message" rows={3} required maxLength={2000} value={form.message} onChange={change}/></label>
 <h3>Project details (optional)</h3><ProjectFields value={project} onChange={setProject}/>
 <button className="adm-primary" disabled={busy}>{busy?'Creating…':'Create lead'}</button></form></section>
}
