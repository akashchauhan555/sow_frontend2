import {useCatalog} from "../../cms/ContentProvider.jsx";
import React, {useState,useEffect} from "react";
import {Routes,Route,Link,NavLink,useLocation,useParams} from "react-router-dom";
import Art from "../../components/common/Art.jsx";
import {slug} from "../../data/content.js";


function Projects(){const {projects,projectDescriptions}=useCatalog();const[f,set]=useState('All');return <section className="wrap section"><h1>Selected projects</h1><p className="lead">Portfolio titles from the original studio website. Images and descriptions are illustrative placeholders, not verified photographs or specifications of these projects.</p><div className="flex flex-wrap gap-3 mb-8">{['All','Architecture','Interior'].map(x=><button key={x} aria-pressed={f===x} onClick={()=>set(x)} className={`border px-4 py-2 ${f===x?'bg-teal text-white':''}`}>{x}</button>)}</div><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{projects.filter(x=>f==='All'||x[1]===f).map(([n,t])=><Link key={n} to={'/projects/'+slug(n)} className="bg-white"><Art photo={slug(n)} type={t==='Architecture'?'construction':'interior'}/><div className="p-5"><p className="eyebrow">{t}</p><h3>{n} ↗</h3><p>{projectDescriptions[n]}</p></div></Link>)}</div></section>}
export default Projects;
