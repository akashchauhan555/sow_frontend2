import React,{useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {useAuth} from '../auth/AuthContext.jsx';
import {PROJECT_STATUSES,pretty,money,formatDate} from './projectUtils.js';
import './projects.css';
export default function ProjectsPage(){
 const {admin,request}=useAuth(),allowed=['superadmin','sales'].includes(admin.role);
 const [q,Q]=useState(''),[status,S]=useState(''),[page,P]=useState(1),[data,D]=useState(null),[error,E]=useState(''),[refresh,R]=useState(0),[loading,L]=useState(true);
 useEffect(()=>{if(!allowed)return;let live=true;L(true);E('');D(null);const timer=setTimeout(()=>request('crm/projects?'+new URLSearchParams({q,status,page:String(page)})).then(x=>{if(live)D(x)}).catch(e=>{if(live)E(e.message)}).finally(()=>{if(live)L(false)}),220);return()=>{live=false;clearTimeout(timer)}},[q,status,page,refresh,allowed]);
 if(!allowed)return <p>Permission denied.</p>;
 return <div className="sow-project-stack"><header className="sow-project-head"><div><h1>Projects & bookings</h1><p>Contract records, activation and payment collection across accessible leads.</p></div><button className="crm-outline" onClick={()=>R(v=>v+1)} disabled={loading}>Refresh</button></header>
 <section className="adm-card sow-project-card sow-project-form"><div className="sow-project-grid"><label>Search projects<input value={q} onChange={e=>{Q(e.target.value);P(1)}} placeholder="Project, customer, phone or reference"/></label><label>Project status<select value={status} onChange={e=>{S(e.target.value);P(1)}}><option value="">All project statuses</option>{PROJECT_STATUSES.map(x=><option key={x} value={x}>{pretty(x)}</option>)}</select></label></div><div className="sow-project-actions"><button className="crm-outline" onClick={()=>{Q('');S('');P(1)}}>Reset filters</button><Link className="crm-outline" to="/admin/enquiries">Open enquiries</Link></div></section>
 {error&&<p className="sow-project-error" role="alert">{error}</p>}
 {loading?<p role="status">Loading project records…</p>:data&&<>
 <p className="sow-project-muted">{data.total} matching project records · Page {data.page} of {Math.max(1,Math.ceil(data.total/data.pageSize))}</p>
 {!data.rows.length&&<section className="adm-card">No matching projects. Prepare a contract from an accepted quotation in CRM.</section>}
 <div className="sow-project-directory">{data.rows.map(p=><article className="adm-card sow-project-card" key={p._id}>
 <div className="sow-project-head"><div><p className="sow-project-muted sow-project-wrap">{p.projectNumber}</p><h2>{p.title}</h2></div><span className={'sow-project-badge '+(p.status==='active'?'good':p.status==='cancelled'?'danger':'warn')}>{pretty(p.status)}</span></div><p>{p.customerName} · {p.siteAddress}</p><small>Owner: {p.owner} · Planned start {formatDate(p.plannedStart)}</small>
 <div className="sow-project-milestone-values"><span>Contract <strong>{money(p.totalPaise)}</strong></span><span>Received <strong>{money(p.paidPaise)}</strong></span><span>Balance <strong>{money(p.balancePaise)}</strong></span></div>
 {p.overduePaise>0&&<p className="sow-project-danger">Overdue {money(p.overduePaise)}</p>}{p.nextDue&&<p className="sow-project-muted">Next due {formatDate(p.nextDue)} IST</p>}
 <Link className="adm-primary sow-project-link" to={'/admin/enquiries?lead='+p._id+'&tab=projects'}>Open project</Link>{p.status==='active'&&<Link className="crm-outline sow-project-link" to={'/admin/enquiries?lead='+p._id+'&tab=execution'}>Execution & progress</Link>}</article>)}</div>
 <div className="sow-project-head"><button className="crm-outline" disabled={page<=1} onClick={()=>P(v=>v-1)}>Previous</button><span>{page} / {Math.max(1,Math.ceil(data.total/data.pageSize))}</span><button className="crm-outline" disabled={page*data.pageSize>=data.total} onClick={()=>P(v=>v+1)}>Next</button></div></>}
 </div>
}
