import React,{useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {useAuth} from '../auth/AuthContext.jsx';
import './schedule.css';
export default function ReminderBadge(){
 const {request,admin}=useAuth(),[count,C]=useState(null);
 const allowed=['sales','superadmin'].includes(admin?.role);
 useEffect(()=>{if(!allowed)return;let live=true,busy=false;const load=async()=>{if(busy)return;busy=true;try{const x=await request('crm/schedule/reminders');if(live)C(x.count);}catch{if(live)C(null);}finally{busy=false;}};load();const interval=setInterval(load,60000);window.addEventListener('sow-crm-reminders-updated',load);return()=>{live=false;clearInterval(interval);window.removeEventListener('sow-crm-reminders-updated',load)}},[allowed,admin?.id]);
 if(!allowed)return null;
 return <Link className="sow-reminder-badge" to="/admin/crm-reminders" aria-label={'Reminders'+(count==null?'':': '+count+' due')}><span aria-hidden="true">◷</span><span>Reminders</span>{count>0&&<b>{count>99?'99+':count}</b>}</Link>
}
