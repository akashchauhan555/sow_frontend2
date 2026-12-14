import {useCatalog} from "../../../cms/ContentProvider.jsx";
import React, {useState,useEffect} from "react";
import {Routes,Route,Link,NavLink,useLocation,useParams} from "react-router-dom";
import Art from "../../../components/common/Art.jsx";
import {slug} from "../../../data/content.js";


function Portfolio({type,c,d,other,keys}){const {projects,projectDescriptions}=useCatalog();return <section className="wrap section"><p className="eyebrow">03 / Design inspiration</p><h2>{c?'Built environments':'Spaces to live in'}</h2><div className="grid md:grid-cols-3 gap-5">{projects.filter(x=>x[1]===(c?'Architecture':'Interior')).map(([n])=><Link className="division-card" key={n} to={'/projects/'+slug(n)}><Art type={type} photo={slug(n)}/><div className="cardcopy"><h3>{n} ↗</h3><p>{projectDescriptions[n]}</p></div></Link>)}</div><p className="reference-note">Illustrative stock imagery, not verified completed project photography.</p><Link className="detail-link" to="/projects">Explore portfolio →</Link></section>}
export default Portfolio;
