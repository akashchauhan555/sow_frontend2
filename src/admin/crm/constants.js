export const statuses=['new','assigned','attempted_contact','contacted','qualified','consultation','consultation_scheduled','consultation_completed','site_visit_scheduled','site_visit_completed','quotation','quotation_preparing','quotation_sent','negotiation','booking_pending','converted','on_hold','lost','invalid','closed'];
export const categories=['construction','interior','other'];
export const priorities=['low','normal','high','urgent'];
export const manualSources=['manual','phone','referral','walk_in','social','other'];
export const channels=['call','whatsapp','email','meeting','other'];
export const outcomes=['connected','no_answer','busy','sent','received','scheduled','completed','not_interested','wrong_number','other'];
export const pretty=value=>String(value||'').replaceAll('_',' ').replace(/\b\w/g,c=>c.toUpperCase());
export const leadVersion=lead=>({updatedAt:lead.updatedAt,version:lead.__v});
export const projectFields=[['location','Project / plot location',200],['type','Project type',80],['area','Approx. built-up area',100],['budget','Budget',100],['timeline','Expected timeline',100],['requirements','Detailed requirements',2000]];
export const emptyProject=()=>Object.fromEntries(projectFields.map(([k])=>[k,'']));
export function contactNumber(phone){
 const digits=String(phone||'').replace(/\D/g,'');
 if(/^[6-9]\d{9}$/.test(digits))return '+91'+digits;
 if(/^0[6-9]\d{9}$/.test(digits))return '+91'+digits.slice(1);
 if(/^91[6-9]\d{9}$/.test(digits))return '+'+digits;
 if(/^\d{7,15}$/.test(digits))return String(phone).trim().startsWith('+')?'+'+digits:digits;
 return '';
}
export function displayDate(value){return value?new Date(value).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'}):'—';}
