import React,{useEffect,useRef,useState} from 'react';
import {useAuth} from '../auth/AuthContext.jsx';
import ProgressBar from '../../components/execution/ProgressBar.jsx';
import StagePlan from './StagePlan.jsx';
import StageTasks from './StageTasks.jsx';
import SiteReports from './SiteReports.jsx';
import ClientAccess from './ClientAccess.jsx';
import {pretty,dateLabel} from './executionUtils.js';
import './execution.css';
export default function LeadExecution({lead,blocked,onChanged}){
 const {admin,request}=useAuth(),superadmin=admin.role==='superadmin',base='crm/execution/leads/'+lead._id;
 const [state,S]=useState(null),[error,E]=useState(''),[ loading,L]=useState(true),[busy,B]=useState(false),[refresh,R]=useState(0),[grant,T]=useState(null),[reopen,O]=useState(false),[reason,N]=useState('');
 const lock=useRef(false),seq=useRef(0);
 useEffect(()=>{let live=true;const n=++seq.current;L(true);request(base).then(x=>{if(live&&n===seq.current){S(x);E('')}}).catch(e=>{if(live&&n===seq.current)E(e.message)}).finally(()=>{if(live&&n===seq.current)L(false)});return()=>{live=false}},[base,lead.updatedAt,lead.__v,refresh]);
 const disabled=loading||busy||blocked;
 async function mutate(path,method,body){
  if(lock.current||disabled||!state)return false;
  lock.current=true;B(true);E('');++seq.current;
  try{
   const version={updatedAt:state.updatedAt,version:state.__v};
   let payload;if(body instanceof FormData){payload=body;payload.set('updatedAt',version.updatedAt);payload.set('version',String(version.version));}else payload={...body,...version};
   const {accessToken,...next}=await request(base+path,{method,body:payload});S(next);
   if(accessToken)T({token:accessToken,issuedAt:next.portal.issuedAt});else if(path==='/portal/revoke')T(null);
   onChanged?.();return true;
  }catch(e){E(e.message);return false;}finally{lock.current=false;B(false);}
 }
 if(!state)return <section className="adm-card"><p role={error?'alert':'status'}>{error||'Loading execution…'}</p><button className="crm-outline" onClick={()=>R(v=>v+1)}>Retry</button></section>;
 const {execution,project,progress}=state;
 return <div className="sow-ex-stack">
 <section className="adm-card sow-ex-card"><div className="sow-ex-heading"><div><h2>Project execution</h2><p className="sow-ex-muted">{project?.projectNumber||state.leadId} · {project?.title||'No active project'}</p></div><button className="crm-outline" disabled={busy||loading} onClick={()=>{T(null);R(v=>v+1)}}>Refresh execution</button></div>
 {project?.status!=='active'?<p>Activate the project in Project & contracts after agreement and booking to start execution.</p>:execution?<><span className={'sow-ex-badge '+execution.status}>{pretty(execution.status)}</span><ProgressBar label="Overall project progress" value={progress.progress}/><div className="sow-ex-metrics">{[['Completed tasks',progress.completedTasks+'/'+progress.totalTasks],['Blocked tasks',progress.blockedTasks],['Overdue tasks',progress.overdueTasks],['Stages',execution.stages.length]].map(([key,value])=><div key={key}><strong>{value}</strong><small>{key}</small></div>)}</div><p className="sow-ex-muted">Planned {dateLabel(project.plannedStart)} – {dateLabel(project.plannedEnd)}. Site execution is separate from contract/payment status.</p>
 {superadmin&&execution.status==='running'&&<button className="adm-primary" disabled={disabled||!progress.allComplete} onClick={()=>{if(window.confirm('Mark execution completed? This does not alter the payment ledger.'))mutate('/complete','POST',{})}}>Complete execution</button>}
 {superadmin&&execution.status==='completed'&&(reopen?<form className="sow-ex-form" onSubmit={async e=>{e.preventDefault();if(await mutate('/reopen','POST',{reason})){O(false);N('')}}}><label>Reason to reopen<input required maxLength={500} value={reason} onChange={e=>N(e.target.value)}/></label><div className="sow-ex-row"><button className="adm-primary" disabled={disabled}>Confirm reopen</button><button type="button" className="crm-outline" onClick={()=>O(false)}>Cancel</button></div></form>:<button className="crm-outline" disabled={disabled} onClick={()=>O(true)}>Reopen execution</button>)}</>:<p>Set up the stage plan to begin tracking site work.</p>}
 </section>
 {blocked&&<p className="crm-warning">Save or discard pending Overview changes first.</p>}{error&&<p role="alert" className="sow-ex-danger">{error}</p>}
 {project?.status==='active'&&(!execution?(superadmin?<StagePlan key={state.__v} project={project} limits={state.limits} disabled={disabled} save={body=>mutate('/plan','POST',body)}/>:<p>A superadmin must initialize the execution plan.</p>):<>
 <StageTasks state={state} disabled={disabled} admin={superadmin} mutate={mutate}/>
 <SiteReports state={state} disabled={disabled} admin={superadmin} mutate={mutate} load={path=>request(base+path,{responseType:'blob'})}/>
 <ClientAccess portal={state.portal} admin={superadmin} disabled={disabled} token={grant?.issuedAt===state.portal.issuedAt?grant?.token:''} mutate={mutate}/>
 </>)}
 </div>;
}
