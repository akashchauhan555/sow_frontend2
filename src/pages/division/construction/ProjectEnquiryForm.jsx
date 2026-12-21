import React,{useState,useRef} from 'react';
import {Link} from 'react-router-dom';
import {submitEnquiry,attribution} from '../../../services/enquiries.js';
export default function ProjectEnquiryForm({selection=null,id,onClearSelection}){
 const [busy,setBusy]=useState(false),[status,setStatus]=useState(''),[error,setError]=useState(false);const lock=useRef(false),retry=useRef(null);
 const label=selection?selection.location+' — '+selection.name:'';
 async function submit(e){
  e.preventDefault();if(lock.current)return;const form=e.currentTarget,values=Object.fromEntries(new FormData(form));
  lock.current=true;setBusy(true);setStatus('');setError(false);
  try{
   const result=await submitEnquiry({name:values.name,email:values.email,phone:values.phone,service:'construction',message:['Plot location: '+values.location,label?'Interest: '+label:'',values.message].filter(Boolean).join('\n'),project:{location:values.location,type:values.type,area:values.area,budget:values.budget,timeline:values.timeline,requirements:values.message},...(selection?{packageSelection:selection}:{}),origin:selection?'construction_package':id==='construction-hero-form'?'construction_hero':'construction_advisor',consent:values.consent==='on',attribution:attribution()},retry);
   form.reset();setStatus('Enquiry received. Our team will contact you.'+(result.leadId?' Reference: '+result.leadId:''));
  }catch(e){setError(true);setStatus(e.message||'Please try again.');}
  finally{lock.current=false;setBusy(false)}
 }
 return <form id={id} className="sow-build-form" onSubmit={submit}><h2>Plan your project</h2><p>Tell us about your construction requirements.</p>{label&&<p className="sow-build-selection">Selected: {label} {onClearSelection&&<button type="button" disabled={busy} className="sow-clear-selection" onClick={onClearSelection}>Clear</button>}</p>}<fieldset disabled={busy}>
 <label>Full name<input name="name" autoComplete="name" required maxLength={120}/></label>
 <label>Mobile number<input name="phone" type="tel" autoComplete="tel" pattern="[6-9][0-9]{9}" title="10-digit Indian mobile number" required/></label>
 <label>Email<input name="email" type="email" autoComplete="email" required maxLength={120}/></label>
 <label>Plot location<input name="location" required maxLength={200}/></label>
 <details className="sow-enquiry-optional"><summary>Additional project information (optional)</summary><div>
 <label>Project type<select name="type"><option value="">Select type</option><option>Residential</option><option>Commercial</option><option>Renovation</option><option>Other</option></select></label>
 <label>Approx. built-up area (sq ft)<input name="area" maxLength={80} placeholder="e.g. 1800"/></label>
 <label>Approx. budget<input name="budget" maxLength={80} placeholder="e.g. ₹40–50 lakh"/></label>
 <label>Expected start<input name="timeline" maxLength={80} placeholder="e.g. Within 3 months"/></label>
 </div></details>
 <label>Project details (optional)<textarea name="message" maxLength={1000} rows={2}/></label>
 <label className="sow-build-consent"><input type="checkbox" name="consent" required/> I agree to the <Link to="/privacy-policy">Privacy Policy</Link>.</label>
 <button className="sow-build-btn" disabled={busy}>{busy?'Submitting…':'Request consultation'}</button></fieldset>
 <p className="sow-enquiry-result" role={error?'alert':'status'}>{status}</p></form>
}
