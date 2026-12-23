export const PROJECT_STATUSES=['contract_draft','awaiting_booking','active','cancelled'];
export const PAYMENT_METHODS=['bank_transfer','upi','cash','cheque','card','other'];
export const basePath=id=>'crm/projects/leads/'+id;
export const pretty=s=>String(s||'').replaceAll('_',' ').replace(/^./,c=>c.toUpperCase());
export const money=p=>p==null?'—':new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',minimumFractionDigits:2,maximumFractionDigits:2}).format(p/100);
export const amountString=p=>(p/100).toFixed(2);
export const day=(offset=0)=>new Date(Date.now()+330*60000+offset*86400000).toISOString().slice(0,10);
export const formatDate=s=>s?s.split('-').reverse().join('/'):'—';
export const dateTime=s=>s?new Date(s).toLocaleString('en-IN',{timeZone:'Asia/Kolkata',dateStyle:'medium',timeStyle:'short'})+' IST':'—';
export function toPaise(s){
 if(typeof s!=='string'||!/^\d{1,11}(?:\.\d{1,2})?$/.test(s))return null;
 const [w,f='']=s.split('.');const n=BigInt(w)*100n+BigInt(f.padEnd(2,'0'));return n>0n&&n<=1_000_000_000_000n?Number(n):null;
}
export function createDraft(state){
 const e=state.project,q=e?.quote||state.acceptedQuote;
 if(e)return {title:e.title,siteAddress:e.siteAddress,plannedStart:e.plannedStart,plannedEnd:e.plannedEnd,milestones:e.milestones.map(x=>({name:x.name,dueDate:x.dueDate,amount:amountString(x.amountPaise)}))};
 return {title:q.title,siteAddress:q.customer.location,plannedStart:day(7),plannedEnd:day(90),milestones:[{name:'Booking amount',dueDate:day(),amount:''},{name:'Final payment',dueDate:day(90),amount:amountString(q.totalPaise)}]};
}
export function draftTotal(rows){
 const amounts=rows.map(x=>toPaise(x.amount));
 if(amounts.some(x=>x===null))return null;
 const total=amounts.reduce((a,b)=>a+BigInt(b),0n);return total<=1_000_000_000_000n?Number(total):null;
}
