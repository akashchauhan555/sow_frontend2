import React from 'react';
import {projectFields} from '../constants.js';
export default function ProjectFields({value,onChange}){
 return <div className="crm-grid">{projectFields.map(([key,label,max])=><label key={key} className={key==='requirements'?'crm-span':''}>{label}{key==='requirements'?<textarea rows={3} value={value[key]||''} maxLength={max} onChange={e=>onChange({...value,[key]:e.target.value})}/>:<input value={value[key]||''} maxLength={max} onChange={e=>onChange({...value,[key]:e.target.value})}/>}</label>)}</div>
}
