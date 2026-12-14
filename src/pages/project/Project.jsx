import {useCatalog,useContent} from "../../cms/ContentProvider.jsx";
import React, {useState,useEffect} from "react";
import {Routes,Route,Link,NavLink,useLocation,useParams} from "react-router-dom";
import Hero from "../../components/common/Hero.jsx";
import Missing from "../missing/Missing.jsx";
import {slug} from "../../data/content.js";


function Project(){const {projects,projectDescriptions}=useCatalog();const content=useContent();const{id}=useParams();const p=projects.find(x=>slug(x[0])===id);return p?<><Hero title={p[0]} photo={slug(p[0])} sub={projectDescriptions[p[0]]+" Illustrative concept only; actual project details will be added later."} type={p[1]==='Architecture'?'construction':'interior'}/>{(content.projects.find(x=>x.name===p[0])?.gallery||[]).length>0&&<section className="wrap py-12"><h2>Project gallery</h2><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">{content.projects.find(x=>x.name===p[0]).gallery.map((image,i)=><img key={i} src={image.url} alt={image.alt||p[0]} loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover"/>)}</div></section>}</>:<Missing/>}
export default Project;
