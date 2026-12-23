import React from 'react';
import {CATEGORIES,UNITS,UNIT_LABELS,pretty,previewLine,emptyLine,money} from './quotationUtils.js';
export default function BoqEditor({lines,onChange,disabled,maxLines}){
 function set(i,k,value){onChange(lines.map((row,index)=>index===i?{...row,[k]:value}:row))}
 return <section className="sow-quote-section"><div className="sow-quote-head"><div><h3>Bill of quantities (BOQ)</h3><p className="sow-quote-muted">Enter measured quantities and verified unit rates. No market rates are assumed.</p></div><button type="button" className="crm-outline" disabled={disabled||lines.length>=maxLines} onClick={()=>onChange([...lines,emptyLine()])}>+ Add item ({lines.length}/{maxLines})</button></div>
 <div className="sow-quote-lines">{lines.map((x,i)=>{const p=previewLine(x);return <article className="sow-quote-line" key={i}><div className="sow-quote-head"><strong>Item {i+1}</strong><div className="sow-quote-actions"><button className="crm-outline" type="button" disabled={disabled||lines.length>=maxLines} onClick={()=>onChange([...lines.slice(0,i+1),{...x},...lines.slice(i+1)])}>Duplicate</button><button className="crm-outline" type="button" disabled={disabled||lines.length===1} onClick={()=>onChange(lines.filter((_,j)=>j!==i))}>Remove</button></div></div>
 <div className="sow-quote-grid">
 <label>Category<select value={x.category} onChange={e=>set(i,'category',e.target.value)} disabled={disabled}>{CATEGORIES.map(c=><option key={c} value={c}>{pretty(c)}</option>)}</select></label>
 <label className="sow-quote-grow">Item / specification<input value={x.description} maxLength={180} required onChange={e=>set(i,'description',e.target.value)} disabled={disabled} placeholder="e.g. Wall plaster with specified finish"/></label>
 <label>Unit<select disabled={disabled} value={x.unit} onChange={e=>set(i,'unit',e.target.value)}>{UNITS.map(u=><option key={u} value={u}>{UNIT_LABELS[u]}</option>)}</select></label>
 <label>Quantity<input required type="number" min="0.001" max="1000000" step="0.001" value={x.quantity} onChange={e=>set(i,'quantity',e.target.value)} disabled={disabled}/></label>
 {[['materialRate','Material rate (₹/unit)'],['labourRate','Labour rate (₹/unit)'],['otherRate','Other rate (₹/unit)'],['sellingRate','Selling rate (₹/unit)']].map(([k,label])=><label key={k}>{label}<input required type="number" min="0" max="10000000" step="0.01" value={x[k]} onChange={e=>set(i,k,e.target.value)} disabled={disabled}/></label>)}
 </div><div className="sow-quote-line-summary"><span>Estimated cost: <strong>{p?money(Number(p.cost)):'—'}</strong></span><span>Customer amount: <strong>{p?money(Number(p.amount)):'—'}</strong></span></div></article>})}</div>
 </section>
}
