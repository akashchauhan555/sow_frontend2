import React from 'react';
import LeadCard from './LeadCard.jsx';
import {pretty} from '../constants.js';
export default function Pipeline({columns,onOpen,onViewAll,busy}){
 return <div className="crm-board" aria-label="Lead status pipeline">{columns.map(column=><section className="crm-board-column" key={column.status}><header><strong>{pretty(column.status)}</strong><span>{column.total}</span></header>{column.rows.map(lead=><LeadCard key={lead._id} lead={lead} onOpen={onOpen} busy={busy}/>)}{!column.total&&<p className="crm-muted">No leads</p>}{column.total>column.rows.length&&<button className="crm-outline" onClick={()=>onViewAll(column.status)}>View all {column.total} leads</button>}</section>)}</div>
}
