import React, {useState,useEffect} from "react";
import {Routes,Route,Link,NavLink,useLocation,useParams} from "react-router-dom";
import Logo from "../common/Logo.jsx";
const nav=[['About','/about-us'],['Services','/services'],['Projects','/projects'],['Stay Updated','/blogs'],['FAQ','/faq'],['Contact','/contact-us']];

function Header(){const[open,set]=useState(false);const l=useLocation();useEffect(()=>set(false),[l.pathname]);return <header className="sticky top-0 z-30 bg-paper border-b border-slate-300"><div className="wrap flex flex-wrap items-center justify-between py-4 gap-4"><Logo/><button className="lg:hidden border rounded-sm p-2" onClick={()=>set(!open)} aria-expanded={open} aria-label={open?"Close navigation":"Open navigation"} aria-controls="main-navigation"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d={open?"M6 6l12 12M18 6L6 18":"M3 6h18M3 12h18M3 18h18"}/></svg></button><nav id="main-navigation" className={`${open?'flex':'hidden'} lg:flex flex-wrap gap-4 text-sm font-bold w-full lg:w-auto`}>{[['Construction','/construction'],['Interior','/interior'],...nav].map(([n,p])=><NavLink key={p} to={p}>{n}</NavLink>)}</nav></div></header>}
export default Header;
