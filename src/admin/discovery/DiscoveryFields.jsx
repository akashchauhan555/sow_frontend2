import React from 'react';
import {pretty,istLocal,formatValue} from './discoveryUtils.js';
export function DiscoveryFields({fields,form,onChange,disabled}){
 return <div className="sow-discovery-grid">{fields.map(([key,label,type,max,required])=><label key={key} className={type==='textarea'?'sow-discovery-wide':''}>{label}
 {Array.isArray(type)?<select name={key} value={form[key]??''} disabled={disabled} onChange={onChange}>{type.map(v=><option key={v} value={v}>{pretty(v)}</option>)}</select>:type==='textarea'?<textarea name={key} value={form[key]??''} maxLength={max} rows={3} disabled={disabled} onChange={onChange}/>:<input name={key} type={type==='integer'?'number':type} value={form[key]??''} disabled={disabled} onChange={onChange} required={Boolean(required)} {...(['integer','number'].includes(type)?{min:type==='integer'?1:0.01,max,step:type==='integer'?1:'any'}:type==='datetime-local'?{max:istLocal()}:type==='text'?{maxLength:max}:{})}/>}
 </label>)}</div>
}
export function FieldSummary({fields,data}){
 return <dl className="sow-discovery-summary">{fields.filter(([key])=>data[key]!=null&&data[key]!=='').map(([key,label,type])=><div key={key} className={type==='textarea'?'sow-discovery-wide':''}><dt>{label}</dt><dd>{formatValue(key,data[key])}</dd></div>)}</dl>
}
