import {useCatalog} from "../../cms/ContentProvider.jsx";
import React, {useState,useEffect} from "react";
import {Routes,Route,Link,NavLink,useLocation,useParams} from "react-router-dom";
import Hero from "../../components/common/Hero.jsx";
import ServiceGrid from "../services/sections/ServiceGrid.jsx";
import Missing from "../missing/Missing.jsx";


function Service(){const {services}=useCatalog();const{id}=useParams();const s=services.find(x=>x[0]===id);return s?<><Hero title={s[1]} sub={s[2]} photo={id} type={id==='architecture'?'construction':'interior'}/><section className="wrap section"><h2>Explore other services</h2><ServiceGrid items={services.filter(x=>x!==s)}/></section></>:<Missing/>}
export default Service;
