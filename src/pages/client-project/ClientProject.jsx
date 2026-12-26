import {BrandImage} from '../../components/common/Logo.jsx';
import React,{useEffect,useState,useRef} from 'react';
import {Link} from 'react-router-dom';
import ProgressBar from '../../components/execution/ProgressBar.jsx';
import ProtectedPhoto from '../../components/execution/ProtectedPhoto.jsx';
import {clientApi} from './clientApi.js';
import './client-project.css';
const key='sow-client-project-access',valid=t=>/^[a-f0-9]{64}$/.test(t||'');
const pretty=v=>String(v||'').replaceAll('_',' ').replace(/^./,s=>s.toUpperCase());
const date=v=>v?new Intl.DateTimeFormat('en-IN',{dateStyle:'medium',timeZone:'Asia/Kolkata'}).format(new Date(v)):'—';
function readAccess(){
 const fragment=new URLSearchParams(window.location.hash.slice(1)),t=fragment.get('access');
 if(fragment.has('access')){
  // Fragment is never sent to the server; remove it from the visible address bar.
  window.history.replaceState(window.history.state,'',window.location.pathname+window.location.search);
  if(valid(t)){try{sessionStorage.setItem(key,t)}catch{}return t;}
  try{sessionStorage.removeItem(key)}catch{}return '';
 }
 try{const saved=sessionStorage.getItem(key);return valid(saved)?saved:'';}catch{return '';}
}
export default function ClientProject(){
 const [token,T]=useState(readAccess),[input,I]=useState(''),[data,D]=useState(null),[error,E]=useState(''),[loading,L]=useState(false),[refresh,R]=useState(0);
 const generation=useRef(0);
 function close(message=''){
  ++generation.current;try{sessionStorage.removeItem(key)}catch{}T('');D(null);I('');L(false);E(message);
 }
 useEffect(()=>{
  const n=++generation.current;if(!token)return;
  L(true);E('');D(null);
  clientApi(token).then(x=>{if(n===generation.current)D(x)}).catch(e=>{if(n!==generation.current)return;if(e.status===401)close(e.message);else E(e.message)}).finally(()=>{if(n===generation.current)L(false)});
  return()=>{++generation.current};
 },[token,refresh]);
 // Refresh when a client returns to the tab, so revoked/expired access is rechecked.
 useEffect(()=>{const recheck=()=>{if(document.visibilityState==='visible'&&token)R(v=>v+1)};document.addEventListener('visibilitychange',recheck);return()=>document.removeEventListener('visibilitychange',recheck)},[token]);
 useEffect(()=>{if(!data?.accessExpiresAt)return;const until=+new Date(data.accessExpiresAt)-Date.now();const timer=setTimeout(()=>{if(until>2147483647)R(v=>v+1);else close('This project link has expired. Ask your project team for a new one.')},Math.min(Math.max(until,0),2147483647));return()=>clearTimeout(timer)},[data?.accessExpiresAt]);
 function open(e){
  e.preventDefault();let value=input.trim();if(!valid(value)){try{value=new URL(value).hash.slice(1);value=new URLSearchParams(value).get('access')||'';}catch{value='';}}
  if(!valid(value)){E('Enter a valid access code or private project link.');return;}
  try{sessionStorage.setItem(key,value)}catch{}T(value);I('');E('');R(v=>v+1);
 }
 return <main className="sow-client"><header className="sow-client-header"><Link to="/" className="sow-client-brand" aria-label="Story of Walls home"><BrandImage/><small>Project dashboard</small></Link>{token&&<button type="button" onClick={()=>close()}>End session</button>}</header>
 <div className="sow-client-content">
 {!token?<section className="sow-client-login"><span className="sow-client-kicker">Your private project space</span><h1>Follow your space taking shape.</h1><p>Use the secure access link or code shared by your Story of Walls project team. View progress and published site updates.</p><form onSubmit={open}><label>Private access link or code<input autoComplete="off" spellCheck={false} type="password" required value={input} onChange={e=>I(e.target.value)} placeholder="Paste your access link or code"/></label><button type="submit" className="sow-client-primary">Open project</button></form>{error&&<p className="sow-client-error" role="alert">{error}</p>}</section>:<>
 {loading&&<section className="sow-client-panel" role="status">Loading your project…</section>}{error&&<section className="sow-client-panel" role="alert"><p>{error}</p><button onClick={()=>R(v=>v+1)}>Retry</button></section>}
 {data&&<><section className="sow-client-hero"><div className="sow-client-row"><span className="sow-client-kicker">{data.project.projectNumber}</span><span className="sow-client-badge">{pretty(data.executionStatus)}</span></div><h1>{data.project.title}</h1><p>Planned timeline: {date(data.project.plannedStart)} – {date(data.project.plannedEnd)}</p><ProgressBar label="Overall project progress" value={data.progress}/><p className="sow-client-subtle">Access valid until {date(data.accessExpiresAt)} (IST). Progress is based on the execution plan.</p><button type="button" onClick={()=>R(v=>v+1)}>Refresh progress</button></section>
 <section className="sow-client-panel"><h2>Project stages</h2><div className="sow-client-stages">{data.stages.map(s=><article key={s._id}><div className="sow-client-row"><h3>{s.title}</h3><span className={'sow-client-badge '+s.status}>{pretty(s.status)}</span></div><p>{date(s.plannedStart)} – {date(s.plannedEnd)}</p><ProgressBar label={s.title+' progress'} value={s.progress}/></article>)}</div></section>
 <section className="sow-client-panel"><h2>Site updates</h2>{!data.reports.length&&<p>Published site updates will appear here.</p>}{data.reports.map(r=><article className="sow-client-report" key={r._id}><div className="sow-client-row"><span className="sow-client-kicker">{date(r.reportDate)}{r.stageTitle?' · '+r.stageTitle:''}</span><span className="sow-client-badge">{r.progressAtPublish}% at publication</span></div><h3>{r.title}</h3><p>{r.summary}</p>{[['Work completed',r.workDone],['Next steps',r.nextSteps],['Issues / delays',r.issues]].map(([heading,value])=>value&&<div key={heading}><h4>{heading}</h4><p>{value}</p></div>)}<div className="sow-ex-photos">{r.photos.map(p=><ProtectedPhoto key={p._id} photo={p} accessKey={token} load={()=>clientApi(token,'/reports/'+r._id+'/photos/'+p._id,true)} onUnauthorized={()=>close('Your project access has expired. Contact your project team.')}/>)}</div></article>)}</section></>}
 </>}
 </div><footer className="sow-client-footer">Story of Walls · Private project dashboard</footer></main>;
}
