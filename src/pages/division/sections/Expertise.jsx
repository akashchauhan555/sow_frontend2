import {useCatalog} from "../../../cms/ContentProvider.jsx";
import React, {useState,useEffect} from "react";
import {Routes,Route,Link,NavLink,useLocation,useParams} from "react-router-dom";
import Art from "../../../components/common/Art.jsx";


function Expertise({type,c,d,other,keys}){const {services}=useCatalog();return <section className="wrap section"><p className="eyebrow">01 / Our expertise</p><h2>{d.heading}</h2><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{d.services.map(([name,desc],i)=><article className="division-card" key={name}><Art type={type} photo={keys[i]||type}/><div className="cardcopy"><span className="eyebrow">0{i+1} / {type}</span><h3>{name}</h3><p>{desc}</p><Link className="detail-link" to={'/contact-us?service='+type}>Discuss requirements →</Link></div></article>)}</div><p className="reference-note">Service scope is proposed and subject to studio confirmation. Images are illustrative references.</p></section>}
export default Expertise;
