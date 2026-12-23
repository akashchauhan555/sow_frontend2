import React,{useState} from 'react';
import {stampLabel} from './executionUtils.js';
export default function ClientAccess({portal,admin,disabled,token,mutate}){
 const [days,D]=useState(7),[copied,C]=useState('');
 const link=token?window.location.origin+'/client-project#access='+token:'';
 return <section className="adm-card sow-ex-card"><div className="sow-ex-heading"><h2>Client dashboard access</h2><span className={'sow-ex-badge '+(portal.active?'published':'withdrawn')}>{portal.active?'Active access':'No active access'}</span></div>
 <p>Share a private, read-only link with the intended client. They can see stage progress and published site updates. Anyone with the link can view them until expiry or revocation.</p>
 {portal.issuedAt&&<p className="sow-ex-muted">Issued {stampLabel(portal.issuedAt)} · Expires {stampLabel(portal.expiresAt)}{portal.revokedAt?' · Revoked '+stampLabel(portal.revokedAt):''}</p>}
 {admin&&<><form className="sow-ex-form" onSubmit={e=>{e.preventDefault();if(!portal.active||window.confirm('Replace the previous client link? It will stop working.')){C('');mutate('/portal','POST',{days:Number(days)})}}}><div className="sow-ex-row"><label>Validity (days)<input type="number" min="1" max="30" required value={days} onChange={e=>D(e.target.value)}/></label><button className="adm-primary" disabled={disabled}>{portal.active?'Rotate access link':'Generate access link'}</button></div></form>
 {link&&portal.active&&<div className="sow-ex-inset"><strong>Copy this link now — it will not be shown again after leaving this screen.</strong><label>Private client link<input readOnly value={link} onFocus={e=>e.target.select()}/></label><div className="sow-ex-row"><button type="button" className="crm-outline" onClick={async()=>{try{await navigator.clipboard.writeText(link);C('Copied. Share only with your client.')}catch{C('Select and copy the link above manually.')}}}>Copy client link</button></div>{copied&&<p role="status">{copied}</p>}</div>}
 {portal.issuedAt&&!portal.revokedAt&&<button className="crm-outline" disabled={disabled} onClick={()=>{if(window.confirm('Revoke access immediately?'))mutate('/portal/revoke','POST',{})}}>Revoke access</button>}</>}
 {!admin&&<p className="sow-ex-muted">Contact a superadmin to issue or revoke access.</p>}</section>;
}
