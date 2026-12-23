import React,{useState} from 'react';
import {pretty,priorities,taskStatuses,taskDefaults} from './executionUtils.js';
export default function TaskForm({stage,task,admin,disabled,save,cancel}){
 const [form,F]=useState(()=>({...taskDefaults(stage),...(task||{}),updateNote:''}));
 const set=(key,value)=>F(f=>({...f,[key]:value}));
 const statuses=task?.status==='completed'&&!admin?['completed']:taskStatuses;
 function status(value){F(f=>({...f,status:value,progress:value==='completed'?100:value==='not_started'?0:Math.min(99,Number(f.progress)||0),blocker:value==='blocked'?f.blocker:''}));}
 return <form className="sow-ex-form sow-ex-inset" onSubmit={async e=>{e.preventDefault();const {title,description,responsible,dueDate,priority,status,progress,blocker,updateNote}=form;const ok=await save({title,description,responsible,dueDate,priority,...(task?{status,progress:Number(progress),blocker,updateNote}:{})});if(ok)cancel()}}>
 <h3>{task?'Update task':'Add task'}</h3>
 <div className="sow-ex-grid"><label>Task title<input required maxLength={120} value={form.title} onChange={e=>set('title',e.target.value)}/></label><label>Responsible person / team<input required maxLength={120} value={form.responsible} onChange={e=>set('responsible',e.target.value)}/></label><label>Due date<input type="date" required min={stage.plannedStart} max={stage.plannedEnd} value={form.dueDate} onChange={e=>set('dueDate',e.target.value)}/></label><label>Priority<select value={form.priority} onChange={e=>set('priority',e.target.value)}>{priorities.map(p=><option key={p} value={p}>{pretty(p)}</option>)}</select></label></div>
 <label>Description (internal)<textarea rows="2" maxLength={500} value={form.description||''} onChange={e=>set('description',e.target.value)}/></label>
 {task&&<><div className="sow-ex-grid"><label>Task status<select value={form.status} onChange={e=>status(e.target.value)}>{statuses.map(s=><option key={s} value={s}>{pretty(s)}</option>)}</select></label><label>Progress (%)<input type="number" min="0" max={form.status==='completed'?100:form.status==='not_started'?0:99} required readOnly={['not_started','completed'].includes(form.status)} value={form.progress} onChange={e=>set('progress',e.target.value)}/></label></div>
 {form.status==='blocked'&&<label>Blocker reason (internal)<textarea required maxLength={500} value={form.blocker||''} onChange={e=>set('blocker',e.target.value)}/></label>}
 <label>Update note (internal)<textarea maxLength={500} required={Number(form.progress)<task.progress||(task.status==='completed'&&form.status!=='completed')} value={form.updateNote} onChange={e=>set('updateNote',e.target.value)}/></label></>}
 <div className="sow-ex-row"><button className="adm-primary" disabled={disabled}>{task?'Save task':'Create task'}</button><button type="button" className="crm-outline" disabled={disabled} onClick={cancel}>Cancel</button></div>
 </form>;
}
