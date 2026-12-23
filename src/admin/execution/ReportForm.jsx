import React,{useState} from 'react';
import {today} from './executionUtils.js';
export default function ReportForm({report,project,stages,disabled,save,cancel}){
 const [form,F]=useState(()=>({title:'',reportDate:today(),summary:'',workDone:'',nextSteps:'',issues:'',internalNotes:'',...(report||{}),stageId:report?.stageId||''}));
 const set=(key,value)=>F(f=>({...f,[key]:value}));
 return <form className="sow-ex-form sow-ex-inset" onSubmit={async e=>{e.preventDefault();const fields=['title','reportDate','stageId','summary','workDone','nextSteps','issues','internalNotes'];if(await save(Object.fromEntries(fields.map(k=>[k,form[k]||'']))))cancel()}}>
 <h3>{report?'Edit draft report':'New site report'}</h3>
 <div className="sow-ex-grid"><label>Report title<input required maxLength={120} value={form.title} onChange={e=>set('title',e.target.value)}/></label><label>Report date (IST)<input type="date" required min={project.activatedAt?new Date(+new Date(project.activatedAt)+330*60000).toISOString().slice(0,10):undefined} max={today()} value={form.reportDate} onChange={e=>set('reportDate',e.target.value)}/></label><label>Related stage<select value={form.stageId} onChange={e=>set('stageId',e.target.value)}><option value="">General project update</option>{stages.map(s=><option key={s._id} value={s._id}>{s.title}</option>)}</select></label></div>
 {[['summary','Client-facing summary',1000,true],['workDone','Work completed (visible to client)',1000,false],['nextSteps','Next steps (visible to client)',800,false],['issues','Issues / delays (visible to client)',800,false],['internalNotes','Private staff notes (never shared)',1000,false]].map(([key,label,max,required])=><label key={key}>{label}<textarea rows="3" maxLength={max} required={required} value={form[key]||''} onChange={e=>set(key,e.target.value)}/></label>)}
 <div className="sow-ex-row"><button className="adm-primary" disabled={disabled}>Save draft</button><button type="button" className="crm-outline" disabled={disabled} onClick={cancel}>Cancel</button></div></form>;
}
