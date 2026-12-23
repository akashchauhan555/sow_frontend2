export const pretty=value=>String(value||'').replaceAll('_',' ').replace(/^./,s=>s.toUpperCase());
export const today=()=>new Date(Date.now()+330*60000).toISOString().slice(0,10);
export const dateLabel=value=>value?new Intl.DateTimeFormat('en-IN',{dateStyle:'medium',timeZone:'Asia/Kolkata'}).format(new Date(value)):'—';
export const stampLabel=value=>value?new Intl.DateTimeFormat('en-IN',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Kolkata'}).format(new Date(value))+' IST':'—';
export const taskStatuses=['not_started','in_progress','blocked','completed'];
export const priorities=['low','normal','high','urgent'];
export const taskDefaults=stage=>({title:'',description:'',responsible:'',dueDate:stage.plannedEnd,priority:'normal',status:'not_started',progress:0,blocker:'',updateNote:''});
export function stageDefaults(project){
 const titles=project.category==='interior'?['Design & approvals','Site preparation','Civil & services','Carpentry & finishes','Installation & handover']:['Pre-construction & approvals','Foundation & plinth','Structural work','Masonry & services','Finishing & fixtures','Inspection & handover'];
 const weights=project.category==='interior'?[15,10,20,35,20]:[10,15,30,20,20,5];
 const start=project.plannedStart||today(),end=project.plannedEnd||start,begin=Date.parse(start),duration=Math.max(0,Date.parse(end)-begin);
 let share=0;
 return titles.map((title,i)=>{const plannedStart=new Date(begin+Math.floor(duration*share/100/86400000)*86400000).toISOString().slice(0,10);share+=weights[i];const plannedEnd=new Date(begin+Math.floor(duration*share/100/86400000)*86400000).toISOString().slice(0,10);return {title,weight:weights[i],plannedStart,plannedEnd};});
}
