import {useCatalog} from "../../cms/ContentProvider.jsx";
import React, {useState,useEffect} from "react";
import {Routes,Route,Link,NavLink,useLocation,useParams} from "react-router-dom";
import Art from "../../components/common/Art.jsx";



function Blogs(){const {blogs,blogDescriptions,blogLinks}=useCatalog();return <section className="wrap section"><h1>Stay updated</h1><p className="lead">Explore articles on the original Story of Walls website.</p><div className="grid sm:grid-cols-2 gap-6">{blogs.map((n,i)=><a className="service media-card" key={n} href={blogLinks[i]} target="_blank" rel="noreferrer"><Art photo={"blog-"+i}/><div className="cardcopy"><h3>{n} ↗</h3><p>{blogDescriptions[i]}</p><p className="mt-3 font-bold">Find the original article →</p></div></a>)}</div></section>}
export default Blogs;
