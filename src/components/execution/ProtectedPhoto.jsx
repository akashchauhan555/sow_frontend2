import React,{useEffect,useState,useRef} from 'react';
export default function ProtectedPhoto({photo,load,accessKey,onUnauthorized}){
 const [src,S]=useState(''),[error,E]=useState(''),[open,O]=useState(false);
 const loader=useRef(load),unauthorized=useRef(onUnauthorized);
 loader.current=load;unauthorized.current=onUnauthorized;
 useEffect(()=>{
  if(!open)return;
  let live=true,url;E('');S('');
  loader.current().then(blob=>{if(!live)return;url=URL.createObjectURL(blob);S(url)}).catch(e=>{if(!live)return;E(e.message);if(e.status===401)unauthorized.current?.()});
  return()=>{live=false;if(url)URL.revokeObjectURL(url)};
 },[open,photo._id,accessKey]);
 return <figure className="sow-ex-photo">{open?(src?<img src={src} alt={photo.caption||'Site progress photograph'}/>:<p role={error?'alert':'status'}>{error||'Loading photograph…'}</p>):<button type="button" onClick={()=>O(true)}>View photo</button>}<figcaption>{photo.caption}</figcaption>{open&&<button type="button" onClick={()=>O(false)}>Hide photo</button>}</figure>;
}
