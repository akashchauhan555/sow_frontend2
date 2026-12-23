import React,{useRef,useState} from 'react';
import {DOCUMENT_TYPES,pretty,displayDate,size} from './discoveryUtils.js';
export default function PrivateDocuments({state,busy,superadmin,save,download}){
 const [category,C]=useState('other'),[description,D]=useState(''),[context,X]=useState(''),[filter,F]=useState('active'),[localError,E]=useState('');
 const fileRef=useRef(null);
 async function upload(e){
  e.preventDefault();E('');const file=fileRef.current?.files?.[0];if(!file)return E('Choose a file.');
  if(file.size>state.capacity.maxFileBytes)return E('File exceeds 8 MB.');
  const payload=new FormData();payload.append('file',file);payload.append('category',category);payload.append('description',description);
  if(context.startsWith('visit:'))payload.append('reportId',context.slice(6));
  if(context.startsWith('brief:'))payload.append('requirementRevision',context.slice(6));
  if(await save('/documents','POST',payload)){fileRef.current.value='';D('');X('');}
 }
 async function change(doc,action){if(window.confirm(action==='archive'?'Archive this file? Sales users will no longer see or download it.':'Restore this file to the active document list?'))await save('/documents/'+doc._id,'PATCH',{action});}
 const documents=state.documents.filter(d=>filter==='all'||d.status===filter);
 return <section className="adm-card sow-discovery-card"><div className="sow-discovery-head"><div><h2>Private project documents</h2><p className="sow-discovery-muted">Only authorized CRM staff can access these files. They are not public website media.</p></div><span className="sow-discovery-badge">{state.capacity.documents}/{state.capacity.maxDocuments} files · {size(state.capacity.bytes)} / {size(state.capacity.maxBytes)}</span></div>
 <form className="sow-discovery-form" onSubmit={upload}><div className="sow-discovery-grid">
 <label>Document category<select value={category} disabled={busy} onChange={e=>C(e.target.value)}>{DOCUMENT_TYPES.map(x=><option key={x} value={x}>{pretty(x)}</option>)}</select></label>
 <label>Link to<select value={context} disabled={busy} onChange={e=>X(e.target.value)}><option value="">General lead document</option>{state.versions.map(x=><option key={'brief:'+x.revision} value={'brief:'+x.revision}>Requirement revision {x.revision}</option>)}{state.reports.map(x=><option key={'visit:'+x._id} value={'visit:'+x._id}>Site visit — {displayDate(x.visitedAt)}</option>)}</select></label>
 <label className="sow-discovery-wide">File (PDF / JPEG / PNG / WebP; max 8 MB)<input type="file" ref={fileRef} accept="application/pdf,image/jpeg,image/png,image/webp" required disabled={busy}/></label>
 <label className="sow-discovery-wide">Description (optional)<textarea value={description} disabled={busy} maxLength={500} rows={2} onChange={e=>D(e.target.value)}/></label></div>
 {localError&&<p role="alert">{localError}</p>}<div className="sow-discovery-actions"><button className="adm-primary" disabled={busy||state.capacity.documents>=state.capacity.maxDocuments||state.capacity.bytes>=state.capacity.maxBytes}>{busy?'Please wait…':'Upload private file'}</button></div>
 </form>
 {superadmin&&<label className="sow-discovery-filter">Show documents<select value={filter} onChange={e=>F(e.target.value)}><option value="active">Active</option><option value="archived">Archived</option><option value="all">All</option></select></label>}
 {!documents.length&&<p>No documents in this view.</p>}
 <div className="sow-discovery-stack">{documents.map(doc=><article className="sow-discovery-record" key={doc._id}><div className="sow-discovery-head"><div className="sow-discovery-file-name"><strong>{doc.name}</strong><p className="sow-discovery-muted">{pretty(doc.category)} · {size(doc.bytes)} · {doc.uploadedByName}</p><small>{displayDate(doc.uploadedAt)} IST</small></div><span className={'sow-discovery-badge '+(doc.status==='active'?'good':'warn')}>{pretty(doc.status)}</span></div>
 {doc.description&&<p className="crm-message">{doc.description}</p>}{doc.reportId&&<p className="sow-discovery-muted">Site visit: {displayDate(state.reports.find(x=>x._id===doc.reportId)?.visitedAt)}</p>}{doc.requirementRevision&&<p className="sow-discovery-muted">Requirement revision {doc.requirementRevision}</p>}
 <div className="sow-discovery-actions"><button className="crm-outline" disabled={busy} onClick={()=>download(doc)}>Download</button>{superadmin&&<button className="crm-outline" disabled={busy} onClick={()=>change(doc,doc.status==='active'?'archive':'restore')}>{doc.status==='active'?'Archive':'Restore'}</button>}</div>
 </article>)}</div><p className="sow-discovery-muted">Archived files retain storage allowance and audit history. Downloaded files should be treated as untrusted until scanned.</p>
 </section>
}
