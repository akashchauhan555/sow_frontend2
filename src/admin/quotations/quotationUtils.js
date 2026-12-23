export const CATEGORIES=['civil','structure','masonry','finishes','electrical','plumbing','carpentry','furniture','lighting','design','miscellaneous'];
export const UNITS=['sq_ft','sq_m','running_ft','running_m','cu_ft','cu_m','kg','tonne','bag','piece','set','day','lot'];
export const UNIT_LABELS={sq_ft:'sq ft',sq_m:'sq m',running_ft:'running ft',running_m:'running m',cu_ft:'cu ft',cu_m:'cu m',kg:'kg',tonne:'tonne',bag:'bag',piece:'piece',set:'set',day:'day',lot:'lot'};
export const SHARING=['email','whatsapp','meeting','other'];
export const RESPONSE=['email','whatsapp','call','meeting','other'];
export const REVISABLE=['changes_requested','approved','shared','rejected','customer_changes_requested'];
export const PDF_STATUSES=['approved','shared','accepted','rejected','customer_changes_requested'];
export const pretty=s=>String(s||'').replaceAll('_',' ').replace(/^./,c=>c.toUpperCase());
export const money=p=>p==null?'—':new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',minimumFractionDigits:2,maximumFractionDigits:2}).format(p/100);
export const fmtDate=x=>x?new Date(x).toLocaleString('en-IN',{timeZone:'Asia/Kolkata',dateStyle:'medium',timeStyle:'short'})+' IST':'—';
export const day=(offset=0)=>new Date(Date.now()+330*60000+offset*86400000).toISOString().slice(0,10);
export const displayDate=s=>s?s.split('-').reverse().join('/'):'—';
export const basePath=id=>'crm/quotations/leads/'+id;
export const emptyLine=()=>({category:'civil',description:'',unit:'sq_ft',quantity:'1',materialRate:'0',labourRate:'0',otherRate:'0',sellingRate:'0'});
const rupees=p=>((p||0)/100).toFixed(2);
const quantityValue=p=>String((p||0)/1000);
export function makeDraft(state,prior,lead){
 const d=state.approvedBrief,validUntil=prior?.validUntil>=day()?prior.validUntil:day(14);
 return {title:prior?.title||((lead.category==='interior'?'Interior':'Construction')+' quotation'),requirementRevision:d?.revision||0,siteReportId:prior?.siteReportId&&state.siteReports.some(r=>r._id===prior.siteReportId)?prior.siteReportId:'',scope:prior?.scope||d?.scope?.slice(0,600)||'',validUntil,timeline:prior?.timeline||'',inclusions:prior?.inclusions||'',exclusions:prior?.exclusions||'',paymentTerms:prior?.paymentTerms||'',terms:prior?.terms||'',internalNote:prior?.internalNote||'',discount:rupees(prior?.discountPaise),taxRate:rupees(prior?.taxBps),
 lines:prior?.lines?.length?prior.lines.map(x=>({category:x.category,description:x.description,unit:x.unit,quantity:quantityValue(x.quantityMilli),materialRate:rupees(x.materialRatePaise),labourRate:rupees(x.labourRatePaise),otherRate:rupees(x.otherRatePaise),sellingRate:rupees(x.sellingRatePaise)})):[emptyLine()]};
}
function scaled(s,places){
 if(typeof s!=='string'||!new RegExp('^\\d{1,12}(?:\\.\\d{1,'+places+'})?$').test(s))throw Error();
 const [w,f='']=s.split('.');
 return BigInt(w)*10n**BigInt(places)+BigInt(f.padEnd(places,'0'));
}
const round=(n,d)=>(n+d/2n)/d;
export function previewLine(x){
 try{
  const qty=scaled(x.quantity,3);
  if(qty<=0n||qty>1_000_000_000n)throw Error();
  const rates=['materialRate','labourRate','otherRate','sellingRate'].map(k=>scaled(x[k],2));
  if(rates.some(r=>r>1_000_000_000n))throw Error();
  const [material,labour,other,amount]=rates.map(r=>round(qty*r,1000n));
  if([material,labour,other,amount].some(x=>x>1_000_000_000_000n))throw Error();
  return {material,labour,other,amount,cost:material+labour+other};
 }catch{return null}
}
export function previewQuote(form){
 try{
  const lines=form.lines.map(previewLine);if(!lines.length||lines.some(x=>!x))throw Error();
  const sum=k=>lines.reduce((a,x)=>a+x[k],0n),materialPaise=sum('material'),labourPaise=sum('labour'),otherPaise=sum('other'),costPaise=sum('cost'),subtotalPaise=sum('amount');
  const discountPaise=scaled(form.discount,2),taxBps=scaled(form.taxRate,2);
  if(discountPaise>=subtotalPaise||taxBps>10000n)throw Error();
  const taxablePaise=subtotalPaise-discountPaise,taxPaise=round(taxablePaise*taxBps,10000n),totalPaise=taxablePaise+taxPaise;
  const data={materialPaise,labourPaise,otherPaise,costPaise,subtotalPaise,discountPaise,taxablePaise,taxPaise,totalPaise,marginPaise:taxablePaise-costPaise};
  if(Object.entries(data).some(([k,v])=>k!=='marginPaise'&&v>1_000_000_000_000n))throw Error();
  return Object.fromEntries(Object.entries(data).map(([k,v])=>[k,Number(v)]));
 }catch{return null}
}
