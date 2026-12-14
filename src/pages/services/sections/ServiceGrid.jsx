import {useCatalog} from "../../../cms/ContentProvider.jsx";
import React, {useState,useEffect} from "react";
import {Routes,Route,Link,NavLink,useLocation,useParams} from "react-router-dom";
import Art from "../../../components/common/Art.jsx";


function ServiceGrid({items}){const {services}=useCatalog();items=items??services;return <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">{items.map(([id,n,d])=><Link className="service media-card" to={'/services/'+id} key={id}><Art photo={id} type={id==='architecture'?'construction':'interior'}/><div className="cardcopy"><h3>{n} ↗</h3><p>{d}</p></div></Link>)}</div>}
export default ServiceGrid;
