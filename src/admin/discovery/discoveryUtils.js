export const SCOPE_TYPES=['construction','interior','both','other'];
export const PROPERTY_TYPES=['residential','commercial','office','retail','other','unknown'];
export const OWNERSHIP_TYPES=['owned','rented','under_purchase','not_applicable','unknown'];
export const READINESS_TYPES=['empty_plot','occupied','under_construction','ready_for_interior','other','unknown'];
export const ASSESSMENTS=['pending','further_assessment','feasible_with_conditions','not_recommended'];
export const DOCUMENT_TYPES=['site_photo','floor_plan','reference_image','measurements','property_document','other'];
export const pretty=x=>String(x||'').replaceAll('_',' ').replace(/\b\w/g,c=>c.toUpperCase());
export const displayDate=x=>x?new Date(x).toLocaleString('en-IN',{timeZone:'Asia/Kolkata',dateStyle:'medium',timeStyle:'short'}):'—';
export const istLocal=(x=new Date())=>new Date(+new Date(x)+330*60000).toISOString().slice(0,16);
export const money=x=>x==null?'—':new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(x);
export const size=x=>x>=1024*1024?(x/1024/1024).toFixed(1)+' MB':Math.ceil(x/1024)+' KB';
export const discoveryPath=id=>'crm/discovery/leads/'+id;
export const versionOf=state=>({updatedAt:state.updatedAt,version:state.__v});
export const briefFields=[
 ['scopeType','Scope type',SCOPE_TYPES],['propertyType','Property type',PROPERTY_TYPES],['ownership','Ownership',OWNERSHIP_TYPES],['readiness','Site readiness',READINESS_TYPES],
 ['location','Site location / address','text',300],['plotAreaSqft','Plot area (sq ft)','number',10000000],['builtUpAreaSqft','Built-up / interior area (sq ft)','number',10000000],['floors','Floors','integer',100],['rooms','Rooms / spaces','text',300],
 ['budgetMin','Minimum budget (₹)','integer',10000000000],['budgetMax','Maximum budget (₹)','integer',10000000000],['expectedStart','Expected start','date'],['targetCompletion','Target completion','date'],
 ['style','Design style','text',200],['decisionMaker','Decision maker','text',200],
 ['scope','Scope of work','textarea',1500],['materials','Preferred materials / finishes','textarea',800],['mustHave','Must-have requirements','textarea',1000],['exclusions','Exclusions','textarea',800],['constraints','Constraints / dependencies','textarea',1000],['notes','Internal notes','textarea',1000]
];
export const visitFields=[
 ['visitedLocal','Actual visit date & time (IST)','datetime-local'],['address','Site address','text',300,true],['attendees','Attendees','text',300],
 ['plotLengthFt','Plot length (ft)','number',100000],['plotWidthFt','Plot width (ft)','number',100000],['measuredAreaSqft','Measured area (sq ft)','number',10000000],
 ['assessment','Preliminary assessment',ASSESSMENTS],['siteCondition','Site condition','textarea',500],['access','Road / site access','textarea',500],['utilities','Utilities','textarea',500],
 ['observations','Observations','textarea',1500],['constraints','Constraints / risks','textarea',1000],['recommendations','Recommendations','textarea',1000],['nextActions','Next actions','textarea',1000]
];
export function initialBrief(lead,data){
 const defaults=Object.fromEntries(briefFields.map(([key,,type])=>[key,Array.isArray(type)?type.at(-1):'']));
 return {...defaults,scopeType:['construction','interior'].includes(lead.category)?lead.category:'other',location:lead.project?.location?.slice(0,300)||'',scope:lead.project?.requirements?.slice(0,1500)||'',...data};
}
export function initialVisit(lead,report){
 const defaults=Object.fromEntries(visitFields.map(([key,,type])=>[key,Array.isArray(type)?type[0]:'']));
 return {...defaults,visitedLocal:istLocal(),address:lead.project?.location?.slice(0,300)||'',...report,...(report?{visitedLocal:istLocal(report.visitedAt)}:{})};
}
export function valuesFor(fields,form){
 return Object.fromEntries(fields.map(([key,,type])=>[key,['number','integer'].includes(type)?(form[key]===''||form[key]==null?null:Number(form[key])):form[key]??'']));
}
export function formatValue(key,value){
 if(value==null||value==='')return '—';
 if(['budgetMin','budgetMax'].includes(key))return money(value);
 if(['scopeType','propertyType','ownership','readiness','assessment'].includes(key))return pretty(value);
 if(typeof value==='number')return value.toLocaleString('en-IN');
 return String(value);
}
