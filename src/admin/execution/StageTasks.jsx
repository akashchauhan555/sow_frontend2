import React,{useState} from 'react';
import ProgressBar from '../../components/execution/ProgressBar.jsx';
import TaskForm from './TaskForm.jsx';
import {pretty,dateLabel,today} from './executionUtils.js';
export default function StageTasks({state,disabled,admin,mutate}){
 const [selected,S]=useState(null);
 const {execution,progress,limits}=state,editable=execution.status==='running';
 return <section className="adm-card sow-ex-card"><div className="sow-ex-heading"><div><h2>Stages & task tracking</h2><p className="sow-ex-muted">Tasks carry equal weight within their stage. Overall progress uses each stage’s assigned weight.</p></div></div>
 {execution.stages.map((s,i)=>{const p=progress.stages[i],current=selected?.stage===s._id,task=current&&selected.task?s.tasks.find(x=>x._id===selected.task):null;
 return <details className="sow-ex-stage" key={s._id}><summary><span>{s.title}</span><span className={'sow-ex-badge '+p.status}>{pretty(p.status)} · {p.progress}%</span></summary><div className="sow-ex-stage-body"><ProgressBar label={s.title+' progress'} value={p.progress}/><p className="sow-ex-muted">{s.weight}% weight · {dateLabel(s.plannedStart)} – {dateLabel(s.plannedEnd)} · {p.completedTasks}/{p.totalTasks} tasks complete{p.overdue?' · Stage overdue':''}</p>
 {!s.tasks.length&&<p>No tasks yet. Add measurable work items to track this stage.</p>}
 {s.tasks.map(t=><article className="sow-ex-task" key={t._id}><div><strong>{t.title}</strong><p className="sow-ex-muted">{t.responsible} · Due {dateLabel(t.dueDate)} · {pretty(t.priority)} priority</p><span className={'sow-ex-badge '+t.status}>{pretty(t.status)} · {t.progress}%</span>{t.status!=='completed'&&t.dueDate<today()&&<span className="sow-ex-danger"> Overdue</span>}{t.description&&<p>{t.description}</p>}{t.blocker&&<p className="sow-ex-danger">Blocker: {t.blocker}</p>}{t.updateNote&&<p>Last note: {t.updateNote}</p>}</div>{editable&&<button type="button" className="crm-outline" disabled={disabled} onClick={()=>S({stage:s._id,task:t._id})}>Update task</button>}</article>)}
 {current?<TaskForm key={s._id+':'+(task?._id||'new')+':'+state.__v} stage={s} task={task} disabled={disabled} admin={admin} cancel={()=>S(null)} save={body=>mutate('/stages/'+s._id+'/tasks'+(task?'/'+task._id:''),task?'PATCH':'POST',body)}/>:editable&&<button type="button" className="crm-outline" disabled={disabled||s.tasks.length>=limits.maxStageTasks||progress.totalTasks>=limits.maxTasks} onClick={()=>S({stage:s._id,task:null})}>+ Add task</button>}</div></details>})}
 </section>;
}
