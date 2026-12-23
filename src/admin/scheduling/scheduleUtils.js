export const EVENT_TYPES=[['follow_up','Follow-up'],['consultation','Consultation'],['site_visit','Site visit'],['meeting','Meeting']];
export const MODES=[['phone','Phone call'],['online','Online meeting'],['in_person','In person']];
export const REMINDERS=[[0,'At start time'],[15,'15 minutes before'],[30,'30 minutes before'],[60,'1 hour before'],[120,'2 hours before'],[1440,'1 day before']];
export const TERMINAL=['converted','lost','invalid','closed'];
export const pretty=x=>String(x||'').replaceAll('_',' ').replace(/\b\w/g,c=>c.toUpperCase());
const OFFSET=330*60000;
export const istLocal=(date=new Date())=>new Date(+new Date(date)+OFFSET).toISOString().slice(0,16);
export const istDate=(date=new Date())=>istLocal(date).slice(0,10);
export const addDays=(date,n)=>new Date(+new Date(date+'T00:00:00Z')+n*86400000).toISOString().slice(0,10);
export const weekStart=date=>addDays(date,-((new Date(date+'T00:00:00Z').getUTCDay()+6)%7));
export const dayLabel=date=>new Date(date+'T00:00:00Z').toLocaleDateString('en-IN',{timeZone:'UTC',weekday:'short',day:'numeric',month:'short'});
export const showTime=date=>date?new Date(date).toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit'}):'—';
export const showDate=date=>date?new Date(date).toLocaleString('en-IN',{timeZone:'Asia/Kolkata',day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'}):'—';
export const eventLabel=value=>EVENT_TYPES.find(x=>x[0]===value)?.[1]||pretty(value);
export const leadLink=id=>'/admin/enquiries?lead='+encodeURIComponent(id)+'&tab=schedule';
export const versionOf=state=>({updatedAt:state.updatedAt,version:state.__v});
export const schedulePath=id=>'crm/schedule/leads/'+id;
export function makeForm(event=null){
 return event?{type:event.type,startLocal:istLocal(event.startAt),durationMinutes:event.durationMinutes,mode:event.mode,location:event.location||'',note:event.note||'',reminderMinutes:event.reminderMinutes,notifyCustomer:Boolean(event.notifyCustomer)}:{type:'consultation',startLocal:istLocal(Date.now()+60*60000),durationMinutes:60,mode:'phone',location:'',note:'',reminderMinutes:30,notifyCustomer:false};
}
export function itemsForDay(items,day){
 return items.filter(x=>x.legacyDate===day||(x.event&&istDate(x.event.startAt)<=day&&istDate(new Date(+new Date(x.event.endAt)-1))>=day));
}
