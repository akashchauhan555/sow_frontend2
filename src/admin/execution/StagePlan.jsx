import React,{useState} from 'react';
import {stageDefaults} from './executionUtils.js';
export default function StagePlan({project,limits,disabled,save}){
 const [stages,S]=useState(()=>stageDefaults(project));
 const weight=stages.reduce((a,x)=>a+Number(x.weight||0),0);
 const change=(index,key,value)=>S(rows=>rows.map((r,i)=>i===index?{...r,[key]:value}:r));
 return <section className="adm-card sow-ex-card"><h2>Initialize execution plan</h2><p className="sow-ex-muted">Suggested stages are editable before setup. Confirm dates and weights for this specific project. Stage weights must total 100%; the plan is fixed after initialization.</p>
 <form className="sow-ex-form" onSubmit={e=>{e.preventDefault();save({stages:stages.map(s=>({...s,weight:Number(s.weight)}))})}}>
 {stages.map((s,i)=><div className="sow-ex-stage-plan" key={i}><label>Stage name<input maxLength={100} required value={s.title} onChange={e=>change(i,'title',e.target.value)}/></label><label>Weight (%)<input type="number" min="1" max="100" required value={s.weight} onChange={e=>change(i,'weight',e.target.value)}/></label><label>Planned start<input type="date" required value={s.plannedStart} onChange={e=>change(i,'plannedStart',e.target.value)}/></label><label>Planned end<input type="date" min={s.plannedStart} required value={s.plannedEnd} onChange={e=>change(i,'plannedEnd',e.target.value)}/></label><button type="button" className="crm-outline" disabled={disabled||stages.length===1} onClick={()=>S(rows=>rows.filter((_,j)=>j!==i))}>Remove</button></div>)}
 <div className="sow-ex-row"><strong className={weight===100?'':'sow-ex-danger'}>Total weight {weight}%</strong><button className="crm-outline" type="button" disabled={disabled||stages.length>=limits.maxStages} onClick={()=>S(rows=>[...rows,{title:'',weight:1,plannedStart:project.plannedStart,plannedEnd:project.plannedEnd}])}>+ Add stage</button><button className="adm-primary" disabled={disabled||weight!==100}>Initialize plan</button></div>
 </form></section>;
}
