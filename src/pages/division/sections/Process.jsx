import React, {useState,useEffect} from "react";
import {Routes,Route,Link,NavLink,useLocation,useParams} from "react-router-dom";

function Process({type,c,d,other,keys}){return <section className="process-band section"><div className="wrap"><p className="eyebrow">02 / Our approach</p><h2>{d.processTitle}</h2><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">{d.steps.map(([name,desc],i)=><article key={name}><span className="step-number">0{i+1}</span><h3>{name}</h3><p>{desc}</p></article>)}</div></div></section>}
export default Process;
