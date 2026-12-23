import React,{useState,useRef} from 'react';
import ReportForm from './ReportForm.jsx';
import ProtectedPhoto from '../../components/execution/ProtectedPhoto.jsx';
import {pretty,dateLabel,stampLabel} from './executionUtils.js';
function Upload({disabled,save}){
 const [caption,C]=useState(''),[file,F]=useState(null),[error,E]=useState(''),input=useRef(null);
 return <form className="sow-ex-form sow-ex-inset" onSubmit={async e=>{e.preventDefault();if(!file)return;if(file.size>4*1024*1024||!['image/jpeg','image/png','image/webp'].includes(file.type)){E('Choose a JPEG, PNG or WebP up to 4 MB.');return;}E('');const body=new FormData();body.append('file',file);body.append('caption',caption);if(await save(body)){C('');F(null);input.current.value=''}}}>
 <label>Site photograph (JPEG, PNG, WebP, max 4 MB)<input ref={input} type="file" accept="image/jpeg,image/png,image/webp" required onChange={e=>F(e.target.files[0]||null)}/></label>
 <label>Client-facing photo caption<input required maxLength={200} value={caption} onChange={e=>C(e.target.value)}/></label>
 {error&&<p role="alert" className="sow-ex-danger">{error}</p>}<button className="crm-outline" disabled={disabled}>Upload photo</button></form>;
}
export default function SiteReports({state,disabled,admin,mutate,load}){
 const [edit,E]=useState(null),[withdraw,W]=useState(null),[reason,R]=useState('');
 const {execution,project,capacity,limits}=state;
 return <section className="adm-card sow-ex-card"><div className="sow-ex-heading"><div><h2>Site progress reports</h2><p className="sow-ex-muted">Drafts are private. Only superadmins can publish or withdraw reports. Check all client-facing fields and photos first.</p></div><button className="adm-primary" disabled={disabled||edit!==null||execution.reports.length>=limits.maxReports} onClick={()=>E('new')}>+ New report</button></div>
 <p className="sow-ex-muted">{capacity.photos}/{limits.maxPhotos} project photos · {(capacity.bytes/1048576).toFixed(1)} / {limits.maxStorageBytes/1048576} MB</p>
 {edit==='new'&&<ReportForm key={'new:'+state.__v} project={project} stages={execution.stages} disabled={disabled} cancel={()=>E(null)} save={body=>mutate('/reports','POST',body)}/>}
 {!execution.reports.length&&<p>No site updates recorded.</p>}
 {execution.reports.map(r=>{const path='/reports/'+r._id,canUpload=r.photos.length<limits.maxReportPhotos&&capacity.photos<limits.maxPhotos&&capacity.bytes<limits.maxStorageBytes;return <article className="sow-ex-report" key={r._id}>
 <div className="sow-ex-heading"><div><h3>{r.title}</h3><p className="sow-ex-muted">{dateLabel(r.reportDate)} · {execution.stages.find(s=>s._id===r.stageId)?.title||'General update'} · {r.createdByName}</p></div><span className={'sow-ex-badge '+r.status}>{pretty(r.status)}</span></div>
 <p>{r.summary}</p>{[['Work completed',r.workDone],['Next steps',r.nextSteps],['Issues / delays',r.issues],['Private staff notes',r.internalNotes]].map(([title,value])=>value&&<p key={title}><strong>{title}: </strong>{value}</p>)}
 {r.publishedAt&&<p className="sow-ex-muted">Published {stampLabel(r.publishedAt)} · recorded progress {r.progressAtPublish}%</p>}{r.withdrawReason&&<p className="sow-ex-danger">Withdrawn: {r.withdrawReason}</p>}
 <div className="sow-ex-photos">{r.photos.map(p=><div key={p._id}><ProtectedPhoto photo={p} load={()=>load(path+'/photos/'+p._id)}/>{r.status==='draft'&&<button className="crm-outline" disabled={disabled} onClick={()=>{if(window.confirm('Remove this draft photograph?'))mutate(path+'/photos/'+p._id,'DELETE',{})}}>Remove photo</button>}</div>)}</div>
 {r.status==='draft'&&<>{edit===r._id?<ReportForm key={r._id+':'+state.__v} project={project} stages={execution.stages} report={r} disabled={disabled} cancel={()=>E(null)} save={body=>mutate(path,'PATCH',body)}/>:<button className="crm-outline" disabled={disabled||edit!==null} onClick={()=>E(r._id)}>Edit draft</button>}
 {canUpload&&<Upload disabled={disabled} save={body=>mutate(path+'/photos','POST',body)}/>}
 {admin&&<button className="adm-primary" disabled={disabled||edit!==null||!r.workDone||!r.nextSteps} onClick={()=>{if(window.confirm('Publish this report, including its photographs, to the client portal?'))mutate(path+'/publish','POST',{})}}>Publish to client</button>}</>}
 {admin&&r.status==='published'&&(withdraw===r._id?<form className="sow-ex-form sow-ex-inset" onSubmit={async e=>{e.preventDefault();if(await mutate(path+'/withdraw','POST',{reason})){W(null);R('')}}}><label>Withdrawal reason<input required maxLength={500} value={reason} onChange={e=>R(e.target.value)}/></label><div className="sow-ex-row"><button className="crm-outline" disabled={disabled}>Confirm withdrawal</button><button type="button" className="crm-outline" onClick={()=>W(null)}>Cancel</button></div></form>:<button className="crm-outline" disabled={disabled} onClick={()=>{W(r._id);R('')}}>Withdraw published report</button>)}
 </article>})}</section>;
}
