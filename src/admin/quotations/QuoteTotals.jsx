import React from 'react';
import {money} from './quotationUtils.js';
export default function QuoteTotals({totals,preview=false}){
 if(!totals)return <p className="sow-quote-notice">Enter valid quantities, rates, discount and tax to calculate totals. The selling subtotal must be positive.</p>;
 return <div className="sow-quote-totals">
 <div className="sow-quote-totalcard internal"><h3>Internal costing</h3><dl><div><dt>Materials</dt><dd>{money(totals.materialPaise)}</dd></div><div><dt>Labour</dt><dd>{money(totals.labourPaise)}</dd></div><div><dt>Other costs</dt><dd>{money(totals.otherPaise)}</dd></div><div className="sum"><dt>Total cost</dt><dd>{money(totals.costPaise)}</dd></div><div className={totals.marginPaise<0?'negative':''}><dt>Estimated margin before tax</dt><dd>{money(totals.marginPaise)}</dd></div></dl><small>Internal only · excluded from customer PDF</small>{totals.marginPaise<0&&<p className="sow-quote-notice">Selling amount after discount is below the entered cost. Review before approval.</p>}</div>
 <div className="sow-quote-totalcard customer"><h3>Customer pricing{preview?' (preview)':''}</h3><dl><div><dt>Subtotal</dt><dd>{money(totals.subtotalPaise)}</dd></div><div><dt>Discount</dt><dd>− {money(totals.discountPaise)}</dd></div><div><dt>Taxable amount</dt><dd>{money(totals.taxablePaise)}</dd></div><div><dt>Tax</dt><dd>{money(totals.taxPaise)}</dd></div><div className="grand"><dt>Grand total</dt><dd>{money(totals.totalPaise)}</dd></div></dl><small>All amounts in INR · tax added after discount</small></div>
 </div>
}
