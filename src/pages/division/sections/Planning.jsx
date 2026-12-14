import React, {useState,useEffect} from "react";
import {Routes,Route,Link,NavLink,useLocation,useParams} from "react-router-dom";
import Button from "../../../components/common/Button.jsx";

function Planning({type,c,d,other,keys}){return <section className="planning-band section"><div className="wrap grid md:grid-cols-2 gap-10"><div><p className="eyebrow">04 / Plan with clarity</p><h2>{c?'Before breaking ground':'Before choosing finishes'}</h2><p className="lead">{c?'Bring your plot details, intended use and target budget to the first discussion.':'Bring your floor plan, preferred styles and everyday storage needs to the first discussion.'}</p><Button to={'/contact-us?service='+type}/></div><div className="grid gap-4">{(c?['Plot location and dimensions','Scope, approvals and site constraints','Budget range and target completion']:['Property type and room dimensions','Material preferences and storage needs','Budget range and move-in date']).map((x,i)=><div className="planning-item" key={x}><span>0{i+1}</span>{x}</div>)}</div></div></section>}
export default Planning;
