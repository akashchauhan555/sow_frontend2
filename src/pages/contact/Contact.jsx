import React,{useState,useRef} from 'react';
import {Link,useLocation} from 'react-router-dom';
import {useContent,useCatalog} from '../../cms/ContentProvider.jsx';
import StudioMap from './sections/StudioMap.jsx';
import {submitEnquiry,attribution} from '../../services/enquiries.js';

export default function Contact(){
 const {settings}=useContent(),{services}=useCatalog(),l=useLocation();
 const [status,setStatus]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState(false);
 const lock=useRef(false),retry=useRef(null);
 async function submit(e){
  e.preventDefault();if(lock.current)return;const form=e.currentTarget,data=Object.fromEntries(new FormData(form));
  lock.current=true;setBusy(true);setStatus('');setError(false);
  try{
   const extra=['location','area','budget','timeline'].filter(k=>data[k]?.trim()).map(k=>k+': '+data[k]).join('\n');
   const result=await submitEnquiry({name:data.name,email:data.email,phone:data.phone,service:data.service,message:[data.message,extra].filter(Boolean).join('\n'),project:{location:data.location,area:data.area,budget:data.budget,timeline:data.timeline,requirements:data.message},origin:'website',consent:data.consent==='on',attribution:attribution()},retry);
   setStatus('Thank you. Your enquiry has been received.'+(result.leadId?' Reference: '+result.leadId:''));form.reset();
  }catch(err){setError(true);setStatus(err.message);}finally{lock.current=false;setBusy(false);}
 }
 return <><section className="wrap section grid md:grid-cols-2 gap-12"><div><h1>Let’s talk about your space.</h1><p className="lead">{settings.address}</p><p><a href={"tel:"+settings.phone}>{settings.phone}</a> · <a href="tel:+911205104813">0120 510 4813</a></p><p><a href={"mailto:"+settings.email}>{settings.email}</a></p><p>{settings.hours}</p></div>
 <form onSubmit={submit} className="grid gap-4 bg-white p-6"><h2>Send an enquiry</h2>
 <fieldset disabled={busy} className="grid gap-4 min-w-0">
 {['name','email','phone'].map((n,i)=><label key={n}>{['Name','Email','Phone'][i]}<input required name={n} type={['text','email','tel'][i]} maxLength={n==='phone'?25:120}/></label>)}
 <label>Service<select name="service" defaultValue={new URLSearchParams(l.search).get('service')||'interior'}>{['interior','construction',...services.map(x=>x[0]),'other'].map(x=><option key={x}>{x}</option>)}</select></label>
 <div className="grid sm:grid-cols-2 gap-4">{[['location','Project location'],['area','Approx. area / plot size'],['budget','Budget range'],['timeline','Target timeline']].map(([n,t])=><label key={n}>{t}<input name={n} maxLength={100} placeholder="Optional"/></label>)}</div>
 <label>Project details<textarea required name="message" maxLength={1500} rows={5}/></label>
 <label className="flex items-center gap-2"><input type="checkbox" name="consent" required style={{width:'auto'}}/> <span>I agree to the <Link className="underline" to="/privacy-policy">Privacy Policy</Link>.</span></label>
 <button className="btn" disabled={busy}>{busy?'Sending…':'Send enquiry →'}</button></fieldset>
 <p className="break-words" role={error?'alert':'status'}>{status}</p></form></section><StudioMap/></>
}
