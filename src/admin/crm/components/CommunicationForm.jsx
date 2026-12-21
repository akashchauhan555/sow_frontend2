import React,{useState} from 'react';
import {channels,outcomes,pretty,contactNumber} from '../constants.js';
export default function CommunicationForm({lead,onLog,busy}){
 const [form,setForm]=useState({channel:'call',outcome:'connected',text:''});
 const phone=contactNumber(lead.phone),whatsapp=phone.startsWith('+')?phone.slice(1):'';
 const text='Hello '+lead.name+', this is Story of Walls. Thank you for your enquiry ('+lead.leadId+'). We would like to discuss your project.';
 const change=e=>setForm(x=>({...x,[e.target.name]:e.target.value}));
 return <section className="adm-card crm-editor"><h2>Contact & communication</h2><div className="crm-contact-actions">{phone&&<a className="crm-outline" href={'tel:'+phone}>Call client</a>}{whatsapp&&<a className="crm-outline" href={'https://wa.me/'+whatsapp+'?text='+encodeURIComponent(text)} target="_blank" rel="noreferrer">WhatsApp</a>}{lead.email&&<a className="crm-outline" href={'mailto:'+encodeURIComponent(lead.email)+'?subject='+encodeURIComponent('Story of Walls — '+lead.leadId)+'&body='+encodeURIComponent(text)}>Email</a>}</div><p className="crm-muted">These links open your calling or messaging app. Record the actual outcome below; opening a link does not mark the client as contacted.</p>
 <form onSubmit={e=>{e.preventDefault();onLog(form)}}>
 <div className="crm-grid"><label>Channel<select name="channel" value={form.channel} onChange={change}>{channels.map(v=><option key={v} value={v}>{pretty(v)}</option>)}</select></label><label>Outcome<select name="outcome" value={form.outcome} onChange={change}>{outcomes.map(v=><option key={v} value={v}>{pretty(v)}</option>)}</select></label></div><label>Conversation summary<textarea name="text" value={form.text} onChange={change} required maxLength={2000} rows={3}/></label><button className="adm-primary" disabled={busy}>Record communication</button></form></section>
}
