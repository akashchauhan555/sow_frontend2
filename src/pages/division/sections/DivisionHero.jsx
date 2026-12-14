import React, {useState,useEffect} from "react";
import {Routes,Route,Link,NavLink,useLocation,useParams} from "react-router-dom";
import Art from "../../../components/common/Art.jsx";
import Button from "../../../components/common/Button.jsx";

function DivisionHero({type,c,d,other,keys}){return <section className="division-hero"><div className="hero-copy"><p className="eyebrow">{type} / Story of Walls</p><h1>{d.title}</h1><p className="lead">{d.lead}</p><div className="flex flex-wrap gap-3"><Button to={'/contact-us?service='+type}>{c?'Plan your build':'Plan your space'}</Button><Link className="ghost-btn" to={'/'+other}>See {other} work →</Link></div></div><Art type={type} eager className="division-cover"/></section>}
export default DivisionHero;
