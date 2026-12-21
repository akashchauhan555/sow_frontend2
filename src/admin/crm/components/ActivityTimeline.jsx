import React from 'react';
import {displayDate,pretty} from '../constants.js';
export default function ActivityTimeline({lead}){
 const entries=[...(lead.activities||[]).map(x=>({...x,label:pretty(x.type)})),...(lead.notes||[]).map(x=>({...x,label:'Internal note'})),...(lead.history||[]).map(x=>({...x,label:'Status changed',text:pretty(x.from)+' → '+pretty(x.to)+(x.reason?'\nReason: '+x.reason:'')}))].sort((a,b)=>new Date(b.at)-new Date(a.at));
 if(!entries.length)return <p>No recorded activity yet.</p>;
 return <ol className="crm-timeline">{entries.map((entry,i)=><li key={entry._id||i}><div><strong>{entry.label}</strong><small>{displayDate(entry.at)}</small></div>{entry.channel&&<span className="crm-pill">{pretty(entry.channel)} · {pretty(entry.outcome)}</span>}<p className="crm-message">{entry.text}</p><small>By {entry.author||'Unknown'}</small></li>)}</ol>
}
