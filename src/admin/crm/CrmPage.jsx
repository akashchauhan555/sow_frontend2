import React,{useEffect,useRef,useState} from 'react';
import {useLocation,useNavigate} from 'react-router-dom';
import {useAuth} from '../auth/AuthContext.jsx';
import LeadEditor from './LeadEditor.jsx';
import ManualLead from './components/ManualLead.jsx';
import LeadCard from './components/LeadCard.jsx';
import Pipeline from './components/Pipeline.jsx';
import {statuses,categories,priorities,manualSources,pretty} from './constants.js';
import './crm.css';
const defaultFilters={q:'',status:'',category:'',priority:'',source:'',assignedTo:'',due:false};
export default function CrmPage(){
 const location=useLocation(),navigate=useNavigate(),query=new URLSearchParams(location.search),requestedLead=query.get('lead'),requestedTab=query.get('tab');
 const {admin,request}=useAuth(),allowed=['superadmin','sales'].includes(admin.role),superadmin=admin.role==='superadmin';
 const [filters,F]=useState(defaultFilters),[page,P]=useState(1),[view,V]=useState('list'),[data,A]=useState(null),[stats,T]=useState(null),[team,U]=useState([]),[lead,L]=useState(null),[manual,M]=useState(false),[error,E]=useState(''),[busy,B]=useState(false),[revision,R]=useState(0);
 const activeAction=useRef(false);
 const params=new URLSearchParams({...filters,due:filters.due?'1':'0',page:String(page)}).toString();
 function filter(k,v){F(f=>({...f,[k]:v}));P(1)}
 useEffect(()=>{
  if(!allowed)return;let live=true;A(null);
  const timer=setTimeout(()=>{request((view==='board'?'crm/board':'crm')+'?'+params).then(x=>live&&A(x)).catch(e=>live&&E(e.message));},250);
  return()=>{live=false;clearTimeout(timer)}
 },[params,revision,view,allowed]);
 useEffect(()=>{if(!allowed)return;let live=true;request('crm/stats').then(x=>live&&T(x)).catch(e=>live&&E(e.message));if(superadmin)request('crm/team').then(x=>live&&U(x)).catch(e=>live&&E(e.message));return()=>{live=false}},[revision,allowed,superadmin]);
 useEffect(()=>{if(!allowed||!requestedLead)return;let live=true;
  if(!/^[a-f0-9]{24}$/i.test(requestedLead)){E('Invalid lead link.');return;}
  B(true);E('');request('crm/'+requestedLead).then(x=>{if(live){L(x);M(false);}}).catch(e=>live&&E(e.message)).finally(()=>{if(live)B(false);});
  return()=>{live=false;};
 },[requestedLead,allowed]);
 if(!allowed)return <p>Permission denied.</p>;
 async function action(fn){if(activeAction.current)return;activeAction.current=true;B(true);E('');try{await fn()}catch(e){E(e.message)}finally{activeAction.current=false;B(false)}}
 function open(id){return action(async()=>{L(await request('crm/'+id));M(false)})}
 function save(body){return action(async()=>{L(await request('crm/'+lead._id,{method:'PUT',body}));R(x=>x+1)})}
 function assign(body){return action(async()=>{L(await request('crm/'+lead._id+'/assignment',{method:'PATCH',body}));R(x=>x+1)})}
 function log(body){return action(async()=>{L(await request('crm/'+lead._id+'/communications',{method:'POST',body}));R(x=>x+1)})}
 function create(body){return action(async()=>{L(await request('crm',{method:'POST',body}));M(false);R(x=>x+1)})}
 function exportCsv(){return action(async()=>{const x=await request('crm/export?'+params);const url=URL.createObjectURL(new Blob(['\ufeff',x.csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='story-of-walls-leads.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)})}
 function close(){L(null);M(false);E('');R(x=>x+1);if(requestedLead)navigate('/admin/enquiries',{replace:true})}
 return <div className="crm-workspace"><header className="crm-page-header"><div><h1>Lead management</h1><p>Enquiries, assignments and customer follow-ups.</p></div>{!lead&&!manual&&<button className="adm-primary" disabled={busy} onClick={()=>{M(true);E('')}}>+ New lead</button>}</header>
 {error&&<div className="crm-error" role="alert">{error}<button onClick={()=>{E('');if(!lead)R(x=>x+1)}}>Dismiss</button></div>}
 {lead?<LeadEditor key={lead._id} lead={lead} initialTab={requestedLead===lead._id?requestedTab:undefined} team={team} canAssign={superadmin} busy={busy} onSave={save} onAssign={assign} onLog={log} onOpen={open} onReload={()=>open(lead._id)} onClose={close}/>:manual?<ManualLead busy={busy} onSave={create} onCancel={close}/>:<>
 {stats&&<div className="adm-stats crm-stats">{[['total','Total leads'],['active','Active'],['due','Follow-ups due'],['converted','Converted'],...(superadmin?[['unassigned','Unassigned']]:[])].map(([k,label])=><div className="adm-card crm-stat" key={k}><p>{label}</p><strong>{stats[k]}</strong></div>)}</div>}
 <section className="adm-card crm-filter"><div className="crm-grid">
 <label>Search<input value={filters.q} onChange={e=>filter('q',e.target.value)} placeholder="Name, phone, lead ID, package"/></label>
 {[['status','Status',statuses],['category','Category',categories],['priority','Priority',priorities],['source','Source',['website',...manualSources]]].map(([k,label,options])=><label key={k}>{label}<select value={filters[k]} onChange={e=>filter(k,e.target.value)}><option value="">All {label.toLowerCase()}</option>{options.map(v=><option value={v} key={v}>{pretty(v)}</option>)}</select></label>)}
 {superadmin&&<label>Owner<select value={filters.assignedTo} onChange={e=>filter('assignedTo',e.target.value)}><option value="">All owners</option><option value="unassigned">Unassigned</option>{team.map(x=><option key={x._id} value={x._id}>{x.name}{x.active?'':' (inactive)'}</option>)}</select></label>}
 </div><div className="crm-actions"><label><input type="checkbox" checked={filters.due} onChange={e=>filter('due',e.target.checked)}/> Due follow-ups</label><div className="crm-contact-actions"><button className="crm-outline" onClick={()=>{F(defaultFilters);P(1);E('')}}>Reset filters</button>{superadmin&&<button className="crm-outline" disabled={busy} onClick={exportCsv}>Export CSV (up to 5,000)</button>}</div></div></section>
 <div className="crm-actions"><div className="crm-tabs" aria-label="View leads"><button className={view==='list'?'active':''} onClick={()=>V('list')}>List view</button><button className={view==='board'?'active':''} onClick={()=>V('board')}>Pipeline view</button></div><button className="crm-outline" onClick={()=>{E('');R(x=>x+1)}}>Refresh</button></div>
 {!data?<p>{error?'Unable to load leads.':'Loading leads…'}</p>:view==='board'&&data.columns?<Pipeline columns={data.columns} onOpen={open} onViewAll={status=>{filter('status',status);V('list')}} busy={busy}/>:data.rows?<><div className="crm-list">{data.rows.map(x=><LeadCard key={x._id} lead={x} onOpen={open} busy={busy}/>)}</div>{!data.rows.length&&<p className="adm-card">No matching leads.</p>}<div className="crm-actions"><button className="crm-outline" disabled={page===1} onClick={()=>P(p=>p-1)}>Previous</button><span>Page {page} of {Math.max(1,Math.ceil(data.total/20))} · {data.total} leads</span><button className="crm-outline" disabled={page*20>=data.total} onClick={()=>P(p=>p+1)}>Next</button></div></>:<p>Loading leads…</p>}
 </>}</div>
}
